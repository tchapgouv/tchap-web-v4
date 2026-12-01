import { logger } from "matrix-js-sdk/src/logger";
import { secureRandomString } from "matrix-js-sdk/src/randomstring";
import { KnownMembership } from "matrix-js-sdk/src/types";

import { MatrixClientPeg } from "~tchap-web/src/MatrixClientPeg";
import { CallStore } from "~tchap-web/src/stores/CallStore";
import TchapUIFeature from "~tchap-web/src/tchap/util/TchapUIFeature";

// mirrors the websocketTimeout used by livekit-client's ConnectionCheck
const WEBSOCKET_CHECK_TIMEOUT_MS = 15_000;
const DAY_MS = 24 * 60 * 60 * 1000;
// a persisted result is checked again after this delay: a success is kept longer to limit
// the load on the SFU, a blocked state is re-checked sooner in case the network changed
const PERSISTED_RESULT_TTL_MS = { true: 7 * DAY_MS, blocked: DAY_MS };

export type WebsocketCheckFailureReason = "network-error" | "blocked";

export type WebsocketCheckResult = { ok: true } | { ok: false; reason: WebsocketCheckFailureReason };

export interface ElementCallSupportState {
    ecUnblocked: boolean;
}

/**
 * The SFU connection data returned by a LiveKit JWT service, as consumed by element-call.
 */
interface LivekitSfuConfig {
    url: string;
    jwt: string;
}

/**
 * Tchap Element Call (LiveKit) support detection.
 *
 * On homeservers listed in the `feature_ec_websocket_check` tchap feature, Element Call
 * is only usable if the machine can reach the SFU over WebSocket.
 * The result ("true" or "blocked") is persisted in localStorage for PERSISTED_RESULT_TTL_MS,
 * then checked again. Network errors are not persisted.
 */
export default class TchapElementCallSupport {
    private static statePromise: Promise<ElementCallSupportState> | null = null;

    /**
     * Resolves once per app session whether Element Call can be used on this machine.
     * When there is no answer yet (RTC transports not loaded, unexpected error), Element Call
     * is blocked and nothing is cached, so the next call (e.g. after a TransportsUpdated event)
     * checks again.
     */
    public static getSupportState(): Promise<ElementCallSupportState> {
        if (!TchapElementCallSupport.statePromise) {
            TchapElementCallSupport.statePromise = TchapElementCallSupport.resolveSupportState()
                .catch((e) => {
                    logger.warn("TchapElementCallSupport: check failed", e);
                    return null;
                })
                .then((state) => {
                    if (!state) TchapElementCallSupport.statePromise = null;
                    return state ?? { ecUnblocked: false };
                });
        }
        return TchapElementCallSupport.statePromise;
    }

    /** The persisted result, if any and not expired. */
    private static readPersisted(): "true" | "blocked" | undefined {
        try {
            const domain = MatrixClientPeg.safeGet().getDomain() ?? "unknown";
            const raw = window.localStorage.getItem(TchapElementCallSupport.storageKey(domain));
            const { result, checkedAt }: { result?: unknown; checkedAt?: number } = JSON.parse(raw ?? "{}");
            if (typeof checkedAt !== "number") return undefined;
            if (result !== "true" && result !== "blocked") return undefined;
            return Date.now() - checkedAt > PERSISTED_RESULT_TTL_MS[result] ? undefined : result;
        } catch {
            return undefined;
        }
    }

    /**
     * Synchronously reads the persisted result, so repeat visits render the call buttons
     * immediately without waiting for the check.
     */
    public static isPersistedSupported(): boolean {
        return TchapElementCallSupport.readPersisted() === "true";
    }

    /**
     * Synchronously reads the persisted blocked state: the probe does not run again until
     * it expires.
     */
    public static isPersistedBlocked(): boolean {
        return TchapElementCallSupport.readPersisted() === "blocked";
    }

    /**
     * Whether the websocket check applies to the current homeserver: it is listed in the
     * `feature_ec_websocket_check` tchap feature.
     */
    public static isWebsocketCheckEnabled(): boolean {
        return TchapUIFeature.isFeatureActiveForHomeserver("feature_ec_websocket_check");
    }

    /**
     * The base URL of the configured LiveKit JWT service, if any. It hands out the SFU
     * url and the tokens to connect to it; it is not the SFU itself.
     */
    public static getLivekitServiceUrl(): string | undefined {
        const transports = CallStore.instance.getConfiguredRTCTransports();
        for (const transport of transports) {
            if (transport.type === "livekit") {
                if (typeof transport.livekit_service_url === "string") return transport.livekit_service_url;
                if (typeof transport.url === "string") return transport.url.replace(/^ws/, "http");
            }
        }
        return undefined;
    }

    /**
     * Tries to open a WebSocket to the LiveKit signal endpoint (<sfu url>/rtc?access_token=…,
     * the URL livekit-client's ConnectionCheck connects to). The connection being opened is
     * enough to consider websockets unblocked. A timeout is reported as a transient network
     * error, an immediate failure as websockets being blocked.
     */
    public static async checkWebsocket(livekitServiceUrl: string): Promise<WebsocketCheckResult> {
        let sfuConfig: LivekitSfuConfig;
        try {
            sfuConfig = await TchapElementCallSupport.fetchSfuConfig(livekitServiceUrl);
        } catch (e) {
            logger.warn("TchapElementCallSupport: failed to fetch LiveKit SFU config", e);
            return { ok: false, reason: "network-error" };
        }

        const probeUrl = new URL(sfuConfig.url);
        if (!probeUrl.pathname.endsWith("/rtc")) {
            probeUrl.pathname = `${probeUrl.pathname.endsWith("/") ? probeUrl.pathname : `${probeUrl.pathname}/`}rtc`;
        }
        probeUrl.searchParams.set("access_token", sfuConfig.jwt);
        probeUrl.searchParams.set("auto_subscribe", "1");
        probeUrl.searchParams.set("sdk", "js");

        return new Promise((resolve) => {
            let settled = false;
            const ws = new WebSocket(probeUrl.toString());
            const finish = (result: WebsocketCheckResult): void => {
                if (settled) return;
                settled = true;
                clearTimeout(timeout);
                ws.onopen = null;
                ws.onerror = null;
                ws.onclose = null;
                resolve(result);
            };
            const timeout = setTimeout(() => {
                ws.close();
                finish({ ok: false, reason: "network-error" });
            }, WEBSOCKET_CHECK_TIMEOUT_MS);
            ws.onopen = () => {
                ws.close();
                finish({ ok: true });
            };
            ws.onerror = () => finish({ ok: false, reason: "blocked" });
            ws.onclose = () => finish({ ok: false, reason: "blocked" });
        });
    }

    /**
     * Gets the SFU url and a short-lived JWT from the LiveKit JWT service, like element-call
     * does before connecting: an OpenID token is exchanged on the service's matrix 2.0
     * /get_token endpoint, with the legacy /sfu/get endpoint as fallback.
     */
    private static async fetchSfuConfig(livekitServiceUrl: string): Promise<LivekitSfuConfig> {
        const client = MatrixClientPeg.safeGet();
        const joinedRoomId = client.getRooms().find((room) => room.getMyMembership() === KnownMembership.Join)?.roomId;
        // without any joined room, a made-up room, refused once lk-jwt checks room membership
        const madeUpRoomId = `!tchap-connection-test-${secureRandomString(16)}:${client.getDomain()}`;
        const userId = client.getUserId() ?? "";
        const deviceId = client.getDeviceId() ?? "";
        // the service validates the token against the federation API of matrix_server_name
        const openIdToken = await client.getOpenIdToken();

        const request = async (path: string, body: object): Promise<Response> =>
            await fetch(new URL(path, livekitServiceUrl).toString(), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });

        // matrix 2.0 endpoint: POST /get_token
        // the LiveKit room is named after (room_id, slot_id): a dedicated slot never joins a real call
        let response = await request("get_token", {
            room_id: joinedRoomId ?? madeUpRoomId,
            slot_id: "m.call#connection-test",
            openid_token: openIdToken,
            member: { id: `${userId}:${deviceId}`, claimed_user_id: userId, claimed_device_id: deviceId },
        });
        // legacy endpoint: POST /sfu/get
        // it forces the `m.call#ROOM` slot, so a real room would join its ongoing call
        if (!response.ok) {
            response = await request("sfu/get", {
                room: madeUpRoomId,
                openid_token: openIdToken,
                device_id: deviceId,
            });
        }
        if (!response.ok) {
            throw new Error(`LiveKit JWT service answered ${response.status}`);
        }
        return (await response.json()) as LivekitSfuConfig;
    }

    /** Forgets the persisted result, so that the next app start checks again (support use). */
    public static clearPersisted(): void {
        try {
            const domain = MatrixClientPeg.safeGet().getDomain() ?? "unknown";
            window.localStorage.removeItem(TchapElementCallSupport.storageKey(domain));
        } catch {
            // localStorage unavailable, nothing to clear
        }
    }

    private static storageKey(serverName: string): string {
        return `tchap:ec_supported:${serverName}`;
    }

    private static writePersisted(result: "true" | "blocked"): void {
        try {
            const domain = MatrixClientPeg.safeGet().getDomain() ?? "unknown";
            const value = JSON.stringify({ result, checkedAt: Date.now() });
            window.localStorage.setItem(TchapElementCallSupport.storageKey(domain), value);
        } catch {
            // localStorage unavailable, keep the result in memory only
        }
    }

    /** The support state, or null when there is no answer yet. */
    private static async resolveSupportState(): Promise<ElementCallSupportState | null> {
        if (!TchapElementCallSupport.isWebsocketCheckEnabled()) return { ecUnblocked: true };
        logger.warn('isWebsocketCheckEnabled: true');
        if (TchapElementCallSupport.isPersistedSupported()) return { ecUnblocked: true };
        if (TchapElementCallSupport.isPersistedBlocked()) return { ecUnblocked: false };

        const livekitServiceUrl = TchapElementCallSupport.getLivekitServiceUrl();
        if (!livekitServiceUrl) {
            // the transports may not be loaded yet
            logger.warn("TchapElementCallSupport: no LiveKit service url configured yet");
            return null;
        }
        let result = await TchapElementCallSupport.checkWebsocket(livekitServiceUrl);
        if (!result.ok && result.reason === "blocked") {
            // a second attempt covers Firefox behind some proxies, where the first websocket fails
            // (Visio works around it the same way)
            result = await TchapElementCallSupport.checkWebsocket(livekitServiceUrl);
        }
        if (!result.ok) {
            logger.warn(`TchapElementCallSupport: websocket check failed (${result.reason}) for ${livekitServiceUrl}`);
            // network errors are transient and are not persisted
            if (result.reason === "blocked") TchapElementCallSupport.writePersisted("blocked");
            return { ecUnblocked: false };
        }
        TchapElementCallSupport.writePersisted("true");
        return { ecUnblocked: true };
    }
}

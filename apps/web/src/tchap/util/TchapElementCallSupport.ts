/*
 * Tchap Element Call (LiveKit) support detection.
 *
 * On homeservers listed in the `feature_ec_websocket_check` tchap feature, Element Call
 * is only usable if the network lets WebSockets through, which is checked against the
 * against the URL set in `tchap_ec_websocket_check_url`, or `/ws_check` endpoint of the LiveKit JWT service.
 * The result is kept in memory: it is checked again when the app is reloaded or reconnected.
 */

import { type MatrixClient } from "matrix-js-sdk/src/matrix";
import { logger } from "matrix-js-sdk/src/logger";

import { MatrixClientPeg } from "~tchap-web/src/MatrixClientPeg";
import SdkConfig from "~tchap-web/src/SdkConfig";
import { CallStore } from "~tchap-web/src/stores/CallStore";
import TchapUIFeature from "~tchap-web/src/tchap/util/TchapUIFeature";

// mirrors the websocketTimeout used by livekit-client's ConnectionCheck
const WEBSOCKET_CHECK_TIMEOUT_MS = 15_000;

// the subprotocol of the `/ws_check` endpoint
const WS_CHECK_PROTOCOL = "tchap.ws_check";

export interface ElementCallSupportState {
    ecUnblocked: boolean;
}

const stateByClient = new WeakMap<MatrixClient, Promise<ElementCallSupportState>>();

/**
 * Resolves once, until it is reset, whether Element Call can be used on this machine.
 * When there is no answer yet (RTC transports not loaded, unexpected error), Element Call
 * is blocked and nothing is cached, so the next call (e.g. after a TransportsUpdated event)
 * checks again.
 */
export function getSupportState(): Promise<ElementCallSupportState> {
    const client = MatrixClientPeg.safeGet();
    let statePromise = stateByClient.get(client);
    if (!statePromise) {
        statePromise = resolveSupportState()
            .catch((e) => {
                logger.warn("TchapElementCallSupport: check failed", e);
                return null;
            })
            .then((state) => {
                if (!state) stateByClient.delete(client);
                return state ?? { ecUnblocked: false };
            });
        stateByClient.set(client, statePromise);
    }
    return statePromise;
}

/** Forgets the result, so the next call checks again. */
export function resetSupportState(): void {
    stateByClient.delete(MatrixClientPeg.safeGet());
}

/**
 * Whether the websocket check applies to the current homeserver: it is listed in the
 * `feature_ec_websocket_check` tchap feature.
 */
export function isWebsocketCheckEnabled(): boolean {
    return TchapUIFeature.isFeatureActiveForHomeserver("feature_ec_websocket_check");
}

/**
 * The base URL of the configured LiveKit JWT service, if any. It is not the SFU itself.
 */
export function getLivekitServiceUrl(): string | undefined {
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
 * The URL of the websocket check: `tchap_ec_websocket_check_url` if set, otherwise the `/ws_check`
 * endpoint of the LiveKit JWT service, if any.
 */
export function getWebsocketCheckUrl(): string | undefined {
    const configuredUrl = SdkConfig.get("tchap_ec_websocket_check_url");
    if (configuredUrl) return configuredUrl;
    const livekitServiceUrl = getLivekitServiceUrl();
    return livekitServiceUrl && `${livekitServiceUrl.replace(/\/$/, "")}/ws_check`;
}

/**
 * Opens a WebSocket to the websocket check URL and waits for its "ok":
 * Any other answer is a failure, as it may not come from the service.
 */
export async function checkWebsocket(checkUrl: string): Promise<boolean> {
    const client = MatrixClientPeg.safeGet();
    const { access_token, matrix_server_name } = await client.getOpenIdToken();
    const params = new URLSearchParams({ matrix_server_name, claimed_user_id: client.getSafeUserId() });

    return new Promise((resolve) => {
        // the access token goes as a subprotocol, to keep it out of logged URLs
        const ws = new WebSocket(`${checkUrl.replace(/^http/, "ws")}?${params}`, [WS_CHECK_PROTOCOL, access_token]);
        const finish = (ok: boolean): void => {
            clearTimeout(timeout);
            ws.onmessage = null;
            ws.onerror = null;
            ws.onclose = null;
            ws.close();
            resolve(ok);
        };
        const timeout = setTimeout(() => finish(false), WEBSOCKET_CHECK_TIMEOUT_MS);
        ws.onmessage = ({ data }) => finish(data === "ok");
        ws.onerror = () => finish(false);
        ws.onclose = () => finish(false);
    });
}

/** The support state, or null when there is no answer yet. */
async function resolveSupportState(): Promise<ElementCallSupportState | null> {
    if (!isWebsocketCheckEnabled()) return { ecUnblocked: true };
    logger.warn('isWebsocketCheckEnabled: true');

    const checkUrl = getWebsocketCheckUrl();
    if (!checkUrl) {
        // the transports may not be loaded yet
        logger.warn("TchapElementCallSupport: no websocket check url configured yet");
        return null;
    }
    // a second attempt covers Firefox behind some proxies, where the first websocket fails
    // (Visio works around it the same way)
    const websocketCheckPassed = (await checkWebsocket(checkUrl)) || (await checkWebsocket(checkUrl));
    if (!websocketCheckPassed) logger.warn(`TchapElementCallSupport: websocket check failed for ${checkUrl}`);
    return { ecUnblocked: websocketCheckPassed };
}

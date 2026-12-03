/*
 * Tchap Element Call (LiveKit) support detection.
 *
 * On homeservers listed in the `feature_ec_websocket_check` tchap feature, Element Call
 * is only usable if the network lets WebSockets through, which is checked against the
 * `/ws_check` endpoint of the LiveKit JWT service.
 * The result is kept in memory: it is checked again when the app is reloaded or reconnected.
 */

import { type MatrixClient } from "matrix-js-sdk/src/matrix";
import { logger } from "matrix-js-sdk/src/logger";

import { MatrixClientPeg } from "~tchap-web/src/MatrixClientPeg";
import { CallStore } from "~tchap-web/src/stores/CallStore";
import TchapUIFeature from "~tchap-web/src/tchap/util/TchapUIFeature";

// mirrors the websocketTimeout used by livekit-client's ConnectionCheck
const WEBSOCKET_CHECK_TIMEOUT_MS = 15_000;

// the subprotocol of the `/ws_check` endpoint
const WS_CHECK_PROTOCOL = "tchap.ws_check";

export type WebsocketCheckResult = "ok" | "failed" | "timeout";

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
 * Opens a WebSocket to the `/ws_check` endpoint of the LiveKit JWT service and waits for its "ok":
 * Any other answer is a failure, as it may not come from the service.
 */
export async function checkWebsocket(livekitServiceUrl: string): Promise<WebsocketCheckResult> {
    const serviceUrl = livekitServiceUrl.replace(/^http/, "ws").replace(/\/$/, "");
    const client = MatrixClientPeg.safeGet();
    const { access_token, matrix_server_name } = await client.getOpenIdToken();
    const params = new URLSearchParams({ matrix_server_name, claimed_user_id: client.getSafeUserId() });

    return new Promise((resolve) => {
        // the access token goes as a subprotocol, to keep it out of logged URLs
        const ws = new WebSocket(`${serviceUrl}/ws_check?${params}`, [WS_CHECK_PROTOCOL, access_token]);
        const finish = (result: WebsocketCheckResult): void => {
            clearTimeout(timeout);
            ws.onmessage = null;
            ws.onerror = null;
            ws.onclose = null;
            ws.close();
            resolve(result);
        };
        const timeout = setTimeout(() => finish("timeout"), WEBSOCKET_CHECK_TIMEOUT_MS);
        ws.onmessage = ({ data }) => finish(data === "ok" ? "ok" : "failed");
        ws.onerror = () => finish("failed");
        ws.onclose = () => finish("failed");
    });
}

/** The support state, or null when there is no answer yet. */
async function resolveSupportState(): Promise<ElementCallSupportState | null> {
    if (!isWebsocketCheckEnabled()) return { ecUnblocked: true };
    logger.warn('isWebsocketCheckEnabled: true');

    const livekitServiceUrl = getLivekitServiceUrl();
    if (!livekitServiceUrl) {
        // the transports may not be loaded yet
        logger.warn("TchapElementCallSupport: no LiveKit service url configured yet");
        return null;
    }
    let result = await checkWebsocket(livekitServiceUrl);
    if (result === "failed") {
        // a second attempt covers Firefox behind some proxies, where the first websocket fails
        // (Visio works around it the same way)
        result = await checkWebsocket(livekitServiceUrl);
    }
    if (result !== "ok") {
        logger.warn(`TchapElementCallSupport: websocket check ${result} for ${livekitServiceUrl}`);
    }
    return { ecUnblocked: result === "ok" };
}

// @vitest-environment happy-dom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import * as TchapElementCallSupport from "./TchapElementCallSupport";
import { stubClient } from "test-utils";
import { MatrixClientPeg } from "~tchap-web/src/MatrixClientPeg";
import SdkConfig from "~tchap-web/src/SdkConfig";
import { CallStore } from "~tchap-web/src/stores/CallStore";
import TchapUIFeature from "~tchap-web/src/tchap/util/TchapUIFeature";

const SERVICE_URL = "https://lk-jwt.example.org";
const CHECK_URL = `${SERVICE_URL}/ws_check`;
const OPENID_TOKEN = {
    access_token: "openid-token",
    token_type: "Bearer",
    matrix_server_name: "example.org",
    expires_in: 3600,
};

/**
 * Minimal controllable WebSocket double.
 */
class FakeWebSocket {
    public static instances: FakeWebSocket[] = [];
    public url: string;
    public protocols: string[];
    public onmessage: ((event: { data: string }) => void) | null = null;
    public onerror: (() => void) | null = null;
    public onclose: (() => void) | null = null;
    public closed = false;

    public constructor(url: string, protocols: string[]) {
        this.url = url;
        this.protocols = protocols;
        FakeWebSocket.instances.push(this);
    }

    public close(): void {
        this.closed = true;
    }
}

/** Enables the websocket check on the current homeserver. */
const enableCheck = (): void => {
    vi.spyOn(TchapUIFeature, "isFeatureActiveForHomeserver").mockImplementation(
        (feature) => feature === "feature_ec_websocket_check",
    );
};

async function receiveMessage(data = "ok"): Promise<void> {
    await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
    FakeWebSocket.instances[0].onmessage?.({ data });
}

describe("TchapElementCallSupport", () => {
    beforeEach(() => {
        stubClient();
        vi.mocked(MatrixClientPeg.safeGet().getOpenIdToken).mockResolvedValue(OPENID_TOKEN);
        vi.spyOn(CallStore.instance, "getConfiguredRTCTransports").mockReturnValue([
            { type: "livekit", livekit_service_url: SERVICE_URL },
        ]);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.resetAllMocks();
        FakeWebSocket.instances = [];
    });

    describe("getLivekitServiceUrl", () => {
        it("prefers the livekit_service_url of the transport", () => {
            vi.mocked(CallStore.instance.getConfiguredRTCTransports).mockReturnValue([
                { type: "livekit", url: "wss://sfu.example.org", livekit_service_url: SERVICE_URL },
            ]);
            expect(TchapElementCallSupport.getLivekitServiceUrl()).toEqual(SERVICE_URL);
        });

        it("derives an http url from a transport with only a websocket url", () => {
            vi.mocked(CallStore.instance.getConfiguredRTCTransports).mockReturnValue([
                { type: "livekit", url: "wss://sfu.example.org" },
            ]);
            expect(TchapElementCallSupport.getLivekitServiceUrl()).toEqual("https://sfu.example.org");
        });

        it("returns undefined without a livekit transport", () => {
            vi.mocked(CallStore.instance.getConfiguredRTCTransports).mockReturnValue([{ type: "other" }]);
            expect(TchapElementCallSupport.getLivekitServiceUrl()).toBeUndefined();
        });
    });

    describe("getWebsocketCheckUrl", () => {
        it("is the /ws_check endpoint of the livekit service, keeping its path", () => {
            vi.mocked(CallStore.instance.getConfiguredRTCTransports).mockReturnValue([
                { type: "livekit", livekit_service_url: "https://rtc.example.org/livekit/jwt/" },
            ]);
            expect(TchapElementCallSupport.getWebsocketCheckUrl()).toEqual(
                "https://rtc.example.org/livekit/jwt/ws_check",
            );
        });

        it("returns undefined without a livekit transport", () => {
            vi.mocked(CallStore.instance.getConfiguredRTCTransports).mockReturnValue([]);
            expect(TchapElementCallSupport.getWebsocketCheckUrl()).toBeUndefined();
        });
    });

    describe("checkWebsocket", () => {
        beforeEach(() => {
            vi.stubGlobal("WebSocket", FakeWebSocket);
        });

        it("sends the openid token and is ok once the endpoint has answered ok", async () => {
            const promise = TchapElementCallSupport.checkWebsocket(CHECK_URL);
            await receiveMessage();

            await expect(promise).resolves.toBe(true);
            const url = new URL(FakeWebSocket.instances[0].url);
            expect(url.origin + url.pathname).toEqual("wss://lk-jwt.example.org/ws_check");
            expect(Object.fromEntries(url.searchParams)).toEqual({
                matrix_server_name: "example.org",
                claimed_user_id: "@userId:matrix.org",
            });
            expect(FakeWebSocket.instances[0].protocols).toEqual(["tchap.ws_check", "openid-token"]);
            expect(FakeWebSocket.instances[0].closed).toBe(true);
        });

        it.each(["onerror", "onclose"] as const)("fails on %s", async (event) => {
            const promise = TchapElementCallSupport.checkWebsocket(CHECK_URL);
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
            FakeWebSocket.instances[0][event]?.();

            await expect(promise).resolves.toBe(false);
        });

        it.each(["unauthorized", "<html>blocked</html>", ""])("fails on any other answer: %j", async (answer) => {
            const promise = TchapElementCallSupport.checkWebsocket(CHECK_URL);
            await receiveMessage(answer);

            await expect(promise).resolves.toBe(false);
        });

        it("fails when no answer is received in time", async () => {
            vi.useFakeTimers();

            try {
                const promise = TchapElementCallSupport.checkWebsocket(CHECK_URL);
                await vi.advanceTimersByTimeAsync(15_000);

                await expect(promise).resolves.toBe(false);
                expect(FakeWebSocket.instances[0].closed).toBe(true);
            } finally {
                vi.useRealTimers();
            }
        });
    });

    describe("isWebsocketCheckEnabled", () => {
        it("is true where the feature_ec_websocket_check feature is active", () => {
            enableCheck();
            expect(TchapElementCallSupport.isWebsocketCheckEnabled()).toBe(true);
        });

        it("is false elsewhere", () => {
            vi.spyOn(TchapUIFeature, "isFeatureActiveForHomeserver").mockReturnValue(false);
            expect(TchapElementCallSupport.isWebsocketCheckEnabled()).toBe(false);
        });
    });

    describe("getSupportState", () => {
        beforeEach(() => {
            vi.stubGlobal("WebSocket", FakeWebSocket);
        });

        it("allows element call without checking where the check is disabled", async () => {
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: true });
            expect(FakeWebSocket.instances).toHaveLength(0);
        });

        it("allows element call when the websocket works, and checks only once", async () => {
            enableCheck();

            const promise = TchapElementCallSupport.getSupportState();
            await receiveMessage();

            await expect(promise).resolves.toEqual({ ecUnblocked: true });
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: true });
            expect(FakeWebSocket.instances).toHaveLength(1);
        });

        it("blocks element call when the websocket fails twice", async () => {
            enableCheck();

            const promise = TchapElementCallSupport.getSupportState();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
            FakeWebSocket.instances[0].onerror?.();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(2));
            FakeWebSocket.instances[1].onerror?.();

            await expect(promise).resolves.toEqual({ ecUnblocked: false });
        });

        it("allows element call when only the second websocket works", async () => {
            enableCheck();

            const promise = TchapElementCallSupport.getSupportState();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
            FakeWebSocket.instances[0].onerror?.();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(2));
            FakeWebSocket.instances[1].onmessage?.({ data: "ok" });

            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("does not reject nor cache an unexpected error, and checks again on the next call", async () => {
            enableCheck();
            vi.stubGlobal(
                "WebSocket",
                vi.fn(function () {
                    throw new SyntaxError("invalid url");
                }),
            );
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });

            vi.stubGlobal("WebSocket", FakeWebSocket);
            const promise = TchapElementCallSupport.getSupportState();
            await receiveMessage();
            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("blocks element call, without caching it, when there is no openid token", async () => {
            enableCheck();
            vi.mocked(MatrixClientPeg.safeGet().getOpenIdToken).mockRejectedValueOnce(new Error("homeserver down"));
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });

            const promise = TchapElementCallSupport.getSupportState();
            await receiveMessage();
            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("checks again after a reset", async () => {
            enableCheck();
            const promise = TchapElementCallSupport.getSupportState();
            await receiveMessage();
            await promise;

            TchapElementCallSupport.resetSupportState();
            void TchapElementCallSupport.getSupportState();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(2));
        });

        it("checks again when the livekit service appears after the first attempt", async () => {
            enableCheck();
            const transportsSpy = vi.mocked(CallStore.instance.getConfiguredRTCTransports);
            transportsSpy.mockReturnValue([]);

            // transports not loaded yet: blocked, but not cached
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });
            expect(FakeWebSocket.instances).toHaveLength(0);

            transportsSpy.mockReturnValue([{ type: "livekit", livekit_service_url: SERVICE_URL }]);
            const promise = TchapElementCallSupport.getSupportState();
            await receiveMessage();
            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("checks the url set in tchap_ec_websocket_check_url, as is, instead of the livekit one", async () => {
            enableCheck();
            SdkConfig.put({ ...SdkConfig.get(), tchap_ec_websocket_check_url: "https://ws-check.example.org/custom" });

            try {
                const promise = TchapElementCallSupport.getSupportState();
                await receiveMessage();
                await expect(promise).resolves.toEqual({ ecUnblocked: true });
                expect(FakeWebSocket.instances[0].url).toMatch(/^wss:\/\/ws-check\.example\.org\/custom\?/);
            } finally {
                SdkConfig.reset();
            }
        });
    });
});

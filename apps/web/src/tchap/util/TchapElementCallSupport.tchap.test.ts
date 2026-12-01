// @vitest-environment happy-dom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { type MatrixClient, type Room } from "matrix-js-sdk/src/matrix";

import * as TchapElementCallSupport from "./TchapElementCallSupport";
import { mkStubRoom, stubClient } from "test-utils";
import { MatrixClientPeg } from "~tchap-web/src/MatrixClientPeg";
import { CallStore } from "~tchap-web/src/stores/CallStore";
import TchapUIFeature from "~tchap-web/src/tchap/util/TchapUIFeature";

const DOMAIN = "dev02.tchap.incubateur.net";
const STORAGE_KEY = `tchap:ec_supported:${DOMAIN}`;
const SERVICE_URL = "https://lk-jwt.example.org";
const SFU_CONFIG = { url: "wss://sfu.example.org/ws", jwt: "jwt-token" };

/**
 * Minimal controllable WebSocket double.
 */
class FakeWebSocket {
    public static instances: FakeWebSocket[] = [];
    public url: string;
    public onopen: (() => void) | null = null;
    public onerror: (() => void) | null = null;
    public onclose: (() => void) | null = null;
    public closed = false;

    public constructor(url: string) {
        this.url = url;
        FakeWebSocket.instances.push(this);
    }

    public close(): void {
        this.closed = true;
    }
}

const jsonResponse = (body: object, ok = true): Response =>
    ({ ok, status: ok ? 200 : 500, json: async () => body }) as unknown as Response;

const stubOpenIdToken = (client: MatrixClient): void => {
    vi.mocked(client.getOpenIdToken).mockResolvedValue({
        access_token: "openid-token",
        token_type: "Bearer",
        matrix_server_name: "example.org",
        expires_in: 3600,
    });
};

/** The value persisted by the class for a result. */
const persisted = (result: "true" | "blocked", checkedAt = Date.now()): string =>
    JSON.stringify({ result, checkedAt });

/** Enables the websocket check on the current homeserver. */
const enableCheck = (): void => {
    vi.spyOn(TchapUIFeature, "isFeatureActiveForHomeserver").mockImplementation(
        (feature) => feature === "feature_ec_websocket_check",
    );
};

async function openConnection(): Promise<void> {
    await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
    FakeWebSocket.instances[0].onopen?.();
}

describe("TchapElementCallSupport", () => {
    let client: MatrixClient;

    beforeEach(() => {
        stubClient();
        client = MatrixClientPeg.safeGet();
        vi.mocked(client.getRooms).mockReturnValue([
            mkStubRoom("!room:example.org", "!room:example.org", client) as unknown as Room,
        ]);
        vi.spyOn(CallStore.instance, "getConfiguredRTCTransports").mockReturnValue([
            { type: "livekit", livekit_service_url: SERVICE_URL },
        ]);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.resetAllMocks();
        window.localStorage.clear();
        FakeWebSocket.instances = [];
        TchapElementCallSupport.clearCache();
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

    describe("checkWebsocket", () => {
        beforeEach(() => {
            vi.stubGlobal("WebSocket", FakeWebSocket);
            stubOpenIdToken(client);
        });

        it("opens a websocket on the sfu with the jwt from the matrix 2.0 endpoint", async () => {
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);

            const promise = TchapElementCallSupport.checkWebsocket(SERVICE_URL);
            await openConnection();

            await expect(promise).resolves.toEqual({ ok: true });
            expect(FakeWebSocket.instances[0].url).toEqual(
                "wss://sfu.example.org/ws/rtc?access_token=jwt-token&auto_subscribe=1&sdk=js",
            );
            expect(FakeWebSocket.instances[0].closed).toBe(true);
            expect(vi.mocked(fetchMock).mock.calls[0][0]).toEqual(`${SERVICE_URL}/get_token`);
            // a joined room, with a dedicated slot so that a real call is never joined
            const body = JSON.parse(vi.mocked(fetchMock).mock.calls[0][1].body);
            expect(body.room_id).toEqual("!room:example.org");
            expect(body.slot_id).toEqual("m.call#connection-test");
        });

        it("uses a made-up room on the matrix 2.0 endpoint when the user has joined no room", async () => {
            vi.mocked(client.getRooms).mockReturnValue([]);
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);

            const promise = TchapElementCallSupport.checkWebsocket(SERVICE_URL);
            await openConnection();

            await expect(promise).resolves.toEqual({ ok: true });
            const body = JSON.parse(vi.mocked(fetchMock).mock.calls[0][1].body);
            expect(body.room_id).toMatch(/^!tchap-connection-test-\w+:/);
        });

        it("falls back to the legacy endpoint when the matrix 2.0 endpoint fails", async () => {
            const fetchMock = vi
                .fn()
                .mockResolvedValueOnce(jsonResponse({}, false))
                .mockResolvedValueOnce(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);

            const promise = TchapElementCallSupport.checkWebsocket(SERVICE_URL);
            await openConnection();

            await expect(promise).resolves.toEqual({ ok: true });
            expect(vi.mocked(fetchMock).mock.calls[1][0]).toEqual(`${SERVICE_URL}/sfu/get`);
            // never a real room: the legacy endpoint would join the room's ongoing call
            const body = JSON.parse(vi.mocked(fetchMock).mock.calls[1][1].body);
            expect(body.room).toMatch(/^!tchap-connection-test-\w+:/);
        });

        it("reports a network error when the jwt service is unreachable", async () => {
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({}, false)));

            await expect(TchapElementCallSupport.checkWebsocket(SERVICE_URL)).resolves.toEqual({
                ok: false,
                reason: "network-error",
            });
            expect(FakeWebSocket.instances).toHaveLength(0);
        });

        it("reports blocked when the websocket fails to open", async () => {
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));

            const promise = TchapElementCallSupport.checkWebsocket(SERVICE_URL);
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
            FakeWebSocket.instances[0].onerror?.();

            await expect(promise).resolves.toEqual({ ok: false, reason: "blocked" });
        });

        it("reports a network error when the websocket never opens", async () => {
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));
            vi.useFakeTimers();

            try {
                const promise = TchapElementCallSupport.checkWebsocket(SERVICE_URL);
                await vi.advanceTimersByTimeAsync(1);
                expect(FakeWebSocket.instances).toHaveLength(1);

                await vi.advanceTimersByTimeAsync(15_000);

                await expect(promise).resolves.toEqual({ ok: false, reason: "network-error" });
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

    describe("clearCache", () => {
        it("forgets the persisted result of the current homeserver only", () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            window.localStorage.setItem(STORAGE_KEY, persisted("blocked"));
            window.localStorage.setItem("tchap:ec_supported:other.example.org", persisted("blocked"));

            TchapElementCallSupport.clearCache();

            expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
            expect(window.localStorage.getItem("tchap:ec_supported:other.example.org")).not.toBeNull();
        });

        it("forgets the in-memory result", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            window.localStorage.setItem(STORAGE_KEY, persisted("true"));
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: true });

            TchapElementCallSupport.clearCache();
            window.localStorage.setItem(STORAGE_KEY, persisted("blocked"));

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });
        });
    });

    describe("getSupportState", () => {
        beforeEach(() => {
            vi.stubGlobal("WebSocket", FakeWebSocket);
            stubOpenIdToken(client);
        });

        it("allows element call without probing where the check is disabled", async () => {
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: true });
            expect(fetchMock).not.toHaveBeenCalled();
        });

        it("allows element call when the sfu is reachable and persists the result", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));

            const promise = TchapElementCallSupport.getSupportState();
            await openConnection();

            await expect(promise).resolves.toEqual({ ecUnblocked: true });
            expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).result).toBe("true");
        });

        it("allows element call without probing when it was persisted", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            window.localStorage.setItem(STORAGE_KEY, persisted("true"));
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: true });
            expect(fetchMock).not.toHaveBeenCalled();
        });

        it("blocks element call when the sfu is unreachable twice and persists it", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));

            const promise = TchapElementCallSupport.getSupportState();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
            FakeWebSocket.instances[0].onerror?.();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(2));
            FakeWebSocket.instances[1].onerror?.();

            await expect(promise).resolves.toEqual({ ecUnblocked: false });
            expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).result).toBe("blocked");
        });

        it("allows element call when only the second websocket opens", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));

            const promise = TchapElementCallSupport.getSupportState();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(1));
            FakeWebSocket.instances[0].onerror?.();
            await vi.waitFor(() => expect(FakeWebSocket.instances).toHaveLength(2));
            FakeWebSocket.instances[1].onopen?.();

            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("blocks element call without probing when it was persisted as blocked", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            window.localStorage.setItem(STORAGE_KEY, persisted("blocked"));
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });
            expect(fetchMock).not.toHaveBeenCalled();
        });

        it("blocks element call when the jwt service is reachable but fails", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse({}, false));
            vi.stubGlobal("fetch", fetchMock);

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });
            // network errors are transient: nothing persisted
            expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
        });

        it("keeps a persisted success for 7 days and a blocked state for 1 day", () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            const day = 24 * 60 * 60 * 1000;

            window.localStorage.setItem(STORAGE_KEY, persisted("true", Date.now() - 6 * day));
            expect(TchapElementCallSupport.isPersistedSupported()).toBe(true);
            window.localStorage.setItem(STORAGE_KEY, persisted("true", Date.now() - 7 * day - 1));
            expect(TchapElementCallSupport.isPersistedSupported()).toBe(false);

            window.localStorage.setItem(STORAGE_KEY, persisted("blocked", Date.now() - day + 60_000));
            expect(TchapElementCallSupport.isPersistedBlocked()).toBe(true);
            window.localStorage.setItem(STORAGE_KEY, persisted("blocked", Date.now() - day - 1));
            expect(TchapElementCallSupport.isPersistedBlocked()).toBe(false);
        });

        it("probes again once a persisted result has expired", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            window.localStorage.setItem(STORAGE_KEY, persisted("blocked", Date.now() - 24 * 60 * 60 * 1000 - 1));
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));

            const promise = TchapElementCallSupport.getSupportState();
            await openConnection();

            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("ignores a value persisted by the previous format", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            window.localStorage.setItem(STORAGE_KEY, "blocked");

            expect(TchapElementCallSupport.isPersistedBlocked()).toBe(false);
        });

        it("blocks element call, without rejecting, when the check throws", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ url: "not a url", jwt: "jwt" })));

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });
        });

        it("does not cache an unexpected error, and checks again on the next call", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ url: "not a url", jwt: "jwt" }));
            vi.stubGlobal("fetch", fetchMock);
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });

            fetchMock.mockResolvedValue(jsonResponse(SFU_CONFIG));
            const promise = TchapElementCallSupport.getSupportState();
            await openConnection();
            await expect(promise).resolves.toEqual({ ecUnblocked: true });
        });

        it("blocks element call when no livekit service is configured", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            const fetchMock = vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG));
            vi.stubGlobal("fetch", fetchMock);
            vi.mocked(CallStore.instance.getConfiguredRTCTransports).mockReturnValue([]);

            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });
            expect(fetchMock).not.toHaveBeenCalled();
        });

        it("re-probes when the livekit service appears after the first attempt", async () => {
            vi.mocked(client.getDomain).mockReturnValue(DOMAIN);
            enableCheck();
            vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(SFU_CONFIG)));
            const transportsSpy = vi.mocked(CallStore.instance.getConfiguredRTCTransports);
            transportsSpy.mockReturnValue([]);

            // transports not loaded yet: negative, but not cached
            await expect(TchapElementCallSupport.getSupportState()).resolves.toEqual({ ecUnblocked: false });

            transportsSpy.mockReturnValue([{ type: "livekit", livekit_service_url: SERVICE_URL }]);
            const promise = TchapElementCallSupport.getSupportState();
            await openConnection();
            await expect(promise).resolves.toEqual({ ecUnblocked: true });
            expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).result).toBe("true");
        });
    });
});

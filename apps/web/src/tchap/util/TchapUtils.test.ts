// @vitest-environment happy-dom

import { afterEach, describe, expect, it } from "vitest";

import SdkConfig from "~tchap-web/src/SdkConfig";

import TchapUtils from "./TchapUtils";

describe("TchapUtils.findHomeServerNameFromUrl", () => {
    afterEach(() => {
        SdkConfig.reset();
    });

    it("returns the configured server name for a known base url", () => {
        SdkConfig.put({
            homeserver_list: [{ base_url: "https://matrix.example.org", server_name: "example.org" }],
        });
        expect(TchapUtils.findHomeServerNameFromUrl("https://matrix.example.org")).toBe("example.org");
    });

    it("falls back to the url when the server is not in the homeserver list", () => {
        SdkConfig.put({
            homeserver_list: [{ base_url: "https://matrix.example.org", server_name: "example.org" }],
        });
        expect(TchapUtils.findHomeServerNameFromUrl("https://matrix.other.org")).toBe(
            "https://matrix.other.org",
        );
    });

    it("falls back to the url when no homeserver list is configured", () => {
        SdkConfig.reset();
        expect(TchapUtils.findHomeServerNameFromUrl("https://matrix.localhost:8008")).toBe(
            "https://matrix.localhost:8008",
        );
    });
});

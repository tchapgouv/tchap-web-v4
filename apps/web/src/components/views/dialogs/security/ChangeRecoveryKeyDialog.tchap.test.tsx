// @vitest-environment happy-dom

import React from "react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { screen, waitFor } from "test-utils-rtl";
import userEvent from "@testing-library/user-event";
import { type MatrixClient } from "matrix-js-sdk/src/matrix";
import { stubClient } from "test-utils";

import Modal from "../../../../Modal";
import MatrixClientContext from "../../../../contexts/MatrixClientContext";
import { DeviceListener } from "../../../../device-listener";
import { ChangeRecoveryKeyDialog } from "./ChangeRecoveryKeyDialog";

// :TCHAP: recovery-code-flow-improve
// The dialog is opened through the real modal manager, which only keeps the top modal mounted.
// Any modal opened on top of it while the key is saved would reset the flow when it closes.
describe("<ChangeRecoveryKeyDialog /> opened as a modal (Tchap)", () => {
    let client: MatrixClient;

    beforeEach(() => {
        client = stubClient();
        vi.spyOn(DeviceListener.sharedInstance(), "keyStorageOutOfSyncNeedsBackupReset").mockResolvedValue(false);
    });

    afterEach(() => {
        Modal.forceCloseAllModals();
        vi.restoreAllMocks();
    });

    it("reaches the confirmation screen after the key is confirmed, then closes", async () => {
        const onFinished = vi.fn();
        const DialogWithClient = (props: { onFinished: (keyChanged?: boolean) => void }): React.JSX.Element => (
            <MatrixClientContext.Provider value={client}>
                <ChangeRecoveryKeyDialog userHasRecoveryKey={false} onFinished={props.onFinished} />
            </MatrixClientContext.Provider>
        );
        const { finished } = Modal.createDialog(DialogWithClient);
        void finished.then(([keyChanged]) => onFinished(keyChanged));

        const user = userEvent.setup();
        await waitFor(() => user.click(screen.getByRole("button", { name: "action" })));
        await waitFor(() => expect(screen.getByText("Enter your recovery key to confirm")).toBeInTheDocument());
        await userEvent.type(screen.getByTitle("Enter recovery key"), "encoded private key");
        await user.click(screen.getByRole("button", { name: "Finish set up" }));

        await waitFor(() => expect(screen.getByText("Your backup is now fully set up")).toBeInTheDocument());
        await user.click(screen.getByRole("button", { name: "Done" }));

        await waitFor(() => expect(onFinished).toHaveBeenCalledWith(true));
        expect(Modal.hasDialogs()).toBe(false);
    });
});
// end :TCHAP:

import { useState } from "react";
import { ClientEvent, SyncState } from "matrix-js-sdk/src/matrix";

import { useMatrixClientContext } from "../contexts/MatrixClientContext";
import { CallStore, CallStoreEvent } from "../stores/CallStore";
import { useEventEmitter, useEventEmitterState } from "./useEventEmitter";
import { useAsyncMemo } from "./useAsyncMemo";
import * as TchapElementCallSupport from "~tchap-web/src/tchap/util/TchapElementCallSupport";
import { type ElementCallSupportState } from "~tchap-web/src/tchap/util/TchapElementCallSupport";

/**
 * Whether Element Call (LiveKit) can be used on this machine.
 * Where the websocket check applies, Element Call is blocked until the check has succeeded.
 */
export function useElementCallSupport(): ElementCallSupportState {
    // re-run the check when the RTC transports arrive (they may not be loaded on first render)
    const transports = useEventEmitterState(CallStore.instance, CallStoreEvent.TransportsUpdated, () =>
        CallStore.instance.getConfiguredRTCTransports(),
    );
    // and when the sync is back after a disconnection, as the network may have changed
    const [reconnectedAt, setReconnectedAt] = useState<number>();
    useEventEmitter(useMatrixClientContext(), ClientEvent.Sync, (state: SyncState, prevState: SyncState) => {
        const wasDisconnected = [SyncState.Reconnecting, SyncState.Error, SyncState.Catchup].includes(prevState);
        if (state === SyncState.Syncing && wasDisconnected) {
            TchapElementCallSupport.resetSupportState();
            setReconnectedAt(Date.now());
        }
    });
    return useAsyncMemo(() => TchapElementCallSupport.getSupportState(), [transports, reconnectedAt], {
        ecUnblocked: !TchapElementCallSupport.isWebsocketCheckEnabled(),
    });
}

import { CallStore, CallStoreEvent } from "../stores/CallStore";
import { useEventEmitterState } from "./useEventEmitter";
import { useAsyncMemo } from "./useAsyncMemo";
import * as TchapElementCallSupport from "~tchap-web/src/tchap/util/TchapElementCallSupport";
import { type ElementCallSupportState } from "~tchap-web/src/tchap/util/TchapElementCallSupport";

/**
 * Whether Element Call (LiveKit) can be used on this machine.
 * Where the websocket check applies, its result is cached (see TchapElementCallSupport).
 * The initial state shows the buttons unless the cache says the machine is blocked.
 */
export function useElementCallSupport(): ElementCallSupportState {
    // re-run the check when the RTC transports arrive (they may not be loaded on first render)
    const transports = useEventEmitterState(CallStore.instance, CallStoreEvent.TransportsUpdated, () =>
        CallStore.instance.getConfiguredRTCTransports(),
    );
    return useAsyncMemo(() => TchapElementCallSupport.getSupportState(), [transports], {
        ecUnblocked: !TchapElementCallSupport.isPersistedBlocked(),
    });
}

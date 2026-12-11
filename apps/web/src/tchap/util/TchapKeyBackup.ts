/*
Copyright 2026 DINUM

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import { type MatrixClient } from "matrix-js-sdk/src/matrix";
import { type CryptoApi } from "matrix-js-sdk/src/crypto-api";
import { logger } from "matrix-js-sdk/src/logger";

import {
    ACCOUNT_DATA_KEY_M_KEY_BACKUP,
    ACCOUNT_DATA_KEY_M_KEY_BACKUP_DISABLED_UNSTABLE,
} from "~tchap-web/src/device-listener";
import { resetKeyBackupAndWait } from "~tchap-web/src/utils/crypto/resetKeyBackup";

/**
 * Turn key backup ("key storage") on, the same way as the toggle of the Encrypted messages settings
 * (`useKeyStoragePanelViewModel`): reuse the server backup if this device can use it, otherwise create
 * a new one, then record on the account that the user wants backup.
 *
 * The caller must pause the device listener while this runs.
 *
 * TODO: to propose to Element. Their logout dialog shortcut (element-hq/element-web#33426, #35401)
 * skips the settings rule that recovery needs key storage.
 * Element's own fix would rather share this with `useKeyStoragePanelViewModel` than copy it.
 */
export async function enableKeyBackup(matrixClient: MatrixClient, crypto: CryptoApi): Promise<void> {
    const childLogger = logger.getChild("[tchap enable key storage]");
    const currentKeyBackup = await crypto.checkKeyBackupAndEnable();
    if (currentKeyBackup?.trustInfo.trusted || currentKeyBackup?.trustInfo.matchesDecryptionKey) {
        childLogger.info(`Reusing existing key backup, version ${currentKeyBackup.backupInfo.version}`);
    } else {
        childLogger.info("No usable key backup, creating a new one");
        await resetKeyBackupAndWait(crypto);
    }

    await matrixClient.setAccountData(ACCOUNT_DATA_KEY_M_KEY_BACKUP, { enabled: true });
    await matrixClient.setAccountData(ACCOUNT_DATA_KEY_M_KEY_BACKUP_DISABLED_UNSTABLE, { disabled: false });
}

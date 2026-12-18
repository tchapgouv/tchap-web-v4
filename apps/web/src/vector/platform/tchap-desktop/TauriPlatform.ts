import { listen } from '@tauri-apps/api/event';
import { getVersion } from '@tauri-apps/api/app';
import { getCurrentWindow, UserAttentionType } from '@tauri-apps/api/window';
import { logger } from 'matrix-js-sdk/src/logger';
import { check, type Update } from '@tauri-apps/plugin-updater';
import { relaunch } from '@tauri-apps/plugin-process';
import { openUrl } from '@tauri-apps/plugin-opener';
import { onOpenUrl } from '@tauri-apps/plugin-deep-link';
import { attachLogger, LogLevel } from '@tauri-apps/plugin-log';
import { secureRandomString } from 'matrix-js-sdk/src/randomstring';
import { MatrixEventEvent, type MatrixEvent, type Room, type MatrixClient, type SSOAction, type OAuthRegistrationRequest } from 'matrix-js-sdk/src/matrix';
import {
    cancel,
    isPermissionGranted,
    onAction as onNotificationAction,
    requestPermission,
    sendNotification,
    type ActionPerformed,
} from '@tauri-apps/plugin-notification';
import { encodeParams } from 'matrix-js-sdk/src/utils';
import { resolveResource } from '@tauri-apps/api/path';

import BasePlatform, { SSO_HOMESERVER_URL_KEY, SSO_ID_SERVER_URL_KEY, SSO_IDP_ID_KEY, UpdateCheckStatus, type UpdateStatus } from "../../../BasePlatform";
import dis from "../../../dispatcher/dispatcher";
import SdkConfig from "../../../SdkConfig";
import { type ActionPayload } from "../../../dispatcher/payloads";
// import { TauriSeshatIndexManager as SeshatIndexManager } from "./TauriSeshatIndexManager";
import { TauriIPCManager as IPCManager } from "./TauriIPCManager";
import { _t } from "../../../languageHandler";
import { TauriSeshatIndexManager } from './TauriSeshatIndexManager';
import { TauriSecureStorage } from './TauriSecureStorage';
import type BaseEventIndexManager from '~tchap-web/src/indexing/BaseEventIndexManager';
import { parseAppUrl } from '../../url_utils';

import Modal from '~tchap-web/src/Modal';
import Spinner from '~tchap-web/src/components/views/elements/Spinner';
import { hideToast as hideUpdateToast, showToast as showUpdateToast} from '~tchap-web/src/toasts/UpdateToast';
import { type CheckUpdatesPayload } from '~tchap-web/src/dispatcher/payloads/CheckUpdatesPayload';
import { Action } from '~tchap-web/src/dispatcher/actions';
import { type ViewRoomPayload } from '~tchap-web/src/dispatcher/payloads/ViewRoomPayload';

// const SSO_ID_KEY = "tchap-desktop-ssoid";
const POKE_RATE_MS = 10 * 60 * 1000; // Check every 10min for a new update
const UPDATE_DEFER_KEY = "mx_defer_update";

function onAction(payload: ActionPayload): void {
    // Whitelist payload actions, no point sending most across
    if (["call_state"].includes(payload.action)) {
        window.__TAURI__.core.invoke("app_onAction", payload);
    }
}

function platformFriendlyName(): string {
    // used to use window.process but the same info is available here
    if (navigator.userAgent.includes("Macintosh")) {
        return "macOS";
    } else if (navigator.userAgent.includes("FreeBSD")) {
        return "FreeBSD";
    } else if (navigator.userAgent.includes("OpenBSD")) {
        return "OpenBSD";
    } else if (navigator.userAgent.includes("SunOS")) {
        return "SunOS";
    } else if (navigator.userAgent.includes("Windows")) {
        return "Windows";
    } else if (navigator.userAgent.includes("Linux")) {
        return "Linux";
    } else {
        return "Unknown";
    }
}

export default class TauriPlatform extends BasePlatform {
    private readonly ipc = new IPCManager();
    private readonly eventIndexManager: BaseEventIndexManager = new TauriSeshatIndexManager(this);
    protected tauriSecureStorage: TauriSecureStorage;

    // this is the opaque token we pass to the HS which when we get it in our callback we can resolve to a profile
    private readonly ssoID: string = secureRandomString(32);
    // incremented per sent notification; the plugin references notifications by this id, e.g. to cancel them
    private notificationIdCounter = 0;
    public constructor() {
        super();

        if (!window.__TAURI__) {
            throw new Error("Cannot instantiate TauriPlatform, window.__TAURI__ is not set");
        }

        dis.register(onAction);

        this.forwardTauriLogs();

        this.ipc.call("welcome");

        this.checkDeepLinkOpen();

        this.onDownloadFinish();

        this.registerOnNotificationAction();
    }

    private registerOnNotificationAction(): void {
        // on desktop, clicks are only reported for notifications sent while a listener exists,
        // so this must be registered at startup, before any sendNotification call
        onNotificationAction((action: ActionPerformed) => {
            logger.info("[Tauri] in onNotificationAction", action);
            // "tap" is a click on the notification itself, as opposed to one of its action buttons
            if (action.actionId !== "tap") return;
            const { roomId, eventId } = action.notification?.extra ?? {};
            
            if (typeof roomId !== "string") return;

            dis.dispatch<ViewRoomPayload>({
                action: Action.ViewRoom,
                room_id: roomId,
                metricsTrigger: "Notification",
                ...(typeof eventId === "string" ? { event_id: eventId } : {}),
            });
            getCurrentWindow().show();
            getCurrentWindow().setFocus();
        }).catch((e) => logger.warn("[Tauri] Cannot listen to notification actions", e));
    }

    // Tauri logs -> console, recorded by rageshake
    private forwardTauriLogs(): void {
        attachLogger(({ level, message }) => {
            const line = `[Tauri] ${message}`;
            if (level === LogLevel.Error) logger.error(line);
            else if (level === LogLevel.Warn) logger.warn(line);
            else if (level === LogLevel.Info) logger.info(line);
            else logger.debug(line);
        })
            // Not beforeunload: it can be cancelled
            .then((detach) => window.addEventListener("pagehide", detach, { once: true }))
            .catch((e) => logger.warn("[Tauri] Cannot forward Tauri logs", e));
    }

    public onDownloadFinish(): void {
        listen("download-finished", (event) => {
            const path = event.payload as string;
            // Extract filename from path (works for Windows, Linux, macOS)
            const filename = path.split(/[/\\]/).pop() || path;
            // Open the confirmation modal directly from tauri
            this.ipc.call("user_download_action", { filename });
        });
    }

    public async checkDeepLinkOpen(): Promise<void> {
        await onOpenUrl((urls) => {
            logger.info('*** [Tauri] deep link:', urls)
            if (urls[0]) {
                const url = new URL(urls[0]);
                // When coming back from UIA reset cross signing action
                if (url.href.includes("reset-cross-signing.success")) {
                    window.postMessage("authDone", "*");
                    return;
                }

                const parsedParams = parseAppUrl(url);

                // callback return from sso connexion
                if (parsedParams.params.legacy_sso) window.location.replace(`/?loginToken=${parsedParams.params.legacy_sso.loginToken}`);
                // note : removing the no_universal_links in this case, freeze the app.
                if (parsedParams.params.oauth2) window.location.replace(`/?no_universal_links=true#state=${parsedParams.params.oauth2.state}&code=${parsedParams.params.oauth2.code}&`)
            }
        });
    }

    public pollForUpdate = (
        showUpdate: (currentVersion: string, mostRecentVersion: string) => void,
        showNoUpdate?: () => void,
    ): Promise<UpdateStatus> => {
        logger.info("[PollForUpdate] checking an update");
        return check().then(
            (update: Update | null) => {
                if(update) {
                logger.info("[PollForUpdate] Update found", update);
                    const mostRecentVersion = update.version;
                    if (this.shouldShowUpdate(mostRecentVersion)) {
                        logger.info("Update available to " + mostRecentVersion + ", will notify user");
                        showUpdate(update.currentVersion, mostRecentVersion);
                    } else {
                        logger.info("Update available to " + mostRecentVersion + " but won't be shown");
                    }
                    return { status: UpdateCheckStatus.Ready };
                } else {
                    logger.info("No update available");
                    showNoUpdate?.();
                }

                return { status: UpdateCheckStatus.NotAvailable };
            },
            (err) => {
                logger.error("Failed to poll for update", err);
                return {
                    status: UpdateCheckStatus.Error,
                    detail: err.message || (err.status ? err.status.toString() : "Unknown Error"),
                };
            },
        );
    }

    public startUpdater(): void {
        setInterval(() => this.pollForUpdate(showUpdateToast, hideUpdateToast), POKE_RATE_MS);
    }

    public installUpdate(): void {
            check().then((update: Update | null) => {
                if (update) {
                    logger.info(
                        `found update ${update.version} from ${update.date} with notes ${update.body}`
                    );
                    let downloaded = 0;
                    let contentLength = 0;
                    // Display loading view during the download
                    dis.fire(Action.LoadingUpdate);
                    // alternatively we could also call update.download() and update.install() separately
                    update.downloadAndInstall((event) => {
                        switch (event.event) {
                            case 'Started':
                                contentLength = event.data.contentLength ?? 0;
                                logger.info(`started downloading desktop update${contentLength} bytes`);
                                break;
                            case 'Progress':
                                downloaded += event.data.chunkLength;
                                logger.info(`downloaded ${downloaded} from ${contentLength}`);
                                break;
                            case 'Finished':
                                logger.info('download tauri update finished');
                                break;
                        }
                    }).then(() => {
                        logger.info('Desktop update installed');
                        relaunch();
                    }).catch(() => {
                        logger.info('Error downloadAndInstall: Desktop update in installUpdate');
                    });
                }
            }).catch((e) => {
                logger.error('Error checking for updates', e);
            })
    }


    // Used by manual update check on the user settings
    public startUpdateCheck(): void {
        super.startUpdateCheck();
        void this.pollForUpdate(showUpdateToast, hideUpdateToast).then((updateState) => {
            dis.dispatch<CheckUpdatesPayload>({
                action: Action.CheckUpdates,
                ...updateState,
            });
        });
    }

    // Used by manual update button in setting
    public async canSelfUpdate(): Promise<boolean> {
        const canUpdate = await this.ipc.call("can_self_update");
        return Boolean(canUpdate);
    }


    /**
     * Ignore the pending update and don't prompt about this version
     * until the 2 days at morning (8am).
     */
    public deferUpdate(newVersion: string): void {
        const date = new Date(Date.now() + 48 * 60 * 60 * 1000);
        date.setHours(8, 0, 0, 0); // set to next 48h at 8am
        localStorage.setItem(UPDATE_DEFER_KEY, JSON.stringify([newVersion, date.getTime()]));
        hideUpdateToast();
    }


    public getSecureStorageInstance(): TauriSecureStorage {
        if (!this.tauriSecureStorage) {
            this.tauriSecureStorage = new TauriSecureStorage(this.ipc);
            return this.tauriSecureStorage
        }
        return this.tauriSecureStorage;
    }

    public overrideBrowserShortcuts(): boolean {
        return true;
    }

    public async getPickleKey(userId: string, deviceId: string): Promise<string | null> {
        try {
            const tauriSecureStorage = this.getSecureStorageInstance();
            const key = `${userId}|${deviceId}`;
            // Read a record from store
            const value = await tauriSecureStorage?.getItem(key);
            return value;
        } catch(e) {
            logger.error("[Tauri] could not get pickle key", e);
            // if we can't connect to the password storage, assume there's no
            // pickle key
            return null;
        }
    }

    public async createPickleKey(userId: string, deviceId: string): Promise<string | null> {
        try {
            const tauriSecureStorage = this.getSecureStorageInstance();
            const key = `${userId}|${deviceId}`;
            const value = tauriSecureStorage.getRandom32BytesEncoded();
            // Insert a record to the store
            await tauriSecureStorage.createItem(key, value);
            return value;
        } catch(e) {
            logger.error("[Tauri] could not create pickle key", e);
            // if we can't connect to the password storage, assume there's no
            // pickle key
            return null;
        }
    }

    public async destroyPickleKey(userId: string, deviceId: string): Promise<void> {
        try {
            const tauriSecureStorage = this.getSecureStorageInstance();
            const key = `${userId}|${deviceId}`;
            // Remove a record from store
            await tauriSecureStorage.removeItem(key);
        } catch {}
    }

    public async clearStorage(): Promise<void> {
        try {
            await super.clearStorage();
            await this.ipc.call("clear_storage");
        } catch {}
    }

    public getEventIndexingManager(): BaseEventIndexManager | null {
        return this.eventIndexManager;
    }

    public get baseUrl(): string {
        // This configuration is element-desktop specific so the types here do not know about it
        return (SdkConfig.get() as unknown as Record<string, string>)["web_base_url"] ?? SdkConfig.get("permalink_prefix")!;
    }


    public getSSOCallbackUrl(fragmentAfterLogin: string = ""): URL {
        const url = new URL(window.location.href);
        url.hash = fragmentAfterLogin;
        return url;
    }

    /**
     * The URL to return to after a successful OIDC authentication
     */
    public getOAuthCallbackUrl(): URL {
        const url = super.getSSOCallbackUrl();
        const scheme = SdkConfig.get().tchap_desktop.deep_link_scheme;
        url.protocol = scheme;
        // Trim the double slash into a single slash to comply with https://datatracker.ietf.org/doc/html/rfc8252#section-7.1
        url.href = url.href.replace(/^https?/, scheme);
        if (url.href.startsWith(`${url.protocol}//`)) {
            url.href = url.href.replace("://", ":/");
        }
        return url;
    }

    public async getOAuthClientMetadata(): Promise<OAuthRegistrationRequest> {
        const baseMetadata = await super.getOAuthClientMetadata();
        return {
            ...baseMetadata,
            application_type: "native",
        };
    }


    public startSingleSignOn(
        mxClient: MatrixClient,
        loginType: "sso" | "cas",
        fragmentAfterLogin: string,
        idpId?: string,
        action?: SSOAction,
        loginHint?: string, // :TCHAP: sso-login-hint
    ): void {
        // persist hs url and is url for when the user is returned to the app with the login token
        localStorage.setItem(SSO_HOMESERVER_URL_KEY, mxClient.getHomeserverUrl());
        if (mxClient.getIdentityServerUrl()) {
            localStorage.setItem(SSO_ID_SERVER_URL_KEY, mxClient.getIdentityServerUrl()!);
        }
        if (idpId) {
            localStorage.setItem(SSO_IDP_ID_KEY, idpId);
        }
        const callbackUrl = this.getSSOCallbackUrl(fragmentAfterLogin);

        let ssoLoginUrl = mxClient.getSsoLoginUrl(callbackUrl.toString(), loginType, idpId, action);

        if(loginHint) {
            ssoLoginUrl = ssoLoginUrl + "&" + encodeParams({"login_hint" :loginHint});
        }

        this.openAuthorizationInBrowser(ssoLoginUrl);
    }

    // No need in tchap, only a single instance, and its breaking params parsing
    // public getOidcClientState(): string {
    //     return `:${SSO_ID_KEY}:${this.ssoID}`;
    // }

    /**
     * The URL to return to after a successful OIDC authentication
     */
    public getOidcCallbackUrl(): URL {
        const scheme = SdkConfig.get().tchap_desktop.deep_link_scheme;
        const href = window.location.href;
        const urlTchap = href.replace(/^https?/, scheme);
        const url = new URL(urlTchap);
        // The redirect URL has to exactly match that registered at the OIDC server, so
        // ensure that the fragment part of the URL is empty.
        url.hash = "";
        url.protocol = scheme;
        // Trim the double slash into a single slash to comply with https://datatracker.ietf.org/doc/html/rfc8252#section-7.1
        if (url.href.startsWith(`${url.protocol}//`)) {
            url.href = url.href.replace("://", ":/");
        }
        return url;
    }

    public async getAppVersion(): Promise<string> {
        return await getVersion();
    }

    public getHumanReadableName(): string {
        return "Tauri Platform"; // no translation required: only used for analytics
    }

    public async requestNotificationPermission(): Promise<string> {

        const permissionGranted = await isPermissionGranted();

        if (!permissionGranted) {
            const permission = await requestPermission();
            return permission;
        }

        return Promise.resolve("granted");
    }


    public getDefaultDeviceDisplayName(): string {
        const brand = SdkConfig.get().brand;
        return _t("desktop_default_device_name", {
            brand,
            platformName: platformFriendlyName(),
        });
    }

    public reload(): void {
        window.location.reload();
    }


    public async setNotificationCount(count: number): Promise<void> {

        function getCorrectBadgeImagePath(count: number): string {
            const countStr = (count > 9) ? 10 : count;
            const badgePath = `images/icon_notification_${countStr}.png`;
            return badgePath
        }

        logger.info("[Tauri plaform] set notification badge count", count);
        // From tauri doc, to remove the badge, the setbadge count needs to be undefined
        const notifCount = !count || count == 0 ? undefined : count;

        if (platformFriendlyName() == "Windows") {
            const badgeSrc = notifCount ? await resolveResource(getCorrectBadgeImagePath(count)) : undefined;
            getCurrentWindow().setOverlayIcon(badgeSrc)
        } else {
            getCurrentWindow().setBadgeCount(notifCount);
        }
        // needs to use overlay icon
        super.setNotificationCount(count);
    }

    public supportsNotifications(): boolean {
        return true;
    }

    public maySendNotifications(): boolean {
        return true;
    }

    public displayNotification(
        title: string,
        msg: string,
        avatarUrl: string,
        room: Room,
        ev?: MatrixEvent,
    ): Notification | null {
        // GNOME notification spec parses HTML tags for styling...
        // Electron Docs state all supported linux notification systems follow this markup spec
        // https://github.com/electron/electron/blob/master/docs/tutorial/desktop-environment-integration.md#linux
        // maybe we should pass basic styling (italics, bold, underline) through from MD
        // we only have to strip out < and > as the spec doesn't include anything about things like &amp;
        // so we shouldn't assume that all implementations will treat those properly. Very basic tag parsing is done.
        if (navigator.userAgent.includes("Linux")) {
            msg = msg.replace(/</g, "&lt;").replace(/>/g, "&gt;");
        }
        logger.info("[Tauri] should display notification", msg, ev)
        this.notificationIdCounter = (this.notificationIdCounter + 1) % 0x80000000;
        const notificationId = this.notificationIdCounter;

        sendNotification({
            id: notificationId,
            title,
            body: msg,
            silent: true, // we play our own sounds
            ...(avatarUrl ? { icon: avatarUrl } : {}),
            // read back by the onAction listener to open the right room when the notification is clicked
            extra: {
                roomId: room.roomId,
                eventId: ev?.getThread() ? ev.getId() : undefined,
            },
        });

        if (ev) {
            // Clear the notification from a redacted event, like the base implementation does with close()
            ev.once(MatrixEventEvent.BeforeRedaction, () => {
                void cancel([notificationId]);
            });
        }

        // plugin notifications have no web Notification handle; clicks are handled by registerOnNotificationAction
        return null;
    }

    public async loudNotification(ev: MatrixEvent, room: Room): Promise<void> {
        getCurrentWindow().requestUserAttention(UserAttentionType.Informational);
    }

    public checkSessionLockFree(): boolean {
        return true;
    }

    public async getSessionLock(_onNewInstance: () => Promise<void>): Promise<boolean> {
        return true;
    }

    public openAuthorizationInBrowser(authorizationUrl: string): void {
        openUrl(authorizationUrl).then(
            () => {
                Modal.createDialog(Spinner, { message: _t("auth|desktop_waiting_sso")});
            },
            (rejected) => {
                logger.error("rejected", rejected);
            }
        );;
    }

    public openUrl(uri: string): void {
        openUrl(uri);
    }

    public supportsSetting(settingName?: string): boolean {
        return true;
    }

    public async getSettingValue(settingName: string): Promise<any> {
        const isSettingEnabled = await this.ipc.call("settings_get_value", {name: settingName});
        return isSettingEnabled;
    }

    public async setSettingValue(settingName: string, value: any): Promise<void> {
        return this.ipc.call("settings_set_value", {name: settingName, value: value});
    }


}

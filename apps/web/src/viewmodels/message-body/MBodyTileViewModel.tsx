/*
Copyright 2026 Element Creations Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import React from "react";
import {
    _t,
    attachmentIcon,
    type MediaPreviewEntryButton,
    type MediaPreviewGroupSnapshot,
} from "@element-hq/web-shared-components";
import { MediaPreviewGroupViewModel } from "./MediaPreviewGroupViewModel";
import { type MatrixEvent } from "matrix-js-sdk/src/matrix";
import { type MediaEventHelper } from "../../utils/MediaEventHelper";
import { DownloadIcon, ExpandIcon } from "@vector-im/compound-design-tokens/assets/web/icons";
import { type MediaEventContent } from "matrix-js-sdk/src/types";
import { FileDownloader } from "../../utils/FileDownloader";
import { fileSize } from "../../utils/FileUtils";
import { documentViewerForEvent, openDocumentViewer } from "../../utils/documentViewer";

// :TCHAP: content-scanner
// Only the file access used by this tile is required, including scan-gated helpers.
type FileMediaHelper = Pick<MediaEventHelper, "fileName" | "sourceBlob">;
// end :TCHAP:

export class MBodyTileViewModel extends MediaPreviewGroupViewModel {
    // :TCHAP: content-scanner
    // public constructor(mxEvent: MatrixEvent, mediaEventHelper: MediaEventHelper) {
    public constructor(mxEvent: MatrixEvent, mediaEventHelper: FileMediaHelper) {
        // end :TCHAP:
        super(MBodyTileViewModel.buildSnapshot(mxEvent, mediaEventHelper));
    }

    private static buildSnapshot(
        mxEvent: MatrixEvent,
        // :TCHAP: content-scanner
        // mediaEventHelper: MediaEventHelper,
        mediaEventHelper: FileMediaHelper,
        // end :TCHAP:
    ): MediaPreviewGroupSnapshot {
        const downloader = new FileDownloader();
        const content = mxEvent.getContent<MediaEventContent>();
        const size = content.info?.size;
        const viewer = documentViewerForEvent(mxEvent);
        // includes the download buttonn if mediaEventHelper is not undefined
        const buttons: MediaPreviewEntryButton[] | undefined = mediaEventHelper && [
            ...(viewer
                ? [{ label: viewer.openLabel(), icon: <ExpandIcon />, onClick: () => openDocumentViewer(mxEvent) }]
                : []),
            {
                label: _t("action|download"),
                icon: <DownloadIcon />,
                onClick: async () => {
                    await downloader.download({
                        blob: await mediaEventHelper.sourceBlob.value, // decrypts transparently if E2EE
                        name: mediaEventHelper.fileName || _t("common|attachment"),
                    });
                },
            },
        ];

        return {
            entries: [
                {
                    id: mxEvent.getId()!,
                    type: "text",
                    header: mediaEventHelper.fileName,
                    body: size === undefined ? _t("timeline|m.file|size_unknown") : fileSize(size),
                    buttons,
                    ...attachmentIcon(content.info?.mimetype),
                },
            ],
        } satisfies MediaPreviewGroupSnapshot;
    }
}

import {TplFileInfo} from "@api/my-shop/index.defs";
import UiUtils from "@ord-core/utils/ui.utils";
import {FileAppServiceService} from "@api/my-shop/FileAppServiceService";
import FileSaver from "file-saver";

export const handleDownloadFileByFileInfo = async (fileInfo: TplFileInfo | any) => {
    try {
        UiUtils.setBusy();
        const blob = await FileAppServiceService.downloadFile({
            fileToken: fileInfo?.documentId || '',
            fileName: fileInfo?.fileName || ''
        }, {responseType: 'blob'})

        FileSaver.saveAs(blob, fileInfo?.fileName);
    } catch {
        throw new Error();
    } finally {
        UiUtils.clearBusy();
    }
}

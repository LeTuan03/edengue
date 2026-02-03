import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";
import { DetailedCaseDto, OutbreakDto } from "@api/my-shop/index.defs";
import { OutbreakApiResourceService } from "@api/my-shop/OutbreakApiResourceService";
import { FileAppServiceService } from "@api/my-shop/FileAppServiceService";
import uiUtils from "@ord-core/utils/ui.utils";
import utils from "@ord-core/utils/utils";

class OutbreakStore extends CommonListStore<OutbreakDto> {
    getNamespaceLocale(): string {
        return "outbreak";
    }

    apiService() {
        return OutbreakApiResourceService;
    }

    getInitModal(): ICreateOrUpdateModal {
        return {
            width: 1300
        };
    }

    getListColumnNameExcel(): string[] {
        return ['stt']
    }

    override async beforeSaveEntity(input: any, isAddNew: boolean): Promise<any> {
        try {
            if (utils.isNullOrEmpty(input.fileList)) {
                input.documentIds = null;
                return input
            }
            const uploadPromises = input.fileList.map(async (x: any) => {
                const item = [x.originFileObj ?? x] as any;
                try {
                    const uploadDto = await FileAppServiceService.uploadFile({ file: item });
                    if (!uploadDto.isSuccessful) {
                        throw new Error("Upload error");
                    }
                    return {
                        name: uploadDto?.data?.fileName + "",
                        documentId: uploadDto?.data?.documentId + "",
                    };
                } catch (error) {
                    return null; // Trả về null nếu thất bại
                }
            });

            const results = await Promise.all(uploadPromises);

            // Kiểm tra nếu có lỗi
            if (results.includes(null)) {
                uiUtils.showError("One or more files failed to upload");
                return null
            } else {
                input.files = Array.from(new Set([
                    ...(input.files || []),
                    ...results
                ]));
                return input;
            }
        } catch (e) {
            console.error(e);
        }
    }
    triggerReload() {
        this.refreshDataState++;
    }

   
}

export default OutbreakStore;

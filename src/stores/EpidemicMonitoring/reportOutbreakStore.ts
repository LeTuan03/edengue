import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import { OutbreakReportApiResourceService } from "@api/my-shop/OutbreakReportApiResourceService";
import {IRequestOptions, OutbreakDto, OutbreakReportDetailDto } from "@api/my-shop/index.defs";
import { CommonCrudApi } from "@ord-core/base/CommonCrudApi";

class OutbreakReportStore extends CommonListStore<OutbreakReportDetailDto> {
    getNamespaceLocale(): string {
        return "outbreak-report"
    }

    // @ts-ignore anh chưa sửa đoạn nầy be a xoá api add với updtae r
    // sử đi là hết l
 apiService() {
        return {
            getPaged: OutbreakReportApiResourceService.getPaged,
        } as CommonCrudApi<OutbreakReportDetailDto>;
    }
    
        getInitModal(): ICreateOrUpdateModal {
            return {
                width: 600
            };
        }
    
        getListColumnNameExcel(): string[] {
            return []
        }
    
        initFormValueWhenOpenModal(): any {
            return this.initForm;
        }
        initForm = {}
    }
    


export default OutbreakReportStore;

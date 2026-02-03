import {CommonListStore, ICreateOrUpdateModal} from "@ord-core/base/CommonListStore";
import { LarvaeReportApiResourceService } from "@api/my-shop/LarvaeReportApiResourceService";
import { LarvaeReportDto,IRequestOptions } from "@api/my-shop/index.defs";

class LarvaeReportStore extends CommonListStore<LarvaeReportDto> {
    getNamespaceLocale(): string {
        return "larvae-report"
    }

    // @ts-ignore
        apiService() {
            if (this.createOrUpdateModal.mode === 'addNew')
                LarvaeReportApiResourceService.createOrUpdate = (params: {
                    body: any
                }, options: IRequestOptions) => LarvaeReportApiResourceService.create(params, options);
            else if (this.createOrUpdateModal.mode === 'update')
                LarvaeReportApiResourceService.createOrUpdate = (params: {
                    body: any
                }, options: IRequestOptions) => LarvaeReportApiResourceService.update(params, options);
            return LarvaeReportApiResourceService;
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
    


export default LarvaeReportStore;

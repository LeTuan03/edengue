import { RegionDto,IRequestOptions } from "@api/my-shop/index.defs";
import { RegionApiResourceService } from "@api/my-shop/RegionApiResourceService";
import { CommonListStore, ICreateOrUpdateModal } from "@ord-core/base/CommonListStore";


class RegionStore extends CommonListStore<RegionDto>{
    getNamespaceLocale(): string {
        return "region"
    }
        // @ts-ignore
        apiService() {
            if (this.createOrUpdateModal.mode === 'addNew')
              RegionApiResourceService.createOrUpdate = (params: {
                    body: any
                }, options: IRequestOptions) => RegionApiResourceService.create(params, options);
            else if (this.createOrUpdateModal.mode === 'update')
                RegionApiResourceService.createOrUpdate = (params: {
                    body: any
                }, options: IRequestOptions) => RegionApiResourceService.update(params, options);
            return RegionApiResourceService;
        }
    
        getInitModal(): ICreateOrUpdateModal {
            return {
                width: 600
            };
        }
    
        getListColumnNameExcel(): string[] {
            return ['stt']
        }
    
        override async beforeSaveEntity(input: RegionDto, isAddNew: boolean): Promise<any> {
            return input;
        }

}
export default RegionStore
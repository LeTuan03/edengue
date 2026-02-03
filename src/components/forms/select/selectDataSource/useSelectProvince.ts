import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {ProvinceApiResourceService} from "@api/my-shop/ProvinceApiResourceService";

export const useSelectProvince = (state: string | null | undefined): SelectDataSource => {
    let key = `Province` + state;

    return useSelectDataSource(key, async () => {
        let codeRegion = state?.toString() ;
        if (!state || state === '') {
            codeRegion = ''
        }
        const result = await ProvinceApiResourceService.getComboOptions({
            code: codeRegion,
        });
        return Utils.mapCommonSelectOption(result);
    });
};

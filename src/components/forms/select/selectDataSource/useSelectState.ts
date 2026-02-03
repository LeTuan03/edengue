import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {MasterDataComboApiResourceService} from "@api/my-shop/MasterDataComboApiResourceService";

export const useSelectState = (): SelectDataSource => {
    const key = 'CountryState';

    return useSelectDataSource(key, async () => {
        const result = await MasterDataComboApiResourceService.getComboCountryStateOptions();
        return Utils.mapCommonSelectOption(result);
    });
};

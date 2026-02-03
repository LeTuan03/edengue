import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";

import { RegionApiResourceService } from "@api/my-shop/RegionApiResourceService";
// import {CountryStateService} from "@api/CountryStateService";

export const useSelectRegion = (): SelectDataSource => {
    const key = 'Region';

    return useSelectDataSource(key, async () => {
        const result = await RegionApiResourceService.getComboOptions();
        return Utils.mapCommonSelectOption(result);
    });
};

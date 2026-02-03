import {useTranslation} from "react-i18next";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {DistrictApiResourceService} from "@api/my-shop/DistrictApiResourceService";
import {DictionaryTypeEnum} from "@api/my-shop/index.defs";
import {SystemDictionaryApiResourceService} from "@api/my-shop/SystemDictionaryApiResourceService";

export const userSelectSystemDictionaryByType = (type: DictionaryTypeEnum | null | undefined): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'SystemDictionaryBy' + type;

    return useSelectDataSource(key, async () => {
        if (!type) {
            return [];
        }
        const result = await SystemDictionaryApiResourceService.getComboOptions({
            dictionaryType: type
        });
        return Utils.mapCommonSelectOption(result);
    });
};

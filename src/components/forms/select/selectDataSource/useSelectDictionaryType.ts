import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {ComboEnumApiResourceService} from "@api/my-shop/ComboEnumApiResourceService";
import {useTranslation} from "react-i18next";

export const useSelectDictionaryType = (): SelectDataSource => {
    const key = 'DictionaryType';
    const {t} = useTranslation('enum');

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.dictionaryType();
        return Utils.mapCommonSelectOption(result.map(x => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

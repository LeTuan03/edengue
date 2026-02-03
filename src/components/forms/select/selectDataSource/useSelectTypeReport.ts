import Utils from "@ord-core/utils/utils";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {useTranslation} from "react-i18next";
import {ComboEnumApiResourceService} from "@api/my-shop/ComboEnumApiResourceService";

export const useSelectTypeReport = (): SelectDataSource => {
    const {t} = useTranslation('enum');
    const key = 'TypeReport';

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.typeReport();
        return Utils.mapCommonSelectOption(result.map((x: any) => {
            x.displayName = t('report')+ ' ' + t(x.displayName ?? "");
            return x;
        }));
    });
};

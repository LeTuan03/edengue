import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useTranslation} from "react-i18next";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {ComboEnumApiResourceService} from "@api/my-shop/ComboEnumApiResourceService";
import Utils from "@ord-core/utils/utils";

export const userSelectRiskLevel = (): SelectDataSource => {
    const {t} = useTranslation('enum');
    const key = 'RiskLevel';

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.riskLevel();
        return Utils.mapCommonSelectOption(result.map((x: any) => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";
import { useTranslation } from "react-i18next";
import { ComboEnumApiResourceService } from "@api/my-shop/ComboEnumApiResourceService";

export const useSelectLarvaeCampaignType = (): SelectDataSource => {
    const key = 'LarvaeCampaignType';
    const { t } = useTranslation('enum');

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.larvaeCampaignType();
        return Utils.mapCommonSelectOption(result.map(x => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

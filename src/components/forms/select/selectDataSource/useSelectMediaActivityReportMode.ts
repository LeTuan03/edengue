import { ComboEnumApiResourceService } from "@api/my-shop/ComboEnumApiResourceService";
import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";
import { useTranslation } from "react-i18next";
import Utils from "@ord-core/utils/utils";

export const useSelectMediaActivityReportMode = (): SelectDataSource => {
    const key = 'MediaActivityReportMode';

    const { t } = useTranslation('enum');

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.mediaActivityReportMode();
        return Utils.mapCommonSelectOption(result.map(x => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

import Utils from "@ord-core/utils/utils";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {useTranslation} from "react-i18next";
import {ComboEnumApiResourceService} from "@api/my-shop/ComboEnumApiResourceService";

export const useSelectUserType = (): SelectDataSource => {
    const {t} = useTranslation('enum');
    const key = 'UserType';

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.userType();
        return Utils.mapCommonSelectOption(result.filter((item:any) => item.value !== 'DISTRICT').map((x: any) => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

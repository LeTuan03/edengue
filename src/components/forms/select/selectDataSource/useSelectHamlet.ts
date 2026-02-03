import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useTranslation} from "react-i18next";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import { HamletApiResourceService } from "@api/my-shop/HamletApiResourceService";

export const useSelectHamlet = (communeCode: string | null | undefined): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'hamletBy' + communeCode;

    return useSelectDataSource(key, async () => {
        if (!communeCode) {
            return [];
        }
        const result = await HamletApiResourceService.getComboOptions({
            code: communeCode
        });
        return Utils.mapCommonSelectOption(result);
    });
};

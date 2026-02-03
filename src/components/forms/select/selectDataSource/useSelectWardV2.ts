import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useTranslation} from "react-i18next";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import {MasterDataComboApiResourceService} from "@api/my-shop/MasterDataComboApiResourceService";
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";

export const useSelectWardV2 = (provinceCode: string | null | undefined): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'wardBy' + provinceCode;

    return useSelectDataSource(key, async () => {
        if (!provinceCode) {
            return [];
        }
        const result = await CommuneApiResourceService.getComboOptionsV2({
            code: provinceCode
        });
        return Utils.mapCommonSelectOption(result);
    });
};

import {useTranslation} from "react-i18next";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import { HostUserApiResourceService } from "@api/my-shop/HostUserApiResourceService";

export const useSelectUserByAddress = (provinceCode: string,districtCode: string,communeCode: string): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'userByCode'+(provinceCode||'')+(districtCode||'')+(communeCode||'');
    return useSelectDataSource(key, async () => {
        const result = await HostUserApiResourceService.getComboOptionsByAddressCode({
            body: {
                provinceCode,districtCode,communeCode
            }
        });
        return Utils.mapCommonSelectOption(result);
    });
};

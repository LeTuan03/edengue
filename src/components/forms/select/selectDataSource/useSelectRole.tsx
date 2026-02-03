import {useTranslation} from "react-i18next";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {ComboOptionDto} from "@api/index.defs";
import {Space} from "antd";
import { RoleApiResourceService } from "@api/my-shop/RoleApiResourceService";

export const useSelectRole = (): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'Role';

    return useSelectDataSource(key, async () => {
        const result = await RoleApiResourceService.getComboOptions();
        if (!result || result.length === 0) {
            return [];
        }
        return result.map(it => {
            return {
                ...RoleSelectItem(it)
            }
        });
    });
};


export const RoleSelectItem = (dto: ComboOptionDto) => {
    return {
        value: dto.value,
        label: (<Space.Compact>
            {dto.displayName}
        </Space.Compact>),
        data: {...dto.data},
        fts: Utils.removeAccentVietnamese([
            dto.displayName]),
    }
}



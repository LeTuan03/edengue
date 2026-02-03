import {useTranslation} from "react-i18next";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {ComboOptionDto} from "@api/index.defs";
import {Space} from "antd";
import { PostCategoryApiResourceService } from "@api/my-shop/PostCategoryApiResourceService";

export const useSelectPostCategory = (): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'PostCategory';

    return useSelectDataSource(key, async () => {
        const result = await PostCategoryApiResourceService.getComboOptions();
        if (!result || result.length === 0) {
            return [];
        }
        return result.map(it => {
            return {
                ...RenderSelectItem(it)
            }
        });
    });
};


export const RenderSelectItem = (dto: ComboOptionDto) => {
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



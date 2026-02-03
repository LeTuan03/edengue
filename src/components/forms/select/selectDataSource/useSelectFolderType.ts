import Utils from "@ord-core/utils/utils";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {useTranslation} from "react-i18next";
import {ComboEnumApiResourceService} from "@api/my-shop/ComboEnumApiResourceService";

export const useSelectFolderType = (hasReport: 0|1): SelectDataSource => {
    const {t} = useTranslation('enum');
    const key = 'FolderType'+hasReport;

    return useSelectDataSource(key, async () => {
        let result = await ComboEnumApiResourceService.folderType();
        if (hasReport == 0){
            result  = result.filter((x: any) => x.value !== 'REPORT');
        }
        return Utils.mapCommonSelectOption(result.map((x: any) => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

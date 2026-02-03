import {ComboEnumApiResourceService} from "@api/my-shop/ComboEnumApiResourceService";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";
import { useTranslation } from "react-i18next";
import { SelectDataSource } from "./selectDataSource";
import Utils from "@ord-core/utils/utils";

export const UseSelectStatusOutbreak = (): SelectDataSource => {
    const {t} = useTranslation('enum');
    const key = 'StatusOutbreak';

    return useSelectDataSource(key, async () => {
        const result = await ComboEnumApiResourceService.statusOutbreak();
        return Utils.mapCommonSelectOption(result.map((x: any) => {
            x.displayName = t(x.displayName ?? "");
            return x;
        }));
    });
};

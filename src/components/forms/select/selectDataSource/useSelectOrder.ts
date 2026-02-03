import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import {IOrdSelectOption} from "@ord-components/forms/select/OrdSelect";

export const useSelectOrder  = (): SelectDataSource => {
    const key = 'Order';
    let years: IOrdSelectOption[] = [];
    for (let year = 1; year <= 20; year++) {
        years.push({
            value: year,
            label: year,
            fts: Utils.toLowerCaseNonAccentVietnamese(year.toString())
        })
    }

    return useSelectDataSource(key, async () => {
        return years;
    });
};

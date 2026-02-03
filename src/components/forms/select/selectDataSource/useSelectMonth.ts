import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import { useTranslation } from "react-i18next";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import { IOrdSelectOption } from "@ord-components/forms/select/OrdSelect";

export const UseSelectMonth = (year: number | null): SelectDataSource => {
    const { t } = useTranslation('common');
    let key = 'Month';
    const now = new Date();
    let months: IOrdSelectOption[] = [];
    let currentMonth = 12;
    if (year == new Date().getFullYear()) {
        currentMonth = now.getMonth() + 1;
        key = 'Month'+year.toString()
    } 
    for (let month = 1; month <= currentMonth; month++) {
        months.push({
            value: month,
            label: t('month') + ' ' + month,
            fts: Utils.toLowerCaseNonAccentVietnamese(t('month') + ' ' + month)
        })
    }
    return useSelectDataSource(key, async () => {
        return months;
    });
};

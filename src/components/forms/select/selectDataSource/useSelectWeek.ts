import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import { useTranslation } from "react-i18next";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import { IOrdSelectOption } from "@ord-components/forms/select/OrdSelect";
import { addDays, format } from "date-fns";

export const UseSelectWeek = (year: number | null): SelectDataSource => {
    const { t } = useTranslation('common');
    let key = 'Week';
    let weeks: IOrdSelectOption[] = [];
    const now = new Date();
    const fistDateOfYear = new Date(year ?? now.getFullYear(), 0, 1);
    const dayOfWeek = fistDateOfYear.getDay();
    const fistDateOfFirstWeek = addDays(fistDateOfYear, -(dayOfWeek>0?(dayOfWeek - 1):6)); 
    if (year) {
        key = 'Week' + year.toString();
    }

    for (let week = 1; week <= 53; week++) {
        const startDate = addDays(fistDateOfFirstWeek,((week-1) * 7)) ;
        const endDate = addDays(startDate,6) ;
        const mes = t('week') + ' ' + week  + ' ('+ format(startDate, "dd/MM/yyyy") + ' - ' + format(endDate, "dd/MM/yyyy") + ')'
        if (startDate > now){break;}
        weeks.push({
            value: week,
            label: mes ,
            fts: Utils.toLowerCaseNonAccentVietnamese(mes)
        })
    }

    return useSelectDataSource(key, async () => {
        return weeks;
    });
};

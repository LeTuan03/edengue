import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useTranslation} from "react-i18next";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import Utils from "@ord-core/utils/utils";
import {IOrdSelectOption} from "@ord-components/forms/select/OrdSelect";

export const UseSelectYear  = (): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'Year';
    let years: IOrdSelectOption[] = [];
    for (let year = new Date().getFullYear(); year >= 2000; year--) {
        years.push({
            value: year,
            label: t('year') + ' ' +  year,
            fts: Utils.toLowerCaseNonAccentVietnamese(t('year') + ' ' +  year)
        })
    }

    return useSelectDataSource(key, async () => {
        return years;
    });
};

import Utils from "@ord-core/utils/utils";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {useTranslation} from "react-i18next";

export const useSelectHasDebtAmount = (): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'SelectHasDebtAmount';

    return useSelectDataSource(key, async () => {
        return [{
            value: true,
            label: 'Có công nợ',
            fts: Utils.toLowerCaseNonAccentVietnamese(t('co_cong_no'))
        }, {
            value: false,
            label: 'Không nợ',
            fts: Utils.toLowerCaseNonAccentVietnamese(t('khong_no'))
        }];
    });
};

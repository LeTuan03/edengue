import Utils from "@ord-core/utils/utils";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {useTranslation} from "react-i18next";

export const useSelectUserLevel = (): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'UserLevel';

    return useSelectDataSource(key, async () => {
        return [{
            value: 'admin',
            label: t('ADMIN'),
            fts: Utils.toLowerCaseNonAccentVietnamese(t('admin'))
        }, {
            value: 'user',
            label: t('USER'),
            fts: Utils.toLowerCaseNonAccentVietnamese(t('user'))
        }];
    });
};

import {useTranslation} from "react-i18next";
import './StatusCell.scss';

export const StatusCell = (prop: {
    isActived?: boolean,
    trueText?: string,
    falseText?: string,
}) => {
    const {t} = useTranslation('common');
    const trueText = prop?.trueText || 'dang_hoat_dong';
    const falseText = prop?.falseText || 'ngung_hoat_dong';
    return (prop?.isActived ?
        <div className="ord-cell-status ord-cell-actived">
            {t(trueText)}
        </div>
        :
        <div className=" ord-cell-status ord-cell-inactived">
            {t(falseText)}
        </div>);
}

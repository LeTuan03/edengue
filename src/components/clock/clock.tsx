import { useState, useEffect } from 'react';
import DateUtil from "@ord-core/utils/date.util";
import * as React from "react";
import './clock.scss';
import { useTranslation } from 'react-i18next';

const Clock = () => {
    const [time, setTime] = useState(new Date());
    const {t} = useTranslation('common');
    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval); // Dọn dẹp interval khi component unmount
    }, []);

    return (
        <div className="time-container border">
            <div className="time-label">{t('time')}</div>
            <div className="time-value">{DateUtil.toFormat(time, "HH:mm:ss")}</div>
            <div className="date-value">{DateUtil.toFormat(time, "DD/MM/YYYY")} - {t('week')} {DateUtil.getWeekNumber(time)}</div>
        </div>
    );
};

export default Clock;

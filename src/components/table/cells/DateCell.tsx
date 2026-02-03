import React from 'react';

interface DateDisplayProps {
    date: Date | string | null;
}

const DateCell: React.FC<DateDisplayProps> = ({ date }) => {
    const formatDate = (date: Date | string | null): string => {
        if (!date) return "";

        const parsedDate = typeof date === "string" ? new Date(date) : date;

        if (isNaN(parsedDate.getTime())) return "";

        const day = String(parsedDate.getDate()).padStart(2, "0");
        const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
        const year = parsedDate.getFullYear();

        return `${day}/${month}/${year}`;
    };

    return <span>{formatDate(date)}</span>;
};

export default DateCell;

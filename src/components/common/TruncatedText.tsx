import React from 'react';
import {Tooltip} from 'antd';
import {TextLineClampDisplay} from "@ord-components/common/TextLineClampDisplay";

interface TruncatedTextProps {
    text?: string;
    maxLength?: number;
}

const TruncatedText: React.FC<TruncatedTextProps> = ({text = '', maxLength = 50}) => {
    const shouldTruncate = text.length > maxLength;
    const displayText = shouldTruncate ? `${text.slice(0, maxLength)}...` : text;

    return (
        <TextLineClampDisplay content={text}></TextLineClampDisplay>
    );
};

export default TruncatedText;

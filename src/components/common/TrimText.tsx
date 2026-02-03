import React from 'react';
import {Tooltip} from 'antd';

interface TrimTextProps {
    text?: string;
    maxLength?: number;
}

const TrimText: React.FC<TrimTextProps> = ({text = '', maxLength = 50}) => {
    const shouldTruncate = text.length > maxLength;
    const displayText = shouldTruncate ? `${text.slice(0, maxLength)}...` : text;

    return (
        <Tooltip title={shouldTruncate ? text : undefined}>
            <span>{displayText}</span>
        </Tooltip>
    );
};

export default TrimText;

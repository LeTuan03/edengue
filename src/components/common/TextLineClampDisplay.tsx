import {Tooltip, Typography} from "antd";
import React, {useEffect, useState} from "react";

const {Paragraph} = Typography;

export const TextLineClampDisplay = (props: { content: string, rows?: number, className?: string }) => {
    const {content, rows, className} = props;

    const [isTruncated, setIsTruncated] = useState(false);
    const [currentContent, setCurrentContent] = useState(content);

    useEffect(() => {
        if (currentContent !== content) {
            setCurrentContent(content);
            setIsTruncated(false);
        }
    }, [content, currentContent]);

    return (
        <Tooltip title={isTruncated ? content : undefined}>
            <Paragraph
                ellipsis={{
                    rows: rows ? rows : 1,
                    onEllipsis: setIsTruncated,
                }}
                className={"break-all !m-0 !text-sm " + className}
            >
                {content}
            </Paragraph>
        </Tooltip>
    );
}

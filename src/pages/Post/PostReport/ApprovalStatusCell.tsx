import React from "react";
import { Tag } from "antd";
import { useTranslation } from "react-i18next";

export const ApprovalStatusCell = ({ status }: { status?: string | null }) => {
    const { t: tEnum } = useTranslation("enum");

    if (status === "APPROVED") {
        return (
            <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
                {tEnum("APPROVED")}
            </Tag>
        );
    }

    if (status === "REJECTED") {
        return (
            <Tag className="min-w-[100px] text-center text-[#D30000] bg-[#FFECEC]" bordered={false}>
                {tEnum("REJECTED")}
            </Tag>
        );
    }

    return (
        <Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
            {tEnum("PENDING")}
        </Tag>
    );
};

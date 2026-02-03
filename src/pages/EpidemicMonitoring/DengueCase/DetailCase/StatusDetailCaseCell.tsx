import { Tag } from "antd";
import { useTranslation } from "react-i18next";

export const StatusDetailCaseCell = (prop: {
    status?: string | null
}) => {
    const { t: tEnum } = useTranslation('enum');
    return (<>{prop?.status == 'VERIFIED' &&
        <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
            {tEnum('VERIFIED')}
        </Tag>}
        {prop?.status == 'NOT_VERIFIED' &&
            <Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                {tEnum('NOT_VERIFIED')}
            </Tag>}</>
    );
}

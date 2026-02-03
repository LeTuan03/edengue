import { Tag } from "antd";
import { useTranslation } from "react-i18next";

export const StatusVerifyCaseCell = (prop: {
    status?: string | null
}) => {
    const { t: tEnum } = useTranslation('enum');
    return (<>{prop?.status == 'VERIFIED' &&
        <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
            {tEnum('VERIFIED')}
        </Tag>}
        {prop?.status == 'UN_VERIFIED' &&
            <Tag className="min-w-[100px] text-center text-[#D70000] bg-[#FFE5E5]" bordered={false}>
                {tEnum('NOT_VERIFIED')}
            </Tag>}
    </>
    );
}

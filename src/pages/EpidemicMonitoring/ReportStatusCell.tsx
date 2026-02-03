import { Tag } from "antd";
import { useTranslation } from "react-i18next";

export const ReportStatusCell = (prop: {
    status?: string | null
}) => {

    const { t: tEnum } = useTranslation('enum');
    return (<>{prop?.status == 'UPDATED' &&
        <Tag className="min-w-[100px] text-center text-[#198519] bg-[#EFFFEF]" bordered={false}>
            {tEnum('StatusReportEnum.UPDATED')}
        </Tag>}
        {prop?.status == 'NOT_UPDATED' &&
            <Tag className="min-w-[100px] text-center text-[#D70000] bg-[#FFE5E5]" bordered={false}>
                {tEnum('StatusReportEnum.NOT_UPDATED')}
            </Tag>}
        {prop?.status == 'SENT' &&
            <Tag className="min-w-[100px] text-center text-[#D70000] bg-[#FFE5E5]" bordered={false}>
                {tEnum('StatusReportEnum.SENT')}
            </Tag>}
        {prop?.status == 'UPDATING' &&
            <Tag className="min-w-[100px] text-center text-[#636363] bg-[#EEEEEE]" bordered={false}>
                {tEnum('StatusReportEnum.UPDATING')}
            </Tag>}
    </>
    );
}

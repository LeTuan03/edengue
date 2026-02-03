import { Form, Row, TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { useTranslation } from "react-i18next";
import DateUtil from "@ord-core/utils/date.util";
import OrdCrudPage from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { OutBreakFilter } from "./OutbreakFilter";
import { OutBreakCreateOrUpdateForm } from "./CreateOrUpdateFrom";

const OutBreakReport:React.FC=() =>{

const { outbreakReportStore: mainStore } = useStore();
    const { t } = useTranslation('outbreak-report');
    const columns: TableColumnsType<any> = TableUtil.getColumns([

        {
            dataIndex: 'provinceName',
            title: 'provinceName',
            width: 100
        },
        // {
        //     dataIndex: 'districtName',
        //     title: 'district',
        //     width: 100
        // },
        {
            dataIndex: 'communeName',
            title: 'commune',
            width: 100
        },
        {
            dataIndex: 'address',
            title: 'address',
            width: 200,

            render: value => <div>{value ? value.substring(0, 90) : ''}</div> // ✅ fix

        },

        {
            title: 'activityDate',
            dataIndex: 'informationDate',
            width: 120,
            render: value => DateUtil.toFormat(value, "DD/MM/YYYY"),
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.WideScaleOutbreakRecord',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });



    return (
        <>
            <OrdCrudPage stored={mainStore}
            
                columns={columns}
                searchForm={(f) => <> <OutBreakFilter /> </>}
                entityForm={form=> <OutBreakCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>
    )
        ;
}
export default (OutBreakReport);

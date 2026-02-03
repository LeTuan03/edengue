import React, { useEffect, useState } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Form, Row, TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { useTranslation } from "react-i18next";
import { LarvaeFilter } from "./LarvaeFilter";
import { LareaCreateOrUpdateForm } from "./CreateOrUpdateForm";
import DateUtil from "@ord-core/utils/date.util";


const LarvaeReport: React.FC = () => {

    const { larvaeReportStore: mainStore } = useStore();
    const { t } = useTranslation('larvae-report');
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
        // {
        //     dataIndex: 'documentIds',
        //     title: 'document',
        //     width: 200,
        //     render: (text) => {
        //       if (Array.isArray(text)) {
        //         return text.join(', ');  // Hiển thị các giá trị trong mảng, cách nhau bằng dấu phẩy
        //       }
        //       return text;  // Trả về giá trị gốc nếu không phải mảng
        //     }
        //   },
        {
            title: 'activityDate',
            dataIndex: 'executionDate',
            width: 120,
            render: value => DateUtil.toFormat(value, "DD/MM/YYYY"),
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.LarvalControlCampaignRecord',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },

            // {
            //     title: 'remove',
            //     permission: 'MasterData.District.Remove',
            //     onClick: (d) => {
            //         mainStore.openRemoveById(d);
            //     }
            // }

        ],
        ns: mainStore.getNamespaceLocale()
    });

    const topActions: IActionBtn[] = [
        // {
        //     title: 'addNew',
        //     permission: 'Post.Post.CreateOrUpdate',
        //     onClick: () => {
        //         mainStore.openCreateModal();
        //     }
        // }
    ];

    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                searchForm={(f) => <> <LarvaeFilter /> </>}
                entityForm={form => <LareaCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>
    )
        ;
}
export default (LarvaeReport);
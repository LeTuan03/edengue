import {StatusCell} from "@ord-components/table/cells/StatusCell";
import React from "react";
import {ColumnType} from "antd/es/table/interface";
import {l} from "@ord-core/language/lang.utils";

export const IsActivedColumn = (width = 120) => {
    return {
        title: l.transCommon('status'),
        dataIndex: 'isActive',
        render: (_: any, record: any) => (< StatusCell isActived={record.isActive}/>),
        width: width,
        sorter: false,
    } as ColumnType;
};
export const IsActivedColumnWithFilter = (width = 120) => {
    return {
        title: l.transCommon('status'),
        dataIndex: 'isActive',
        render: (_: any, record: any) => (< StatusCell isActived={record.isActive}/>),
        width: width,
        align: "center"
    } as ColumnType;
};

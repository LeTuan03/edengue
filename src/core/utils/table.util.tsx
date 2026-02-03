import {TableColumnsType} from "antd";
import TableActionCell, {ITableAction} from "@ord-components/table/cells/TableActionCell";
import {l} from "@ord-core/language/lang.utils";
import React from "react";
import {ColumnType} from "antd/es/table/interface";

interface ColumnConfig<T> {
    ns?: string,
    widthRowIndexCol?: number,
    widthActionCol?: number,
    actions?: ITableAction<T>[],
    hiddenActions?: boolean,
    hiddenRowIndex?:boolean
}

class TableUtil {
    getColumns<T>(columnBase: TableColumnsType, config?: ColumnConfig<T>, ignoreRowIndex = false) {
        const ns = config?.ns || 'common';
        let propColumns: ColumnType<any>[] = [
            {
                key: 'rowIndex',
                title: l.transCommon('sttRow'),
                dataIndex: 'rowIndex', 
                render: (_, record: any) => <div>{record?.ordRowIndex}</div>,
                width: config?.widthRowIndexCol || 60,
                align: 'center',
                hidden: config?.hiddenRowIndex
            },
            ...columnBase.map(it => {
                let title = it.title;
                if (typeof title === 'string') {
                    title = l.trans(ns + '.' + title);
                }
                return {
                    ...it,
                    title
                }
            })
        ];
        if (ignoreRowIndex) {
            propColumns = propColumns.filter(x => {
                if (ignoreRowIndex) {
                    return x.key != 'rowIndex';
                }
                return true;
            })
        }
        if (!config?.hiddenActions && config?.actions && config?.actions?.length > 0) {
            propColumns.push({
                title: (<span>{l.transCommon('action')}</span>),
                render: (_, record) => <TableActionCell actions={config.actions || []}
                                                        ns={ns}
                                                        record={record}/>,
                width: config?.widthActionCol || 120,
                key: 'action',
                fixed: 'right',
                align: 'center'
            });
        }
        return propColumns;
    }

    translateTitleColumns(columns: ColumnType[], ns: string) {
        ns = ns || 'common';
        return columns.map(it => {
            let title = it.title;
            if (typeof title === 'string') {
                title = l.trans(ns + '.' + title);
            }
            return {
                ...it,
                title
            }
        });
    }
}

export default new TableUtil();

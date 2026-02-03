import { withDataTableFetching } from "@ord-core/hoc/withDataTableFetching";
import { Pagination, Table } from "antd";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const DataTable = (props: any) => {
    const [t] = useTranslation();
    const [pageSize, setPageSize] = useState<number>(10);
    const setPageSizeLocal = () => {
        setPageSize(props.summaryPagination.pageSize);
    }
    const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);
    useEffect(() => {
        setPageSize(props.summaryPagination.pageSize);
    }, [props.summaryPagination.pageSize]);

    //tree table reset expand
    useEffect(() => {
        if (props.refreshDatasource && props.refreshDatasource > 0) {
            setExpandedRowKeys([]);
        }
    }, [props.refreshDatasource]);
    useEffect(() => {
        setExpandedRowKeys([]);
    }, [props.searchData]);
    useEffect(() => {
        if (props.dataSource && props.dataSource.length === 1) {
            const first = props.dataSource[0];
            if (first.children && first.children.length == 0 ) {
                setExpandedRowKeys([first.id]);
                props.onExpand(first);
            }
        }
    }, [props.dataSource]);
    return (<div>
        <Table  {...props}
            scroll={{ x: 'max-content' }}
            className={"custom-ant-table"}
            sticky={{ offsetHeader: 1 }}
            title={props.title}
            headerBorderRadius={0}
            bordered={false}

            pagination={false}
            summary={props.tableSummary}

            //tree table expand 
            expandable={{
                expandedRowKeys,
                onExpandedRowsChange: setExpandedRowKeys,
                onExpand: (expanded, record) => {
                    if (expanded) {
                        props.onExpand(record);
                    }
                }
                // expandIcon: () => null,
            }}
            onRow={(record) => ({
                onDoubleClick: () => {
                    const key = record.id;
                    if (!expandedRowKeys.includes(key)) {
                        props.onExpand(record);
                    }
                    setExpandedRowKeys((prev: any) =>
                        prev.includes(key) ? prev.filter((k: any) => k !== key) : [...prev, key]
                    );
                },
            })}
        />
        {
            props.hidePagination != true &&
            <div className={'custom-pagination mt-3 flex flex-wrap items-center justify-between'}>
                <div>
                    <span className={'me-1'}>
                        {t('totalRecord')}:
                    </span>
                    <span className={'font-semibold'}>
                        {props.totalCount} {t('record')}
                    </span>
                </div>
                <div className="flex items-center">
                    <Pagination
                        {...props.pagination}
                        onChange={props.onChangePaginationSummary}
                        showSizeChanger
                        showTotal={null}
                    />
                </div>
            </div>
        }
    </div>)
}
export const AntTableWithDataPaged = withDataTableFetching<any>(DataTable);

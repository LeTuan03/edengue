import {withDataTableFetching} from "@ord-core/hoc/withDataTableFetching";
import {Avatar, Checkbox, List, Pagination, Table} from "antd";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";

const Component = (props: any) => {
    const [t] = useTranslation();
    const [pageSize, setPageSize] = useState<number>(10);
    const setPageSizeLocal = () => {
        setPageSize(props.summaryPagination.pageSize);
    }

    useEffect(() => {
        setPageSize(props.summaryPagination.pageSize);
    }, [props.summaryPagination.pageSize]);

    return (<div>
        <List
            dataSource={props.dataSource}
            renderItem={props.renderItem}
            bordered={false}
        />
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
    </div>)
}
export const AntListDataPaged = withDataTableFetching<any>(Component);

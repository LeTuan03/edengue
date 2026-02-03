import React, {useEffect, useState} from "react";
import {Form, FormInstance, Row, TableColumnsType} from "antd";
import {PagedRequestDto, PagedResultDto} from "@ord-core/service-proxies/dto";
import {TableRowSelection} from "antd/es/table/interface";
import UiUtils from "@ord-core/utils/ui.utils";
import {AntTableWithDataPaged} from "@ord-components/table/AntTableWithDataPaged";
import {PanelRender} from "rc-table/lib/interface";
import {AntListDataPaged} from "@ord-components/table/list-data/AntListDataPaged";
import {useWatch} from "antd/es/form/Form";

export interface ISearchBoxDataTableProp {
    searchForm?: React.ReactNode,
    searchBtnSpan?: number,
    searchBtnInCenterBottom?: boolean,
    searchButtonGroup?: React.ReactNode;
}

export interface IDataTableWithSearchProps {
    searchBox?: ISearchBoxDataTableProp,
    getPageResult: (data: PagedRequestDto) => Promise<PagedResultDto<any>>,
    renderItem: (item: any, index: number) => React.ReactNode;
    pageSizeOptions?: string[] | number[];
    refreshData?: number;
    titleTable?: React.ReactNode;
}


export const ListDataPagedWithSearch = React.forwardRef((props: IDataTableWithSearchProps, ref) => {
    const [searchPrm, setSearchPrm] = useState<any>({});
    const {titleTable, getPageResult, searchBox, pageSizeOptions, refreshData, ...rest} = props;
    const [searchFormRef] = Form.useForm();
    const onSearch = async (data: any) => {
        setSearchPrm({...data});
    }
    const extendResetTick = useWatch('extendResetTick', searchFormRef);
    useEffect(() => {
        if (extendResetTick) {
            searchFormRef.resetFields();
            searchFormRef.submit();
        }
    }, [useWatch('extendResetTick', searchFormRef)]);
    return (<>
        {
            searchBox?.searchForm &&
            <Form form={searchFormRef} layout='vertical'
                  onFinish={onSearch}
                  onFinishFailed={() => UiUtils.showCommonValidateForm()}>
                <Row gutter={16}>
                    {searchBox.searchForm}
                </Row>
            </Form>
        }
        {
            titleTable
        }
        <AntListDataPaged {...rest}
                          getPageResult={(d) => {
                              return props.getPageResult(d.body)
                          }}
                          searchForm={searchFormRef}
                          searchData={searchPrm}
                          refreshDatasource={props?.refreshData}
                          columns={[]}
        />
    </>);
})

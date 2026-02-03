import {observer} from "mobx-react-lite";
import React, {useEffect, useState} from "react";
import {CommonListStore} from "@ord-core/base/CommonListStore";
import uiUtils from "@ord-core/utils/ui.utils";
import UiUtils from "@ord-core/utils/ui.utils";
import {Col, Form, FormInstance, Row, TableColumnsType} from "antd";
import {Trans, useTranslation} from "react-i18next";
import {TableRowSelection} from "antd/es/table/interface";
import {TopAction} from "@ord-components/crud/TopAction";
import {AntTableWithDataPaged} from "@ord-components/table/AntTableWithDataPaged";
import {useWatch} from "antd/es/form/Form";
import {debounce} from "lodash";
import OrdCreateOrUpdateModal from "@ord-components/crud/OrdCreateOrUpdateModal";
import Utils from "@ord-core/utils/utils";

interface IProp {
    searchForm?: (form: FormInstance) => React.ReactNode,
    initSearchFormData?: any,
    fixValueSearch?: any,
    fieldsNotReset?: string[],
    searchBtnSpan?: number,
    searchBtnInCenterBottom?: boolean,

    stored: CommonListStore<any>,
    columns: TableColumnsType<any>,
    sttRowWidth?: number,
    rowSelection?: TableRowSelection<any>,
    topActions?: IActionBtn[],
    topActionContent?: React.ReactNode,
    entityForm?: (form: FormInstance) => React.ReactNode,
    onEntitySavedSuccess?: (entityDto: any) => void,
    hiddenTopAction?: boolean;
    classNameTable?: string;

    contentBetweenSearchAndTable?: React.ReactNode;
    contentTopTable?: React.ReactNode;
    tableRowKey?: string;
    textFilter?: string;
    onSearch?: (search: any) => void,
    onChangePageResult?: (search: any) => void,
    tableSummary?: (form: FormInstance) => React.ReactNode,
    hidePagination?: boolean,
    onExpand?: (record: any) => void,
    tabFieldMap?: Record<string, string>;
}

export interface IActionBtn {
    title?: 'addNew' | 'exportExcel' | string;
    icon?: React.ReactNode;
    onClick?: () => void;
    permission?: string;
    content?: React.ReactNode;
}

const OrdCrudPageTab = (prop: IProp) => {
    const {stored, hiddenTopAction} = prop;
    const {t} = useTranslation([prop.stored.getNamespaceLocale() || 'common']);
    const {t: tCommon} = useTranslation(['common']);
    const [activeTab, setActiveTab] = useState("1");

    const [searchFormRef] = Form.useForm();
    useEffect(() => {
        if (!!prop.stored.removeRecord) {
            const {removeRecord} = prop.stored;
            UiUtils.showConfirm({
                title: tCommon('confirmDelete'),
                icon: "remove",
                isDanger: true,
                content: (<Trans ns={stored.getNamespaceLocale()}
                                 i18nKey="confirmRemove"
                                 values={removeRecord}
                                 components={{italic: <i/>, bold: <strong/>}}></Trans>),
                onOk: (d) => {
                    stored.removeEntity().then(() => {
                        if (prop.onEntitySavedSuccess) {
                            prop.onEntitySavedSuccess(null);
                        }
                    });
                },
                onCancel: () => {
                    prop.stored.closeRemoveById();
                }
            });
        }
    }, [prop.stored.removeRecord]);

    const extendResetTick = useWatch('extendResetTick', searchFormRef);
    useEffect(() => {
        if (extendResetTick) {
            const excludedFields = prop.fieldsNotReset || [];
            const formValues = searchFormRef.getFieldsValue();

            const resetFields = Object.keys(formValues).filter(field => !excludedFields.includes(field));
            searchFormRef.resetFields(resetFields);
            searchFormRef.submit();
        }
    }, [useWatch('extendResetTick', searchFormRef)]);

    useEffect(() => {
        if (stored) {
            stored.setSearchFormRef(searchFormRef);
        }
    }, []);

    return (
        <>
            {/*<HotkeysProvider initiallyActiveScopes={[HotKeyScope.crudPageBase]}>*/}
            <div className={'ord-container-box'}>
                {prop.textFilter &&
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}
                         className={"mb-3"}>
                        {
                            prop.textFilter &&
                            <span className={"text-primary font-bold"}>{prop.textFilter}</span>
                        }
                        {
                            hiddenTopAction !== true &&
                            <div className={"text-right"} style={{flex: 1, display: "ruby", width: "100%"}}>
                                {prop?.topActionContent}
                                <TopAction topActions={prop?.topActions}/>
                            </div>
                        }
                    </div>}

                <Form form={searchFormRef} className={'crud-search-box'}
                      initialValues={prop?.initSearchFormData}
                      layout='vertical'
                      onFinish={debounce((d) => {
                          stored.searchData(d);
                          if (prop.onSearch) {
                              prop.onSearch(d);
                          }
                      }, 250)}
                      onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                    {
                        (prop.searchForm) &&
                        <div style={{
                            padding: 0,
                            marginBottom: 0,
                            paddingTop: 1,
                            display: "flex",
                            alignItems: "flex-start"
                        }}>
                            <div style={{flex: 3}}>
                                <Row gutter={[12, 8]}>
                                    {prop.searchForm(searchFormRef)}
                                </Row>
                            </div>
                            <div hidden>
                                <Form.Item name={'onSearchBeginning'} initialValue={0} noStyle/>
                            </div>
                        </div>
                    }
                    {
                        prop?.contentBetweenSearchAndTable
                    }
                </Form>
            </div>
            <div className={'ord-container-box ord-crud-list' + prop?.classNameTable}>
                <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}
                     className={"mb-3"}>
                    {
                        prop.contentTopTable
                    }
                    {/*{*/}
                    {/*    hiddenTopAction !== true &&*/}
                    {/*    <div className={"text-right"} style={{flex: 1, display: "ruby", width: "100%"}}>*/}
                    {/*        {prop?.topActionContent}*/}
                    {/*        <TopAction topActions={prop?.topActions}/>*/}
                    {/*    </div>*/}
                    {/*}*/}
                </div>
                <AntTableWithDataPaged searchForm={searchFormRef}
                                       rowKey={prop?.tableRowKey}
                                       getPageResult={(d) => {
                                           if (d.body) {
                                               d.body = Utils.omitPagedResultCommon(d.body);
                                           }

                                           const fixSearchValue = prop?.fixValueSearch || {};
                                           return stored.apiService().getPaged({
                                               body: {
                                                   ...d.body,
                                                   ...fixSearchValue
                                               }
                                           }, {})
                                       }}
                                       columns={prop.columns}
                                       searchData={stored.searchDataState}
                                       refreshDatasource={stored.refreshDataState}
                                       rowSelection={prop.rowSelection}
                                       onChangePageResult={(d) => {
                                           if (prop.onChangePageResult) {
                                               prop.onChangePageResult(d);
                                           }
                                           if (stored) {
                                               stored.setPageResult(d);
                                           }
                                       }}
                                       tableSummary={prop.tableSummary}
                                       hidePagination={prop.hidePagination}
                                       onExpand={prop.onExpand}
                />
            </div>
            {
                (!!prop.entityForm) &&
                <OrdCreateOrUpdateModal stored={prop.stored}
                                        entityForm={prop.entityForm}
                                        fieldsNotReset={prop.fieldsNotReset}
                                        tabFieldMap={prop.tabFieldMap}
                                        onSavedSuccess={prop.onEntitySavedSuccess}
                />
            }
            {/*</HotkeysProvider>*/
            }
        </>
    )
        ;
}
export default observer(OrdCrudPageTab);

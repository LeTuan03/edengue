import {observer} from "mobx-react-lite";
import React, {useCallback, useEffect, useMemo, useState} from "react";
import {CommonListStore} from "@ord-core/base/CommonListStore";
import uiUtils from "@ord-core/utils/ui.utils";
import UiUtils from "@ord-core/utils/ui.utils";
import {
    Button,
    Checkbox,
    Col,
    Divider,
    Form,
    FormInstance,
    Popover,
    Row,
    TableColumnsType,
    theme,
} from "antd";
import {Trans, useTranslation} from "react-i18next";
import {TableRowSelection} from "antd/es/table/interface";
import {TopAction} from "@ord-components/crud/TopAction";
import {AntTableWithDataPaged} from "@ord-components/table/AntTableWithDataPaged";
import {useWatch} from "antd/es/form/Form";
import _, {debounce} from "lodash";
import {HotkeysProvider} from "react-hotkeys-hook";
import OrdCreateOrUpdateModal from "@ord-components/crud/OrdCreateOrUpdateModal";
import {PageTopTitleAndAction} from "@ord-components/common/page/PageTopTitleAndAction";
import Utils from "@ord-core/utils/utils";
import {DownOutlined, SettingOutlined, UpOutlined} from "@ant-design/icons";
import {ShopSettingApiResourceService} from "@api/my-shop/ShopSettingApiResourceService";

interface IProp {
    searchForm?: (form: FormInstance) => React.ReactNode,
    initSearchFormData?: any,
    resetValueSearch?: any,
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
    onSearchSuccess?: (entityDto: any) => void,
    hiddenTopAction?: boolean;
    classNameTable?: string;
    tableKey?: string;

    contentBetweenSearchAndTable?: React.ReactNode;
    contentTopTable?: React.ReactNode;
    tableRowKey?: string;
    tableSummary?: (data: any) => React.ReactNode;
    tableBordered?: boolean;
    displayCustomColumns?: boolean;
    columnFilters?: { dataIndex: string, title: string, required?: boolean }[]
    hidePagination?: boolean;
    addNewCheckBox?: boolean;
    showBtnEditOnModalCrud?: boolean;
    fieldsNotReset?: string[],
}

export interface IActionBtn {
    title?: 'addNew' | 'exportExcel' | string;
    icon?: React.ReactNode;
    onClick?: () => void;
    permission?: string;
    content?: React.ReactNode;
    disable?: boolean
}


const OrdCrudPage = (prop: IProp) => {
    const {stored, hiddenTopAction} = prop;
    const {t} = useTranslation([prop.stored.getNamespaceLocale() || 'common']);
    const {t: tCommon} = useTranslation(['common']);

    const defaultCheckedList = prop.columns
        .filter(({dataIndex, hidden}: any) => (dataIndex && !hidden))
        .map((item: any) => ({dataIndex: item.dataIndex, title: item.title}));

    const [columnsChecked, setColumnsChecked] = useState(defaultCheckedList);
    const [columnsChange, setColumnsChange] = useState(defaultCheckedList);
    const [isOpenFilterColumn, setIsOpenFilterColumn] = useState(false);
    const [searchFormRef] = Form.useForm();

    // Tạo phạm vi hotkey ngẫu nhiên
    const scopeId = React.useMemo(() => `crudPageScope-${Utils.randomString(16)}`, []);

    const options = useMemo(() =>
            prop.columnFilters ? prop.columnFilters
                .map(({dataIndex, title, required}: any) => ({
                    label: title,
                    value: dataIndex,
                    disabled: required,
                    checked: required
                })) : []
        , [prop.columns, prop.columnFilters])

    const handleFilterColumnChange = useCallback((value: any) => {
        const checkedColumns = options.filter(option =>
            value.includes(option.value)
        );

        setColumnsChange(
            checkedColumns.map(x => ({
                dataIndex: x.value,
                title: x.label
            }))
        );
    }, [options]);

    const handleUpdateColumns = useCallback(() => {
        setColumnsChecked(columnsChange);
        setIsOpenFilterColumn(false);

        ShopSettingApiResourceService.updateFilterTable({
            body: {
                name: `User:${prop.tableKey}:Table:ShowColumn`,
                value: JSON.stringify(columnsChange)
            }
        }).then();
    }, [columnsChange, prop.tableKey]);

    const renderColumnAction = () => {
        return <Popover
            placement="bottomRight"
            overlayClassName="app"
            open={isOpenFilterColumn}
            onOpenChange={(value: boolean) => setIsOpenFilterColumn(value)}
            style={{width: 450}}
            trigger="click"
            title={"Danh sách các trường thông tin hiển thị"}
            content={
                <div className="max-w-[350px] mt-[10px]">
                    <Checkbox.Group className="flex flex-col gap-3"
                                    value={columnsChange.map(x => x.dataIndex)}
                                    onChange={handleFilterColumnChange}
                    >
                        <Row gutter={[16, 16]}>
                            {options.map(option => (
                                <Col span={12} key={option.value}>
                                    <Checkbox value={option.value} disabled={option.disabled as any}
                                              checked={option.checked as any}>{t(option.label)}</Checkbox>
                                </Col>
                            ))}
                        </Row>
                    </Checkbox.Group>
                    <Button type="primary" className="w-full mt-[10px]" onClick={() => handleUpdateColumns()}>Áp
                        dụng</Button>
                </div>

            }>
            <p
                className="flex items-center gap-2 mt-[-10px] font-medium cursor-pointer min-w-max"
                onClick={() => setIsOpenFilterColumn(!isOpenFilterColumn)}
            >
                <span>Hiển thị {columnsChecked.length}/ {options.length} cột</span>
                <span className={`transition-transform duration-300 ${isOpenFilterColumn ? 'rotate-180' : ''}`}>
                    <DownOutlined/>
                </span>
            </p>
        </Popover>;
    }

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

    useEffect(() => {
        if (prop.tableKey && prop.displayCustomColumns) {
            ShopSettingApiResourceService.getFilterTableSetting({key: prop.tableKey}).then(res => {
                if (res?.value) {
                    const lstColumns = JSON.parse(res.value) as { dataIndex: string, title: string }[];
                    const lstColumnsChecked = prop.columnFilters?.filter(({dataIndex, required}: any) =>
                        lstColumns.some(column => column.dataIndex === dataIndex) || required
                    ).map(({dataIndex, title}: any) => ({dataIndex, title})) || [];

                    setColumnsChecked(lstColumnsChecked);
                    setColumnsChange(lstColumnsChecked);
                }
            });
        }
    }, []);

    const newColumns = useMemo(() =>
            prop.columns.map((item: any) => ({
                ...item,
                hidden: item.dataIndex && !columnsChecked?.find(x => x.dataIndex === item.dataIndex),
            }))
        , [columnsChecked, prop.columns]);

    useEffect(() => {
        if (columnsChecked) {
            stored.searchFormRef?.setFieldValue('columns', columnsChecked);
        }
    }, [columnsChecked]);

    return (
        <>
            <HotkeysProvider initiallyActiveScopes={[scopeId]}>
                {
                    hiddenTopAction !== true &&
                    <PageTopTitleAndAction>
                        <>
                            {prop?.topActionContent}
                            <TopAction topActions={prop?.topActions} hotkeyScope={scopeId}/>
                        </>
                    </PageTopTitleAndAction>
                }
                <Form form={searchFormRef} className={'crud-search-box'}
                      initialValues={prop?.initSearchFormData}
                      layout='vertical'
                      disabled={stored.disableFormSearch}
                      onFinish={debounce((d) => {
                          stored.searchData(d)

                      }, 250)}
                      onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                    {

                        (prop.searchForm) &&
                        <div className={'ord-container-box'}>
                            <Row gutter={[16, 8]}>
                                {prop.searchForm(searchFormRef)}
                            </Row>
                            <div hidden>
                                <Form.Item name={'onSearchBeginning'} initialValue={0} noStyle/>
                                {prop.displayCustomColumns && <Form.Item name={'columns'} noStyle/>}
                            </div>

                        </div>
                    }
                    {
                        prop?.contentBetweenSearchAndTable
                    }
                </Form>
                <div className={'ord-container-box ord-crud-list' + prop?.classNameTable}>
                    <Form form={searchFormRef} className={'crud-search-box'}
                          initialValues={prop?.initSearchFormData}
                          layout='vertical'
                          onFinish={debounce((d) => {
                              stored.searchData(d)
                              if (prop.onSearchSuccess) {
                                  prop.onSearchSuccess(d)
                              }
                          }, 250)}
                          onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                        <div className="flex mb-0">
                            {
                                prop.contentTopTable
                            }
                            {prop.displayCustomColumns && <div className="flex ml-auto">{renderColumnAction()}</div>}
                        </div>
                        <Form.Item hidden name={'hotKeyScopeId'} initialValue={scopeId}></Form.Item>
                    </Form>

                    <AntTableWithDataPaged searchForm={searchFormRef}
                                           rowKey={prop?.tableRowKey}
                                           getPageResult={(d) => {
                                               if (d.body) {
                                                   d.body = Utils.omitPagedResultCommon(d.body);
                                               }
                                               const resetValueSearch = prop?.resetValueSearch || {};
                                               return stored.apiService().getPaged({
                                                   body: {
                                                       ...d.body,
                                                       ...resetValueSearch
                                                   }
                                               }, {})
                                           }}
                                           columns={newColumns}
                                           summary={prop?.tableSummary}
                                           bordered={prop?.tableBordered}
                                           searchData={stored.searchDataState}
                                           refreshDatasource={stored.refreshDataState}
                                           rowSelection={prop.rowSelection}
                                           onChangePageResult={(d) => {
                                               if (stored) {
                                                   stored.setPageResult(d);
                                               }

                                           }}
                                           hidePagination={prop.hidePagination}
                    />
                </div>
                {
                    (!!prop.entityForm) &&
                    <OrdCreateOrUpdateModal stored={prop.stored}
                                            entityForm={prop.entityForm}
                                            addNewCheckBox={prop.addNewCheckBox}
                                            onSavedSuccess={prop.onEntitySavedSuccess}
                                            hotkeyScope={scopeId}
                                            fieldsNotReset={prop.fieldsNotReset}
                                            showEditBtn={prop.showBtnEditOnModalCrud}
                    />
                }
            </HotkeysProvider>

        </>
    );
}
export default observer(OrdCrudPage);

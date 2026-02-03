import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Form, Input, Row, Table, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import { EpidemicMonitoringFilter } from "../../EpidemicMonitoringFilter";
import { TopAction } from "@ord-components/crud/TopAction";
import { debounce } from "lodash";
import Utils from "@ord-core/utils/utils";
import { useWatch } from "antd/es/form/Form";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import { ReportLargeScaleSummaryApiResourceService } from "@api/my-shop/ReportLargeScaleSummaryApiResourceService";
import DateUtil from "@ord-core/utils/date.util";
import './CreateOrUpdateForm.scss';
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";

const ListReportLargeScaleDetail = (prop:{isActive: boolean}) => {
    const { reportLargeScaleSummaryReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const [searchFormRef] = Form.useForm();
    const [detailFormRef] = Form.useForm();
    const [mode, setMode] = useState<number>(1);
    const extendResetTick = useWatch('extendResetTick', searchFormRef);

    useEffect(() => {
        if (extendResetTick) {
            const excludedFields = Utils.getFieldNotRestByUser(user);
            const formValues = searchFormRef.getFieldsValue();
            const resetFields = Object.keys(formValues).filter(field => !excludedFields.includes(field));
            searchFormRef.resetFields(resetFields);
            searchFormRef.submit();
        }
    }, [useWatch('extendResetTick', searchFormRef)]);

    useEffect(() => {
        if (mainStore) {
            mainStore.setSearchFormRef(searchFormRef);
        }
    }, []);
    useEffect(() => {
        if (prop.isActive) {
            searchFormRef.submit();
        }
    }, [prop.isActive]);
    const communeId = useWatch('communeId', searchFormRef);
    const districtId = useWatch('districtId', searchFormRef);
    const provinceId = useWatch('provinceId', searchFormRef);

    const onSearch = () => {
        const isCommune = !Utils.isNullOrEmpty(communeId);
        const isDistrict = !Utils.isNullOrEmpty(districtId);
        const isProvince = !Utils.isNullOrEmpty(provinceId);
        if (isCommune) { setMode(3) }
        else if (isDistrict) { setMode(2) }
        else if (isProvince) { setMode(1) }
        else { setMode(0) }
    }
    const thClassName = "py-2 px-1 border border-gray-200";
    const { t } = useTranslation('report-large-scale-outbreak');

    const topActions: IActionBtn[] = [
        {
            title: 'print',
            permission: 'EpidemicMonitoring.DengueCase.GetPaged',
            onClick: () => {
                handlerPrint();
            }
        },
        {
            title: 'exportExcel',
            permission: 'EpidemicMonitoring.DengueCase.GetPaged',
            onClick: () => {
                handlerExcel();
            }
        },
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportLargeScaleSummaryApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileReportName');
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm()
        } finally {
            uiUtils.clearBusy();
        }
    }
    const handlerPrint = async () => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportLargeScaleSummaryApiResourceService.printReport({
                body: {
                    ...mainStore.searchFormRef?.getFieldsValue()
                }
            }, {
                responseType: 'blob'
            }) as any;
            uiUtils.showPrintWindow(resultBlob);
        } catch (error) {
            uiUtils.showError(t('API call failed'))
        } finally {
            uiUtils.clearBusy();
        }
    };
    return (
        <div className="large-scale-table">
            <div className={'ord-container-box'}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    className={"mb-3"}>
                    {
                        <span className={"text-primary font-bold"}>{t('textFilterMonthWeek')}</span>
                    }
                    {
                        <div className={"text-right"} style={{ flex: 1, display: "ruby", width: "100%" }}>
                            <TopAction topActions={topActions} />
                        </div>
                    }
                </div>

                <Form form={searchFormRef} className={'crud-search-box'}
                    layout='vertical'
                    onFinish={debounce((d) => {
                        ReportLargeScaleSummaryApiResourceService.report({
                            body: d
                        }).then(ret => {
                            if (ret.isSuccessful) {
                                detailFormRef.setFieldsValue(ret.data)
                                onSearch()
                            } else {
                                uiUtils.showError(ret.errorTranslate);
                                detailFormRef.setFieldsValue(null)
                            }
                        });
                    }, 250)}
                    onFinishFailed={() => uiUtils.showCommonValidateForm()}>
                    {
                        <div style={{
                            padding: 0,
                            marginBottom: 0,
                            paddingTop: 1,
                            display: "flex",
                            alignItems: "flex-start"
                        }}>
                            <div style={{ flex: 3 }}>
                                <Row gutter={[12, 8]}>
                                    <EpidemicMonitoringFilter requiredMonthWeek />
                                </Row>
                            </div>
                            <div hidden>
                                <Form.Item name={'onSearchBeginning'} initialValue={0} noStyle />
                            </div>
                        </div>
                    }

                </Form>
            </div>
            <div className={'ord-container-box ord-crud-list div-aggregate-outbreak'}>
                <div className="mt-2 mb-5"><span
                    className={"text-primary font-bold"}>{t('tab2BaoCao')}</span></div>
                <Form form={detailFormRef}>
                    <Row gutter={16}>
                        <ColSpanResponsive span={24}>
                            {/* <div className="div-aggregate-outbreak"> */}
                            <table className="min-w-full disabled">
                                <thead className="ant-table-thead">
                                    <tr>
                                        <th className={thClassName + ' w-[50px] text-center'} rowSpan={2}>
                                            {t('tableHeader1No')}
                                        </th>
                                        <th className={thClassName + ' w-[150px] text-center'} rowSpan={2}>
                                            {mode != 0 ? t('tableHeader1Address') : t('tableHeader1AddressProvince')}
                                        </th>
                                        {mode == 3 ?
                                            <th className={thClassName + ' w-[200px] text-center'} rowSpan={2}>
                                                {t('tableHeader1Date')}
                                            </th> :
                                            <th className={thClassName + ' w-[100px] text-center'} rowSpan={2}>
                                                {t('tableHeader1Date')}
                                            </th>
                                        }

                                        {(mode == 1 || mode == 0) &&
                                            <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                                {t('tableHeader1Commune')}
                                            </th>}
                                        {(mode == 1 || mode == 2 || mode == 0) &&
                                            <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                                {t('tableHeader1Hamlet')}
                                            </th>}
                                        <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                            {t('tableHeader1Family')}
                                        </th>
                                        <th className={thClassName + ' text-center'} colSpan={4}>
                                            {t('tableHeader1Device')}
                                        </th>
                                        <th className={thClassName + ' w-[150px] text-center'} rowSpan={2}>
                                            {t('tableHeader1Source')}
                                        </th>
                                        <th className={thClassName + ' w-[80px] text-center'} rowSpan={2}>
                                            {t('tableHeader1Detect')}
                                        </th>
                                    </tr>
                                    <tr>
                                        <th className={thClassName + ' w-[80px] text-center'}>
                                            {t('tableHeader21')}
                                        </th>
                                        <th className={thClassName + ' w-[80px] text-center'}>
                                            {t('tableHeader22')}
                                        </th>
                                        <th className={thClassName + ' w-[120px] text-center'}>
                                            {t('tableHeader23')}
                                        </th>
                                        <th className={thClassName + ' w-[80px] text-center'}>
                                            {t('tableHeader24')}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <Form.List name="reportDetails">
                                        {(fields, { add, remove }) => (
                                            <>
                                                {fields.map(({ key, name, ...restField }, index) => (
                                                    <tr className="even:bg-gray-50 grid-form" key={key}>
                                                        <td className="text-center">
                                                            <span>{index + 1}</span>
                                                        </td>
                                                        <td style={{ textAlign: 'left' }}>
                                                            <span >{detailFormRef.getFieldValue(["reportDetails", name, "hamletName"])}</span>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields, { add, remove }) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName, ...restField }, index) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ display: 'flex' }} >
                                                                                        <span>
                                                                                            {t('numberOrder')} {detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "numberOrder"])} &nbsp;
                                                                                            {mode == 3 && <span>
                                                                                                {DateUtil.showWithFormat(detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "containmentTime"]), 'dd/MM/yyyy')}
                                                                                            </span>}
                                                                                        </span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        {(mode == 1 || mode == 0) &&
                                                            <td>
                                                                <table className="child-table"><tbody>
                                                                    <Form.List name={[name, "details"]}>
                                                                        {(childFields, { add, remove }) => (
                                                                            <>
                                                                                {childFields.map(({ key, name: childName, ...restField }, index) => (
                                                                                    <tr key={key}>
                                                                                        <td style={{ textAlign: 'end' }}>
                                                                                            <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "totalCommune"])}</span>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                            </>
                                                                        )}
                                                                    </Form.List>
                                                                </tbody></table>
                                                            </td>}
                                                        {(mode == 1 || mode == 2 || mode == 0) &&
                                                            <td>
                                                                <table className="child-table"><tbody>
                                                                    <Form.List name={[name, "details"]}>
                                                                        {(childFields, { add, remove }) => (
                                                                            <>
                                                                                {childFields.map(({ key, name: childName, ...restField }, index) => (
                                                                                    <tr key={key}>
                                                                                        <td style={{ textAlign: 'end' }}>
                                                                                            <span>
                                                                                                {detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "totalHamlet"])}
                                                                                            </span>
                                                                                        </td>
                                                                                    </tr>
                                                                                ))}
                                                                            </>
                                                                        )}
                                                                    </Form.List>
                                                                </tbody></table>
                                                            </td>}
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'end' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "totalHousehold"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'end' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "totalMachines"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'end' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "totalULV"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'left' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "chemicalName"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'end' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "fewUsed"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'end' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "budget"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                        <td>
                                                            <table className="child-table"><tbody>
                                                                <Form.List name={[name, "details"]}>
                                                                    {(childFields) => (
                                                                        <>
                                                                            {childFields.map(({ key, name: childName }) => (
                                                                                <tr key={key}>
                                                                                    <td style={{ textAlign: 'end' }}>
                                                                                        <span>{detailFormRef.getFieldValue(["reportDetails", name, "details", childName, "newCasesAfter14Days"])}&nbsp;</span>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </>
                                                                    )}
                                                                </Form.List>
                                                            </tbody></table>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </>
                                        )}
                                    </Form.List>
                                    <tr className="even:bg-gray-50 grid-form">
                                        <td className="text-center" colSpan={2}>
                                            {t('Sum')}
                                        </td>
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ display: 'flex' }} >
                                                                        {t('numberOrder')} {detailFormRef.getFieldValue(["summary", childName, "numberOrder"])} &nbsp;
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                        {(mode == 1 || mode == 0) &&
                                            <td>
                                                <table className="child-table"><tbody>
                                                    <Form.List name={['summary']}>
                                                        {(childFields) => (
                                                            <>
                                                                {childFields.map(({ key, name: childName }) => (
                                                                    <tr key={key}>
                                                                        <td style={{ textAlign: 'end' }}>
                                                                            <span>{detailFormRef.getFieldValue(["summary", childName, "totalCommune"])}</span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </>
                                                        )}
                                                    </Form.List>
                                                </tbody></table>
                                            </td>}
                                        {(mode == 1 || mode == 2 || mode == 0) &&
                                            <td>
                                                <table className="child-table"><tbody>
                                                    <Form.List name={['summary']}>
                                                        {(childFields) => (
                                                            <>
                                                                {childFields.map(({ key, name: childName }) => (
                                                                    <tr key={key}>
                                                                        <td style={{ textAlign: 'end' }}>
                                                                            <span>{detailFormRef.getFieldValue(["summary", childName, "totalHamlet"])}</span>
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </>
                                                        )}
                                                    </Form.List>
                                                </tbody></table>
                                            </td>}
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ textAlign: 'end' }}>
                                                                        <span>{detailFormRef.getFieldValue(["summary", childName, "totalHousehold"])}&nbsp;</span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ textAlign: 'end' }}>
                                                                        <span>{detailFormRef.getFieldValue(["summary", childName, "totalMachines"])}&nbsp;</span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ textAlign: 'end' }}>
                                                                        <span>{detailFormRef.getFieldValue(["summary", childName, "totalULV"])}&nbsp;</span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                        <td>
                                        </td>
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ textAlign: 'end' }}>
                                                                        <span>{detailFormRef.getFieldValue(["summary", childName, "fewUsed"])}&nbsp;</span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ textAlign: 'end' }}>
                                                                        <span>{detailFormRef.getFieldValue(["summary", childName, "budget"])}&nbsp;</span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                        <td>
                                            <table className="child-table"><tbody>
                                                <Form.List name={['summary']}>
                                                    {(childFields) => (
                                                        <>
                                                            {childFields.map(({ key, name: childName }) => (
                                                                <tr key={key}>
                                                                    <td style={{ textAlign: 'end' }}>
                                                                        <span>{detailFormRef.getFieldValue(["summary", childName, "newCasesAfter14Days"])}&nbsp;</span>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </>
                                                    )}
                                                </Form.List>
                                            </tbody></table>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                            {/* </div> */}
                        </ColSpanResponsive>
                    </Row>
                </Form>
            </div>
        </div>)
}

export default ListReportLargeScaleDetail

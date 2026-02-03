import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Button, Form, Modal, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { DetailCaseCreateOrUpdateForm } from "@pages/EpidemicMonitoring/DengueCase/DetailCase/CreateOrUpdateForm";
import { observer } from "mobx-react-lite";
import DateUtil from "@ord-core/utils/date.util";
import ImportDetailCaseModal from "./Import/ImportDetailCaseModal";
import { StatusDetailCaseCell } from "@pages/EpidemicMonitoring/DengueCase/DetailCase/StatusDetailCaseCell";
import { DetailCasePagingInputDto, DetailCaseViewDto, DetailedCaseDto } from "@api/my-shop/index.defs";
import { DetailCasesFilter } from "@pages/EpidemicMonitoring/DengueCase/DetailCase/DetailCasesFilter";
import Utils from "@ord-core/utils/utils";
import { PERMISSION_APP } from "@ord-core/config/permissions";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { DetailCaseApiResourceService } from "@api/my-shop/DetailCaseApiResourceService";
import { CheckOutlined, EditOutlined } from "@ant-design/icons";
import VerifyEangueCaseForm from "./VerifyDengueCaseInfoForm";
import { detailCaseTabFieldMap } from "@pages/EpidemicMonitoring/DengueCase/DetailCase/detailCaseTabFieldMap";

const DetailCase: React.FC = () => {
    const { detailCaseStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('detail-case');
    const user = sessionStore.appSession.user;
    const [verifyForm] = Form.useForm();
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    const [selectedDanugueId, setSelectedDangueId] = useState<string | undefined>();
    const [isReadOnlyVerify, setReadOnlyVerify] = useState(false);
    const [isShowVerifyModal, setShowVerifyModal] = useState(false);
    const handleVerifyInfo = async (dto: DetailCaseViewDto, readOnly: boolean) => {

        const result = await DetailCaseApiResourceService.verifyInfo({ id: dto.id! });
        verifyForm.setFieldsValue(result);
        setSelectedDangueId(dto.id);
        setReadOnlyVerify(readOnly);
        setShowVerifyModal(true);
    };

    const handleSubmitVerify = async () => {
        const values = await verifyForm.validateFields();
        await DetailCaseApiResourceService.updateVerifyInfo({
            id: selectedDanugueId!,
            body: values
        });
        uiUtils.showSuccess(t('verifySuccess'));
        setShowVerifyModal(false);

        mainStore.triggerReload(); //  Cập nhật bảng ngay sau khi update

    };
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'fullName',
            dataIndex: 'fullName',
            width: 120,
        },
        {
            title: 'hospitalAdmissionDiagnosisName',
            dataIndex: 'hospitalAdmissionDiagnosisName',
            width: 150,
        },
        {
            dataIndex: 'hospitalDischargeDiagnosisName',
            title: 'hospitalDischargeDiagnosisName',
            width: 150,
        },
        {
            dataIndex: 'permanentAddress.houseNumber',
            title: 'houseNumber',
            width: 300,
            render: (value, dto) => {
                return dto.permanentAddress.fullAddress;
            }
        },
        {
            dataIndex: 'healthcareHospital',
            title: 'healthcareHospital',
            width: 120,
        },
        {
            dataIndex: 'reportingHospital',
            title: 'reportingHospital',
            width: 120,
        },
        {
            dataIndex: 'diseaseStartDate',
            title: 'diseaseStartDate',
            width: 100,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.diseaseStartDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'hospitalizationDate',
            title: 'hospitalizationDate',
            width: 100,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.hospitalizationDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'reportDate',
            title: 'reportDate',
            width: 100,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.reportDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'status',
            title: 'status',
            width: 100,
            render: (value, dto) => {
                return <>
                    <StatusDetailCaseCell status={value} />
                </>
            }
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'EpidemicMonitoring.DengueCase',
                onClick: (d) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                }
            },
            {
                title: 'edit',
                permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
                },
                hiddenIf: (d: DetailCaseViewDto) => {
                    return d.creatorId != user?.id && !user?.isSuperAdmin;
                },
            },
            {
                title: 'remove',
                permission: 'EpidemicMonitoring.DengueCase.Remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                },
                hiddenIf: (d: DetailCaseViewDto) => {
                    return d.creatorId != user?.id && !user?.isSuperAdmin;
                },
            },
            {
                title: 'updateVerifyInfo',  // Giữ title là string
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: DetailCaseViewDto) => {
                    handleVerifyInfo(d, false); // Editable
                },
                content: (record: DetailCaseViewDto) => {
                    if (record.status === 'VERIFIED') {
                        return (
                            <div>
                                <EditOutlined style={{ marginRight: '10px', color: '#2D336B' }} />
                                {t('updateVerifyInfo')}
                            </div>
                        );
                    } else if (record.status === 'NOT_VERIFIED') {
                        return (
                            <div>
                                <CheckOutlined style={{ marginRight: '10px', color: '#2D336B' }} />
                                {t('verify')}
                            </div>
                        );
                    } else {
                        return null; // Nếu không phải VERIFIED hoặc NOT_VERIFIED thì không render gì
                    }
                }
            }

        ],
        ns: mainStore.getNamespaceLocale()
    });

    const topActions: IActionBtn[] = [
        {
            title: 'exportExcel',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                handlerExcel().then();
            }
        },
        {
            title: 'importExcel',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                setOpenImportModal(true);
            }
        },
        {
            title: 'addNew',
            permission: 'EpidemicMonitoring.DengueCase.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        },


    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await DetailCaseApiResourceService.exportExcel(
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

    const [openImportModal, setOpenImportModal] = useState(false);
    const onCloseImport = () => {
        setOpenImportModal(false);
        mainStore.refreshGridData();
    }
    return (
        <>
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<><span
                    className={"text-primary font-bold mt-2"}>{t('pageTitle')}</span></>}
                textFilter={t('textFilter')}
                fieldsNotReset={listFieldNotReset}
                searchForm={(f) => <DetailCasesFilter
                    placeHolder={t('searchPlaceHold')} />}
                entityForm={form => <DetailCaseCreateOrUpdateForm />}
                tabFieldMap={detailCaseTabFieldMap}
            ></OrdCrudPageTab>
            <ImportDetailCaseModal isVisible={openImportModal} onClose={onCloseImport} />

            <Modal
                open={isShowVerifyModal}
                width={800}
                title={isReadOnlyVerify ? t('verifyOutbreakInfo') : t('verifyOutbreakInfoUpdate')}
                onCancel={() => setShowVerifyModal(false)}
                footer={[
                    <Button key="cancel" onClick={() => setShowVerifyModal(false)}>
                        {t('cancel')}
                    </Button>,
                    !isReadOnlyVerify && (
                        <Button key="submit" type="primary" onClick={handleSubmitVerify}>
                            {t('confirm')}
                        </Button>
                    )
                ]}
                destroyOnClose
            >
                <Form form={verifyForm} layout="vertical">
                    <VerifyEangueCaseForm readOnly={isReadOnlyVerify} form={verifyForm} />
                </Form>
            </Modal>
        </>)
}
export default observer(DetailCase);


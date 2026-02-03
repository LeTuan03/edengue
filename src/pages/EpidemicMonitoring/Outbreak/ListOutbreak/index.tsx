import React, { useEffect, useState } from "react";
import { useStore } from "@ord-store/index";
import { Button, Form, Modal, Select, Space, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import { OutbreakFilter } from "@pages/EpidemicMonitoring/Outbreak/ListOutbreak/OutbreakFilter";
import { observer } from "mobx-react-lite";
import DateUtil from "@ord-core/utils/date.util";
import {
    CommonResultDtoOutbreakEntity,
    OutbreakPagedOutputDto,
    StatusOutbreakEnum,
    StatusVerifyOutbreakEnum
} from "@api/my-shop/index.defs";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import ListDetailCaseModal from "@pages/EpidemicMonitoring/Outbreak/ListDetailCaseModal";
import { VerifyOutbreakForm } from "@pages/EpidemicMonitoring/Outbreak/ListOutbreak/VerifyOutbreakForm";
import Utils from "@ord-core/utils/utils";
import { OutbreakApiResourceService } from "@api/my-shop/OutbreakApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import UiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import VerifyOutbreakInfoForm from "./VerifyOutbreakInfoViewForm";
import { CheckOutlined, EditOutlined } from "@ant-design/icons";
import SendNotificationOutbreakModal from "./SendNotificationOutbreakModal";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { StatusVerifyCaseCell } from "./StatusVerifyCaseCell";

const ListOutbreak: React.FC = () => {
    const { outbreakStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('outbreak');
    const { t: tEnum } = useTranslation('enum');
    const [isShowModal, setShowModal] = useState(false);
    const [outbreakId, setOutbreakId] = useState<string>();
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    const [isShowVerifyModal, setShowVerifyModal] = useState(false);
    const [isReadOnlyVerify, setReadOnlyVerify] = useState(false);
    const [verifyForm] = Form.useForm();
    const [selectedOutbreakId, setSelectedOutbreakId] = useState<string | undefined>();
    const [openSendNotification, setOpenSendNotification] = useState<boolean>(false);
    const [selectedOutbreak, setSelectedOutbreak] = useState<OutbreakPagedOutputDto>();

    const user = sessionStore.appSession.user;

    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    const showListPatient = (dto: OutbreakPagedOutputDto) => {
        setOutbreakId(dto.id);
        setShowModal(true);
    }

    const closeModal = () => {
        setShowModal(false)
    }

    const handleVerifyInfo = async (dto: OutbreakPagedOutputDto, readOnly: boolean) => {

        const result = await OutbreakApiResourceService.verifyInfo({ id: dto.id! });
        verifyForm.setFieldsValue(result);
        setSelectedOutbreakId(dto.id);
        setReadOnlyVerify(readOnly);
        setShowVerifyModal(true);

    };

    const handleSubmitVerify = async () => {
        const values = await verifyForm.validateFields();
        await OutbreakApiResourceService.updateVerifyInfo({
            id: selectedOutbreakId!,
            body: values
        });
        uiUtils.showSuccess(t('verifySuccess'));
        setShowVerifyModal(false);

        mainStore.triggerReload(); //  Cập nhật bảng ngay sau khi update
    };

    const statusOptions = [
        { value: StatusOutbreakEnum.PENDING, label: tEnum('ComboEnum.StatusOutbreakEnum.PENDING') },
        { value: StatusOutbreakEnum.IN_PROGRESS, label: tEnum('ComboEnum.StatusOutbreakEnum.IN_PROGRESS') },
        { value: StatusOutbreakEnum.COMPLETED, label: tEnum('ComboEnum.StatusOutbreakEnum.COMPLETED') }
    ];

    const updateStatus = (id?: string, status?: StatusOutbreakEnum) => {
        if (!id || !status) {
            UiUtils.showError("Thiếu thông tin id hoặc status");
            return;
        }

        try {
            UiUtils.setBusy();
            OutbreakApiResourceService.updateHandleOutbreak({
                id,
                status
            }).then((result: CommonResultDtoOutbreakEntity) => {
                if (result.isSuccessful) {
                    UiUtils.showSuccess("Cập nhật trạng thái xử lý thành công.");
                    mainStore.triggerReload();
                } else {
                    UiUtils.showError(result.errorMessage);
                }
            })
        } catch (error: any) {
            UiUtils.showError("Có lỗi khi cập nhật: " + (error?.message || ""));
            throw error;
        } finally {
            UiUtils.clearBusy();
        }
    }

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'code',
            dataIndex: 'code',
            width: 150,
            sorter: true
        },
        {
            title: 'Address',
            dataIndex: 'address',
            width: 200
        },
        {
            title: 'verifyInfo',
            width: 200,
            render: (value, dto: OutbreakPagedOutputDto) => {
                return <>
                    {dto.provinceName && dto.fullNameVerify && <>{dto.provinceName} - </>}
                    {dto.fullNameVerify}
                    {dto.positionVerify && <> - {dto.positionVerify}</>}
                    {dto.workUnitVerify && <> - {dto.workUnitVerify}</>}
                    {dto.phoneNumberVerify && <> - {dto.phoneNumberVerify}</>}
                    {dto.emailVerify && <> - {dto.emailVerify}</>}
                </>;
            },
        },
        {
            title: 'totalCase',
            dataIndex: 'totalCase',
            width: 130,
            align: "right",
            render: (value, dto: OutbreakPagedOutputDto) => {
                return <a className="text-primary text-underline"
                    onClick={() => showListPatient(dto)}>{dto.totalCase}</a>;
            },
            sorter: true
        },
        {
            title: 'informationDate',
            dataIndex: 'informationDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.informationDate, 'dd/MM/yyyy');
            },
            sorter: true
        },
        {
            title: 'verificationDate',
            dataIndex: 'verificationDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.verificationDate, 'dd/MM/yyyy');
            },
            sorter: true
        },
        {
            title: 'handlingStartDate',
            dataIndex: 'handlingStartDate',
            width: 150,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.handlingStartDate, 'dd/MM/yyyy');
            },
            sorter: true
        },
        // {
        //     title: 'handleStatus',
        //     dataIndex: 'status',
        //     width: 130,
        //     render: (value, record: OutbreakPagedOutputDto) => (
        //         <Select
        //             disabled={record.statusVerify !== StatusVerifyOutbreakEnum.VERIFIED}
        //             value={value}
        //             style={{ width: 150 }}
        //             options={statusOptions}
        //             onChange={(newValue) => updateStatus(record.id, newValue)}
        //         />
        //     )
        // },
        {
            title: 'verificationStatus',
            dataIndex: 'statusVerify',
            width: 130,
            render: (value, dto: OutbreakPagedOutputDto) => {
                return <>
                    <StatusVerifyCaseCell status={value} />
                </>
            }
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.Outbreak',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'edit',
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
                }
            },
            // {
            //     title: 'verifyInfo',
            //     permission: 'ActivityMonitoring.Outbreak',
            //     onClick: (d: OutbreakPagedOutputDto) => {
            //         handleVerifyInfo(d, true); // View only
            //     }
            // },

            {
                title: 'updateVerifyInfo',
                permission: 'ActivityMonitoring.Outbreak.CreateOrUpdate',
                onClick: (d: OutbreakPagedOutputDto) => {
                    handleVerifyInfo(d, false); // Editable
                },
                content: (record: OutbreakPagedOutputDto) => {
                    if (record.statusVerify === StatusVerifyOutbreakEnum.VERIFIED) {
                        return (
                            <div>
                                <EditOutlined style={{ marginRight: '15px', color: '#2D336B' }} />
                                {t('updateVerifyInfo')}
                            </div>
                        );
                    } else if (record.statusVerify === StatusVerifyOutbreakEnum.UN_VERIFIED) {
                        return (
                            <div>
                                <CheckOutlined style={{ marginRight: '15px', color: '#2D336B' }} />
                                {t('verify')}
                            </div>
                        );
                    } else {
                        return null;
                    }
                }
            },
            // {
            //     title: 'sendNotification',
            //     permission: 'System.Notification.SendNotification',
            //     onClick: (d: any) => {
            //         setSelectedOutbreak(d);
            //         setOpenSendNotification(true);
            //     },
            //     content: (d: any) => (
            //         <div>
            //             <Space>
            //                 <IconlyLight
            //                     type="Notification.svg"
            //                     style={{
            //                         filter: 'invert(45%) sepia(68%) saturate(518%) hue-rotate(173deg) brightness(93%) contrast(92%)',

            //                     }}
            //                 />
            //                 {t('actionBtn.sendNotification')}
            //             </Space>
            //         </div>
            //     )
            // },
        ],
        ns: mainStore.getNamespaceLocale()
    });

    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await OutbreakApiResourceService.exportExcel(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileName');
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm()
        } finally {
            uiUtils.clearBusy();
        }
    }

    const topActions: IActionBtn[] = [
        {
            title: 'exportExcel',
            permission: 'ActivityMonitoring.Outbreak',
            onClick: () => {
                handlerExcel()
            }
        },
        // {
        //     title: 'addNew',
        //     // permission: 'Portal.Project.CreateOrUpdate',
        //     onClick: () => {
        //         mainStore.openCreateModal();
        //     }
        // }
    ];

    return (
        <div className="div-aggregate-outbreak">
            <OrdCrudPageTab
                stored={mainStore}
                topActions={topActions}
                columns={columns}
                fieldsNotReset={listFieldNotReset}
                contentTopTable={<span className="text-primary font-bold mt-2">{t('listOutbreak')}</span>}
                textFilter={t('textFilter')}
                searchForm={() => <OutbreakFilter placeHolder={t('searchPlaceHolder')} />}
                entityForm={() => <VerifyOutbreakForm />}
            />

            <ListDetailCaseModal
                isVisible={isShowModal}
                outbreakId={outbreakId}
                onClose={closeModal}
            />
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
                    <VerifyOutbreakInfoForm readOnly={isReadOnlyVerify} form={verifyForm} />
                </Form>
            </Modal>
            <SendNotificationOutbreakModal open={openSendNotification} onClose={() => setOpenSendNotification(false)}
                outbreak={selectedOutbreak}></SendNotificationOutbreakModal>
        </div>
    );
};

export default observer(ListOutbreak);

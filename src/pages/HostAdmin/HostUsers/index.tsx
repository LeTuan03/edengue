import React, { lazy, useState } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import UserCreateOrUpdateForm from "@pages/HostAdmin/HostUsers/CreateOrUpdateForm";
import { CheckCircleOutlined, DownOutlined, ExportOutlined, FileExcelOutlined, StopOutlined, UndoOutlined } from "@ant-design/icons";
import { UserDataColumns } from "@pages/HostAdmin/HostUsers/UserDataColumns";
import TableUtil from "@ord-core/utils/table.util";
import { MenuProps } from "antd/lib";
import { Button, Dropdown, Form, Input, Modal, Space } from "antd";
import { useTranslation } from "react-i18next";
import { IsActiveStatusCounterGroup } from "@ord-components/crud/counter-list/IsActiveStatusCounterGroup";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { HostUserApiResourceService } from "@api/my-shop/HostUserApiResourceService";
import UiUtils from "@ord-core/utils/ui.utils";
import { UserDto } from "@api/my-shop/index.defs";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import validateUtils from "@ord-core/utils/validate.utils";
import ChangePasswordForm from "./actions/ChangePasswordForm";


const User: React.FC = () => {
    const { hostUserListStore: mainStore } = useStore();
    const { hostUserListStore, sessionStore } = useStore();
    const { t } = useTranslation('user-list');
    const policies = {
        base: 'AuthPlugin.HostUser',
        addNew: 'AuthPlugin.HostUser.Create',
        edit: 'AuthPlugin.HostUser.Update',
        remove: 'AuthPlugin.HostUser.Remove',
        resetPassword: 'AuthPlugin.HostUser.ResetPassword',
        assignRole: 'AuthPlugin.HostUser.AssignRole',
        loginWithAccount: 'AuthPlugin.HostUser.LoginPasswordless'
    };
    const items: MenuProps['items'] = [
        {
            label:
                <a onClick={() => hostUserListStore.exportExcelPagedResult().then()} type={'text'}>
                    <Space>
                        <ExportOutlined />
                        {t('actionBtn.exportExcel')}
                    </Space>
                </a>,
            key: '1',
        },
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();

            const blobResult = await HostUserApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue()
                    }
                }, {
                responseType: 'blob'
            }) as any;

            const now = new Date();
            const pad = (n: number) => n.toString().padStart(2, '0');


            const formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;


            const fileName = `${t('fileExcel.FileReportName').replace('.xlsx', '')} ${formattedDate}.xlsx`;

            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm();
        } finally {
            uiUtils.clearBusy();
        }
    }
    const topActions: IActionBtn[] = [
        {
            title: 'exportExcel',
            onClick: () => {
                handlerExcel().then();
            }
        },
        {
            title: 'addNew',
            permission: policies.addNew,
            onClick: () => {
                hostUserListStore.openCreateModal();
            },
        }];

    const columns = TableUtil.getColumns<UserDto>(UserDataColumns, {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    HostUserApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        hostUserListStore.openViewDetailModal(ret);
                    });
                },
                permission: policies.base
            },
            {
                title: 'edit',
                onClick: (d) => {
                    HostUserApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        hostUserListStore.openUpdateModal(ret);
                    });
                },
                permission: policies.edit
            },
            // {
            //     title: 'changePassword',
            //     permission: policies.resetPassword,
            //     contentLazy: lazy(() => import("./actions/changePwdAction")),
            // },
            {
                title: t('changePassword'),
                permission: policies.resetPassword,
                onClick: (record: any) => {
                    openChangePasswordModal(record); // Tự mở modal bằng tay
                },
                content: (record: any) => (
                    <div>
                        <UndoOutlined style={{ marginRight: '5px' }} />
                        {t('changePasswords')}
                    </div>
                ),
            },

            {
                title: 'changeStatus',
                permission: policies.edit,
                hiddenIf: (u: UserDto) => {
                    return u?.level == "sa";
                },
                content: (record: any) => {
                    if (!record.isActive) {
                        return <>
                            <Space style={{
                                color: '#198519'
                            }}>
                                <CheckCircleOutlined />
                                {t('activeTemplate')}
                            </Space>
                        </>
                    } else {
                        return <>
                            <Space style={{
                                color: "#F00"
                            }}>
                                <StopOutlined />
                                {t('inactiveTemplate')}
                            </Space>
                        </>
                    }
                },
                onClick: (d: any) => {
                    UiUtils.setBusy();
                    HostUserApiResourceService.changeStatus({
                        body: {
                            id: d.id,
                            isActive: !d.isActive
                        }
                    }
                    ).then(res => {
                        if (res.isSuccessful) {
                            const content = t(((d.isActive ?? false) ? "inactiveSuccess" : "activeSuccess"), d) as string;
                            UiUtils.showSuccess(content);
                            hostUserListStore.refreshGridData().then();
                            hostUserListStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()))
                        } else {
                            UiUtils.showError(t(res.errorMessage ?? ""));
                        }
                    }).catch(ex => {
                        UiUtils.showError(t('actionFailed'));
                    }).finally(() => {
                        UiUtils.clearBusy();
                    })
                }
            },
            {
                title: 'remove',
                onClick: (d) => {
                    hostUserListStore.openRemoveById(d);
                },
                permission: policies.remove,
                hiddenIf: (u: UserDto) => {
                    return u?.id == sessionStore.userId;
                }
            }
        ],
        ns: hostUserListStore.getNamespaceLocale()
    });
    const [isShowChangePasswordModal, setShowChangePasswordModal] = useState(false);
    const [changePasswordForm] = Form.useForm();
    const [selectedUserRecord, setSelectedUserRecord] = useState<any>();

    const openChangePasswordModal = (record: any) => {
        setSelectedUserRecord(record);
        setShowChangePasswordModal(true);
        changePasswordForm.resetFields();
    };

    const handleSubmitChangePassword = async () => {
        try {
            const values = await changePasswordForm.validateFields();
            const result = await HostUserApiResourceService.changePasswordByAdmin({
                body: {
                    id: selectedUserRecord?.id,
                    rawNewPwd: values.rawNewPwd
                }
            });
            if (result.isSuccessful) {
                UiUtils.showSuccess(t('changePasswordSuccess'));
                setShowChangePasswordModal(false);
            } else {
                UiUtils.showError(result.errorTranslate || t('changePasswordFail'));
            }
        } catch (error) {
            UiUtils.showError(t('changePasswordFail'));
        }
    };

    return (
        <>
            <OrdCrudPage stored={hostUserListStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<IsActiveStatusCounterGroup getCountApi={HostUserApiResourceService.getCount} />}
                searchForm={(f) => (<SearchFilterText span={10} placeHolder={t('filterSearch')} />)}
                entityForm={form => <UserCreateOrUpdateForm form={form} />}
                initSearchFormData={{ isActived: true }}
                onEntitySavedSuccess={() => {
                    hostUserListStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()));
                }}
            ></OrdCrudPage>

            <Modal
                open={isShowChangePasswordModal}
                title={t('changePasswords')}
                onCancel={() => setShowChangePasswordModal(false)}
                onOk={handleSubmitChangePassword}
                destroyOnClose
            >
                <ChangePasswordForm form={changePasswordForm} name={selectedUserRecord?.name} userName={selectedUserRecord?.userName}  />
            </Modal>

        </>)
        ;
}
export default User;


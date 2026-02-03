import React, { lazy } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import UserCreateOrUpdateForm from "@pages/HostAdmin/HostUsers/CreateOrUpdateForm";
import { CheckCircleOutlined, StopOutlined } from "@ant-design/icons";
import { UserDataColumns } from "@pages/HostAdmin/HostUsers/UserDataColumns";
import TableUtil from "@ord-core/utils/table.util";
import { useTranslation } from "react-i18next";
import { IsActiveStatusCounterGroup } from "@ord-components/crud/counter-list/IsActiveStatusCounterGroup";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import UiUtils from "@ord-core/utils/ui.utils";
import { UserDto } from "@api/my-shop/index.defs";
import { PublicUserApiResourceService } from "@api/my-shop/PublicUserApiResourceService";
import { Space } from "antd";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { PublicUserResourceService } from "@api/my-shop/PublicUserResourceService";


const PublicUser: React.FC = () => {
    const { publicUserStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('user-list');
    const policies = {
        base: 'System.PublicUser',
        edit: 'System.PublicUser.Update',
    };

    const columns = TableUtil.getColumns<UserDto>(UserDataColumns, {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    PublicUserApiResourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
                permission: policies.base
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
                            <Space >
                                <CheckCircleOutlined style={{ marginLeft: '5px', marginRight: '5px', color: '#2D336B' }} />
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
                    PublicUserApiResourceService.changeStatus({
                        body: {
                            id: d.id,
                            isActive: !d.isActive
                        }
                    }
                    ).then(res => {
                        if (res.isSuccessful) {
                            const content = t(((d.isActive ?? false) ? "inactiveSuccess" : "activeSuccess"), d) as string;
                            UiUtils.showSuccess(content);
                            mainStore.refreshGridData().then();
                            mainStore.searchFormRef?.setFieldValue('onSearchBeginning', Number(new Date()))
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
        ],
        ns: mainStore.getNamespaceLocale()
    });
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();

            const blobResult = await PublicUserApiResourceService.exportExcelReport(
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
        }
    ];
    return (
        <OrdCrudPage stored={mainStore}
            topActions={topActions}
            columns={columns}
            contentTopTable={<IsActiveStatusCounterGroup getCountApi={PublicUserApiResourceService.getCount} />}
            searchForm={(f) => (<SearchFilterText span={10} placeHolder={t('filterSearch')} />)}
            entityForm={form => <UserCreateOrUpdateForm form={form} />}
            initSearchFormData={{ isActived: true }}
        ></OrdCrudPage>
    )
        ;
}
export default PublicUser;


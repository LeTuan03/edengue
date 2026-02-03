import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Button, Dropdown, Space, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { DownOutlined, ExportOutlined, FileExcelOutlined, ImportOutlined } from "@ant-design/icons";
import { MenuProps } from "antd/lib";
import { useNavigate } from "react-router-dom";
import { ProvinceDto } from "@api/my-shop/index.defs";
import { ProvinceCreateOrUpdateForm } from "./CreateOrUpdateForm";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { ProvinceApiResourceService } from "@api/my-shop/ProvinceApiResourceService";

const Province: React.FC = () => {
    const { provinceStore: mainStore, selectDataSourceStore } = useStore();
    const { t } = useTranslation('province');
    const navigate = useNavigate();
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('provinceCode'),
            dataIndex: 'code',
        },
        {
            dataIndex: 'name',
            title: t('provinceName'),
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.Province',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.Province.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.Province.Remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });

    const items: MenuProps['items'] = [
        {
            label:
                <a onClick={() => navigate('/master-data/ward/import-excel')} type={'text'}>
                    <Space>
                        <ImportOutlined />
                        {t('actionBtn.importExcel')}
                    </Space>
                </a>,
            key: '0',
        }
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();

            const blobResult = await ProvinceApiResourceService.exportExcelReport(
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
            permission: 'MasterData.Province.CreateOrUpdate',
            onClick: () => {
                handlerExcel().then();
            }
        },
        // {
        //     content: <Dropdown className={'btn-secondary'} menu={{ items }} trigger={['hover']}>
        //         <Button>
        //             <Space>
        //                 <FileExcelOutlined />
        //                 {t('actionBtn.actionExcel')}
        //                 <DownOutlined />
        //             </Space>
        //         </Button>
        //     </Dropdown>
        // },
        {
            title: 'addNew',
            permission: 'MasterData.Province.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal({
                    type: 'Feature'
                }

                );
            }
        }
    ];


    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                searchForm={(f) => <SearchFilterText span={10} />}
                entityForm={form => <ProvinceCreateOrUpdateForm />}
                onEntitySavedSuccess={() => selectDataSourceStore.clearByName('Province')}
            ></OrdCrudPage>
        </>)
        ;
}
export default (Province);


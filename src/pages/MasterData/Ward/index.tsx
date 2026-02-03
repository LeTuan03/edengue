import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType, Dropdown, Button, Space } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { DownOutlined, ExportOutlined, FileExcelOutlined, ImportOutlined } from "@ant-design/icons";
import { MenuProps } from "antd/lib";
import { useNavigate } from "react-router-dom";
import { WardCreateOrUpdateForm } from "@pages/MasterData/Ward/CreateOrUpdateForm";
import { CommuneDto } from "@api/my-shop/index.defs";
import { WardFilter } from "./WardFilter";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { CommuneApiResourceService } from "@api/my-shop/CommuneApiResourceService";

const Ward: React.FC = () => {
    const { wardStore: mainStore } = useStore();
    const { t } = useTranslation('ward');
    const navigate = useNavigate();
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'communeCode',
            dataIndex: 'code',
            width: 200,
            sorter: true
        },
        {
            dataIndex: 'fullName',
            title: 'communeName',
            width: 400,
            sorter: true
        },
        // {
        //     dataIndex: 'districtName',
        //     title: 'districtName',
        //     width: 400,
        //     sorter: true
        // },
        {
            dataIndex: 'provinceName',
            title: 'provinceName',
            width: 400,
            sorter: true
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.Ward',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.Ward.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.Ward.Remove',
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
    
                const blobResult = await CommuneApiResourceService.exportExcelReport(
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
            permission: 'MasterData.Ward.CreateOrUpdate',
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
            permission: 'MasterData.Ward.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        }
    ];
    return (
        <>
            <OrdCrudPage stored={mainStore}
                topActions={topActions}
                columns={columns}
                searchForm={(f) => <WardFilter  />}
                entityForm={form => <WardCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>)
        ;
}
export default (Ward);


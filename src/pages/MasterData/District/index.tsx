import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Button, Dropdown, Space, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { MenuProps } from "antd/lib";
import { DownOutlined, ExportOutlined, FileExcelOutlined, ImportOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { DistrictCreateOrUpdateForm } from "@pages/MasterData/District/CreateOrUpdateForm";
import { DistrictFilter } from "./DistrictFilter";
import FileSaver from "file-saver";
import uiUtils from "@ord-core/utils/ui.utils";
import { DistrictApiResourceService } from "@api/my-shop/DistrictApiResourceService";


const District: React.FC = () => {
    const { districtStore: mainStore,selectDataSourceStore } = useStore();
    const navigate = useNavigate();
    const { t } = useTranslation('district');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: t('districtCode'),
            dataIndex: 'code',
            width: 200,
            sorter: true
        },
        {
            dataIndex: 'fullName',
            title: 'districtName',
            width: 400,
            sorter: true
        },
        {
            dataIndex: 'provinceName',
            title: 'provinceName',
            width: 400,
            sorter: true
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.District',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.District.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.District.Remove',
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
    
                const blobResult = await DistrictApiResourceService.exportExcelReport(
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
            permission: 'MasterData.District.CreateOrUpdate',
            onClick: () => {
                handlerExcel().then();
            }
        },
        {
            content: <Dropdown className={'btn-secondary'} menu={{ items }} trigger={['hover']}>
                <Button>
                    <Space>
                        <FileExcelOutlined />
                        {t('actionBtn.actionExcel')}
                        <DownOutlined />
                    </Space>
                </Button>
            </Dropdown>
        },
        {
            title: 'addNew',
            permission: 'MasterData.District.CreateOrUpdate',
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
                searchForm={(f) => <DistrictFilter />}
                entityForm={form => <DistrictCreateOrUpdateForm />}
                // onEntitySavedSuccess={()=>selectDataSourceStore.clearByName('District')}
            ></OrdCrudPage>
        </>)
        ;
}
export default (District);


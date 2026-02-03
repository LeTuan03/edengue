import React from "react";
import OrdCrudPage, {IActionBtn} from "@ord-components/crud/OrdCrudPage";
import {useStore} from "@ord-store/index";
import {Button, Dropdown, Space, TableColumnsType} from "antd";
import {useTranslation} from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {DownOutlined, ExportOutlined, FileExcelOutlined, ImportOutlined} from "@ant-design/icons";
import { MenuProps } from "antd/lib";
import { useNavigate } from "react-router-dom";
import {CountryStateCreateOrUpdateForm} from "@pages/MasterData/CountryState/CreateOrUpdateForm";
import { ProvinceDto } from "@api/my-shop/index.defs";

const CountryState: React.FC = () => {
    const {countryStateStore: mainStore} = useStore();
    const {t} = useTranslation('country-state');
    const navigate = useNavigate();
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'stateCode',
            dataIndex: 'code',
            render: (v: string, record: ProvinceDto) => {
                            return <>{record?.code}</>;
                        },
        },
        {
            dataIndex: 'name',
            title: 'stateName',
            render: (v: string, record: ProvinceDto) => {
                return <>{record?.fullName}</>;
            },
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.State',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.State.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.State.Remove',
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
            <a onClick={() => navigate('/master-data/country-state/import-excel')} type={'text'}>
                <Space>
                        <ImportOutlined/>
                        {t('actionBtn.importExcel')}
                </Space>
            </a>,
            key: '0',
        },
        {
            label:
                <a onClick={() => mainStore.exportExcelPagedResult().then()} type={'text'}>
                    <Space>
                        <ExportOutlined/>
                        {t('actionBtn.exportExcel')}
                    </Space>
                </a>,
            key: '1',
        },
    ];

    const topActions: IActionBtn[] = [
        {
            content: <Dropdown className={'btn-secondary'} menu={{items}} trigger={['hover']}>
                <Button>
                    <Space>
                        <FileExcelOutlined/>
                        {t('actionBtn.actionExcel')}
                        <DownOutlined/>
                    </Space>
                </Button>
            </Dropdown>
        },
        {
            title: 'addNew',
            permission: 'MasterData.State.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal({
                    type:'Feature'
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
                         searchForm={(f) => <SearchFilterText span={10}/>}
                         entityForm={form => <CountryStateCreateOrUpdateForm/>}
            ></OrdCrudPage>
        </>)
        ;
}
export default (CountryState);


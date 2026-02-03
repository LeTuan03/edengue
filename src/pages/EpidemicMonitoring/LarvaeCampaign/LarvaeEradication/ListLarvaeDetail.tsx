import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { Button, Dropdown, MenuProps, Space, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import './CreateOrUpdateForm.scss';
import Utils from "@ord-core/utils/utils";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { ReportLarvaeCampaignDetailApiResourceService } from "@api/my-shop/ReportLarvaeCampaignDetailApiResourceService";
import DateUtil from "@ord-core/utils/date.util";
import { FileExcelOutlined } from "@ant-design/icons";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { LarvaeCampaignTemplateModeEnum } from "@api/my-shop/index.defs";
import { InfectionVectorFilter } from "@pages/EpidemicMonitoring/InfectionVector/InfectionVectorFilter";

const ListLarvaeDetail: React.FC = () => {
    const { reportLarvaeCampaignReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const { t } = useTranslation('report-larvae-vector');
    const [showNumberCommune, setShowNumberCommune] = useState<boolean>(true);
    const cd1Columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'region',
            dataIndex: 'communeName',
            width: 150,
            align: 'left'
        },
        {
            title: 'numberOfCommunes',
            dataIndex: 'numberOfCommunes',
            width: 100,
            hidden: !showNumberCommune,
            align: 'right',
            render: (_, record: any) => <div>{record?.numberOfCommunes}</div>,
        },
        {
            title: 'numberOfParticipants',
            dataIndex: 'numberOfParticipants',
            width: 100,
        },
        {
            title: 'participantsByGroup',
            children: [
                {
                    title: t('participantOfCommune'),
                    dataIndex: 'participantOfCommune',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('participantOfStudent'),
                    dataIndex: 'participantOfStudent',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('participantOfTeamLeader'),
                    dataIndex: 'participantOfTeamLeader',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('participantOfFemale'),
                    dataIndex: 'participantOfFemale',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('participantOfYouthUnion'),
                    dataIndex: 'participantOfYouthUnion',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('participantOfOther'),
                    dataIndex: 'participantOfOther',
                    width: 100,
                    align: 'right',
                },
            ]
        },
        {
            title: 'numberOfNonParticipants',
            dataIndex: 'numberOfNonParticipants',
            width: 100,
            align: 'right',
        },
        {
            title: 'numberParticipatingHouseholds',
            dataIndex: 'numberParticipatingHouseholds',
            width: 100,
            align: 'right',
        },
        {
            title: 'budget',
            dataIndex: 'budget',
            width: 150,
            align: 'left',
        },
    ], {
        actions: [],
        ns: mainStore.getNamespaceLocale()
    });
    const cd2Columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'region',
            dataIndex: 'communeName',
            width: 150,
            align: 'left'
        },
        {
            title: 'cd2Household',
            dataIndex: 'cd2Household',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2HouseholdMoved',
            dataIndex: 'cd2HouseholdMoved',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2Banner',
            dataIndex: 'cd2Banner',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2Flyer',
            dataIndex: 'cd2Flyer',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2Commitment',
            dataIndex: 'cd2Commitment',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2WaterHold',
            dataIndex: 'cd2WaterHold',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2WaterHoldHaveLarvae',
            dataIndex: 'cd2WaterHoldHaveLarvae',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd2WaterHoldChecked',
            children: [
                {
                    title: t('cd2UseFish'),
                    dataIndex: 'cd2UseFish',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('cd2Washing'),
                    dataIndex: 'cd2Washing',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('cd2UseCover'),
                    dataIndex: 'cd2UseCover',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('cd2TrashCollection'),
                    dataIndex: 'cd2TrashCollection',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('cd2UseOther'),
                    dataIndex: 'cd2UseOther',
                    width: 100,
                    align: 'right',
                }
            ]
        },
        {
            title: 'cd2ChemicalSpraying',
            dataIndex: 'cd2ChemicalSpraying',
            width: 100,
            render: (value, dto) => {
                return <>
                    {value == 'YES' && t('yes')}
                    {value == 'NO' && t('no')}
                </>
            }
        }
    ], {
        actions: [],
        ns: mainStore.getNamespaceLocale()
    });
    const cd3Columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'cd3region',
            dataIndex: 'communeName',
            width: 150,
            align: 'left'
        },
        {
            title: 'cd3InvestigationDate',
            dataIndex: 'cd3InvestigationDate',
            width: 150,
            render: (value, dto) => {
                return DateUtil.showWithFormat(value, 'dd/MM/yyyy');
            }
        },
        {
            title: 'cd3InvestigationHouseHold',
            dataIndex: 'cd3InvestigationHouseHold',
            width: 100,
            align: 'right',
        },
        {
            title: 'cd3Before',
            children: [
                {
                    title: 'BI',
                    dataIndex: 'cd3BeforeBi',
                    width: 100,
                    align: 'right',
                }, {
                    title: 'CI',
                    dataIndex: 'cd3BeforeCi',
                    width: 100,
                    align: 'right',
                }, {
                    title: 'HI',
                    dataIndex: 'cd3BeforeHi',
                    width: 100,
                    align: 'right',
                },
            ]
        }, {
            title: 'cd3After',
            children: [
                {
                    title: 'BI',
                    dataIndex: 'cd3AfterBi',
                    width: 100,
                    align: 'right',
                }, {
                    title: 'CI',
                    dataIndex: 'cd3AfterCi',
                    width: 100,
                    align: 'right',
                }, {
                    title: 'HI',
                    dataIndex: 'cd3AfterHi',
                    width: 100,
                    align: 'right',
                },
            ]
        },
        {
            title: 'cd3InvestigationLevel',
            dataIndex: 'cd3InvestigationLevel',
            width: 100,
            render: (value, dto) => {
                return <>
                    {value == 'PROVINCE' && t('Province')}
                    {value == 'DISTRICT' && t('District')}
                    {value == 'COMMUNE' && t('Commune')}
                </>
            }
        }
    ], {
        actions: [],
        ns: mainStore.getNamespaceLocale()
    });

    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    const printItems: MenuProps['items'] = [
        {
            label:
                <a onClick={() => handlerPrint(LarvaeCampaignTemplateModeEnum.CD1)} type={'text'} style={{ textAlign: "left" }}>
                    <Space><FileExcelOutlined></FileExcelOutlined> {t('cd1Title')} </Space>
                </a>,
            key: '1',
        }, {
            label:
                <a onClick={() => handlerPrint(LarvaeCampaignTemplateModeEnum.CD2)} type={'text'} style={{ textAlign: "left" }}>
                    <Space><FileExcelOutlined></FileExcelOutlined> {t('cd2Title')} </Space>
                </a>,
            key: '2',
        }, {
            label:
                <a onClick={() => handlerPrint(LarvaeCampaignTemplateModeEnum.CD3)} type={'text'} style={{ textAlign: "left" }}>
                    <Space><FileExcelOutlined></FileExcelOutlined> {t('cd3Title')} </Space>
                </a>,
            key: '3',
        },
    ];
    const items: MenuProps['items'] = [
        {
            label:
                <a onClick={() => handlerExcel(LarvaeCampaignTemplateModeEnum.CD1)} type={'text'} style={{ textAlign: "left" }}>
                    <Space><FileExcelOutlined></FileExcelOutlined> {t('cd1Title')} </Space>
                </a>,
            key: '1',
        }, {
            label:
                <a onClick={() => handlerExcel(LarvaeCampaignTemplateModeEnum.CD2)} type={'text'} style={{ textAlign: "left" }}>
                    <Space><FileExcelOutlined></FileExcelOutlined> {t('cd2Title')} </Space>
                </a>,
            key: '2',
        }, {
            label:
                <a onClick={() => handlerExcel(LarvaeCampaignTemplateModeEnum.CD3)} type={'text'} style={{ textAlign: "left" }}>
                    <Space><FileExcelOutlined></FileExcelOutlined> {t('cd1Title')} </Space>
                </a>,
            key: '3',
        },
    ];
    const topActions: IActionBtn[] = [
        // {
        //     title: 'print',
        //     permission: 'EpidemicMonitoring.InfectionVector.GetPaged',
        //     onClick: () => {
        //         handlerPrint();
        //     }
        // },
        {
            content: <Dropdown menu={{ items: printItems }} trigger={['hover']}>
                <Button type="default" className="btn-other" style={{ width: 140 }}>
                    <Space>
                        <IconlyLight width={22} type={'action-printer.svg'} />
                    </Space>
                    {t('actionBtn.printReport')}
                </Button>
            </Dropdown>
        },
        {
            content: <Dropdown menu={{ items }} trigger={['hover']}>
                <Button type='primary'
                    icon={<IconlyLight width={22} type={'action-download-white.svg'} />}>
                    {t('actionBtn.exportExcelReport')}
                </Button>
            </Dropdown>
        },
    ];
    const handlerExcel = async (mode: LarvaeCampaignTemplateModeEnum) => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportLarvaeCampaignDetailApiResourceService.exportExcelReport(
                {
                    body: {
                        ...mainStore.searchFormRef?.getFieldsValue(),
                        mode: mode
                    }
                }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileReportName' + mode);
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm()
        } finally {
            uiUtils.clearBusy();
        }
    }
    const handlerPrint = async (mode: LarvaeCampaignTemplateModeEnum) => {
        uiUtils.setBusy();
        try {
            const resultBlob = await ReportLarvaeCampaignDetailApiResourceService.printReport({
                body: {
                    ...mainStore.searchFormRef?.getFieldsValue(),
                    mode: mode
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
    const onSearch = (d: any) => {
        setShowNumberCommune(Utils.isNullOrEmpty(d?.districtId));
    }
    const tabs = [
        { id: 0, name: t('cd1Title') },
        { id: 1, name: t('cd2Title') },
        { id: 2, name: t('cd3Title') }
    ];
    const [columns, setColumns] = useState(cd1Columns);
    const [activeTab, setActiveTab] = useState(0);
    const onChangeTab = (index: any) => {
        setActiveTab(index)
        if (index == 0) {
            setColumns(cd1Columns)
        }
        if (index == 1) {
            setColumns(cd2Columns)
        }
        if (index == 2) {
            setColumns(cd3Columns)
        }
    }
    return (
        <div className="div-vector-aggregate">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={
                    <div className={'tab-aggregate mb-2'}>
                        {tabs.map((tab, index) => (
                            <button
                                key={tab.id}
                                onClick={() => onChangeTab(index)}
                                className={activeTab === index ? "active" : ""}
                                style={{
                                    cursor: "pointer",
                                    background: activeTab === index ? "#f5f5f5" : "#ffffff",
                                }}
                            >
                                <span className={activeTab === index ? "text-primary font-bold" : ""}  >{tab.name}</span>
                            </button>
                        ))}
                    </div>
                }
                searchForm={(f) => <InfectionVectorFilter />}
                onSearch={(d) => onSearch(d)}
                hidePagination={true}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
        </div>)
}

export default ListLarvaeDetail

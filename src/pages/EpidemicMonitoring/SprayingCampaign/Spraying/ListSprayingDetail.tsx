import React, { useEffect, useState } from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import './CreateOrUpdateForm.scss';
import Utils from "@ord-core/utils/utils";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { ReportSprayingCampaignDetailApiResourceService } from "@api/my-shop/ReportSprayingCampaignDetailApiResourceService";
import { InfectionVectorFilter } from "@pages/EpidemicMonitoring/InfectionVector/InfectionVectorFilter";

const ListSprayingDetail: React.FC = () => {
    const { reportSprayingCampaignReportStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;
    const { t } = useTranslation('spraying-campaign');

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'sprayingPlace',
            dataIndex: 'communeName',
            width: 150,
            align: 'left'
        },
        {
            title: 'chemicalsUsed',
            dataIndex: 'chemicalsUsed',
            align: 'left',
            width: 150,
        },
        {
            title: 'dilutionRatio',
            dataIndex: 'dilutionRatio',
            align: 'right',
            width: 100,
        },
        {
            title: 'sprayDosage',
            dataIndex: 'sprayDosage',
            width: 100,
            align: 'right',
        },
        {
            title: 'aedesDensity',
            children: [
                {
                    title: t('before1st'),
                    dataIndex: 'aedesDensityBefore1st',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('after1st'),
                    dataIndex: 'aedesDensityAfter1st',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('after2nd'),
                    dataIndex: 'aedesDensityAfter2nd',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('reduction2Sprays'),
                    dataIndex: 'densityReduction2Sprays',
                    width: 100,
                    align: 'right',
                },
            ]
        },
        {
            title: 'householdsWithAedes',
            children: [
                {
                    title: t('before1st'),
                    dataIndex: 'householdsWithAedesBefore1st',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('after1st'),
                    dataIndex: 'householdsWithAedesAfter1st',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('after2nd'),
                    dataIndex: 'householdsWithAedesAfter2nd',
                    width: 100,
                    align: 'right',
                },
                {
                    title: t('reduction2Sprays'),
                    dataIndex: 'householdReduction2Sprays',
                    width: 100,
                    align: 'right',
                },
            ]
        },
        {
            title: 'notes',
            dataIndex: 'notes',
            width: 150,
            align:"left"
        },
    ], {
        actions: [],
        ns: mainStore.getNamespaceLocale()
    });

    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    const topActions: IActionBtn[] = [
        {
            title: 'print',
            permission: 'ActivityMonitoring.Spraying.GetPaged',
            onClick: () => {
                handlerPrint();
            }
        },
        {
            title: 'exportExcel',
            permission: 'ActivityMonitoring.Spraying.GetPaged',
            onClick: () => {
                handlerExcel();
            }
        },
    ];
    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = await ReportSprayingCampaignDetailApiResourceService.exportExcelReport(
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
            const resultBlob = await ReportSprayingCampaignDetailApiResourceService.printReport({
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
        <div className="div-vector-aggregate">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                textFilter={t('textFilter')}
                contentTopTable={<>
                    <div className="mt-2 mb-5"><span
                        className={"text-primary font-bold"}>{t('tab2BaoCao')}</span></div>
                </>}
                searchForm={(f) => <InfectionVectorFilter />}
                fieldsNotReset={listFieldNotReset}
            ></OrdCrudPageTab>
        </div>)
}

export default ListSprayingDetail

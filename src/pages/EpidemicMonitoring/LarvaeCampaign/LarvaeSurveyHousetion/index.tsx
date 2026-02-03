// src/pages/EpidemicMonitoring/InfectionVector/LarvaeSurveyHousehold/index.tsx
import React, { useEffect, useState } from "react";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import DateUtil from "@ord-core/utils/date.util";
import Utils from "@ord-core/utils/utils";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { useTranslation } from "react-i18next";

import { ReportStatusCell } from "@pages/EpidemicMonitoring/ReportStatusCell";
import { InfectionVectorFilter } from "@pages/EpidemicMonitoring/InfectionVector/InfectionVectorFilter";

import { LarvaeSurveyHouseholdApiResourceService } from "@api/my-shop/LarvaeSurveyHouseholdApiResourceService";
import { LarvaeSurveyHouseholdDto } from "@api/my-shop/index.defs";
import { LarvaeSurveryFilter } from "./LarvaeSurveryFilter";
import LarvaeSurveyHouseholdCreateOrUpdateForm from "./LarvaeSurveyHouseholdCreateOrUpdateForm";


const LarvaeSurveyHousetion: React.FC = () => {
    const { reportLarvaeSurveyHouseholdStore: mainStore, sessionStore } = useStore();
    const user = sessionStore.appSession.user;

    const { t } = useTranslation("larvae-survey-household");
    const { t: tEnum } = useTranslation("enum");
   
    const columns: TableColumnsType<any> = TableUtil.getColumns(
        [
            {
                title: t("startDate"),
                dataIndex: "startDate",
                width: 150,
                render: (value: any) => DateUtil.showWithFormat(value, "dd/MM/yyyy"),
                sorter: true,
            },
            {
                title: t("Province"),
                dataIndex: "provinceName",
                width: 220,
            },
            {
                title: t("Commune"),
                dataIndex: "communeName",
                width: 220,
            },
            {
                title: t("Hamlet"),
                dataIndex: "hamletName",
                width: 260,
            },
            {
                title: t("status"),
                dataIndex: "status",
                width: 140,
                render: (value: any) => <ReportStatusCell status={value} />,
            },
        ],
        {
            actions: [
                {
                    title: "view",
                    // permission: "ActivityMonitoring.Household.CreateOrUpdate",
                    onClick: (d: any) => {
                        LarvaeSurveyHouseholdApiResourceService.getById({ id: d.id || "" }).then(
                            (ret) => mainStore.openViewDetailModal(ret)
                        );
                    },
                },
                {
                    title: "edit",
                    permission: "ActivityMonitoring.Household.CreateOrUpdate",
                    onClick: (d: any) => {
                        LarvaeSurveyHouseholdApiResourceService.getById({ id: d.id || "" }).then(
                            (ret) => mainStore.openUpdateModal(ret)
                        );
                    },
                    hiddenIf: (d: any) =>
                        d.creatorUserName !== user?.username && !user?.isSuperAdmin,
                },
                {
                    title: 'exportExcel',
                    // permission: "ActivityMonitoring.Household.CreateOrUpdate",
                    onClick: (d: any) => {
                        exportExcel(d)
                    },
                },
                {
                    title: 'printReport',
                    // permission: "ActivityMonitoring.Household.CreateOrUpdate",
                    onClick: (d: any) => {
                        handlerPrintById(d)
                    },
                },
                {
                    title: "remove",
                    permission: "ActivityMonitoring.Househol.Remove",
                    onClick: (d: any) => mainStore.openRemoveById(d),
                    hiddenIf: (d: any) =>
                        d.creatorUserName !== user?.username && !user?.isSuperAdmin,
                },
            ],
            ns: mainStore.getNamespaceLocale(),
        }
    );

    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);


    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();

            const blobResult = await LarvaeSurveyHouseholdApiResourceService.exportExcelReport(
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

    const exportExcel = async (d: any) => {
        try {
            uiUtils.setBusy();
            const blobResult = await LarvaeSurveyHouseholdApiResourceService.exportExcelById({
                id: d.id
            }, {
                responseType: 'blob'
            }) as any;
            const fileName = t('fileExcel.FileReportName');
            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCatchError(t('errorDefaultMessage'))
        } finally {
            uiUtils.clearBusy();
        }
    }

    const handlerPrintById = async (d: any) => {
        uiUtils.setBusy();
        try {

            const blob: Blob = await LarvaeSurveyHouseholdApiResourceService.printReportById(
                { id: d.id },
                { responseType: "blob" }
            ) as any;
            const type = blob.type || "application/pdf";
            const fileBlob = new Blob([blob], { type });
            const url = URL.createObjectURL(fileBlob);
            const win = window.open(url, "_blank", "noopener,noreferrer");

            if (!win) {

                return;
            }
            const tryPrint = () => {
                try {


                    win.focus();

                    if (type.startsWith("image/") || type === "text/html") {
                        win.print();
                    }
                } catch { }
            };


            setTimeout(tryPrint, 500);


            setTimeout(() => URL.revokeObjectURL(url), 5000);
        } catch (error) {
            uiUtils.showError(t("API call failed"));
        } finally {
            uiUtils.clearBusy();
        }
    };


    const topActions: IActionBtn[] = [
        {
            title: "addNew",
            permission: "ActivityMonitoring.Household.CreateOrUpdate",
            onClick: () => mainStore.openCreateModal(),
        },
        {
            title: 'exportExcel',
            permission: "ActivityMonitoring.Household.CreateOrUpdate",
            onClick: () => {
                handlerExcel().then();
            }
        },

    ];

    return (
        <>
            <OrdCrudPage
                stored={mainStore}
                topActions={topActions}
                columns={columns}
                fieldsNotReset={listFieldNotReset}
                contentTopTable={
                    <div className="mt-2 mb-5">
                        <span className="text-primary font-bold">
                            {t("listTitle", { defaultValue: "Danh sách Khảo sát LQ tại thực địa" })}
                        </span>
                    </div>
                }

                searchForm={() => <LarvaeSurveryFilter />}
                // form create/update
                entityForm={() => <LarvaeSurveyHouseholdCreateOrUpdateForm />}
            />
        </>
    );
};

export default LarvaeSurveyHousetion;



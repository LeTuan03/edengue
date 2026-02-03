import React from "react";
import { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import DateUtil from "@ord-core/utils/date.util";
import { NormalCurveCreateOrUpdateForm } from "@pages/EpidemicMonitoring/NormalCurve/NormalCurveCreateOrUpdateForm";
import {
    EnumNormalCurveDtoCurveType, EnumNormalCurvePageOutputDtoCurveSource, NormalCurvePageOutputDto,
    TypeReportEnum
} from "@api/my-shop/index.defs";
import { IsActivedColumn } from "@ord-components/table/columns/IsActivedColumn";
import { NormalCurveApiSourceService } from "@api/my-shop/NormalCurveApiSourceService";
import { SearchFilterAndIsActived } from "@ord-components/forms/search/SearchFilterAndIsActived";
import { NormalCurveFilter } from "./SearchByYearFilter";

export const ListNormalCurve = (props:
    {
        curveType: EnumNormalCurveDtoCurveType,
        curveTypeReport: TypeReportEnum
    }) => {
    const { normalCurveStore: mainStore, sessionStore } = useStore();
    const { t } = useTranslation('normal-curve');
    const user = sessionStore.appSession.user;

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'name',
            dataIndex: 'name',
            width: 200,
            sorter: true
        },
        {
            title: 'year',
            dataIndex: 'year',
            width: 150,
            sorter: true
        },
        {
            dataIndex: 'creationTime',
            title: 'creationTime',
            width: 130,
            render: (value, dto: NormalCurvePageOutputDto) => {
                return DateUtil.showWithFormat(dto.creationTime, 'dd/MM/yyyy HH:mm');
            }
        },
        {
            dataIndex: 'curveSource',
            title: 'curveSource',
            width: 130,
            render: (value, dto: NormalCurvePageOutputDto) => {
                return dto.curveSource === EnumNormalCurvePageOutputDtoCurveSource.CREATE ? t('sourceManual') : t('sourceAPI');
            }
        },
        IsActivedColumn()
    ], {
        actions: [
            {
                title: 'view',
                permission: 'EpidemicMonitoring.NormalCurve',
                onClick: (d: any) => {
                    NormalCurveApiSourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'edit',
                permission: 'EpidemicMonitoring.NormalCurve.CreateOrUpdate',
                onClick: (d: any) => {
                    NormalCurveApiSourceService.getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openUpdateModal(ret);
                    });
                },
                hiddenIf: (d: NormalCurvePageOutputDto) => {
                    return d.creatorId != user?.id && !user?.isSuperAdmin;
                },
            },
            {
                title: 'remove',
                permission: 'EpidemicMonitoring.NormalCurve.Remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                },
                hiddenIf: (d: NormalCurvePageOutputDto) => {
                    return d.creatorId != user?.id && !user?.isSuperAdmin;
                },
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });

    const topActions: IActionBtn[] = [
        {
            title: 'addNew',
            permission: 'EpidemicMonitoring.NormalCurve.CreateOrUpdate',
            onClick: () => {
                mainStore.openCreateModal();
            }
        }
    ];
    return (
        <div className="div-aggregate-outbreak">
            <OrdCrudPageTab stored={mainStore}
                topActions={topActions}
                columns={columns}
                contentTopTable={<><span
                    className={"text-primary font-bold mt-2"}>{t('pageTitle')} </span></>}
                textFilter={t('textFilter')}
                fixValueSearch={{ curveType: props.curveType, curveTypeReport: props.curveTypeReport }}
                searchForm={(f) => (
                    <>
                        <NormalCurveFilter />
                    </>
                )}

                entityForm={form =>
                    <NormalCurveCreateOrUpdateForm curveType={props.curveType}
                        curveTypeReport={props.curveTypeReport} />}
            ></OrdCrudPageTab>
        </div>)
}

import React from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType } from "antd";
import TableUtil from "@ord-core/utils/table.util";
import { SearchFilterText } from "@ord-components/forms/search/SearchFilterText";
import { QuestionCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { useTranslation } from "react-i18next";

const Country: React.FC = () => {
    const { riskAssessmentQuestionStore: mainStore } = useStore();
    const { t } = useTranslation(['risk-assessment-question', 'enum']);
    const { t: tEnum } = useTranslation('enum');
    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'questionCode',
            dataIndex: 'questionCode',
            width: 100,
            align: "left"
        },
        {
            dataIndex: 'questionName',
            title: 'questionName',
            width: 200,
            align: "left"
        },
        {
            dataIndex: 'questionType',
            title: 'questionType',
            align: "left",
            render: value => (<>
                {value == 'SINGLE_CHOICE' && <span>{tEnum('ComboEnum.QuestionTypeEnum.SINGLE_CHOICE')}</span>}
                {/* {value == 'MULTIPLE_CHOICE' && <span>{tEnum('ComboEnum.QuestionTypeEnum.MULTIPLE_CHOICE')}</span>} */}
                {value == 'TEXT' && <span>{tEnum('ComboEnum.QuestionTypeEnum.TEXT')}</span>}
                {value == 'NUMBER' && <span>{tEnum('ComboEnum.QuestionTypeEnum.NUMBER')}</span>}
                {value == 'BOOLEAN' && <span>{tEnum('ComboEnum.QuestionTypeEnum.BOOLEAN')}</span>}
                {/* {value == 'DATE' && <span>{tEnum('ComboEnum.QuestionTypeEnum.DATE')}</span>} */}
                {/* {value == 'RATING' && <span>{tEnum('ComboEnum.QuestionTypeEnum.RATING')}</span>} */}
                {/* {value == 'RANGE' && <span>{tEnum('ComboEnum.QuestionTypeEnum.RANGE')}</span>} */}
                {/* {value == 'DROPDOWN' && <span>{tEnum('ComboEnum.QuestionTypeEnum.DROPDOWN')}</span>} */}
            </>),
            width: 200,
        },
       
        {
            dataIndex: 'isRequired',
            title: 'isRequired',
            align: "left",
            render: value => (<>
                {value ? <span>{t('isRequired')}</span> : <span>{t('isNotRequired')}</span>}
            </>),
            width: 150,
        },
        {
            dataIndex: 'order',
            title: 'order',
            width: 100,
            align: 'right'
        }
    ], {
        actions: [
            {
                title: 'view',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                },
                permission: 'Admin',
            },
            {
                title: 'edit',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                },
                permission: 'Admin',
            },
            {
                title: 'remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                },
                permission: 'Admin',
            }
        ],
        ns: mainStore.getNamespaceLocale()
    });
    const topActions: IActionBtn[] = [
        {
            title: 'addNew',
            permission: 'Admin',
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
                contentTopTable={<>
                    <div className="mt-2 mb-5"><span
                        className={"text-primary font-bold"}>{t('pageTitle')}</span></div>
                </>}
                searchForm={(f) => <SearchFilterText span={10} />}
                entityForm={form => <QuestionCreateOrUpdateForm />}
            ></OrdCrudPage>
        </>)
        ;
}
export default (Country);


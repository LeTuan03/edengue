import React, {useEffect, useState} from "react";
import {useStore} from "@ord-store/index";
import {Space, TableColumnsType} from "antd";
import {useTranslation} from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import {OutbreakFilter} from "@pages/EpidemicMonitoring/Outbreak/ListOutbreak/OutbreakFilter";
import {observer} from "mobx-react-lite";
import DateUtil from "@ord-core/utils/date.util";
import {
    OutbreakPagedOutputDto,
    StatusOutbreakEnum,
    StatusVerifyOutbreakEnum
} from "@api/my-shop/index.defs";
import Utils from "@ord-core/utils/utils";
import { OutbreakApiResourceService } from "@api/my-shop/OutbreakApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import { VerifyOutbreakForm } from "../ListOutbreak/VerifyOutbreakForm";
import { IconlyLight } from "@ord-components/icon/IconlyLight";

const HandleOutbreak: React.FC = () => {
    const {outbreakStore: mainStore, sessionStore} = useStore();
    const {t} = useTranslation('outbreak');
    const {t:tEnum} = useTranslation('enum');

    const user = sessionStore.appSession.user;
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'code',
            dataIndex: 'code',
            width: 150,
            sorter: true
        },
        {
            title: 'Address',
            dataIndex: 'address',
            width: 200
        },
        {
            title: 'informationDate',
            dataIndex: 'informationDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.informationDate, 'dd/MM/yyyy');
            }
        },
        {
            title: 'verificationDate',
            dataIndex: 'verificationDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.verificationDate, 'dd/MM/yyyy');
            }
        },
        {
            title: t('verifyOutbreakInfos'), 
            dataIndex: 'verifyOutbreakInfo',
            width: 300,
            render: (value, dto) => {
                const info = dto.verifyOutbreakInfo;
                if (!info) {
                    return '-'; // Nếu không có dữ liệu thì hiển thị "-"
                }
        
                const items: string[] = [];
        
                if (info.larvaeEradication) {
                    items.push(t('larvaeEradication')); 
                }
                if (info.chemicalSpraying) {
                    items.push(t('chemicalSpraying')); 
                }
                return items.length > 0 ? items.join(', ') : '-';
            }
        },
        
        {
            title: 'handleStatus',
            dataIndex: 'status',
            width: 150,
            render: (value, dto: OutbreakPagedOutputDto) => {
                return dto.status === StatusOutbreakEnum.PENDING ? tEnum('ComboEnum.StatusOutbreakEnum.PENDING') 
                : dto.status === StatusOutbreakEnum.IN_PROGRESS ? tEnum('ComboEnum.StatusOutbreakEnum.IN_PROGRESS')  
                : tEnum('ComboEnum.StatusOutbreakEnum.COMPLETED');
            }
        }
    ], {
        actions: [
            {
                title: 'view',
                permission: 'ActivityMonitoring.Outbreak',
                onClick: (d: any) => {
                    mainStore.apiService().getById({
                        id: d.id || ''
                    }).then(ret => {
                        mainStore.openViewDetailModal(ret);
                    });
                },
            },
            {
                title: 'print',
                permission: 'ActivityMonitoring.Outbreak',
                onClick: (d: any) => {
                    handlerPrint(d.id)
                },
                content: (record: any) => (
                    <Space>
                        <IconlyLight type={'action-printer.svg'}/>
                        {t('actionBtn.print')}
                    </Space>
                ),
            },
        ],
        ns: mainStore.getNamespaceLocale()
    });
    const handlerPrint = async (id:string) => {
        uiUtils.setBusy();
        try {
            const resultBlob = await OutbreakApiResourceService.printReport( {id:id}, {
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
        <>
            <OrdCrudPageTab stored={mainStore}
                            columns={columns}
                            fixValueSearch={{statusVerify: StatusVerifyOutbreakEnum.VERIFIED}}
                            fieldsNotReset={listFieldNotReset}
                            contentTopTable={<><span
                                className={"text-primary font-bold mt-2"}>{t('listVerifiedOutbreak')}</span></>}
                            textFilter={t('textFilter')}
                            searchForm={(f) => <OutbreakFilter
                                placeHolder={t('searchPlaceHolder')}/>}
                            entityForm={() => <VerifyOutbreakForm />}
            ></OrdCrudPageTab>
        </>)
}
export default observer(HandleOutbreak);


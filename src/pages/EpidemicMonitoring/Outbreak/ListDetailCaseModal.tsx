import React, {useEffect, useState} from "react";
import {Button, Modal, Space, TableColumnsType} from "antd";
import {useTranslation} from "react-i18next";
import {CloseOutlined} from "@ant-design/icons";
import OrdCrudPageTab from "@ord-components/crud/OrdCrudPageTab";
import TableUtil from "@ord-core/utils/table.util";
import DateUtil from "@ord-core/utils/date.util";
import {StatusDetailCaseCell} from "@pages/EpidemicMonitoring/DengueCase/DetailCase/StatusDetailCaseCell";
import {useStore} from "@ord-store/index";
import {DetailCasesFilter} from "@pages/EpidemicMonitoring/DengueCase/DetailCase/DetailCasesFilter";
import Utils from "@ord-core/utils/utils";

const ListDetailCaseModal = (props: {
    isVisible?: boolean;
    onClose: () => void;
    outbreakId?: string;
}) => {
    const {detailCaseStore: mainStore, sessionStore} = useStore();
    const {t} = useTranslation('detail-case');
    const [resetKey, setResetKey] = useState(0);
    const user = sessionStore.appSession.user;
    const [listFieldNotReset, setListFieldNotReset] = useState<string[]>([]);
    const [outbreakId, setOutbreakId] = useState<string | undefined>('');
    useEffect(() => {
        setListFieldNotReset(Utils.getFieldNotRestByUser(user));
    }, []);

    useEffect(() => {
        setOutbreakId(props.outbreakId);
    }, [props.outbreakId]);

    useEffect(() => {
        if (props.isVisible) {
            setResetKey(prevKey => prevKey + 1); // Thay đổi key để reset component
        }
    }, [props.isVisible]);

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'fullName',
            dataIndex: 'fullName',
            width: 150,
        },
        {
            title: 'hospitalAdmissionDiagnosisName',
            dataIndex: 'hospitalAdmissionDiagnosisName',
            width: 150,
        },
        {
            dataIndex: 'hospitalDischargeDiagnosisName',
            title: 'hospitalDischargeDiagnosisName',
            width: 150,
        },
        {
            dataIndex: 'permanentAddress.houseNumber',
            title: 'houseNumber',
            width: 200,
            render: (value, dto) => {
                return dto.permanentAddress.fullAddress;
            }
        },
        {
            dataIndex: 'healthcareHospital',
            title: 'healthcareHospital',
            width: 150,
        },
        {
            dataIndex: 'reportingHospital',
            title: 'reportingHospital',
            width: 150,
        },
        {
            dataIndex: 'diseaseStartDate',
            title: 'diseaseStartDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.diseaseStartDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'hospitalizationDate',
            title: 'hospitalizationDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.hospitalizationDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'reportDate',
            title: 'reportDate',
            width: 130,
            render: (value, dto) => {
                return DateUtil.showWithFormat(dto.reportDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'status',
            title: 'status',
            width: 130,
            render: (value, dto) => {
                return <>
                    <StatusDetailCaseCell status={value}/>
                </>
            }
        },
    ],{ns:'detail-case'});

    const handleCancel = () => {
        setOutbreakId('');
        props.onClose();
    };

    const Footer = (
        <>
            <Button className='me-2' onClick={() => handleCancel()}>
                <Space.Compact><Space><CloseOutlined className="me-1"/></Space>{t('cancelModal')}
                </Space.Compact>
            </Button>
        </>
    );
    return (
        <Modal
            title={t('pageTitle')}
            open={props.isVisible}
            onClose={handleCancel}
            onCancel={handleCancel}
            footer={Footer}
            width={1300}
            destroyOnClose
        >
            <OrdCrudPageTab stored={mainStore}
                            columns={columns}
                            fixValueSearch={{outbreakId: outbreakId}}
                            fieldsNotReset={listFieldNotReset}
                            contentTopTable={<><span
                                className={"text-primary font-bold mt-2"}>{t('pageTitle')}</span></>}
                            searchForm={(f) => <DetailCasesFilter
                                placeHolder={t('searchPlaceHold')}/>}
            ></OrdCrudPageTab>
        </Modal>
    );
};

export default ListDetailCaseModal;

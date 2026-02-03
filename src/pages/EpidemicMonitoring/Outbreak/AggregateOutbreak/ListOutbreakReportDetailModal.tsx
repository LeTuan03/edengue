import React, { useEffect, useRef, useState } from "react";
import { Button, Col, Form, Modal, Row, Space, Table, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import { CloseOutlined, SaveOutlined } from "@ant-design/icons";
import {
    ReportPagedViewTreeDto,
} from "@api/my-shop/index.defs";
import tableUtil from "@ord-core/utils/table.util";
import { ReportCaseSummaryDetailApiResourceService } from "@api/my-shop/ReportCaseSummaryDetailApiResourceService";
import './CreateOrUpdateForm.scss';
import { ReportOutbreakSummaryDetailApiResourceService } from "@api/my-shop/ReportOutbreakSummaryDetailApiResourceService";

const ListOutbreakReportDetailModal = (props: {
    isVisible?: boolean;
    input?: ReportPagedViewTreeDto;
    onClose: () => void;
}) => {
    const { t } = useTranslation("outbreak");
    const [data, setData] = useState<any[]>([]);

    const columns: TableColumnsType<any> = tableUtil.getColumns([
        {
            title: t('stt'),
            align: 'center',
            width: 50,
            render: (value, dto, index) => {
                return <>
                    {index + 1}
                </>
            }
        },
        {
            title: t('tableHeader1Address'),
            dataIndex: 'name',
            align: 'left',
            width: 200,
        },

        {
            title: props.input?.typeReport == 'MONTH' ? t('tableHeader1Month') : t('tableHeader1Week'),
            children: [
                {
                    title: t('tableHeader2Detect'),
                    width: 120,
                    dataIndex: 'detection',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Handle'),
                    width: 120,
                    dataIndex: 'handle',
                    align: 'right',
                },
            ],
        },
        {
            title: t('tableHeader1Total'),
            children: [
                {
                    title: t('tableHeader2Detect'),
                    width: 120,
                    dataIndex: 'cumulativeDetection',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Handle'),
                    width: 120,
                    dataIndex: 'cumulativeHandle',
                    align: 'right',
                },
            ]
        },
        {
            title: t('tableHeader1Note'),
            dataIndex: 'handlingPoint',
            align: 'left',
            width: 200,
        },
    ], {
        hiddenRowIndex: true,
        actions: [],
        ns: "aggregate-outbreak"
    });
    useEffect(() => {
        if (props.isVisible) {
            loadData();
        }
    }, [props.isVisible]);

    const handleCancel = () => {
        props.onClose();
    };
    const loadData = async () => {
        uiUtils.setBusy();
        try {
            const body = {
                typeReport: props.input?.typeReport,
                year: props.input?.year,
                month: props.input?.month,
                week: props.input?.week,
                provinceId: props.input?.provinceId,
                districtId: props.input?.districtId,
                communeId: props.input?.communeId,
            };
            const result = await ReportOutbreakSummaryDetailApiResourceService.getPaged({
                body: body
            }, {})
            setData(result.items ?? [])
        } catch (error) {
            uiUtils.showError(t('Error'))
        } finally {
            uiUtils.clearBusy();
        }
    };

    const Footer = (
        <Button className='me-2' onClick={() => handleCancel()}>
            <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{t('cancelModal')}
            </Space.Compact>
        </Button>
    );

    // @ts-ignore
    return (
        <Modal
            title={props.input?.reportName ?? t("tab2BaoCao")}
            open={props.isVisible}
            onClose={handleCancel}
            onCancel={handleCancel}
            footer={Footer}
            width={"80vw"}
            style={{ top: '30px' }}
            destroyOnClose
        >
            <Row gutter={9}>
                <Col span="24" className="div-aggregate-outbreak hide-last-rowindex">
                    <Table columns={columns} dataSource={data}
                        scroll={{ x: 'max-content' }}
                        sticky={{ offsetHeader: 1 }}
                        bordered={true}
                        pagination={false}
                    ></Table>
                </Col>
            </Row>
        </Modal>
    );
};

export default ListOutbreakReportDetailModal;

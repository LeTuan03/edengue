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

const ListReportDetailModal = (props: {
    isVisible?: boolean;
    input?: ReportPagedViewTreeDto;
    onClose: () => void;
}) => {
    const { t } = useTranslation("report-case-summary");
    const [data, setData] = useState<any[]>([]);

    const columns: TableColumnsType<any> = tableUtil.getColumns([
        {
            title: t('stt'),
            align: 'center',
            width: 50,
            render: (value, dto,index) => {
                return <>
                    {index+1}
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
            title: t('tableHeader1NumberCheck'),
            children: [
                {
                    title: t('tableHeader2Noti'),
                    children: [
                        {
                            title: t('tableHeader3'),
                            width: 120,
                            dataIndex: 'totalWarningCase',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Child'),
                            width: 80,
                            dataIndex: 'warningCaseUnder15',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Total'),
                            width: 120,
                            dataIndex: 'cumulativeWarningCase',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('tableHeader2Critical'),
                    children: [
                        {
                            title: t('tableHeader3'),
                            width: 120,
                            dataIndex: 'totalDengueCase',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Child'),
                            width: 80,
                            dataIndex: 'dengueCasesUnder15',
                            align: 'right',
                        },
                        {
                            title: t('tableHeader3Total'),
                            width: 120,
                            dataIndex: 'cumulativeDengueCase',
                            align: 'right',
                        },
                    ]
                },
                {
                    title: t('tableHeader2Total'),
                    width: 120,
                    dataIndex: 'totalCase',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Sum'),
                    width: 120,
                    dataIndex: 'cumulativeCase',
                    align: 'right',
                },
            ]
        },
        {
            title: t('tableHeader1NumberDie'),
            children: [
                {
                    title: t('tableHeader2Die'),
                    width: 120,
                    dataIndex: 'totalDeath',
                    align: 'right',
                },
                {
                    title: t('tableHeader2Child'),
                    width: 80,
                    dataIndex: 'deathUnder15',
                    align: 'right',
                },
                {
                    title: t('tableHeader2TotalDie'),
                    width: 120,
                    dataIndex: 'cumulativeDeath',
                    align: 'right',
                },
            ]
        },
    ], {
        hiddenRowIndex: true,
        actions: [],
        ns: "report-case-summary"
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
            var body = {
                typeReport: props.input?.typeReport,
                year: props.input?.year,
                month: props.input?.month,
                week: props.input?.week,
                provinceId: props.input?.provinceId,
                provinceCode: props.input?.provinceCode,
                // districtId: props.input?.districtId,
                communeId: props.input?.communeId,
            };
            const result = await ReportCaseSummaryDetailApiResourceService.getPaged({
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
            title={props.input?.reportName ?? t("tab2")}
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

export default ListReportDetailModal;

import React, { useEffect, useRef, useState } from "react";
import { Button, Col, Form, Modal, Row, Space, Table, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import uiUtils from "@ord-core/utils/ui.utils";
import { CloseOutlined, SaveOutlined } from "@ant-design/icons";
import {
    ReportPagedViewTreeDto,
} from "@api/my-shop/index.defs";
import tableUtil from "@ord-core/utils/table.util";
import { ReportTestSampleDetailApiResourceService } from "@api/my-shop/ReportTestSampleDetailApiResourceService";

const ListTestSampleDetailModal = (props: {
    isVisible?: boolean;
    input?: ReportPagedViewTreeDto;
    onClose: () => void;
}) => {
    const { t } = useTranslation("test-sample");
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
            title: 'region',
            dataIndex: 'districtName',
            width: 150,
            align: 'left'
        },
        {
            title: t('sampleCount'),
            children: [
                {
                    title: t('content'),
                    width: 80,
                    dataIndex: 'content',
                    align: 'center'
                },
                {
                    title: t('d1SampleCount'),
                    width: 80,
                    dataIndex: 'd1SampleCount',
                    align: 'right',
                },
                {
                    title: t('d2SampleCount'),
                    width: 80,
                    dataIndex: 'd2SampleCount',
                    align: 'right',
                },
                {
                    title: t('d3SampleCount'),
                    width: 80,
                    dataIndex: 'd3SampleCount',
                    align: 'right',
                },
                {
                    title: t('d4SampleCount'),
                    width: 80,
                    dataIndex: 'd4SampleCount',
                    align: 'right',
                },
                {
                    title: t('totalSamples'),
                    width: 100,
                    dataIndex: 'totalSamples',
                    align: 'right',
                },
            ]
        },
        {
            title: t('macElisa'),
            children: [
                {
                    title: t('macElisaPositive'),
                    width: 150,
                    dataIndex: 'macElisaPositive',
                    align: 'right',
                },
                {
                    title: t('macElisaTests'),
                    width: 120,
                    dataIndex: 'macElisaTests',
                    align: 'right',
                },
            ]
        },
        {
            title: 'pendingTypingSamples',
            width: 100,
            dataIndex: 'pendingTypingSamples',
            align: 'right',
        },
        {
            title: 'pendingMacElisaTests',
            width: 100,
            dataIndex: 'pendingMacElisaTests',
            align: 'right',
        },
        {
            title: 'notes',
            width: 150,
            dataIndex: 'notes',
            align: 'left',
        },
    ], {
        hiddenRowIndex: true,
        actions: [],
        ns: 'test-sample'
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
            };
            const result = await ReportTestSampleDetailApiResourceService.getPaged({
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

export default ListTestSampleDetailModal;

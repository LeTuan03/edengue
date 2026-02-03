import { confirmable, ConfirmDialog } from "react-confirm";
import React from "react";
import { Button, Col, Modal, Row, Space } from "antd";
import { l } from "@ord-core/language/lang.utils";
import { CloseOutlined, DeleteOutlined, InfoCircleOutlined, SaveOutlined, StopOutlined } from "@ant-design/icons";
import { WarningIconV2 } from "@ord-components/icon/WarningIconV2";

export interface OrdConfirmProps {
    title?: React.ReactNode;
    content?: React.ReactNode;
    okLabel?: string;
    isDanger?: boolean;
    cancelLabel?: string;
    data?: any,
    onOk: (data: any) => void;
    onCancel?: (data: any) => void;
    icon?: 'default' | 'remove' | 'stopOutline';
};
const DeleteConfirmCustom: ConfirmDialog<OrdConfirmProps, boolean> = (props) => {
    const Footer = (<>
        {/* <Button onClick={() => cancelClick()}>{props?.cancelLabel || l.transCommon('no')}</Button>
        <Button onClick={() => okClick()} type='primary'
            danger={props.isDanger}>{props?.okLabel || l.transCommon('yes')}</Button> */}

        <div className=" items-center crud-modal-footer-btn-group">
            <Button className='me-2' onClick={() => cancelClick()}>
                <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{props?.cancelLabel || l.transCommon('no')}
                </Space.Compact>
            </Button>
            <Button type='primary'  danger={props.isDanger} onClick={() => okClick()}>
                <Space.Compact> <Space></Space>{props?.okLabel || l.transCommon('yes')}</Space.Compact>
            </Button>
        </div>
    </>);
    const okClick = () => {
        props.proceed(true);
        props.onOk(props.data);
    }
    const cancelClick = () => {
        props.proceed(false);
        if (props.onCancel) {
            props.onCancel(props.data);
        }

    }
    const title = (<div style={{ fontSize: 18, fontWeight: 700 }}>{props.title}</div>);
    return (<>
        <Modal open={props.show}
            closable={true}
            maskClosable={false}
            title={title}
            onClose={cancelClick}
            footer={Footer}>
            <Row align='middle'>
                <Col flex="0 1 10px" className='text-center'>
                    {
                        props.icon === 'remove' &&
                        <WarningIconV2 style={{ fontSize: 40, color: '#FFB800' }} />
                    }
                </Col>
                <Col flex="1 1 200px" style={{
                    fontSize: 18,
                    fontWeight: 400,
                    paddingLeft: 12,
                    paddingRight: 6
                }}>
                    {props.content}

                </Col>
            </Row>
        </Modal>
    </>)
}
export default confirmable(DeleteConfirmCustom);

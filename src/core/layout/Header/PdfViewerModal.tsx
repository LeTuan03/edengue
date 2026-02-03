import React from "react";
import {Modal} from "antd";

type Props = {
    open: boolean;
    onClose: () => void;
    src: string;
    title?: string;
};

const PdfViewerModal: React.FC<Props> = ({open, onClose, src, title = "Hướng dẫn sử dụng"}) => {
    return (
        <Modal open={open} onCancel={onClose} footer={null} width="90vw" style={{top: 24}} title={title} destroyOnClose>
            <div style={{
                height: "75vh",
                border: "1px solid #eee",
                borderRadius: 8,
                overflow: "hidden",
                background: "#fff"
            }}>
                <iframe
                    src={src}
                    title={title}
                    style={{width: "100%", height: "100%", border: "0"}}
                />
            </div>
        </Modal>
    );
};

export default PdfViewerModal;

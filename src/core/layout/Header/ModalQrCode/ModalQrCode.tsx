import React, { useEffect, useState } from "react";
import { Button, Col, Form, Input, Modal, Row, Space } from "antd";
import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import { CloseOutlined, SaveOutlined } from "@ant-design/icons";
import { UseApiResourceService } from "@api/my-shop/UseApiResourceService";

const ModalQrCode = (props: {
  isVisible?: boolean;
  onClose: () => void;
}) => {
  const { sessionStore } = useStore();
  const [imageUrl, setImageUrl] = useState<string>();
  const { t } = useTranslation("common");
  const handleCancel = () => {
    props.onClose();
  };

  const Footer = (
    <Button className='me-2' onClick={() => handleCancel()}>
      <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{t('cancelModal')}
      </Space.Compact>
    </Button>
  );
  useEffect(() => {
    if (sessionStore.appSession.user && props.isVisible) {
      UseApiResourceService.qr({ responseType: 'arraybuffer' }).then((res) => {
        const blob = new Blob([res], { type: 'image/png' });
        const url = URL.createObjectURL(blob);
        setImageUrl(url);
      });
    }
  }, [sessionStore.appSession.user, props.isVisible])

  return (
    <Modal
      title={t("qrCode")}
      open={props.isVisible}
      onClose={handleCancel}
      onCancel={handleCancel}
      footer={Footer}
    >
      {imageUrl ? (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <img src={imageUrl} alt="QR Code" style={{ maxWidth: '100%' }} />
        </div>
      ) : (
        <p>{t("loading")}</p>
      )}

    </Modal>
  );
};

export default ModalQrCode;

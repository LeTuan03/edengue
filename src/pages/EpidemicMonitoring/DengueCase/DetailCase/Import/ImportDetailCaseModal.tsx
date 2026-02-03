import React, { useEffect, useRef, useState } from "react";
import { Button, Modal, Radio, Space } from "antd";
import { useTranslation } from "react-i18next";
import { CloseOutlined, SaveOutlined } from "@ant-design/icons";

import { ImportExcelButton } from "@ord-components/excel/ImportExcelButton";
import UiUtils from "@ord-core/utils/ui.utils";
import { DetailedCaseImportDto } from "@api/my-shop/index.defs";
import ValidateDataTable from "./ValidateDataTable";
import { DetailCaseApiResourceService } from "@api/my-shop/DetailCaseApiResourceService";

const ImportDetailCaseModal = (props: {
  isVisible?: boolean;
  onClose: () => void;
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [file, setFile] = useState<File | undefined>(undefined);
  const [message, setMessage] = useState('');
  const { t } = useTranslation("detail-case");
  const [hiddenButton, setHiddenButton] = useState<boolean>(true);
  const [dataDto, setDataDto] = useState<DetailedCaseImportDto[]>([]);
  const fileUploadRef = useRef<{ clearFiles: () => void } | null>(null);

  useEffect(() => {
    setHiddenButton(dataDto.length === 0);
  }, [dataDto]);
  const handleOk = async () => {
    setIsLoading(true);
    UiUtils.setBusy();
    try {
      const response = await DetailCaseApiResourceService.importExcel({
        body: dataDto
      })
      if (response.isSuccessful) {
        UiUtils.showSuccess(t('success'))
        handleCancel();
      } else {
        UiUtils.showError(response.errorTranslate || t('actionError'))
      }
    } catch {
      setMessage && setMessage(t('actionError'));
    } finally {
      setIsLoading(false);
      UiUtils.clearBusy();
    }
  }
  const handleCancel = () => {
    fileUploadRef.current?.clearFiles(); // Gọi hàm clear file
    setFile(undefined);
    setMessage('');
    setDataDto([]);
    setSelectedValue(1)
    props.onClose();
  };
  const [selectedValue, setSelectedValue] = useState(1);
  const [urlTemplate, setUrlTemplate] = useState("/excels/report/ca-benh-chi-tiet-eCDS.xlsx");

  const handleChange = (e: any) => {
    setSelectedValue(e.target.value);
    if (e.target.value === 2) {
      setUrlTemplate("/excels/report/ca-benh-chi-tiet-Pasteur.xlsx");
    } else {
      setUrlTemplate("/excels/report/ca-benh-chi-tiet-eCDS.xlsx");
    }
  };
  const Footer = (
    <>
      <Button className='me-2' onClick={() => handleCancel()}>
        <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{t('cancelModal')}
        </Space.Compact>
      </Button>
      <Button className='me-2' onClick={() => handleOk()} disabled={hiddenButton} loading={isLoading} type={'primary'}>
        <Space.Compact><Space><SaveOutlined className="me-1" /></Space>{t('saveListValid')} {hiddenButton}
        </Space.Compact>
      </Button>
    </>
  );
  return (
    <Modal
    title={t("importFromExcel")}
      open={props.isVisible}
      onOk={handleOk}
      confirmLoading={isLoading}
      onClose={handleCancel}
      onCancel={handleCancel}
      footer={Footer}
      width={'90vw'}
    >
      <div className="mb-10">
        <Radio.Group onChange={handleChange} value={selectedValue}>
          <Radio value={1}>{t('eCDSTemplate')}</Radio>
          <Radio value={2}>{t('PasteurTemplate')}</Radio>
        </Radio.Group>
      </div>
      <ImportExcelButton onChangeFile={setFile} messageError={message} ref={fileUploadRef}
        urlDownloadTemplate={urlTemplate}></ImportExcelButton>
      <ValidateDataTable file={file} type={selectedValue} setMessage={setMessage} setDataDto={setDataDto} />
    </Modal>
  );
};

export default ImportDetailCaseModal;

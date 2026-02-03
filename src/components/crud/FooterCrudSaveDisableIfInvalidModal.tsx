import React, { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Button, Checkbox, CheckboxProps, FormInstance, Space } from "antd";
import { CloseOutlined, EditOutlined, SaveOutlined } from "@ant-design/icons";
import { debounce } from "lodash";
import { FormSubmitButton } from "@ord-components/btn-action/FormSubmitButton";

interface IProp {
    form: FormInstance;
    hasAddNewContinue?: boolean,
    isAddNewContinue?: boolean,
    isAddNewContinueChange?: (checked: boolean) => void,
    onCancel: () => void;
    onOk: () => void;
    onEdit?: () => void;
    okBtn?: ReactNode;
    cancelBtn?: ReactNode;
    hiddenOk?: boolean;
    showEditBtn?: boolean;
    mode?: string;
    loading?: boolean;
}

export const FooterCrudSaveDisableIfInvalidModal = (props: IProp) => {
    const { t } = useTranslation('common');
    const onChange: CheckboxProps['onChange'] = (e) => {
        if (props.isAddNewContinueChange) {
            props.isAddNewContinueChange(e.target.checked);
        }
    };
    const onOkClick = () => {
        props.onOk();
    }
    const debouncedClick = debounce(onOkClick, 250);
    return (
        <div
            className="flex flex-wrap items-center justify-end  max-sm:flex-col ">
            <div className="mr-4 sm:mr-6">
                {
                    props?.hasAddNewContinue &&
                    <Checkbox  checked={props.isAddNewContinue}
                        onChange={onChange}>
                        {t('addNewContinue')}
                    </Checkbox>
                }
            </div>

            <div className="flex items-center crud-modal-footer-btn-group">
                <Button className='me-2' onClick={props.onCancel}>
                    {
                        props?.cancelBtn || (
                            <Space.Compact><Space><CloseOutlined className="me-1" /></Space>{t('cancelModal')}
                            </Space.Compact>)
                    }

                </Button>
                {
                    props?.hiddenOk !== true && props.mode !== 'viewDetail' && (
                        <FormSubmitButton form={props.form} onOk={props.onOk} loading={props?.loading}>
                            {props.okBtn || (
                                <Space.Compact>
                                    <Space><SaveOutlined className="me-1" /></Space>
                                    {props.mode === 'approve' ? t('confirmApprove') : t('saveModal')}
                                </Space.Compact>
                            )}
                        </FormSubmitButton>
                    )
                }
                {
                    (props?.showEditBtn && props?.hiddenOk) &&
                    <Button type="primary" onClick={props.onEdit}
                            loading={props?.loading}        // 🔹 gắn loading
                            disabled={props?.loading}
                    >
                        {
                            (
                                <Space.Compact><Space><EditOutlined className="me-1" /></Space>{t('editModal')}
                                </Space.Compact>)
                        }
                    </Button>
                }

            </div>
        </div>
    );
}

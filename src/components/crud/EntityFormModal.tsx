import {Button, Form, FormInstance, Modal, Space} from "antd";
import UiUtils from "@ord-core/utils/ui.utils";
import React, {useEffect, useState} from "react";
import {ModalConfig} from "@ord-core/model/OrdEntityModalProp";
import {observer} from "mobx-react-lite";
import {FooterCrudSaveDisableIfInvalidModal} from "@ord-components/crud/FooterCrudSaveDisableIfInvalidModal";
import {HotkeysProvider, useHotkeys} from "react-hotkeys-hook";
import {HotKeyScope} from "@ord-core/AppConst";
import {CloseOutlined} from "@ant-design/icons";
import {useTranslation} from "react-i18next";
import Utils from "@ord-core/utils/utils";

const EntityFormModal = (props: {
    children?: any,
    entity: any;
    modal?: ModalConfig;
    formContent?: (form: FormInstance) => React.ReactNode;
    onSave?: (formValues: any) => Promise<boolean>;
    onClose?: () => void;
}) => {
    const {t} = useTranslation('common');
    const [entity, setEntity] = useState<any>();
    const [modalOpen, setModalOpen] = useState(false);
    const [form] = Form.useForm();
    const [formContent, setFormContent] = useState<React.ReactNode>();
    // Tạo phạm vi hotkey ngẫu nhiên
    const scopeId = React.useMemo(() => `appModalEntity-${Utils.randomString(16)}`, []);
    const disableHostKeyScopeForm_w = Form.useWatch('disableHostKeyScopeForm', form);
    useEffect(() => {
        if (!!props.entity && props.formContent) {
            setEntity(props.entity);
            setModalOpen(true);
            setFormContent(props.formContent(form));
        }
    }, [props.entity]);

    const onSave = async (formValues: any) => {
        if (props.onSave) {
            const result = await props.onSave({
                ...props.entity,
                ...formValues
            });
            if (result) {
                onCloseModal();
            }
        } else {
            onCloseModal();
        }

    }
    const onCloseModal = () => {
        setEntity(null);
        setModalOpen(false);
        if (props.onClose) {
            props.onClose();
        }
    }
    const onOkModal = () => {
        form.submit();
    }
    useHotkeys('F8', (event) => {
        if (modalOpen && form && !disableHostKeyScopeForm_w) {
            form.validateFields()
                .then(() => {
                    onOkModal();
                    event.preventDefault();
                }).catch(() => {
                UiUtils.showCommonValidateForm();
            });

        }

    }, {
        scopes: [scopeId || HotKeyScope.crudPageBase],
        enableOnFormTags: true,
        enabled: !disableHostKeyScopeForm_w
    });
    useHotkeys('F10', (event) => {
        onCloseModal();
        event.preventDefault();
    }, {
        scopes: [scopeId || HotKeyScope.crudPageBase],
        enableOnFormTags: true,
        enabled: !disableHostKeyScopeForm_w
    });
    const cancelBtn = () => {
        return (<Button className='me-2' onClick={() => onCloseModal()}>
            <Space.Compact><Space><CloseOutlined className="me-1"/></Space>{t('cancelModal')}
            </Space.Compact>
        </Button>);
    }
    const footerModal = () => {
        if (props.modal?.footer) {
            return props.modal?.footer(cancelBtn(), onCloseModal);
        }
        return (<FooterCrudSaveDisableIfInvalidModal
            form={form}
            hasAddNewContinue={false}
            okBtn={props?.modal?.okBtn}
            cancelBtn={props?.modal?.cancelBtn}
            hiddenOk={props?.modal?.hiddenOk}
            onOk={onOkModal}
            onCancel={() => onCloseModal()}/>);
    }

    return (
        <>
            <HotkeysProvider initiallyActiveScopes={[scopeId]}>
                {props.entity &&
                    <Modal
                        title={props?.modal?.title}
                        style={{top: 20, ...props?.modal?.style}}
                        className={props?.modal?.className}
                        width={props?.modal?.width || 550}
                        open={modalOpen}
                        onCancel={onCloseModal}
                        okButtonProps={{autoFocus: true, htmlType: 'submit'}}
                        destroyOnClose
                        maskClosable={false}
                        modalRender={(dom) => {
                            if (props?.modal?.ignoreFormEntity === true) {
                                return (<>{dom}</>);
                            }
                            return (
                                <Form
                                    layout="vertical"
                                    form={form}
                                    autoComplete="off"
                                    initialValues={entity}
                                    clearOnDestroy
                                    onFinish={onSave}
                                    onFinishFailed={() => UiUtils.showCommonValidateForm()}
                                >
                                    {dom}
                                    <div hidden>
                                        <Form.Item name={'disableHostKeyScopeForm'} initialValue={false}></Form.Item>
                                    </div>
                                </Form>
                            )
                        }}
                        footer={footerModal()}
                    >
                        {formContent}
                        {props?.children}

                    </Modal>}
            </HotkeysProvider>
        </>

    );
}
export default observer(EntityFormModal);

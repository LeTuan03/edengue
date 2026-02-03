import {Form, FormInstance, Modal} from "antd";
import React, {useEffect, useState} from "react";
import {CommonListStore} from "@ord-core/base/CommonListStore";
import {useTranslation} from "react-i18next";
import UiUtils from "@ord-core/utils/ui.utils";
import {observer} from "mobx-react-lite";
import {useHotkeys} from "react-hotkeys-hook";
import {HotKeyScope} from "@ord-core/AppConst";
import {FooterCrudSaveDisableIfInvalidModal} from "@ord-components/crud/FooterCrudSaveDisableIfInvalidModal";

const OrdCreateOrUpdateModal = (prop: {
    stored: CommonListStore<any>,
    entityForm: (form: FormInstance) => React.ReactNode,
    onSavedSuccess?: (entityDto: any) => void,
    hotkeyScope?: string,
    onClose?: () => void,
    addNewCheckBox?: boolean,
    showEditBtn?: boolean,
    fieldsNotReset?: string[],
    tabFieldMap?: Record<string, string>
}) => {
    const {stored} = prop;
    const [entityFormRef] = Form.useForm();
    const {createOrUpdateModal} = prop.stored;
    const {t} = useTranslation([prop.stored.getNamespaceLocale() || 'common']);
    const [titleModal, setTitleModal] = useState<string>('');
    const [isAddNewContinue, setIsAddNewContinue] = useState(false);
    const disableHostKeyScopeForm_w = Form.useWatch('disableHostKeyScopeForm', entityFormRef);

    const [saving, setSaving] = useState(false);
    const closeModalCrud = () => {
        prop.stored.closeModal();
        // entityFormRef.resetFields();
        if (prop.onClose) {
            prop.onClose();
        }
    }

    const onOkModal = async () => {
        if (!entityFormRef || saving) return;
        setSaving(true);
        try {
            entityFormRef.submit();   // submit async, không clear saving ở đây
        } catch (err) {
            setSaving(false); // lỗi thì tắt
        }
    };

    useEffect(() => {
        if (createOrUpdateModal.mode) {
            const prmL = createOrUpdateModal.entityData ? createOrUpdateModal.entityData : {};
            setTitleModal(t('title.' + createOrUpdateModal.mode, prmL) as any)
        } else {
            setTitleModal(t('createOrUpdateModal'));
        }
    }, [createOrUpdateModal.mode]);

    useEffect(() => {
        const {stored} = prop;
        const {entityData} = stored.createOrUpdateModal;
        if (entityFormRef) {
            if (entityData) {
                entityFormRef.setFieldsValue(entityData);
            }
        }
    }, [prop.stored.createOrUpdateModal.visible, prop.stored.createOrUpdateModal.entityData]);

    useHotkeys('F8', (event) => {
        if (createOrUpdateModal.visible && entityFormRef && !disableHostKeyScopeForm_w) {
            entityFormRef.validateFields({validateOnly: true})
                .then(() => {
                    onOkModal();
                    event.preventDefault();
                });
        }
    }, {
        scopes: [prop.hotkeyScope ?? HotKeyScope.crudPageBase],
        enableOnFormTags: true,
        enabled: !disableHostKeyScopeForm_w
    })
    useHotkeys('F10', (event) => {
        closeModalCrud();
        event.preventDefault();
    }, {
        scopes: [prop.hotkeyScope ?? HotKeyScope.crudPageBase],
        enableOnFormTags: true,
        enabled: !disableHostKeyScopeForm_w
    })
    const onSaveCreateOrUpdate = async (data: any) => {
        UiUtils.setBusy();
        try {
            let isSuccessful: boolean = false;
            const body = stored.createOrUpdateModal.mode === 'addNew' ? {
                    ...data
                } :
                {
                    ...stored.createOrUpdateModal?.entityData,
                    ...data
                };
            if (stored.createOrUpdateModal.mode === 'addNew') {
                isSuccessful = await stored.createEntity(body) || false;

            } else {
                isSuccessful = await stored.updateEntity(body) || false;
            }
            if (!isSuccessful) {
                return;
            }
            notifySaveSuccess(body);
            if (stored.createOrUpdateModal.mode === 'addNew' && isAddNewContinue && entityFormRef) {
                const excludedFields = prop.fieldsNotReset || [];
                const formValues = entityFormRef.getFieldsValue();

                const resetFields = Object.keys(formValues).filter(field => !excludedFields.includes(field));
                entityFormRef.resetFields(resetFields);
                entityFormRef.setFieldsValue(prop.stored.initFormValueWhenOpenModal());
            } else {
                stored.closeModal(true);
            }
        } catch (e) {
            console.error(e);
        } finally {
            UiUtils.clearBusy();
            setSaving(false);
        }
    }

    const notifySaveSuccess = (body: any) => {
        const notify = stored.createOrUpdateModal.mode === 'addNew' ? 'addNewSuccess' : 'updateSuccess';
        UiUtils.showSuccess(t(notify, {
            ...body
        }) as any);
        if (prop.onSavedSuccess) {
            prop.onSavedSuccess(stored.createOrUpdateEntitySaved)
        }
        stored.refreshGridData().then();
    }

    useEffect(() => {
        if (createOrUpdateModal.visible === false && prop.onClose) {
            prop.onClose();
        }
    }, [createOrUpdateModal.visible]);

    const onEdit = () => {
        createOrUpdateModal.mode = "update";
    }

    return (
        <Modal title={titleModal}
               open={createOrUpdateModal.visible}
               width={createOrUpdateModal.width || 550}
               maskClosable={false}
               onCancel={closeModalCrud}
               style={{top: '30px', ...createOrUpdateModal.style}}
               onOk={onOkModal}
               destroyOnClose
               footer={<FooterCrudSaveDisableIfInvalidModal
                   form={entityFormRef}
                   hasAddNewContinue={prop.stored.createOrUpdateModal.mode === 'addNew' && prop.addNewCheckBox != false}
                   isAddNewContinue={isAddNewContinue}
                   isAddNewContinueChange={(v) => setIsAddNewContinue(v)}
                   hiddenOk={prop.stored.createOrUpdateModal.mode === 'viewDetail'}
                   mode={prop.stored.createOrUpdateModal.mode}
                   onOk={onOkModal} onCancel={() => prop.stored.closeModal()} onEdit={onEdit}
                   showEditBtn={prop.showEditBtn}
                   loading={saving}/>}
        >
            <Form autoComplete="off"
                  form={entityFormRef}
                  layout='vertical'
                  clearOnDestroy
                  disabled={prop.stored.entityFormDisable}
                  onFinish={onSaveCreateOrUpdate}
                  onFinishFailed={({errorFields}) => {
                      UiUtils.showCommonValidateForm();

                      setSaving(false);
                      if (errorFields.length && prop.tabFieldMap) {
                          const firstErrorPath = errorFields[0].name.join(".");
                          for (const [field, tabKey] of Object.entries(prop.tabFieldMap)) {
                              if (firstErrorPath.startsWith(field)) {
                                  prop.stored.setActiveTab(tabKey);
                                  break;
                              }
                          }
                      }
                  }}
            >
                {prop.entityForm(entityFormRef)}
                <div hidden>
                    <Form.Item name={'disableHostKeyScopeForm'} initialValue={false}></Form.Item>
                </div>
            </Form>
        </Modal>
    );
}
export default observer(OrdCreateOrUpdateModal);

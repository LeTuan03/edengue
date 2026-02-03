import OrdSelect, {IOrdSelectOption, IOrdSelectProp} from "@ord-components/forms/select/OrdSelect";
import {Button, Divider, Form, Row} from "antd";
import {PlusOutlined} from "@ant-design/icons";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import UiUtils from "@ord-core/utils/ui.utils";
import {CustomerDto} from "@api/index.defs";
import {useStore} from "@ord-store/index";
import {CommonResultDto} from "@ord-core/service-proxies/dto";
import {HotkeysProvider} from "react-hotkeys-hook";
import {HotKeyScope} from "@ord-core/AppConst";

interface ModalSetting {
    width?: string | number;
    style?: React.CSSProperties;
    wrapClassName?: string;
    title?: React.ReactNode;
}

interface IProps extends IOrdSelectProp {
    formContent: React.ReactNode,
    apiAddNew: (formValue: any) => Promise<CommonResultDto<any>>,
    nameDataSource: string,
    renderSelectOptions: (newItem: any) => IOrdSelectOption,
    onAddDone?: (newItem: any) => void,
    modalSetting?: ModalSetting,
    hiddenAddNewBtn?: boolean
}

export const OrdSelectAndAddNew = (props: IProps) => {
    const {selectDataSourceStore, entityModalStore} = useStore();
    const [allowClear, setAllowClear] = useState(true);
    const [t] = useTranslation();
    const {
        formContent, nameDataSource, onAddDone, renderSelectOptions,
        modalSetting,
        apiAddNew,
        hiddenAddNewBtn,
        ...rest
    } = props;
    const [newOption, setNewOption] = useState<any>(null);
    const formRef = Form.useFormInstance();
    useEffect(() => {
        if (!props.allowClear) {
            setAllowClear(false);
        }
    }, [props.allowClear]);
    const setNewData = (dto: CustomerDto) => {
        if (dto && dto.id) {
            selectDataSourceStore.clearByName(nameDataSource);
            setNewOption({
                ...renderSelectOptions(dto)
            });
            if (onAddDone) {
                onAddDone(dto);
            }
        }
    }
    const openAddNewModal = () => {
        if (formRef) {
            formRef.setFieldValue('disableHotKeySave', true);
        }
        entityModalStore.openModalForm({
            modal: {
                title: t('addNewSelectTitle.' + props.nameDataSource),
                width: 900
            },
            entity: {},
            formContent: () => <>
                <Row gutter={16}>
                    {formContent}
                </Row>

            </>,
            onSave: async (formValue: any) => {
                UiUtils.setBusy()
                try {
                    const result = await props.apiAddNew({...formValue});
                    if (result.isSuccessful) {
                        setNewData({
                            ...result.data
                        });
                        return true;
                    }
                    return result.isSuccessful || false;
                } catch {

                } finally {
                    UiUtils.clearBusy();
                }
                return false;
            },
            onClose: () => {
                if (formRef) {
                    formRef.setFieldValue('disableHotKeySave', false);
                }
            }
        });
    }


    return (<>
        <HotkeysProvider initiallyActiveScopes={[HotKeyScope.crudPageBase]}>
            <OrdSelect {...rest}
                       allowClear={allowClear}
                       newOption={newOption}
                       dropdownRender={(menu) => (
                           <>
                               {menu}
                               {
                                   hiddenAddNewBtn != true && <>
                                       <Divider style={{margin: '8px 0'}}/>
                                       <Button size={'small'}
                                               onClick={() => openAddNewModal()}
                                               type={'primary'} htmlType={'button'}
                                               icon={<PlusOutlined/>}>
                                           {t('addNewItemSelect')}
                                       </Button>

                                   </>
                               }

                           </>
                       )}/>
        </HotkeysProvider>

    </>);


}

// const AddNewModal = (props: {
//     show: boolean,
//     onClose: () => void,
//     savedDone?: (newItem: any) => void,
//     formContent: React.ReactNode,
//     nameDataSource: string,
//     modalSetting?: ModalSetting,
//     apiAddNew: (formValue: any) => Promise<CommonResultDto<any>>,
// }) => {
//     const [t] = useTranslation();
//     const {show, onClose} = props;
//     const [form] = Form.useForm();
//     useHotkeys('F8', (event) => {
//         onOkModal();
//         event.preventDefault();
//     }, {scopes: [HotKeyScope.crudPageBase], enableOnFormTags: true});
//
//     const onOkModal = () => {
//         if (form) {
//             form.submit();
//         }
//     }
//     const onSave = async (formValue: any) => {
//         UiUtils.setBusy()
//         try {
//
//             const result = await props.apiAddNew({...formValue});
//             if (result.isSuccessful) {
//                 if (props.savedDone) {
//                     props.savedDone({
//                         ...result.data
//                     });
//                     props.onClose();
//                 }
//             }
//         } catch {
//         } finally {
//             UiUtils.clearBusy();
//         }
//     }
//     return (
//         <Modal title={t('addNewSelectTitle.' + props.nameDataSource)}
//                maskClosable={false}
//                {...props?.modalSetting}
//                open={show}
//                onCancel={onClose}
//                footer={<FooterCrudModal
//                    onOk={onOkModal} onCancel={() => props.onClose()}/>}>
//             <Form form={form} onFinish={onSave}
//                   onFinishFailed={() => uiUtils.showCommonValidateForm()}>
//                 <Row gutter={16}>
//                     {props.formContent}
//                 </Row>
//             </Form>
//         </Modal>
//     );
// }

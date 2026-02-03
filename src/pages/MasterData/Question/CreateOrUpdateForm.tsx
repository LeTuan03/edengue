import { useTranslation } from "react-i18next";
import { useStore } from "@ord-store/index";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import { Button, Checkbox, Form, Input, InputNumber, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { userSelectQuestionType } from "@ord-components/forms/select/selectDataSource/userSelectQuestionType";
import { useSelectOrder } from "@ord-components/forms/select/selectDataSource/useSelectOrder";
import { CloseCircleOutlined } from "@ant-design/icons";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { useEffect } from "react";
import './CreateOrUpdateForm.scss';
import { useWatch } from "antd/es/form/Form";
import validateUtils from "@ord-core/utils/validate.utils";

export const QuestionCreateOrUpdateForm = () => {
    const { t } = useTranslation('risk-assessment-question');
    const { riskAssessmentQuestionStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const orderSelects = useSelectOrder();
    const form = Form.useFormInstance();
    const firstFocusRef = useAutoFocus();
    const thClassName = "py-2 px-1 border border-gray-200";
    const questionType = useWatch('questionType', form)
    useEffect(() => {
        if (mainStore.createOrUpdateModal.mode == 'addNew') {
            const list = [{
                answerCode: "",
                answerName: "",
                point: "",
                order: ""
            }];
            form.setFieldsValue({
                answers: list
            })
            mainStore.initForm = { ...mainStore.initForm, answers: list }
        }
    }, [mode]);

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={10}>
                <FloatLabel label={t('questionCode')} required>
                    <Form.Item name={'questionCode'} rules={[validateUtils.required, validateUtils.maxLength(50)]} >
                        <Input ref={firstFocusRef} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('questionType')} required>
                    <Form.Item name={'questionType'} rules={[validateUtils.required]}>
                        <OrdSelect datasource={userSelectQuestionType()} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('order')} >
                    <Form.Item name={'order'} >
                        <OrdSelect datasource={useSelectOrder()} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('questionName')} required>
                    <Form.Item name={'questionName'} rules={[validateUtils.required, validateUtils.maxLength(255)]}>
                        <Input.TextArea />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {(questionType == 'SINGLE_CHOICE' || questionType == 'MULTIPLE_CHOICE' || questionType == 'DROPDOWN') &&
                <ColSpanResponsive span={24}>
                    <div className="div-aggregate-outbreak mt-5">
                        <table className="min-w-full">
                            <thead className="ant-table-thead">
                                <tr>
                                    <th className={thClassName + ' w-[50px] text-center'} >
                                        {t('stt')}
                                    </th>
                                    <th className={thClassName + ' w-[110px] text-center'} >
                                        {t('answerCode')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[200px] text-center'}>
                                        {t('answerName')}<span className={"red"}> *</span>
                                    </th>
                                    <th className={thClassName + ' w-[80px] text-center'}>
                                        {t('point')}
                                    </th>
                                    <th className={thClassName + ' w-[100px] text-center'}>
                                        {t('order')}
                                    </th>
                                    {mode != 'viewDetail' &&
                                        <th className={thClassName + ' w-[80px] text-center'}>
                                            {t('action')}
                                        </th>}
                                </tr>
                            </thead>
                            <tbody>
                                <Form.List name="answers">
                                    {(fields, { add, remove }) => (
                                        <>
                                            {fields.map(({ key, name, ...restField }, index) => (
                                                <tr className="even:bg-gray-50 grid-form" key={key}>
                                                    <td className="text-center">
                                                        <span>{index + 1}</span>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "answerCode"]} rules={[validateUtils.required, validateUtils.maxLength(50)]}>
                                                            <Input ></Input>
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "answerName"]} rules={[validateUtils.required, validateUtils.maxLength(255)]}>
                                                            <Input ></Input>
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "point"]} noStyle>
                                                            <InputNumber placeholder={t('inputNumberPlaceholder')}
                                                                min={0} step={1}
                                                                max={99}
                                                                maxLength={2}
                                                                style={{ width: '100%' }} />
                                                        </Form.Item>
                                                    </td>
                                                    <td>
                                                        <Form.Item {...restField} name={[name, "order"]} noStyle>
                                                            <OrdSelect datasource={orderSelects} />
                                                        </Form.Item>
                                                    </td>
                                                    {mode != 'viewDetail' &&
                                                        <td className="text-center action-cell">
                                                            <Button hidden={index === 0} 
                                                                type="primary"
                                                                onClick={() => remove(index)}
                                                                style={{ background: 'red' }}><CloseCircleOutlined />
                                                            </Button> 
                                                            <Button type="primary"
                                                                onClick={() => add({ time: "" })}
                                                                icon={<IconlyLight
                                                                    width={22}
                                                                    type={'Plus.svg'} />}>
                                                            </Button>
                                                        </td>}
                                                </tr>
                                            ))}
                                        </>
                                    )}
                                </Form.List>
                            </tbody>
                        </table>
                    </div>
                </ColSpanResponsive>
            }
            <ColSpanResponsive span={12}>
                <Form.Item name={'isRequired'} valuePropName="checked" initialValue={false} >
                    <Checkbox>{t('isRequired')}</Checkbox>
                </Form.Item>
            </ColSpanResponsive>
        </Row>
    </div>)
}

import { useTranslation } from "react-i18next";
import { Checkbox, Form, FormInstance, Input, InputNumber, Radio, Row } from "antd";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import validateUtils from "@ord-core/utils/validate.utils";
import { useSelectOrder } from "@ord-components/forms/select/selectDataSource/useSelectOrder";

export const RiskAssessmentDetail = (props: {
    name: number,
    restField: {
        fieldKey?: number;
    },
    index: number,
    form: FormInstance,
    field: string,
}) => {
    const { t } = useTranslation('risk-assessment-question');
    const answers = props.form.getFieldValue(props.field) || [];
    const answer = answers[props.index];
    const isRequired = answer?.isRequired ?? false;
    const questionType = answer?.questionType;
    const lstAnswers: any[] = answer?.answers;
    return (
        <FloatLabel label={answer?.questionName} required={isRequired} style={{ marginBottom: 20 }}>
            {
                (questionType == 'MULTIPLE_CHOICE' || questionType == 'DATE' || questionType == 'RATING' || questionType == 'DROPDOWN') ?
                    <Form.Item {...props.restField} name={[props.name, "answerValue2"]} rules={isRequired ? [validateUtils.required] : []}>
                        {questionType == 'MULTIPLE_CHOICE' &&
                            <Checkbox.Group >
                                {lstAnswers.map((item: any) => (
                                    <Checkbox key={item.answerCode} value={item.answerCode}>
                                        {item.answerName}
                                    </Checkbox>
                                ))}
                            </Checkbox.Group>}
                        {questionType == 'DATE' && <div className="max-width-50"><OrdDateInput /></div>}
                        {questionType == 'RATING' && <div className="max-width-50"><OrdSelect datasource={useSelectOrder()} /></div>}
                        {questionType == 'DROPDOWN' && <OrdSelect datasource={useSelectOrder()} />}
                    </Form.Item> :
                    <Form.Item {...props.restField} name={[props.name, "answerValue"]} rules={isRequired ? [validateUtils.required] : []}>
                        {questionType == 'SINGLE_CHOICE' &&
                            <Radio.Group style={{display:'grid'}}>
                                {lstAnswers.map((item: any) => (
                                    <Radio key={item.answerCode} value={item.answerCode}>
                                        {item.answerName}
                                    </Radio>
                                ))}
                            </Radio.Group>}
                        {questionType == 'TEXT' && <Input.TextArea />}
                        {questionType == 'NUMBER' &&
                            <InputNumber placeholder={t('placeholder')}
                                min={0}
                                step={1}
                                max={9999}
                                maxLength={4}
                                style={{ width: '100%' }} />
                        }
                        {questionType == 'BOOLEAN' &&
                            <Radio.Group>
                                <Radio key={1} value={"1"}>  {t('yes')} </Radio>
                                <Radio key={0} value={"0"}>  {t('no')} </Radio>
                            </Radio.Group>}
                        {questionType == 'RANGE' && <div className="max-width-50"><InputNumber maxLength={10} ></InputNumber></div>}
                    </Form.Item>
            }
        </FloatLabel>
    )
}
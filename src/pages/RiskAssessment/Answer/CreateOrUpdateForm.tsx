import { useTranslation } from "react-i18next";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Form, Input, Row } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { useEffect, useState } from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import { userSelectRiskLevel } from "@ord-components/forms/select/selectDataSource/userSelectRiskLevel";
import { RiskAssessmentDetail } from "./RiskAssessmentDetail";

export const AnswerCreateOrUpdateForm = () => {
    const { t } = useTranslation('risk-assessment-answer');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance()

    useEffect(() => {
    }, []);

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required label={t('assessmentDate')}>
                    <Form.Item name={'assessmentDate'} rules={[ValidateUtils.required]}>
                        <OrdDateInput ></OrdDateInput>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel required label={t('riskLevel')}>
                    <Form.Item name={'riskLevel'} rules={[ValidateUtils.required]}>
                        <OrdSelect datasource={userSelectRiskLevel()} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={24}>
                <Form.List name="questions">
                                    {(fields, { add, remove }) => (
                                        <>
                                            {fields.map(({ key, name, ...restField }, index) => (
                                                <RiskAssessmentDetail
                                                    key={key}
                                                    name={name}
                                                    restField={restField}
                                                    index={index}
                                                    form={form}
                                                    field="questions"
                                                />
                                            ))}
                                        </>
                                    )}
                                </Form.List>
            </ColSpanResponsive>
            
        </Row>
    </div>)
}

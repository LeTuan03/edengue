import {useTranslation} from "react-i18next";
import {useStore} from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {Checkbox, Col, Form, Input, InputNumber, Row} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, {useEffect} from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {UseSelectYear} from "@ord-components/forms/select/selectDataSource/useSelectYear";
import {EnumNormalCurveDtoCurveType, NormalCurveDetail, TypeReportEnum} from "@api/my-shop/index.defs";

export const NormalCurveCreateOrUpdateForm = (props: {
    curveType: EnumNormalCurveDtoCurveType,
    curveTypeReport: TypeReportEnum
}) => {
    const {t} = useTranslation('normal-curve');
    const {t: tCommon} = useTranslation('common');

    const {normalCurveStore: mainStore} = useStore();
    const {mode} = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();
    const selectYear = UseSelectYear();

    useEffect(() => {
        if (mode === "addNew") {
            const listNormalCurveDetail: NormalCurveDetail[] = [];
            if (props.curveTypeReport === TypeReportEnum.WEEK) {
                for (let i = 1; i <= 52; i++) {
                    listNormalCurveDetail.push({
                        month: 0,
                        week: i,
                        value: 0
                    })
                }
            } else {
                for (let i = 1; i <= 12; i++) {
                    listNormalCurveDetail.push({
                        week: 0,
                        month: i,
                        value: 0
                    })
                }
            }
            form.setFieldsValue({
                curveType: props.curveType,
                curveTypeReport: props.curveTypeReport,
                details: listNormalCurveDetail,
                year: new Date().getFullYear(),
            });
        }
    }, [mode])

    return (<>
        <Row gutter={16}>
            <ColSpanResponsive span={12}>
                <FloatLabel required={true} label={t('name')}>
                    <Form.Item name='name'
                               rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel required={true} label={t('year')}>
                    <Form.Item name='year' rules={[ValidateUtils.required]}>
                        <OrdSelect allowClear={true} datasource={selectYear}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <Form.Item noStyle name='isActive' initialValue={true} valuePropName="checked">
                    <Checkbox className="mt-7">{tCommon('dang_hoat_dong')}</Checkbox>
                </Form.Item>
            </ColSpanResponsive>

            <ColSpanResponsive span={24}>
                <hr className={"mt-3 mb-3"}/>
            </ColSpanResponsive>
            <Form.List name="details">
                {(fields, {add, remove}) => {
                    const details = form.getFieldValue("details") || []; // Lấy danh sách details
                    return (
                        <>
                            {fields.map(({key, name, ...restField}, index) => {
                                const currentWeek = details[index]?.week || 0;
                                const currentMonth = details[index]?.month || 0;

                                return (
                                    <ColSpanResponsive key={key} span={6}>
                                        <FloatLabel
                                            label={
                                                props.curveTypeReport === TypeReportEnum.WEEK
                                                    ? `${t('week')} ${currentWeek}`
                                                    : `${t('month')} ${currentMonth}`
                                            }
                                        >
                                            <Form.Item
                                                {...restField}
                                                name={[name, 'value']}
                                            >
                                                <InputNumber min={0} max={99999999} className={"w-100"}/>
                                            </Form.Item>
                                        </FloatLabel>

                                        <Form.Item hidden {...restField} name={[name, 'week']}>
                                            <Input/>
                                        </Form.Item>
                                        <Form.Item hidden {...restField} name={[name, 'month']}>
                                            <Input/>
                                        </Form.Item>
                                    </ColSpanResponsive>
                                );
                            })}
                        </>
                    );
                }}
            </Form.List>

            <Form.Item name={"curveType"} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={"curveTypeReport"} hidden>
                <Input/>
            </Form.Item>
        </Row>
    </>)
}

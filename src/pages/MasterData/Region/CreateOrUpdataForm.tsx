import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Button, Form, Input, Row, Tooltip } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdInputRegexText from "@ord-components/forms/OrdInputRegexText";
import RegexUtil from "@ord-core/utils/regex.util";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useStore } from "@ord-store/index";
import { CloseCircleOutlined } from "@ant-design/icons";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { useEffect } from "react";
import './CreateOrUpdateForm.scss';
import { ProvinceDto } from "@api/my-shop/index.defs";

export const RegionCreateOrUpdateForm = () => {
    const { t } = useTranslation('region');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const provinceOptions = useSelectProvince('');

    const { regionStore: mainStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;

    useEffect(() => {
        if (mode === 'addNew') {
            const list = [{}];
            form.setFieldsValue({
                provinces: list,
            });
        }
    }, [mode]);

    const thClassName = "py-2 px-1 border border-gray-200";
    const checkDuplicateProvinceName = (value: string, index: number) => {
        const provinces: ProvinceDto[] = form.getFieldValue('provinces');
        const duplicate = provinces.some((province: ProvinceDto, idx) => idx !== index && province.code === value);
        if (duplicate) {
            return Promise.reject(t('duplicateProvinceName')); // Thông báo lỗi nếu trùng tên
        }
        return Promise.resolve();
    };


    return (
        <div>
            <Row gutter={16}>
                <ColSpanResponsive span={12}>
                    <FloatLabel required label={t('regionCode')}>
                        <Form.Item name={'code'} rules={[ValidateUtils.required, ValidateUtils.maxLength(50)]}>
                            <OrdInputRegexText
                                regex={RegexUtil.NumberOnly}
                                allowClear
                                firstFocusRef={firstFocusRef}
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={12}>
                    <FloatLabel required label={t('regionCodeName')}>
                        <Form.Item name={'codeName'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                            <OrdInputRegexText
                                regex={RegexUtil.CodeNameRegex}
                                allowClear
                                autoFocus
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={24}>
                    <FloatLabel required label={t('regionName')}>
                        <Form.Item name={'name'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                            <Input allowClear />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={24}>
                    <div className="div-aggregate-outbreak mt-5">
                        <table className="min-w-full">
                            <thead className="ant-table-thead">
                                <tr>
                                    <th className={thClassName + ' w-[50px] text-center'}>
                                        {t('stt')}
                                    </th>
                                    <th className={thClassName + ' w-[300px] text-center'}>
                                        {t('provinceName')}
                                    </th>
                                    {mode !== 'viewDetail' && (
                                        <th className={thClassName + ' w-[50px] text-center'}>
                                            {t('action')}
                                        </th>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                <Form.List name="provinces">
                                    {(fields, { add, remove }) => (
                                        <>
                                            {fields.map(({ key, name, ...restField }, index) => (
                                                <tr className="even:bg-gray-50 grid-form" key={key}>
                                                    <td className="text-center">
                                                        <span>{index + 1}</span>
                                                    </td>
                                                    <td>
                                                        <Form.Item
                                                            {...restField}
                                                            name={[name, 'code']}
                                                            rules={[
                                                                { required: true, message: t('provinceName') },
                                                                { validator: (rule, value) => checkDuplicateProvinceName(value, index) }
                                                            ]}
                                                        >
                                                            <OrdSelect
                                                                datasource={provinceOptions}
                                                                onChange={(code) => {
                                                                    const currentValues = form.getFieldValue("provinces") || [];
                                                                    currentValues[index] = { code };
                                                                    form.setFieldsValue({ provinces: currentValues });
                                                                }}
                                                            />
                                                        </Form.Item>
                                                    </td>
                                                    {mode !== "viewDetail" && (
                                                        <td className="text-center action-cell">
                                                            <Tooltip title={t('deleteRow')}>
                                                                <Button
                                                                    hidden={index === 0}
                                                                    type="primary"
                                                                    onClick={() => remove(index)}
                                                                    style={{ background: "red" }}
                                                                >
                                                                    <CloseCircleOutlined />
                                                                </Button>
                                                            </Tooltip>
                                                            <Tooltip title={t('addRow')}>
                                                                <Button
                                                                    type="primary"
                                                                    onClick={() => add({})}
                                                                    icon={<IconlyLight width={22} type={"Plus.svg"} />}
                                                                />
                                                            </Tooltip>
                                                        </td>
                                                    )}
                                                </tr>
                                            ))}
                                        </>
                                    )}
                                </Form.List>
                            </tbody>
                        </table>
                    </div>
                </ColSpanResponsive>
            </Row>
        </div>
    );
};

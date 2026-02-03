import React, { useRef } from "react";
import { Button, Form, Input, Space, Tooltip } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { useTranslation } from "react-i18next";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import Utils from "@ord-core/utils/utils";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { debounce } from "lodash";
export const DistrictFilter = (props: {
    onReset?: () => void
}) => {
    const form = Form.useFormInstance();

    const { t: tCommon } = useTranslation("common")
    const { t } = useTranslation(["district"]);

    const provinceSelect = useSelectProvince('');
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }
    const resetClick = () => {
        if (props.onReset) {
            props.onReset();
        }
        if (form) {
            form.setFieldValue('extendResetTick', Number(new Date()));
        }
    }
    const btnSearch = useRef(null);

    return (
        <>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Province')}>
                    <Form.Item name={'provinceCode'}>
                        <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear={true}
                            onChange={setProvinceState}
                            datasource={provinceSelect} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('searchText')}>
                    <Form.Item name='filter'>
                        <Input placeholder={t("filterSearch")}
                            allowClear
                            autoFocus />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <Space style={{ marginTop: 28 }}>
                    <Tooltip placement="top" title={t('search')}>
                        <Button type='primary' htmlType={'submit'} className={'search-btn'} ref={btnSearch}
                            style={{ width: 104, height: 39 }}
                            icon={<>
                                <IconlyLight width={22} type={'Search.svg'} />
                            </>}>
                            {t('search')}
                        </Button>
                    </Tooltip>
                    <Tooltip placement="top" title={t('refreshDataTable')}>
                        <Button className={'btn-other'} type='default' style={{ width: 140, height: 39 }}
                            icon={<IconlyLight width={22} type={'Reload.svg'} />}
                            onClick={debounce(resetClick, 250)}>
                            {t('resetSearch')}
                        </Button>
                    </Tooltip>
                </Space>
            </ColSpanResponsive>


            <Form.Item name={'provinceId'} hidden>
                <Input />
            </Form.Item>
            <Form.Item noStyle name='extendResetTick' hidden={true}>
                <Input />
            </Form.Item>

        </>
    )
}

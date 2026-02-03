import {Button, Form, Input, Row, Space, Tooltip} from "antd";
import {useTranslation} from "react-i18next";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
// import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import React, {useEffect, useRef, useState} from "react";
import {useSelectTypeReport} from "@ord-components/forms/select/selectDataSource/useSelectTypeReport";
import {UseSelectYear} from "@ord-components/forms/select/selectDataSource/useSelectYear";
import {useStore} from "@ord-store/index";
import Utils from "@ord-core/utils/utils";
import {TypeReportEnum, UserTypeEnum} from "@api/my-shop/index.defs";
import {UseSelectMonth} from "@ord-components/forms/select/selectDataSource/useSelectMonth";
import {UseSelectWeek} from "@ord-components/forms/select/selectDataSource/useSelectWeek";
import {useWatch} from "antd/es/form/Form";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import {debounce} from "lodash";
import {ISearchProp} from "@ord-components/forms/search/ISearchProp";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";
import dateUtil from "@ord-core/utils/date.util";
import {useSelectRegion} from "@ord-components/forms/select/selectDataSource/useSelectRegion";

interface SearchEpidemicMonitoringProp extends ISearchProp {
    onReset?: () => void;
    isShowCommune?: boolean;
    onChangeMonth?: (d: string) => void;
    onChangeWeek?: (d: string) => void;
    onChangeTypeReport?: (d: string) => void;
    isHiddenTitleAddress?: boolean;
    requiredMonthWeek?: boolean;
    onChange?: (d: any) => void;
}

export const EpidemicMonitoringFilter: React.FC<SearchEpidemicMonitoringProp> = (props: SearchEpidemicMonitoringProp) => {
    const form = Form.useFormInstance();
    const {t} = useTranslation('report-case-summary');
    const typeReport = useWatch('typeReport', form);
    const year = useWatch('year', form);
    const provinceId = useWatch('provinceId', form);
    const communeId = useWatch('communeId', form);
    const yearSelects = UseSelectYear();
    const typeReportSelects = useSelectTypeReport();
    const monthSelects = UseSelectMonth(Form.useWatch("year", form));
    const weekSelects = UseSelectWeek(Form.useWatch("year", form));
    const [isHiddenTitleAddress, setIsHiddenTitleAddress] = useState(props.isHiddenTitleAddress);

    const btnSearch = useRef(null);
    const resetClick = () => {
        if (props.onReset) {
            props.onReset();
        }
        if (form) {
            form.setFieldValue('extendResetTick', Number(new Date()));
        }
    }

    const regionOptions = useSelectRegion();
    const setRegionState = (code: string, value: any) => {
        Utils.setRegionState(code, value, form);
    }

    const provinceOptions = useSelectProvince(Form.useWatch("regionCode", form));
    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    const [disableRegion, setDisableRegion] = useState<boolean>(false);
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);
    useUserMapConfig({form, setDisableRegion, setDisableProvince, setDisableCommune});

    useEffect(() => {
        form.setFieldsValue({
            year: new Date().getFullYear(),
            typeReport: 'MONTH',
            month: dateUtil.getCurrentMonth(),
        });
    }, []);

    useEffect(() => {
        if (form.getFieldValue("typeReport") === TypeReportEnum.MONTH) {
            form.setFieldsValue({
                month: dateUtil.getCurrentMonth(),
                week: null
            });
        } else {
            form.setFieldsValue({
                week: dateUtil.getWeekNumber(new Date()),
                month: null
            });
        }
        if (props.onChangeTypeReport) {
            props.onChangeTypeReport(typeReport)
        }
    }, [typeReport]);

    useEffect(() => {
        setTimeout(() => {
            if (props.onChange) {
                props.onChange(form.getFieldsValue())
            }
        }, 200);
    }, [typeReport, year, provinceId, communeId]);

    return (
        <>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('year')}>
                    <Form.Item name='year'>
                        <OrdSelect datasource={yearSelects}></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('typeReport')}>
                    <Form.Item name='typeReport'>
                        <OrdSelect datasource={typeReportSelects}
                        ></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/* Chỉ render khối này khi typeReport đã có giá trị (khác null/undefined) - fix ui khi mà typeReport trống sẽ không hiển thị filter mới */}
            {typeReport && (
                <ColSpanResponsive span={6}>
                    <FloatLabel label={typeReport == 'MONTH' ? t('month') : t('week')}>
                        <Form.Item name='month' hidden={typeReport != 'MONTH'}>
                            <OrdSelect datasource={monthSelects} allowClear={!props.requiredMonthWeek}></OrdSelect>
                        </Form.Item>
                        <Form.Item name='week' hidden={typeReport != 'WEEK'}>
                            <OrdSelect datasource={weekSelects} allowClear={!props.requiredMonthWeek}></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
            )}
            <ColSpanResponsive span={24}>
                {!isHiddenTitleAddress && <span className={"text-primary font-bold"}>{t('textFilterRegion')}</span>}
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={4}>*/}
            {/*    <FloatLabel label={t('Region')}>*/}
            {/*        <Form.Item name={'regionCode'}>*/}
            {/*            <OrdSelect allowClear={true} onChange={setRegionState}*/}
            {/*                       disabled={disableRegion}*/}
            {/*                       datasource={regionOptions}/>*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={6}>
                <FloatLabel label={t('Province')}>
                    <Form.Item name={'provinceCode'}>
                        <OrdSelect allowClear={true} onChange={setProvinceState}
                                   disabled={disableProvince}
                                   datasource={provinceOptions}/>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {props.isShowCommune !== false &&
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t('Commune')}>
                        <Form.Item name={'communeCode'}>
                            <OrdSelect
                                datasource={communeOptions}
                                disabled={disableCommune}
                                onChange={setCommuneState}
                                allowClear
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
            }
            <ColSpanResponsive span={6}>
                <Space style={{marginTop: 28}}>
                    <Tooltip placement="top" title={t('search')}>
                        <Button type='primary' htmlType={'submit'} className={'search-btn'} ref={btnSearch}
                                style={{width: 104, height: 39}}
                                icon={<>
                                    <IconlyLight width={22} type={'Search.svg'}/>
                                </>}>
                            {t('search')}
                        </Button>
                    </Tooltip>
                    <Tooltip placement="top" title={t('refreshDataTable')}>
                        <Button className={'btn-other'} type='default' style={{width: 140, height: 39}}
                                icon={<IconlyLight width={22} type={'Reload.svg'}/>}
                                onClick={debounce(resetClick, 250)}>
                            {t('resetSearch')}
                        </Button>
                    </Tooltip>
                </Space>
            </ColSpanResponsive>
            <Form.Item name={'regionId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'provinceId'} hidden>
                <Input/>
            </Form.Item>
            {/*<Form.Item name={'districtId'} hidden>*/}
            {/*    <Input/>*/}
            {/*</Form.Item>*/}
            <Form.Item name={'communeId'} hidden>
                <Input/>
            </Form.Item>

            <Form.Item noStyle name='extendResetTick' hidden>
                <Input/>
            </Form.Item>
        </>
    )
}

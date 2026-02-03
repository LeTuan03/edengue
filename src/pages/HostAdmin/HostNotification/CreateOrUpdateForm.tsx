import { useTranslation } from "react-i18next";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { Button, Checkbox, Col, Form, Input, Row, Tag } from "antd";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import { useSelectPostCategory } from "@ord-components/forms/select/selectDataSource/useSelectPostCategory";
import React, { useEffect, useState } from "react";
import { EditorInput } from "@ord-components/forms/EditorInput";
import { useStore } from "@ord-store/index";
import DateUtil from "@ord-core/utils/date.util";
import dayjs from "dayjs";
import { useSelectNotificationType } from "@ord-components/forms/select/selectDataSource/useSelectNotificationType";
import { useSelectNotificationStatus } from "@ord-components/forms/select/selectDataSource/useSelectNotificationStatus";
import { useSelectUserByAddress } from "@ord-components/forms/select/selectDataSource/useSelectUserByAddress";
import utils from "@ord-core/utils/utils";
import { useSelectDistrict } from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectWard } from "@ord-components/forms/select/selectDataSource/useSelectWard";
import { NotificationTypeEnum, UserTypeEnum } from "@api/my-shop/index.defs";

export const NotificationCreateOrUpdateForm = () => {
    const { t } = useTranslation('notification');
    const firstFocusRef = useAutoFocus();
    const form = Form.useFormInstance();
    const { systemNotificationsStore: mainStore } = useStore();
    const [mode, setMode] = useState(mainStore.createOrUpdateModal.mode);

    const disableDate = (current: any) => {
        return DateUtil.disableBefore(current, dayjs(new Date())) || DateUtil.disableBefore(current, dayjs(new Date(1900, 0, 1)));
    }
    const userOptions = useSelectUserByAddress(Form.useWatch("provinceCode", form), Form.useWatch("districtCode", form), Form.useWatch("communeCode", form));
    const provinceSelect = useSelectProvince('');

    const setProvinceState = (code: string, value: any) => {
        utils.setProvinceState(code, value, form);
    }

    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    // const setDistrictState = (code: string, value: any) => {
    //     utils.setDistrictState(code, value, form);
    // }

    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const setCommuneState = (code: string, value: any) => {
        utils.setCommuneState(code, value, form);
    }
    const [disableProvince, setDisableProvince] = useState<boolean>(false);
    const [disableDistrict, setDisableDistrict] = useState<boolean>(false);
    const [disableCommune, setDisableCommune] = useState<boolean>(false);

    const mesType = Form.useWatch("messageType", form);
    const [isToUser, setIsToUser] = useState<boolean>(false);

    const { sessionStore } = useStore();
    useEffect(() => {
        const user = sessionStore.appSession.user;
        switch (user?.userType) {
            case UserTypeEnum.COMMUNE: {
                setDisableProvince(true);
                setDisableDistrict(true);
                setDisableCommune(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode,
                    communeId: user?.communeId,
                    communeCode: user?.communeCode
                });
                break;
            }
            case UserTypeEnum.DISTRICT: {
                setDisableProvince(true);
                setDisableDistrict(true);

                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode,
                    // districtId: user?.districtId,
                    // districtCode: user?.districtCode
                });
                break;
            }
            case UserTypeEnum.PROVINCE: {
                setDisableProvince(true);
                form.setFieldsValue({
                    provinceId: user?.provinceId,
                    provinceCode: user?.provinceCode
                });
                break;
            }
        }
    }, []);
    useEffect(() => {
        if (mode == "addNew") {
            form.setFieldValue('status', "CREATED")
        }
        if (mode == "viewDetail") {
            setDisableProvince(true);
            setDisableDistrict(true);
            setDisableCommune(true);
        }
    }, [mode])

    useEffect(() => {
        setIsToUser(mesType != NotificationTypeEnum.OUTBREAK)
    }, [mesType])

    return (<div>
        <Row gutter={16}>
            <ColSpanResponsive span={24}>
                <FloatLabel required label={t('messageTitle')}>
                    <Form.Item name={'messageTitle'} rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input allowClear ref={firstFocusRef} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('messageType')} required>
                    <Form.Item name={'messageType'} rules={[ValidateUtils.required]}>
                        <OrdSelect datasource={useSelectNotificationType()} allowClear
                        ></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('messageDate')} >
                    <Form.Item name={'messageDate'}>
                        <OrdDateInput ></OrdDateInput>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('status')}>
                    <Form.Item name={'status'}>
                        <OrdSelect datasource={useSelectNotificationStatus()} disabled
                        ></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('province')}>
                    <Form.Item name={'provinceCode'}>
                        <OrdSelect placeholder={t('filterSelectAllPlaceholder')} allowClear={true}
                            onChange={setProvinceState}
                            disabled={disableProvince}
                            datasource={provinceSelect} />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {/*<ColSpanResponsive span={8}>*/}
            {/*    <FloatLabel label={t('district')}>*/}
            {/*        <Form.Item name={'districtCode'}>*/}
            {/*            <OrdSelect placeholder={t('filterSelectAllPlaceholder')}*/}
            {/*                datasource={districtOptions}*/}
            {/*                onChange={setDistrictState}*/}
            {/*                disabled={disableDistrict}*/}
            {/*                allowClear*/}
            {/*            />*/}
            {/*        </Form.Item>*/}
            {/*    </FloatLabel>*/}
            {/*</ColSpanResponsive>*/}
            <ColSpanResponsive span={8}>
                <FloatLabel label={t('commune')}>
                    <Form.Item name={'communeCode'}>
                        <OrdSelect placeholder={t('filterSelectAllPlaceholder')}
                            datasource={communeOptions}
                            disabled={disableCommune}
                            onChange={setCommuneState}
                            allowClear
                        />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
            {isToUser &&
                <ColSpanResponsive span={24}>
                    <FloatLabel label={t('toUsers')} required>
                        <Form.Item name={'toUserIds'} rules={[ValidateUtils.required]}>
                            <OrdSelect mode={"multiple"} datasource={userOptions} allowClear placeholder={t('all')}
                            ></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>}
            <ColSpanResponsive span={24}>
                <FloatLabel label={t('messageBody')} required>
                    <Form.Item
                        name="messageBody"
                        rules={[ValidateUtils.required]}
                    >
                        <EditorInput />
                    </Form.Item>
                </FloatLabel>
            </ColSpanResponsive>
        </Row>
    </div>)
}

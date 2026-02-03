import {Checkbox, Col, Form, FormInstance, Input, Row} from "antd";
import ValidateUtils from "@ord-core/utils/validate.utils";
import {useTranslation} from "react-i18next";
import {observer} from "mobx-react-lite";
import {useStore} from "@ord-store/index";
import FloatLabel from "@ord-components/forms/FloatLabel";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectState} from "@ord-components/forms/select/selectDataSource/useSelectState";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import {useWatch} from "antd/es/form/Form";
import {useSelectUserLevel} from "@ord-components/forms/select/selectDataSource/useSelectUserLevel";
import {useSelectUserType} from "@ord-components/forms/select/selectDataSource/useSelectUserType";
import {useSelectRole} from "@ord-components/forms/select/selectDataSource/useSelectRole";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import {useSelectRegion} from "@ord-components/forms/select/selectDataSource/useSelectRegion";
import {useSelectLanguage} from "@ord-components/forms/select/selectDataSource/useSelectLanguage";

const UserCreateOrUpdateForm = (props: {
    form: FormInstance
}) => {
    const {hostUserListStore, sessionStore} = useStore();
    const {t} = useTranslation(hostUserListStore.getNamespaceLocale());
    const {t: tCommon} = useTranslation('common');
    const {mode} = hostUserListStore.createOrUpdateModal;
    const firstFocusRef = useAutoFocus();
    const {form} = props;

    const level = useWatch('level', form);
    const userType = useWatch('userType', form);

    const onChangeRegion = (value: any) => {
        form.setFieldValue('provinceCode', null);
        // form.setFieldValue('districtCode', null);
        form.setFieldValue('communeCode', null);
    }

    const onChangeState = (val: any) => {
        // form.setFieldValue('districtCode', null);
        form.setFieldValue('communeCode', null);
    }

    const onChangeDistrict = (val: any) => {
        form.setFieldValue('communeCode', null);
    }

    const onChangeWard = (_: any, val: any) => {
        if (val) {
            const data = JSON.parse(JSON.stringify(val.data ?? {}))
            form.setFieldValue('address', data?.areaFullName);
        }
    }

    const placeholderText = mode === 'update'
        ? t('emptyIfNotChangePassword')
        : '';

    return (<>
        <Row gutter={16}>
            <Col span={8}>
                <FloatLabel label={t('Name')} required>
                    <Form.Item
                        name='name' rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                        <Input ref={firstFocusRef} allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={8}>
                <FloatLabel label={t('UserLevel')} required>
                    <Form.Item name='level'>
                        <OrdSelect datasource={useSelectUserLevel()} allowClear></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={8}>
                <Form.Item noStyle name='isActive' initialValue={true} valuePropName="checked">
                    <Checkbox className="mt-12">{tCommon('dang_hoat_dong')}</Checkbox>
                </Form.Item>
            </Col>
            <Col span={8}>
                <FloatLabel label={t('userName')} required>
                    <Form.Item
                        name='userName'
                        rules={[ValidateUtils.required, ValidateUtils.userName2, ValidateUtils.maxLength(50)]}>
                        <Input autoComplete="none"
                               disabled={mode !== 'addNew'}
                               allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Col>
            {mode !== 'viewDetail' && <Col span={8}>
                <FloatLabel label={t('passwordHash')} required={mode === 'addNew'}>
                    <Form.Item
                        name='rawNewPwd'
                        rules={[mode === 'addNew' ? ValidateUtils.required : ValidateUtils.alwaysValid, ValidateUtils.password]}>
                        <Input.Password autoComplete="new-password"
                                        placeholder={placeholderText}
                        />
                    </Form.Item>
                </FloatLabel>
            </Col>}
            <Col span={8}>
                <FloatLabel label='Email'>
                    <Form.Item name='email' rules={[ValidateUtils.email, ValidateUtils.maxLength(255)]}>
                        <Input allowClear autoComplete="off"/>
                    </Form.Item>
                </FloatLabel>

            </Col>
            <Col span={8}>
                <FloatLabel label={tCommon('PhoneNumber')}>
                    <Form.Item
                        name='phoneNumber' rules={[ValidateUtils.phoneNumberVietNam, ValidateUtils.maxLength(11)]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={8}>
                <FloatLabel label={t('roleId')} required>
                    <Form.Item name='roleId' rules={[ValidateUtils.required]}>
                        <OrdSelect datasource={useSelectRole()} allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={8}>
                <FloatLabel label={t('language')}>
                    <Form.Item name='language'>
                        <OrdSelect datasource={useSelectLanguage()} allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Col>

            {/* <Col span={24}>
                <Form.Item noStyle name='mustChangePassword' initialValue={false} hidden={true}>
                    <Checkbox>{t('mustChangePassword')}</Checkbox>
                </Form.Item>
            </Col>
            <Col span={24}>
                <Form.Item noStyle name='isLockoutEnabled' initialValue={false} hidden={true}>
                </Form.Item>
            </Col> */}
        </Row>

        <Row gutter={[16, 16]} hidden={level != 'user'}>
            <Col span={8}>
                <FloatLabel label={t('userType')} required>
                    <Form.Item name='userType' rules={level == 'user' ? [ValidateUtils.required] : []}>
                        <OrdSelect datasource={useSelectUserType()} allowClear></OrdSelect>
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={8}>
                <FloatLabel label={t('regionCode')}>
                    <Form.Item name='regionCode'>
                        <OrdSelect
                            datasource={useSelectRegion()}
                            allowClear
                            onChange={onChangeRegion}
                        />
                    </Form.Item>
                </FloatLabel>
            </Col>
            <Col span={8}>
                {(userType == 'PROVINCE' || userType == 'COMMUNE') ?
                    <FloatLabel label={t('cityCode')} required>
                        <Form.Item name='provinceCode' rules={[ValidateUtils.required]}>
                            <OrdSelect datasource={useSelectProvince(Form.useWatch("regionCode", form))} allowClear
                                       onChange={onChangeState}></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                    :
                    <FloatLabel label={t('cityCode')}>
                        <Form.Item name='provinceCode'>
                            <OrdSelect
                                datasource={useSelectProvince(Form.useWatch("regionCode", form))}
                                allowClear
                                onChange={onChangeState}
                            />
                        </Form.Item>
                    </FloatLabel>
                }
            </Col>
            {/*<Col span={8}>*/}
            {/*    {(userType == 'DISTRICT' || userType == 'COMMUNE') ?*/}
            {/*        <FloatLabel label={t('districtCode')} required>*/}
            {/*            <Form.Item name='districtCode' rules={[ValidateUtils.required]}>*/}
            {/*                <OrdSelect*/}
            {/*                    datasource={useSelectDistrict(Form.useWatch("provinceCode", form))}*/}
            {/*                    onChange={onChangeDistrict}*/}
            {/*                    allowClear*/}
            {/*                />*/}
            {/*            </Form.Item>*/}
            {/*        </FloatLabel>*/}
            {/*        :*/}
            {/*        <FloatLabel label={t('districtCode')}>*/}
            {/*            <Form.Item name='districtCode'>*/}
            {/*                <OrdSelect*/}
            {/*                    datasource={useSelectDistrict(Form.useWatch("provinceCode", form))}*/}
            {/*                    onChange={onChangeDistrict}*/}
            {/*                    allowClear*/}
            {/*                />*/}
            {/*            </Form.Item>*/}
            {/*        </FloatLabel>*/}
            {/*    }*/}
            {/*</Col>*/}
            <Col span={8}>
                {(userType == 'COMMUNE') ?
                    <FloatLabel label={t('wardCode')} required>
                        <Form.Item name='communeCode' rules={[ValidateUtils.required]}>
                            <OrdSelect
                                datasource={useSelectWard(Form.useWatch("provinceCode", form))}
                                onChange={onChangeWard}
                                allowClear
                            />
                        </Form.Item>
                    </FloatLabel>
                    :
                    <FloatLabel label={t('wardCode')}>
                        <Form.Item name='communeCode'>
                            <OrdSelect
                                datasource={useSelectWard(Form.useWatch("provinceCode", form))}
                                onChange={onChangeWard}
                                allowClear
                            />
                        </Form.Item>
                    </FloatLabel>
                }
            </Col>


            <Col span={8}>
                <FloatLabel label={t('organization')}>
                    <Form.Item
                        name='organization' rules={[ValidateUtils.maxLength(255)]}>
                        <Input allowClear/>
                    </Form.Item>
                </FloatLabel>
            </Col>
        </Row>
    </>)
}
export default observer(UserCreateOrUpdateForm)

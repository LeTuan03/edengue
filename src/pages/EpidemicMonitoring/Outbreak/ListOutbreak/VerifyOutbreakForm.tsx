import {useTranslation} from "react-i18next";
import {useStore} from "@ord-store/index";
import {
    Button,
    Checkbox,
    Col,
    Form,
    Input,
    InputNumber,
    Popconfirm,
    Row,
    Space,
    Table,
    TableColumnsType,
    Typography,
    Upload
} from "antd";
import {ColSpanResponsive} from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import React, {useEffect, useState} from "react";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import {useSelectProvince} from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import {useSelectDistrict} from "@ord-components/forms/select/selectDataSource/useSelectDistrict";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";
import OrdDateInput from "@ord-components/forms/OrdDateInput";
import Utils from "@ord-core/utils/utils";
import DateUtil from "@ord-core/utils/date.util";
import validateUtils from "@ord-core/utils/validate.utils";
import OrdRadio from "@ord-components/forms/select/OrdRadio";
import TextArea from "antd/es/input/TextArea";
import OrdHourInput from "@ord-components/forms/OrdHourInput";
import {UseSelectStatusOutbreak} from "@ord-components/forms/select/selectDataSource/useSelectStatusOutbreak";
import {DeleteOutlined, PaperClipOutlined, UploadOutlined} from "@ant-design/icons";
import utils from "@ord-core/utils/utils";
import './VerifyOutbreakForm.scss';
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import {OutbreakApiResourceService} from "@api/my-shop/OutbreakApiResourceService";
import {VerifyOutbreakCases} from "./VerifyOutbreakCases";

export const VerifyOutbreakForm = () => {
    const thClassName = "py-2 px-1 border-gray-200";
    const thClassNameGray = "py-2 px-1 border-gray-200";
    const {t} = useTranslation('outbreak');
    const {t: tCommon} = useTranslation("common")
    const {t: tExcel} = useTranslation('excel');
    const {outbreakStore: mainStore, detailCaseStore} = useStore();
    const statusOutbreakSelect = UseSelectStatusOutbreak();
    const {mode} = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();

    const [outbreakId, setOutbreakId] = useState<string>('');
    const provinceSelect = useSelectProvince('');
    // const districtOptions = useSelectDistrict(Form.useWatch("provinceCode", form));
    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const disableDate = (current: any) => {
        return Utils.disableDate(current);
    }

    const informationDate = Form.useWatch("informationDate", form);
    const verificationDate = Form.useWatch("verificationDate", form);

    const [fileList, setFileList] = useState<any[]>([]);
    const [oldFileList, setOldFileList] = useState<any[]>([]);
    const [message, setMessage] = useState<string>('');
    const [isDisabled, setIsDisabled] = useState(true);

    useEffect(() => {
        const formId = form.getFieldValue('id');
        const formFiles = form.getFieldValue('files');

        if (mode === 'addNew') {
            setOutbreakId('-1');
            setIsDisabled(false);
        } else if (mode === 'update') {
            setOutbreakId(formId || '-1');
            setIsDisabled(false);
        } else {
            setOutbreakId(formId || '');
            setOldFileList(formFiles || []);
            setIsDisabled(true);
        }
    }, [mode, form]);

    const fileColumns = [
        {
            title: tExcel('fileName'),
            dataIndex: "name",
            key: "name",
            with: 200,
            render: (text: string) => (
                <Typography.Text style={{color: "#52c41a"}}>
                    <PaperClipOutlined style={{marginRight: 8}}/>
                    {text}
                </Typography.Text>
            ),
        },
        {
            title: tExcel('action'),
            key: "action",
            with: 150,
            render: (_: any, record: File) => (
                <div style={{display: 'flex', gap: '10px'}}>
                    <Popconfirm
                        title={tExcel('deleteConfirm')}
                        onConfirm={() => onRemove(record)}
                        okText={tExcel('delete')}
                        cancelText={tExcel('cancel')}
                    >
                        <Button type="link" danger icon={<DeleteOutlined/>}>{tExcel('delete')}</Button>
                    </Popconfirm>
                </div>
            ),
        },
    ];
    const oldFileColumns = [
        {
            title: tExcel('fileName'),
            dataIndex: "name",
            key: "name",
            with: 200,
            render: (text: string, record: any) => (
                <Typography.Text style={{color: "#52c41a"}}>
                    <PaperClipOutlined style={{marginRight: 8}}/>
                    <a onClick={() => download(record)}>{text}</a>
                </Typography.Text>
            ),
        },
        {
            title: tExcel('action'),
            key: "action",
            with: 150,
            render: (_: any, record: File) => (
                <div style={{display: 'flex', gap: '10px'}}>
                    <Popconfirm
                        title={tExcel('deleteConfirm')}
                        onConfirm={() => onRemove(record)}
                        okText={tExcel('delete')}
                        cancelText={tExcel('cancel')}
                    >
                        <Button type="link" danger icon={<DeleteOutlined/>}>{tExcel('delete')}</Button>
                    </Popconfirm>
                </div>
            ),
        },
    ];

    const inValidFileType = (fileType: string) => {
        const allowedTypes = [
            "image/png",
            "image/jpeg",
            "image/jpg",
            "image/svg+xml",
            "application/pdf"
        ];
        return !allowedTypes.includes(fileType);
    };

    const inValidFileSize = (fileSize: number, maxFileSize: number) => {
        return maxFileSize && (fileSize > 1024 * 1024 * maxFileSize);
    }

    const handleOnChangeFile = (d: any) => {
        setMessage('')
        if (utils.isNullOrEmpty(d.fileList) || d.fileList.length <= 0) {
            return;
        }

        let newFileList = [...d.fileList];
        newFileList = newFileList.filter((file, index, self) =>
            index === self.findIndex(f => f.name === file.name)
        );

        let error = "";
        let errorType = "";
        let errorSize = "";
        newFileList.forEach((file: any) => {
            if (inValidFileType(file.type)) {
                errorSize = errorSize + file.name + '; ';
            }
            if (inValidFileSize(file.size, 100)) {
                errorType = errorType + file.name + '; ';
            }
        });

        if (!utils.isNullOrEmpty(errorType)) {
            error = t('error.onlyUploadExcel') + ': ' + errorType
        }

        if (!utils.isNullOrEmpty(errorSize)) {
            error = error + t('error.maxSizeUploadExcel') + ': ' + errorSize
        }

        if (!utils.isNullOrEmpty(error)) {
            setMessage(error)
            setFileList([]);
        } else {
            setFileList(newFileList);
        }
    };

    const onRemove = async (file: any) => {

        setMessage('');
        const newFileList = fileList.filter(item => item.uid !== file.uid);
        setFileList(newFileList);
        if (newFileList.length <= 0) {
            handleOnChangeFile([])
        } else {
            handleOnChangeFile(newFileList);
        }
    }

    const download = async (file: any) => {
        try {
            uiUtils.setBusy();
            const blob = await OutbreakApiResourceService.downloadFile({
                body: file
            }, {responseType: 'blob'})

            FileSaver.saveAs(blob, file?.name);
        } catch {
            throw new Error();
        } finally {
            uiUtils.clearBusy();
        }
    }
    useEffect(() => {
        form.setFieldValue("fileList", fileList)
    }, [fileList]);
    useEffect(() => {
        form.setFieldValue("files", oldFileList)
    }, [oldFileList]);


    const setProvinceState = (code: string, value: any) => {
        Utils.setProvinceState(code, value, form);
    }
    const setDistrictState = (code: string, value: any) => {
        Utils.setDistrictState(code, value, form);
    }
    const setCommuneState = (code: string, value: any) => {
        Utils.setCommuneState(code, value, form);
    }

    // const form = Form.useFormInstance();

    const handleLarvaeOrChemicalChange = () => {
        const values = form.getFieldValue('verifyOutbreakInfo') || {};
        const {larvaeEradication, chemicalSpraying} = values;

        if (larvaeEradication && chemicalSpraying) {
            form.setFieldValue(['verifyOutbreakInfo', 'larvaeEradicationAndChemicalSpraying'], true);
        } else {
            form.setFieldValue(['verifyOutbreakInfo', 'larvaeEradicationAndChemicalSpraying'], false);
        }
    };

    const handleLarvaeAndChemicalBothChange = (e: any) => {
        const checked = e.target.checked;
        if (checked) {
            form.setFieldValue(['verifyOutbreakInfo', 'larvaeEradication'], true);
            form.setFieldValue(['verifyOutbreakInfo', 'chemicalSpraying'], true);
        } else {
            form.setFieldValue(['verifyOutbreakInfo', 'larvaeEradication'], false);
            form.setFieldValue(['verifyOutbreakInfo', 'chemicalSpraying'], false);
        }
    };


    return (<>
            <Row gutter={16}>
                <ColSpanResponsive span={24}>
                    <span className={"font-bold"}>{t('outbreakDetailRegion')}</span>
                </ColSpanResponsive>
                <ColSpanResponsive span={8}>
                    <FloatLabel required label={t('Province')}>
                        <Form.Item name={'provinceCode'} rules={[validateUtils.required]}>
                            <OrdSelect allowClear={true} onChange={setProvinceState}
                                       disabled={isDisabled}
                                       datasource={provinceSelect}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                {/*<ColSpanResponsive span={8}>*/}
                {/*    <FloatLabel required label={t('District')}>*/}
                {/*        <Form.Item name={'districtCode'} rules={[validateUtils.required]}>*/}
                {/*            <OrdSelect allowClear={true} onChange={setDistrictState}*/}
                {/*                       disabled={isDisabled}*/}
                {/*                       datasource={districtOptions}/>*/}
                {/*        </Form.Item>*/}
                {/*    </FloatLabel>*/}
                {/*</ColSpanResponsive>*/}
                <ColSpanResponsive span={8}>
                    <FloatLabel required label={t('Commune')}>
                        <Form.Item name={'communeCode'} rules={[validateUtils.required]}>
                            <OrdSelect allowClear={true} onChange={setCommuneState}
                                       disabled={isDisabled}
                                       datasource={communeOptions}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={24}>
                    <span className={"font-bold"}>{t('outbreakDetailDate')}</span>
                </ColSpanResponsive>
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t('informationDate')}>
                        <Form.Item name={'informationDate'}>
                            <OrdDateInput disabledDate={(current) => disableDate(current)}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t('verificationDate')}>
                        <Form.Item name={'verificationDate'}>
                            <OrdDateInput
                                disabledDate={(current) => disableDate(current) || DateUtil.disableBefore(current, informationDate)}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={6}>
                    <FloatLabel required label={t('handleStatus')}>
                        <Form.Item name='status' rules={[validateUtils.required]}>
                            <OrdSelect placeholder={tCommon('filterSelectAllPlaceholder')} allowClear={true}
                                       datasource={statusOutbreakSelect}></OrdSelect>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t('handlingStartDate')}>
                        <Form.Item name={'handlingStartDate'}>
                            <OrdDateInput
                                disabledDate={(current) => disableDate(current) || DateUtil.disableBefore(current, informationDate) || DateUtil.disableBefore(current, verificationDate)}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={24}>
                    <span className={"font-bold"}>{t('outbreakDetailAssign')}</span>
                </ColSpanResponsive>
                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'deathCase']} valuePropName="checked">
                        <Checkbox>{t('deathCase')}</Checkbox>
                    </Form.Item>
                </ColSpanResponsive>
                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'severeDengueCase']} valuePropName="checked">
                        <Checkbox>{t('severeDengueCase')}</Checkbox>
                    </Form.Item>
                </ColSpanResponsive>
                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'twoDengueCase']} valuePropName="checked">
                        <Checkbox>{t('twoDengueCase')}</Checkbox>
                    </Form.Item>
                </ColSpanResponsive>
                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'denguePositiveCase']} valuePropName="checked">
                        <Checkbox>{t('denguePositiveCase')}</Checkbox>
                    </Form.Item>
                </ColSpanResponsive>
                <ColSpanResponsive span={24}>
                    <span className={"font-bold"}>{t('outbreakDetailVerify')}</span>
                    <VerifyOutbreakCases outbreakId={outbreakId}></VerifyOutbreakCases>
                </ColSpanResponsive>
                <ColSpanResponsive span={24}>
                    <span className={"font-bold mt-2"}>{t('outbreakDetailHandle')}</span>
                </ColSpanResponsive>
                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'larvaeEradication']} valuePropName="checked">
                        <Checkbox onChange={handleLarvaeOrChemicalChange}>
                            {t('larvaeEradication')}
                        </Checkbox>
                    </Form.Item>
                </ColSpanResponsive>

                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'chemicalSpraying']} valuePropName="checked">
                        <Checkbox onChange={handleLarvaeOrChemicalChange}>
                            {t('chemicalSpraying')}
                        </Checkbox>
                    </Form.Item>
                </ColSpanResponsive>

                <ColSpanResponsive span={4}>
                    <Form.Item name={['verifyOutbreakInfo', 'larvaeEradicationAndChemicalSpraying']}
                               valuePropName="checked">
                        <Checkbox onChange={handleLarvaeAndChemicalBothChange}>
                            {t('larvaeEradicationAndChemicalSpraying')}
                        </Checkbox>
                    </Form.Item>
                </ColSpanResponsive>

                <ColSpanResponsive span={7}>
                    <FloatLabel label={t('phaseHandle')} isHorizontal={true}>
                        <Form.Item name={['verifyOutbreakInfo', 'phaseHandle']}>
                            <OrdRadio
                                datasource={{
                                    data: [{value: 1, label: 'I'},
                                        {value: 2, label: 'II'},
                                        {value: 3, label: 'III'}
                                    ]
                                }}
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                {/* <ColSpanResponsive span={5}>
            </ColSpanResponsive> */}
                <ColSpanResponsive span={5}>
                    <FloatLabel label={t('processingRadius')} isHorizontal={true} required={true}>
                        <Form.Item name={['verifyOutbreakInfo', 'processingRadius']}
                                   rules={[validateUtils.max(999999), validateUtils.min(1), validateUtils.required]}>
                            <InputNumber max={999999999} addonAfter={"m"}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={7}>
                    <FloatLabel label={t('processingArea')} isHorizontal={true} required={true}>
                        <Form.Item name={['verifyOutbreakInfo', 'processingArea']}
                                   rules={[validateUtils.max(999999), validateUtils.min(1), validateUtils.required]}>
                            <InputNumber max={9999999999} addonAfter={"m2"}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={5}>
                    <FloatLabel label={t('houseHoldNumber')} isHorizontal={true} required={true}>
                        <Form.Item name={['verifyOutbreakInfo', 'houseHoldNumber']}
                                   rules={[validateUtils.max(999999), validateUtils.min(1), validateUtils.required]}>
                            <InputNumber max={9999999999} addonAfter={"hộ"}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={7}>
                    <FloatLabel label={t('schoolSpraying')} isHorizontal={true} required={true}>
                        <Form.Item name={['verifyOutbreakInfo', 'schoolSpraying']}
                                   rules={[validateUtils.required]}>
                            <OrdRadio datasource={{
                                data: [
                                    {value: true, label: t('yesOption')},
                                    {
                                        value: false,
                                        label: t('no')
                                    }]
                            }}></OrdRadio>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>
                <ColSpanResponsive span={24}>
                    <table className="min-w-full border">
                        <thead className="ant-table-thead">
                        <tr>
                            <th className={thClassName} style={{width: "629px"}}>
                                {t('larvaeCampaign')}
                            </th>
                            <th className={thClassName} style={{width: "629px"}}>
                                {t('sprayingCampaign')}
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td className={"p-2"}>
                                <Row gutter={0}>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <div className={"flex items-start"}>
                                            <label className={"w-1/2 mb-2 as-label"}>
                                                {t('time')}
                                            </label>
                                            <div className={"flex items-start ant-form-item w-100"}>
                                                <Form.Item name={['larvaeEradicationActivities', 'date']}
                                                           className={"w-100"}>
                                                    <OrdDateInput
                                                        disabledDate={(current) => Utils.disableDate(current)}></OrdDateInput>
                                                </Form.Item>
                                                {/* <Form.Item name={['larvaeEradicationActivities', 'time']}
                                                           className={"w-100"}>
                                                    <OrdHourInput/>
                                                </Form.Item> */}
                                            </div>
                                        </div>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24}>
                                        <span className={"font-bold"}>{t('people')}</span>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('numberOfParticipants')} isHorizontal={true}>
                                            <Form.Item className={"w-100"}
                                                       name={['larvaeEradicationActivities', 'numberOfParticipants']}
                                                       rules={[validateUtils.max(999999), validateUtils.min(1)]}>
                                                <InputNumber max={9999999999} addonAfter={"người"}
                                                             className={"w-100"} precision={0}/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('participants')} isHorizontal={true}>
                                            <Form.Item name={['larvaeEradicationActivities', 'participants']}
                                                       rules={[validateUtils.maxLength(255)]} className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('equipment')} isHorizontal={true}>
                                            <Form.Item name={['larvaeEradicationActivities', 'equipment']}
                                                       rules={[validateUtils.maxLength(512)]} className={"w-100"}>
                                                <TextArea allowClear rows={7}/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <span className={"font-bold"}>{t('techToKillLarvae')}</span>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('healthEducation')} isHorizontal={true}>
                                            <Form.Item name={['larvaeEradicationActivities', 'healthEducation']}
                                                       rules={[validateUtils.maxLength(255)]} className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('measuresToKillLQ')} isHorizontal={true}>
                                            <Form.Item name={['larvaeEradicationActivities', 'measuresToKillLQ']}
                                                       rules={[validateUtils.maxLength(512)]} className={"w-100"}>
                                                <TextArea allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('releaseFish')} isHorizontal={true}>
                                            <Form.Item name={['larvaeEradicationActivities', 'releaseFish']}
                                                       rules={[validateUtils.maxLength(255)]} className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('other')} isHorizontal={true}>
                                            <Form.Item name={['larvaeEradicationActivities', 'other']}
                                                       rules={[validateUtils.maxLength(255)]} className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                </Row>
                            </td>
                            <td className={"p-2"}>
                                <Row gutter={0}>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <div className={"flex items-start"}>
                                            <label className={"w-1/2 mb-2 as-label"}>
                                                {t('time')}
                                            </label>
                                            <div className={"flex items-start ant-form-item w-100"}>
                                                <Form.Item name={['chemicalSprayingActivities', 'date']}
                                                           className={"w-100"}>
                                                    <OrdDateInput
                                                        disabledDate={(current) => Utils.disableDate(current)}></OrdDateInput>
                                                </Form.Item>
                                                {/* <Form.Item name={['chemicalSprayingActivities', 'time']}
                                                           className={"w-100"}>
                                                    <OrdHourInput/>
                                                </Form.Item> */}
                                            </div>
                                        </div>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24}>
                                        <span className={"font-bold"}> {t('people')}</span>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('numberOfParticipants')} isHorizontal={true}>
                                            <Form.Item className={"w-100"}
                                                       name={['chemicalSprayingActivities', 'numberOfParticipants']}
                                                       rules={[validateUtils.max(999999), validateUtils.min(1)]}>
                                                <InputNumber max={9999999999} addonAfter={"người"}
                                                             className={"w-100"} precision={0}/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('participants')} isHorizontal={true}>
                                            <Form.Item name={['chemicalSprayingActivities', 'participants']}
                                                       rules={[validateUtils.maxLength(255)]}
                                                       className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <span className={"font-bold"}>{t('chemicalName')}</span>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('chemicalName')} isHorizontal={true}>
                                            <Form.Item name={['chemicalSprayingActivities', 'chemicalName']}
                                                       rules={[validateUtils.maxLength(255)]}
                                                       className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('chemicalNumber')} isHorizontal={true}>
                                            <Form.Item name={['chemicalSprayingActivities', 'chemicalNumber']}
                                                       rules={[validateUtils.max(99999999), validateUtils.min(0)]}
                                                       className={"w-100"}>
                                                <InputNumber max={9999999999} addonAfter={"ml"} className={"w-100"}
                                                             precision={0}/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('dilutionRatio')} isHorizontal={true}>
                                            <Form.Item name={['chemicalSprayingActivities', 'dilutionRatio']}
                                                       rules={[validateUtils.maxLength(20)]}
                                                       className={"w-100"}>
                                                <Input/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <span className={"font-bold"}>{t('techToSpraying')}</span>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('nozzleHead')} isHorizontal={true}>
                                            <Form.Item name={['chemicalSprayingActivities', 'nozzleHead']}
                                                       rules={[validateUtils.min(0.5), validateUtils.max(1000)]}
                                                       className={"w-100"}>
                                                <InputNumber addonAfter={"mm"} className={"w-100"} precision={0}/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('sprayerSpeed')} isHorizontal={true}>
                                            <Form.Item
                                                name={['chemicalSprayingActivities', 'sprayerSpeed']}
                                                rules={[validateUtils.maxLength(255)]} className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('nozzleDirection')} isHorizontal={true}>
                                            <Form.Item
                                                name={['chemicalSprayingActivities', 'nozzleDirection']}
                                                rules={[validateUtils.maxLength(255)]} className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('sprayTimePerHouse')} isHorizontal={true}>
                                            <Form.Item
                                                name={['chemicalSprayingActivities', 'sprayTimePerHouse']}
                                                rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                                className={"w-100"}>
                                                <InputNumber addonAfter={t('minute')} className={"w-100"}
                                                             precision={0}/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                    <ColSpanResponsive span={24} className={"mb-2"}>
                                        <FloatLabel label={t('other')} isHorizontal={true}>
                                            <Form.Item name={['chemicalSprayingActivities', 'other']}
                                                       rules={[validateUtils.maxLength(255)]}
                                                       className={"w-100"}>
                                                <Input allowClear/>
                                            </Form.Item>
                                        </FloatLabel>
                                    </ColSpanResponsive>
                                </Row>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                    <table className="min-w-full border ant-table-thead-grary">
                        <thead>
                        <tr>
                            <th className={thClassNameGray + 'text-center'} colSpan={4} style={{width: '629px'}}>
                                {t('resultLarvae')}
                            </th>
                            <th className={thClassNameGray + 'text-center'} colSpan={4} style={{width: '629px'}}>
                                {t('resultSpraying')}
                            </th>
                        </tr>
                        <tr>
                            <th className={' text-center'} style={{width: '120px'}}>
                            </th>
                            <th className={' text-center'}>
                                {t('beforeHandle')}
                            </th>
                            <th className={' text-center'}>
                                {t('afterHandle')}
                            </th>
                            <th className={' text-center'}>
                                {t('reducePercent')}
                            </th>
                            <th className={' text-center'} style={{width: '120px'}}>
                            </th>
                            <th className={' text-center'}>
                                {t('beforeHandle')}
                            </th>
                            <th className={' text-center'}>
                                {t('afterHandle')}
                            </th>
                            <th className={' text-center'}>
                                {t('reducePercent')}
                            </th>
                        </tr>
                        </thead>
                        <tbody>
                        <tr>
                            <td>
                                <span>{t('investDate')}</span>
                            </td>
                            <td>
                                <Form.Item name={['larvaeSurveyResults', 'timeBefore']}
                                           className={"w-100"}>
                                    <OrdDateInput disabledDate={(current) => Utils.disableDate(current)}></OrdDateInput>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item name={['larvaeSurveyResults', 'timeAfter']}
                                           className={"w-100"}>
                                    <OrdDateInput disabledDate={(current) => Utils.disableDate(current)}></OrdDateInput>
                                </Form.Item>
                            </td>
                            <td></td>
                            <td>
                                <span>{t('investDate')}</span>
                            </td>
                            <td>
                                <Form.Item name={['chemicalSprayingSurveyResult', 'timeBefore']}
                                           className={"w-100"}>
                                    <OrdDateInput
                                        disabledDate={(current) => Utils.disableDate(current)}></OrdDateInput>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item name={['chemicalSprayingSurveyResult', 'timeAfter']}
                                           className={"w-100"}>
                                    <OrdDateInput
                                        disabledDate={(current) => Utils.disableDate(current)}></OrdDateInput>
                                </Form.Item>
                            </td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>
                                <span>{t('investHousehold')}</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'houseHoldNumberBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"hộ"} precision={0}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'houseHoldNumberAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"hộ"} precision={0}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'houseHoldNumberPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(100)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <span>{t('investHousehold')}</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'houseHoldNumberBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'houseHoldNumberAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'houseHoldNumberPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <span>BI</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'biBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'biAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'biPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(100)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <span>DI</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'diBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'diAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'diPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(100)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <span>HI {t('larvae')}</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'hiBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'hiAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'hiPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <span>HI {t('mosquito')}</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'hiBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'hiAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['chemicalSprayingSurveyResult', 'hiPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(100)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <span>CI {t('larvae')}</span>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'ciBefore']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'ciAfter']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"}/>
                                </Form.Item>
                            </td>
                            <td>
                                <Form.Item
                                    name={['larvaeSurveyResults', 'ciPercent']}
                                    rules={[validateUtils.min(1), validateUtils.max(999999)]}
                                    className={"w-100"}>
                                    <InputNumber className={"w-100"} addonAfter={"%"}/>
                                </Form.Item>
                            </td>
                            <td>
                            </td>
                            <td></td>
                            <td></td>
                            <td></td>
                        </tr>
                        <tr>
                            <td>{t('comment')}</td>
                            <td colSpan={7}>
                                <Form.Item name={['larvaeSurveyResults', 'comment']}
                                           rules={[validateUtils.maxLength(255)]}
                                           className={"w-100"}>
                                    <Input allowClear/>
                                </Form.Item>
                            </td>
                        </tr>
                        </tbody>
                    </table>
                </ColSpanResponsive>
            </Row>
            
            {/* <Row gutter={16} className="outbreak-upload">
                <ColSpanResponsive span={24}>
                    <span className={"font-bold mt-2"}>{t('fileUpload')}</span>
                </ColSpanResponsive>
                {mode != "viewDetail" && <ColSpanResponsive span={24}>
                    <Upload
                        maxCount={20}
                        multiple
                        onChange={(info) => {
                            setTimeout(() => handleOnChangeFile(info), 200);
                        }}
                        beforeUpload={() => false}
                        accept=".png, .jpg, .jpeg, .svg, .pdf"
                        fileList={fileList}
                        showUploadList={false}
                    >
                        <Button icon={<UploadOutlined/>} style={{width: '100%', height: 100}}>
                            <p className="ant-upload-text"></p>
                            <p>{t('fileUploadMes1')} <br/>
                                {t('fileUploadMes2')}</p>
                        </Button>
                    </Upload>
                </ColSpanResponsive>}
                <p className="text-primary ml-5 mt-2 mb-2">{t('fileUploadList')} ({fileList.length + oldFileList.length})</p>
                {oldFileList != null && oldFileList.length > 0 && <ColSpanResponsive span={24}>
                    <Table columns={oldFileColumns}
                           dataSource={oldFileList}
                           showHeader={false}
                           pagination={false}
                    ></Table>
                </ColSpanResponsive>}
                {fileList != null && fileList.length > 0 && <ColSpanResponsive span={24}>
                    <Table columns={fileColumns}
                           dataSource={fileList}
                           showHeader={false}
                           pagination={false}
                    ></Table>
                </ColSpanResponsive>}
                {message != null && <span style={{color: 'red'}}>{message}</span>}
                <Form.Item name={'files'} hidden/>
                <Form.Item name={'fileList'} hidden/>
            </Row> */}
            <Form.Item name={'provinceId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'districtId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'communeId'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'provinceCode'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'districtCode'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'communeCode'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'isCreateManual'} hidden>
                <Input/>
            </Form.Item>
            <Form.Item name={'provinceName'} hidden/>
            <Form.Item name={'districtName'} hidden/>
            <Form.Item name={'communeName'} hidden/>
        </>
    )
}

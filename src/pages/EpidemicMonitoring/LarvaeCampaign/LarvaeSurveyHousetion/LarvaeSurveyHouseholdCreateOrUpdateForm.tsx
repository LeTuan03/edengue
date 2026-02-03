// LarvaeSurveyHouseholdCreateOrUpdateForm.tsx
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Col, Form, Input, InputNumber, Row, Button, Upload, Table, Typography, Popconfirm, TableColumnsType } from "antd";
import { useTranslation } from "react-i18next";
import dayjs from "dayjs";

import { useStore } from "@ord-store/index";
import ValidateUtils from "@ord-core/utils/validate.utils";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import FloatLabel from "@ord-components/forms/FloatLabel";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectProvince } from "@ord-components/forms/select/selectDataSource/useSelectProvince";
import { useSelectHamlet } from "@ord-components/forms/select/selectDataSource/useSelectHamlet";
import { useSelectLarvaeCampaignType } from "@ord-components/forms/select/selectDataSource/useSelectLarvaeCampaignType";
import OrdDateInput from "@ord-components/forms/OrdDateInput";

import DateUtil from "@ord-core/utils/date.util";
import Utils from "@ord-core/utils/utils";
import useUserMapConfig from "@ord-core/config/useUserFormConfig";

import { UploadOutlined, PlusOutlined, CloseCircleOutlined, DeleteOutlined } from "@ant-design/icons";
import { IconlyLight } from "@ord-components/icon/IconlyLight";

import "./LarvaeSurveyHouseholdCreateOrUpdateForm.scss";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";
import { LarvaeSurveyHouseholdApiResourceService } from "@api/my-shop/LarvaeSurveyHouseholdApiResourceService";
import { FileAppServiceService } from "@api/my-shop/FileAppServiceService";
import {useSelectWard} from "@ord-components/forms/select/selectDataSource/useSelectWard";

type RowFile = { name: string; documentId: string; originalName?: string };

const INT_PREFIX = (rowIdx: number) => `R${rowIdx + 1}:`;
const isTagged = (name?: string) => !!name && /^R\d+:.+/.test(name);
const splitMeta = (name: string) => {
    try {
        const [left, right] = name.split("::ENC(");
        const display = left.replace(/^R\d+:/, "");
        const tag = right?.endsWith(")") ? right.slice(0, -1) : right;
        const original = tag ? decodeURIComponent(tag) : undefined;
        const rowStr = (name.match(/^R(\d+):/) || [])[1];
        const rowIdx = Math.max((parseInt(rowStr || "1", 10) || 1) - 1, 0);
        return { rowIdx, display, original };
    } catch {
        return { rowIdx: 0, display: name, original: undefined };
    }
};
const buildName = (rowIdx: number, display: string, original?: string) =>
    `${INT_PREFIX(rowIdx)}${display}${original ? `::ENC(${encodeURIComponent(original)})` : ""}`;

// ===== Payload builder (gửi lên BE) =====
export const buildLarvaeSurveyPayload = (raw: any) => {
    const { surveyDetails = [], files = [], ...rest } = raw || {};

    const cleanedDetails = (surveyDetails || []).map((row: any, idx: number) => {
        const filesOfRow: string[] = (row?.__attachments__ || []).map((f: any) => String(f.documentId));
        const { __attachments__, attachments, ...keep } = row || {};
        return {
            ...keep,
            no: keep?.no ?? idx + 1, // STT fallback
            attachments: filesOfRow, // luôn gửi mảng (có thể rỗng)
        };
    });

    const cleanedFiles = (files || []).map((f: any) => ({
        name: String(f?.name ?? ""),
        documentId: String(f?.documentId ?? ""),
    }));

    return { ...rest, surveyDetails: cleanedDetails, files: cleanedFiles };
};

const makeEmptyRow = () => ({
    householdHeadName: "",
    jarTotal: 0,
    jarPositive: 0,
    ceramicJarTotal: 0,
    ceramicJarPositive: 0,
    pondTankTotal: 0,
    pondTankPositive: 0,
    drumTotal: 0,
    drumPositive: 0,
    bucketCanTotal: 0,
    bucketCanPositive: 0,
    saucerTotal: 0,
    saucerPositive: 0,
    vaseTotal: 0,
    vasePositive: 0,
    miscTotal: 0,
    miscPositive: 0,
    note: "",
});

const LarvaeSurveyHouseholdCreateOrUpdateForm: React.FC = () => {
    const { t } = useTranslation("larvae-survey-household");
    const { t: tExcel } = useTranslation("excel");
    const { reportLarvaeSurveyHouseholdStore: mainStore, sessionStore } = useStore();
    const { mode } = mainStore.createOrUpdateModal;
    const form = Form.useFormInstance();
    const user = sessionStore?.appSession?.user;

    const provinceOptions = useSelectProvince("");
    const communeOptions = useSelectWard(Form.useWatch("provinceCode", form));
    const hamletOptions = useSelectHamlet(Form.useWatch("communeCode", form));
    const campaignTypeDs = useSelectLarvaeCampaignType();

    const setProvinceState = useCallback(
        (value: any, option?: any) => {
            Utils.setProvinceState(value, option, form);
            form.setFieldsValue({
                communeCode: undefined,
                communeId: undefined,
                communeName: undefined,
                hamletId: undefined,
                hamletCode: undefined,
                hamletName: undefined,
            });
        },
        [form]
    );
    const setCommuneState = useCallback(
        (value: any, option?: any) => {
            Utils.setCommuneState(value, option, form);
            form.setFieldsValue({ hamletId: undefined, hamletCode: undefined, hamletName: undefined });
        },
        [form]
    );
    const asOptionsArray = (ds: any) => (Array.isArray(ds) ? ds : ds?.data ?? []);
    type Option = { id?: any; value?: any; code?: any; name?: string; label?: string };

    const setHamletState = useCallback(
        (value: any, option?: any) => {
            const list: Option[] = asOptionsArray(hamletOptions);
            const opt: Option =
                option ??
                list.find((x) => x?.value === value || x?.id === value || x?.code === value) ??
                ({} as any);

            form.setFieldsValue({
                hamletId: (opt as any)?.value ?? (opt as any)?.id ?? value,
                hamletCode: (opt as any)?.code ?? (opt as any)?.id ?? (opt as any)?.value ?? value,
                hamletName: (opt as any)?.name ?? (opt as any)?.label,
            });
        },
        [form, hamletOptions]
    );

    const [disableProvince, setDisableProvince] = useState(false);
    const [disableCommune, setDisableCommune] = useState(false);

    useUserMapConfig({
        form,
        setDisableRegion: () => { },
        setDisableProvince,
        setDisableDistrict: () => { },
        setDisableCommune,
    });


    const wName = Form.useWatch("name", form);
    const wStartDate = Form.useWatch("startDate", form);
    const wEndDate = Form.useWatch("endDate", form);
    const wProvince = Form.useWatch("provinceCode", form);
    const wCommune = Form.useWatch("communeCode", form);
    const wHamlet = Form.useWatch("hamletId", form);
    const autoAddedRef = useRef(false);
    const topAllFilled = useMemo(() => {
        return !!(wName && wStartDate && wEndDate && wProvince && wCommune && wHamlet);
    }, [wName, wStartDate, wEndDate, wProvince, wCommune, wHamlet]);

    useEffect(() => {
        if (mode !== "addNew") return;
        if (!topAllFilled) return;
        if (autoAddedRef.current) return;
        const rows = form.getFieldValue("surveyDetails") || [];
        if (!rows.length) {
            form.setFieldsValue({ surveyDetails: [makeEmptyRow()] });
            autoAddedRef.current = true;
        }
    }, [topAllFilled, mode, form]);

    const startDate = Form.useWatch("startDate", form);
    const endDate = Form.useWatch("endDate", form);
    const disabledStartDate = (curr: any) => {
        return DateUtil.disableAfterOrSame(curr, endDate) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    const disabledEndDate = (curr: any) => {
        return DateUtil.disableBeforeOrSame(curr, startDate) || DateUtil.disableBefore(curr, dayjs(new Date(1900, 0, 1)));
    }

    useEffect(() => {
        mainStore.initForm = {
            provinceId: user?.provinceId,
            provinceCode: user?.provinceCode,
            provinceName: user?.provinceName,
            communeId: user?.communeId,
            communeCode: user?.communeCode,
            communeName: user?.communeName,
            hamletId: undefined,
            hamletName: undefined,
        };
    }, []);

    useEffect(() => {
        if (!(mode === "viewDetail" || mode === "update")) return;
        const dto = form.getFieldsValue(["hamletId", "hamletCode", "hamletName", "communeCode"]);
        if (!dto?.communeCode) return;
        const currentValue = form.getFieldValue("hamletId");
        if (currentValue) return;

        const list: Option[] = asOptionsArray(hamletOptions);
        const opt = list.find(
            (x) =>
                x?.id === dto?.hamletId ||
                x?.value === dto?.hamletId ||
                x?.code === dto?.hamletCode ||
                x?.value === dto?.hamletCode
        );

        if (opt) {
            form.setFieldsValue({
                hamletId: (opt as any)?.value ?? (opt as any)?.id,
                hamletCode: (opt as any)?.code ?? (opt as any)?.id ?? (opt as any)?.value,
                hamletName: (opt as any)?.name ?? (opt as any)?.label ?? dto?.hamletName,
            });
        }
    }, [hamletOptions, mode, form]);

    const addRowAt = (index: number) => {
        const list = form.getFieldValue("surveyDetails") || [];
        const emptyRow = makeEmptyRow();
        const next = [...list.slice(0, index + 1), emptyRow, ...list.slice(index + 1)];
        form.setFieldsValue({ surveyDetails: next });
    };

    const [message, setMessage] = useState<string>("");

    const syncFlattenFilesFromRows = () => {
        const rows = (form.getFieldValue("surveyDetails") || []) as any[];
        const flat: RowFile[] = [];
        rows.forEach((r: any, rowIndex: number) => {
            (r?.__attachments__ || []).forEach((a: RowFile) => {
                flat.push({
                    name: buildName(rowIndex, a.name, a.originalName),
                    documentId: a.documentId,
                });
            });
        });
        form.setFieldsValue({ files: flat });
    };

    const inflateFilesToRowsOnInit = () => {
        const rows = (form.getFieldValue("surveyDetails") || []) as any[];
        const flat = (form.getFieldValue("files") || []) as RowFile[];

        const next = (rows.length ? rows : [makeEmptyRow()]).map((r) => ({
            ...r,
            __attachments__: Array.isArray(r.__attachments__) ? r.__attachments__ : [],
        }));

        next.forEach((r) => {
            if (Array.isArray(r.attachments) && r.attachments.length) {
                r.__attachments__ = r.attachments.map((docId: string, i: number) => ({
                    name: `File ${i + 1}`,
                    documentId: String(docId),
                    originalName: undefined,
                }));
            }
        });


        if (Array.isArray(flat) && flat.length) {
            flat.forEach((f) => {

                let rowIdx = 0;
                let original: string | undefined;
                if (isTagged(f.name)) {
                    const meta = splitMeta(f.name);
                    rowIdx = meta.rowIdx < next.length ? meta.rowIdx : 0;
                    original = meta.original;
                } else {
                    original = f.name;
                }

                const current = next[rowIdx].__attachments__ || [];


                const hasServerAttachments =
                    Array.isArray(next[rowIdx].attachments) && next[rowIdx].attachments.length > 0;
                if (hasServerAttachments) return;


                const exists = current.some((x: RowFile) => String(x.documentId) === String(f.documentId));
                if (exists) return;

                current.push({
                    name: `File ${current.length + 1}`,
                    documentId: String(f.documentId),
                    originalName: original,
                });
                next[rowIdx].__attachments__ = current;
            });
        }

        form.setFieldsValue({ surveyDetails: next });
    };

    useEffect(() => {
        if (mode === "viewDetail" || mode === "update") inflateFilesToRowsOnInit();
    }, [mode]);

    const uploadFilesForRow = async (rowIndex: number, files: File[]) => {
        uiUtils.setBusy();
        try {
            const list = (form.getFieldValue("surveyDetails") || []) as any[];
            const current = list[rowIndex] || {};
            const existed: RowFile[] = current.__attachments__ || [];
            const uploaded: RowFile[] = [];
            for (let i = 0; i < files.length; i++) {
                const f = files[i];
                const res = await FileAppServiceService.uploadFile({ file: [f] });
                if (!res?.isSuccessful) throw new Error("UPLOAD_FAILED");
                const docId = String(res?.data?.documentId ?? res?.data?.fid ?? "");
                const originalName = String(res?.data?.fileName ?? (f as any).name ?? `File ${existed.length + i + 1}`);
                uploaded.push({
                    name: `File ${existed.length + i + 1}`,
                    documentId: docId,
                    originalName,
                });
            }
            const nextRow = { ...current, __attachments__: [...existed, ...uploaded] };
            const next = [...list];
            next[rowIndex] = nextRow;
            form.setFieldsValue({ surveyDetails: next });
            syncFlattenFilesFromRows();
        } finally {
            uiUtils.clearBusy();
        }
    };

    const handleRowUploadChange = async (rowIndex: number, info: any) => {
        const fileListInput: any[] = Array.isArray(info?.fileList) ? info.fileList : info ? [info] : [];
        setMessage("");
        if (!fileListInput.length) return;

        const unique = fileListInput.filter((f, i, self) => i === self.findIndex((s) => s.name === f.name));
        const overMax: string[] = [];
        const badType: string[] = [];

        unique.forEach((f) => {
            const fileObj = f?.originFileObj ?? f;
            const type = fileObj?.type ?? "";

            if (!type.startsWith("image/")) badType.push(fileObj?.name);
            if (fileObj?.size > 100 * 1024 * 1024) overMax.push(fileObj?.name);
        });

        if (badType.length || overMax.length) {
            const msgParts: string[] = [];
            if (badType.length) msgParts.push(`Chỉ cho phép hình ảnh: ${badType.join("; ")}`);
            if (overMax.length) msgParts.push(`Quá dung lượng 100MB: ${overMax.join("; ")}`);
            setMessage(msgParts.join(" | "));
            return;
        }

        const files = unique.map((x) => x.originFileObj ?? x);
        await uploadFilesForRow(rowIndex, files);
    };

    const [uploadKeys, setUploadKeys] = useState<Record<number, number>>({});
    const bumpUploadKey = (i: number) => setUploadKeys((k) => ({ ...k, [i]: (k[i] ?? 0) + 1 }));

    const removeRowFile = (rowIndex: number, file: RowFile) => {
        const list = (form.getFieldValue("surveyDetails") || []) as any[];
        const current = list[rowIndex] || {};

        const filtered = (current.__attachments__ || []).filter(
            (x: RowFile) => !(x.documentId === file.documentId || x.name === file.name)
        );

        const renumbered = filtered.map((x: RowFile, idx: number) => ({ ...x, name: `File ${idx + 1}` }));
        const next = [...list];
        next[rowIndex] = { ...current, __attachments__: renumbered };
        form.setFieldsValue({ surveyDetails: next });
        syncFlattenFilesFromRows();
    };

    const downloadRowFile = async (file: RowFile) => {
        try {
            uiUtils.setBusy();


            let fileName = file.originalName || file.name || "download.png";
            if (!/\.[a-zA-Z0-9]+$/.test(fileName)) {
                fileName += ".png";
            }

            const req = {
                name: fileName,
                documentId: String(file.documentId || ""),
            };

            const blob = await LarvaeSurveyHouseholdApiResourceService.downloadFile(
                { body: req },
                {
                    headers: { "Content-Type": "application/json;charset=UTF-8" },
                    responseType: "blob",
                }
            );

            FileSaver.saveAs(blob, fileName);
        } finally {
            uiUtils.clearBusy();
        }
    };


    const columnsFor = (rowIndex: number): TableColumnsType<RowFile> => [
        {
            title: tExcel('fileName'),
            dataIndex: 'name',
            key: 'name',
            width: 180,                         // tên file có tối thiểu 180px
            ellipsis: true,
            render: (text, record) => (
                <Typography.Text
                    style={{ display: 'inline-block', maxWidth: '100%', whiteSpace: 'nowrap' }}
                    ellipsis={{ tooltip: text }}
                >
                    <a onClick={() => downloadRowFile(record)}>{text}</a>
                </Typography.Text>
            ),
        },
        {
            title: tExcel('action'),
            key: 'action',
            width: 56,                          // nhỏ gọn cho icon xoá
            align: 'right',
            render: (_, record) => (
                <Popconfirm
                    title={tExcel('deleteConfirm')}
                    onConfirm={() => removeRowFile(rowIndex, record)}
                    okText={tExcel('delete')}
                    cancelText={tExcel('cancel')}
                >
                    <Button
                        type="text"
                        size="small"
                        danger
                        icon={<DeleteOutlined />}
                        style={{ padding: 0, lineHeight: 1 }}
                        aria-label={tExcel('delete')}
                    />
                </Popconfirm>
            ),
        },
    ];


    const getRowAttachments = (rowIndex: number): RowFile[] => {
        const row = (form.getFieldValue(["surveyDetails", rowIndex]) || {}) as any;
        return (row.__attachments__ || []) as RowFile[];
    };

    return (
        <>
            <Row gutter={16}>
                <ColSpanResponsive span={6}>
                    <FloatLabel label={t("surveyName")} required>
                        <Form.Item name="name" rules={[ValidateUtils.required, ValidateUtils.maxLength(255)]}>
                            <Input placeholder={t("surveyName")} />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={6}>
                    <FloatLabel label={t("startDate")} required>
                        <Form.Item name="startDate" rules={[ValidateUtils.required]}>
                            <OrdDateInput disabledDate={disabledStartDate}/>
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={6}>
                    <FloatLabel label={t("endDate")} required>
                        <Form.Item name="endDate" rules={[ValidateUtils.required]}>
                         <OrdDateInput disabledDate={disabledEndDate} />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={6}>
                    {/*<FloatLabel label={t("surveyType")}>*/}
                    {/*    <Form.Item name={"surveyType"}>*/}
                    {/*        <OrdSelect datasource={campaignTypeDs} allowClear />*/}
                    {/*    </Form.Item>*/}
                    {/*</FloatLabel>*/}
                </ColSpanResponsive>

                <ColSpanResponsive span={6}>
                    <FloatLabel label={t("Province")} required>
                        <Form.Item name={"provinceCode"} rules={[ValidateUtils.required]}>
                            <OrdSelect
                                allowClear
                                onChange={setProvinceState}
                                disabled={disableProvince || mode !== "addNew"}
                                datasource={provinceOptions}
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={6}>
                    <FloatLabel label={t("Commune")} required>
                        <Form.Item name={"communeCode"} rules={[ValidateUtils.required]}>
                            <OrdSelect
                                datasource={communeOptions}
                                onChange={setCommuneState}
                                disabled={disableCommune || mode !== "addNew"}
                                allowClear
                            />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <ColSpanResponsive span={6}>
                    <FloatLabel label={t("Hamlet")} required>
                        <Form.Item name={"hamletId"} rules={[ValidateUtils.required]}>
                            <OrdSelect datasource={hamletOptions} onChange={setHamletState} allowClear />
                        </Form.Item>
                    </FloatLabel>
                </ColSpanResponsive>

                <Col span={24}>
                    <div
                        className="max-h-[400px] border border-gray-200 aggregate-case-table div-vector-aggregate"
                        style={{ overflowX: "auto", width: "100%" }}
                    >
                        <div style={{ minWidth: 1200 }}>
                            <table className="min-w-full">
                                <thead className="ant-table-thead">
                                    <tr>
                                        <th rowSpan={3} className="w-[60px] text-center">
                                            {t("stt")}
                                        </th>
                                        <th rowSpan={3} className="w-[20px] text-center">
                                            {t("householdHead")} <span className="red">*</span>
                                        </th>
                                        <th colSpan={16} className="text-center">
                                            {t("containerTypes")} <span className="red">*</span>
                                        </th>
                                        <th rowSpan={3} className="w-[220px] text-center">
                                            {t("notes")}
                                        </th>
                                        <th rowSpan={3} className="w-[280px] md:w-[320px] text-center">{t("attachments")}</th>
                                        <th rowSpan={3} className="w-[90px] text-center">
                                            {t("actions")}
                                        </th>
                                    </tr>
                                    <tr>
                                        {[
                                            "container.lu",
                                            "container.khap",
                                            "container.ho",
                                            "container.phuy",
                                            "container.xoThung",
                                            "container.chanChen",
                                            "container.binhBong",
                                            "container.linhTinh",
                                        ].map((k) => (
                                            <th key={k} colSpan={2} className="text-center">
                                                {t(k)}
                                            </th>
                                        ))}
                                    </tr>
                                    <tr>
                                        {Array.from({ length: 8 }).map((_, i) => (
                                            <React.Fragment key={i}>
                                                <th className="w-[70px] text-center">{t("totalShort")}</th>
                                                <th className="w-[70px] text-center">{t("positiveShort")}</th>
                                            </React.Fragment>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody>
                                    {/* === IMPORTANT: enforce at least one row === */}
                                    <Form.List
                                        name="surveyDetails"
                                        rules={[
                                            {
                                                validator: async (_: any, value: any[]) => {
                                                    if (!Array.isArray(value) || value.length === 0) {
                                                        return Promise.reject(
                                                            new Error(t("atLeastOneRow") || "Cần nhập ít nhất 1 hộ gia đình.")
                                                        );
                                                    }
                                                    const bad = value.find(
                                                        (r) => !r || !r.householdHeadName || String(r.householdHeadName).trim() === ""
                                                    );
                                                    if (bad) {
                                                        return Promise.reject(
                                                            new Error(t("householdHeadRequired") || "Tên chủ hộ là bắt buộc.")
                                                        );
                                                    }
                                                    return Promise.resolve();
                                                },
                                            },
                                        ]}
                                    >
                                        {(fields, { add, remove }) => (
                                            <>
                                                {fields.map(({ key, name, ...restField }, index) => (
                                                    <tr className="even:bg-gray-50 grid-form" key={key}>
                                                        <td className="text-center">{index + 1}</td>

                                                        <td>
                                                            <Form.Item
                                                                {...restField}
                                                                name={[name, "householdHeadName"]}
                                                                rules={[ValidateUtils.required, ValidateUtils.maxLength(100)]}
                                                            >
                                                                <Input style={{
                                                                    width: "100%",
                                                                    minWidth: 180,
                                                                    height: 36,
                                                                    textAlign: "center",
                                                                }} maxLength={100} placeholder={t("householdHead")} />
                                                            </Form.Item>
                                                        </td>

                                                        {[
                                                            ["jarTotal", "jarPositive"],
                                                            ["ceramicJarTotal", "ceramicJarPositive"],
                                                            ["pondTankTotal", "pondTankPositive"],
                                                            ["drumTotal", "drumPositive"],
                                                            ["bucketCanTotal", "bucketCanPositive"],
                                                            ["saucerTotal", "saucerPositive"],
                                                            ["vaseTotal", "vasePositive"],
                                                            ["miscTotal", "miscPositive"],
                                                        ].map(([totalField, posField]) => (
                                                            <React.Fragment key={totalField}>
                                                                <td>
                                                                    <Form.Item
                                                                        {...restField}
                                                                        name={[name, totalField]}
                                                                        rules={[ValidateUtils.required]}
                                                                    >
                                                                        <InputNumber
                                                                            min={0}
                                                                            precision={0}
                                                                            style={{
                                                                                width: "100%",
                                                                                minWidth: 70,
                                                                                height: 36,
                                                                                textAlign: "center",
                                                                            }}
                                                                        />
                                                                    </Form.Item>
                                                                </td>
                                                                <td>
                                                                    <Form.Item
                                                                        {...restField}
                                                                        name={[name, posField]}
                                                                        rules={[ValidateUtils.required]}
                                                                    >
                                                                        <InputNumber
                                                                            min={0}
                                                                            precision={0}
                                                                            style={{
                                                                                width: "100%",
                                                                                minWidth: 80,
                                                                                height: 36,
                                                                                textAlign: "center",
                                                                            }}
                                                                        />
                                                                    </Form.Item>
                                                                </td>
                                                            </React.Fragment>
                                                        ))}

                                                        <td>
                                                            <Form.Item
                                                                {...restField}
                                                                name={[name, "note"]}
                                                                rules={[ValidateUtils.maxLength(255)]}
                                                            >
                                                                <Input style={{
                                                                    width: "100%",
                                                                    minWidth: 80,
                                                                    height: 36,
                                                                    textAlign: "center",
                                                                }} maxLength={255} />
                                                            </Form.Item>
                                                        </td>

                                                        <td>
                                                            <Row gutter={12} className="outbreak-upload">
                                                                {mode !== "viewDetail" && (
                                                                    <ColSpanResponsive span={24}>
                                                                        <Upload
                                                                            key={uploadKeys[index] ?? 0}
                                                                            multiple
                                                                            maxCount={20}
                                                                            accept="image/*"
                                                                            beforeUpload={(file) => {
                                                                                const isImage = file?.type?.startsWith("image/");
                                                                                const underMax = file?.size <= 100 * 1024 * 1024;
                                                                                if (!isImage) {
                                                                                    setMessage("Chỉ cho phép tải lên hình ảnh (PNG, JPG, JPEG, SVG, WEBP, HEIC, GIF).");
                                                                                    return Upload.LIST_IGNORE;
                                                                                }
                                                                                if (!underMax) {
                                                                                    setMessage("Dung lượng tối đa 100MB cho mỗi ảnh.");
                                                                                    return Upload.LIST_IGNORE;
                                                                                }
                                                                                return false; // dùng onChange để xử lý
                                                                            }}
                                                                            onChange={async (info) => {
                                                                                await handleRowUploadChange(index, info);
                                                                                bumpUploadKey(index);
                                                                            }}
                                                                            showUploadList={false}
                                                                        >
                                                                            <Button icon={<UploadOutlined />} style={{ width: "100%", height: 60 }}>
                                                                                {t("upload")}
                                                                            </Button>
                                                                        </Upload>
                                                                    </ColSpanResponsive>
                                                                )}

                                                                <p className="text-primary ml-2 mt-2 mb-2">
                                                                    {t("fileUploadList")} ({getRowAttachments(index).length})
                                                                </p>


                                                                {getRowAttachments(index).length > 0 && (
                                                                    <ColSpanResponsive span={24}>
                                                                        <Table
                                                                            columns={columnsFor(index)}
                                                                            dataSource={getRowAttachments(index)}
                                                                            showHeader={false}
                                                                            rowKey={(r: RowFile) => `${r.documentId || ""}-${r.name}`}
                                                                            pagination={false}
                                                                            tableLayout="fixed"
                                                                            size="small"
                                                                        />
                                                                    </ColSpanResponsive>
                                                                )}

                                                                {message && <span style={{ color: "red" }}>{message}</span>}
                                                            </Row>

                                                        </td>

                                                        <td className="text-center">
                                                            {mode !== "viewDetail" && (
                                                                <div className="action-stack">
                                                                    <Button
                                                                        className="btn-circle btn-square btn-danger"
                                                                        icon={<CloseCircleOutlined />}
                                                                        onClick={() => {
                                                                            remove(index);
                                                                            setTimeout(syncFlattenFilesFromRows, 0);
                                                                        }}
                                                                    />
                                                                    <Button
                                                                        className="btn-circle btn-square btn-primary"
                                                                        icon={<IconlyLight width={20} type={"Plus.svg"} />}
                                                                        onClick={() => add(makeEmptyRow())}
                                                                    />
                                                                </div>
                                                            )}
                                                        </td>
                                                    </tr>
                                                ))}

                                                {mode !== "viewDetail" && (
                                                    <tr>
                                                        <td colSpan={999} className="p-2">
                                                            <Button type="dashed" icon={<PlusOutlined />} onClick={() => add(makeEmptyRow())}>
                                                                {t("addRow")}
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                )}
                                            </>
                                        )}
                                    </Form.List>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </Col>
            </Row>

            {/* Hidden fields */}
            <Form.Item name={"files"} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={"provinceId"} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={"communeId"} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={"hamletCode"} hidden>
                <Input />
            </Form.Item>
            <Form.Item name={"hamletName"} hidden>
                <Input />
            </Form.Item>
        </>
    );
};

export default LarvaeSurveyHouseholdCreateOrUpdateForm;

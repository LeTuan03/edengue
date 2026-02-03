import { Button, Table } from "antd";
import { ReactNode, useEffect, useState } from "react";
import { ColumnType } from "antd/es/table/interface";
import { useTranslation } from "react-i18next";
import { SaveOutlined } from "@ant-design/icons";
import UiUtils from "@ord-core/utils/ui.utils";
import GroupButtonFileExcel from "@ord-components/excel/GroupButtonFileExcel";
import { l } from "@ord-core/language/lang.utils";
import { StatusCell } from "@ord-components/table/cells/StatusCell";
import { SystemShopUnitApiResourceService } from "@api/my-shop/SystemShopUnitApiResourceService";
import { DetailedCaseImportDto } from "@api/my-shop/index.defs";
import DateUtil from "@ord-core/utils/date.util";

export const BaseColumnImportDetailCase: ColumnType<DetailedCaseImportDto>[] = [
    {
        title: 'hoVaTen',
        dataIndex: 'fullName',
        align: 'left',
        width: 100
    },
    {
        title: 'chanDoanVaoVien',
        dataIndex: 'hospitalAdmissionDiagnosis',
        align: 'left',
        width: 150,
    },
    {
        title: 'chanDoanRaVien',
        dataIndex: 'hospitalDischargeDiagnosis',
        align: 'left',
        width: 150,
    },
    {
        title: 'tinh',
        align: 'left',
        width: 100,
        render: (_, record: any) => <div>{record?.permanentAddress?.provinceName}</div>,
    },
    {
        title: 'huyen',
        align: 'left',
        width: 100,
        render: (_, record: any) => <div>{record?.permanentAddress?.districtName}</div>,
    },
    {
        title: 'xa',
        align: 'left',
        width: 100,
        render: (_, record: any) => <div>{record?.permanentAddress?.communeName}</div>,
    },
    {
        title: 'coSoDieuTri',
        dataIndex: 'healthcareHospital',
        align: 'left',
        width: 100,
    },
    {
        title: 'coSoGhiNhan',
        dataIndex: 'reportingHospital',
        align: 'left',
        width: 100,
    },
    {
        title: 'ngayKhoiPhat',
        align: 'center',
        width: 100,
        render: (v, record: any) => {
            return <>{
                record?.diseaseStartDate ?
                    DateUtil.toFormat(record?.diseaseStartDate, "DD/MM/YYYY") : ""
            }</>
        }
    },
    {
        title: 'ngayNhapVien',
        dataIndex: 'hospitalizationDate',
        align: 'center',
        width: 100,
        render: (v, record: any) => {
            return <>{
                record?.hospitalizationDate ?
                    DateUtil.toFormat(record?.hospitalizationDate, "DD/MM/YYYY") : ""
            }</>
        }
    },
    {
        title: 'ngayBaoCao',
        align: 'center',
        width: 100,
        render: (v, record: any) => {
            return <>{
                record?.reportDate ?
                    DateUtil.toFormat(record?.reportDate, "DD/MM/YYYY") : ""
            }</>
        }
    },
];

const ListShopUnitValid = (props: {
    setMessage: (message: string) => void,
    setTabBarExtra: (element: ReactNode | any) => void,
    data: DetailedCaseImportDto[],
    file: File | undefined
}) => {
    const { setMessage, setTabBarExtra, data, file } = props;
    const { t } = useTranslation('import-detailed-case');

    // const initColumns: ColumnType<DetailedCaseImportDto>[] = [
    //     ...BaseColumnImportShopUnit.map(it => ({
    //         ...it,
    //         title: tp(it.title as string)
    //     }))
    // ];
    const initColumns: ColumnType[] = [
        {
            title: t('STT'),
            width: 50,
            key: '4',
            align:'center',
            render: (_, dto,index) => <>{index + 1}</>
        },
        ...BaseColumnImportDetailCase.map(it => ({
            ...it,
            title: t(it.title as string)
        }))
    ];
    const [saving, setSaving] = useState<boolean>();
    const [hiddenButton, setHiddenButton] = useState<boolean>();
    const [columns, setColumns] = useState<ColumnType<DetailedCaseImportDto>[] | any>();
    const [dataTable, setDataTable] = useState<DetailedCaseImportDto[]>(() => data);

    const handleSave = async () => {
        setSaving(true);
        UiUtils.setBusy();
        try {
            const { data: result } = await SystemShopUnitApiResourceService.importExcel({
                body: data as DetailedCaseImportDto[]
            });
            setColumns([...initColumns, {
                title: l.transCommon('status'),
                dataIndex: 'isValid',
                align: 'center',
                width: 350,
                render: (_: boolean) =>
                    <StatusCell isActived={_}
                        trueText={l.transCommon("success")}
                        falseText={l.transCommon("failed")}
                    />
            }])
            setDataTable(result!.data!);
            setHiddenButton(true);
            setTabBarExtra && setTabBarExtra(
                <GroupButtonFileExcel fileValid={result!.files![0]}
                    fileInValid={result!.files![1]}
                    countValid={result!.data!.filter((x: { isValid: any; }) => x.isValid)?.length || 0}
                    countInValid={result!.data!.filter((x: { isValid: any; }) => !x.isValid)?.length || 0}
                />);

            UiUtils.showSuccess(t('actionDone'));
        } catch {
            setMessage && setMessage(t('actionError'));
        } finally {
            setSaving(false);
            UiUtils.clearBusy();
        }
    }

    const reset = () => {
        setColumns(initColumns);
        setMessage('');
        setHiddenButton(false);
        setTabBarExtra(null);
        setSaving(false);
    }

    useEffect(() => {
        setDataTable(data);
    }, [data]);

    useEffect(() => {
        reset();
    }, [file]);

    return (<>
        <Table
            columns={columns}
            dataSource={dataTable.map((row, index) => ({
                key: index,
                ...row
            }))}
        />
        {/* {
            !!dataTable?.length &&
            <div className={'mt-2 float-right'}>
                <Button onClick={handleSave} hidden={hiddenButton} loading={saving} type={'primary'}
                    icon={<SaveOutlined />}>{t('saveListValid')}</Button>
            </div>
        } */}
    </>)
}
export default ListShopUnitValid;

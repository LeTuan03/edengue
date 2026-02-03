import {Button, Select, Table, TableProps} from "antd";
import React, {ReactNode, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {DownloadOutlined, SaveOutlined} from "@ant-design/icons";
import UiUtils from "@ord-core/utils/ui.utils";
import {useNavigate} from "react-router";
import { CountryStateApiResourceService } from "@api/my-shop/CountryStateApiResourceService";
import {
    CommonResultDto, CountryStateDto,
    CountryStateListImportDto,
    ProductGroupListImportDto,
    TplFileInfo
} from "@api/my-shop/index.defs";
import {ColumnType} from "antd/es/table/interface";
import {l} from "@ord-core/language/lang.utils";
import {StatusCell} from "@ord-components/table/cells/StatusCell";
import GroupButtonFileExcel from "@ord-components/excel/GroupButtonFileExcel";
import {handleDownloadFileByFileInfo} from "@ord-components/excel/ExcelFileHelper";

export const ErrorCell = (props: {
    errors: CommonResultDto[] | any[]
}) => {
    const {t} = useTranslation('country-state');
    const {errors: listErrorValidData} = props;
    return (<ul className={'ms-[15px] list-disc'}>
        {
            !!listErrorValidData &&
            listErrorValidData.map((it, idx) => (<li key={idx} className={'text-red-500'}>
                {t(it.errorMessage as any) as any}
            </li>))
        }
    </ul>);
}
export const CountryStateDataTableExcel = (props: {
    datasource: CountryStateListImportDto[],
    isValid: boolean,
    setMessage?: (message: string) => void
    fileInfo?: TplFileInfo | undefined,
    setTabBarExtra?: (element: ReactNode | any) => void
}) => {
    const {t} = useTranslation('country-state');
    const {t: tCommon} = useTranslation('common');
    const {t: tEnum} = useTranslation('enum');
    const {datasource, setTabBarExtra, setMessage, fileInfo, isValid} = props;
    const [dataExcel, setDataExcel] = useState<CountryStateListImportDto[]>(datasource);
    const [saving, setSaving] = useState(false);
    const [hiddenButton, setHiddenButton] = useState(false);
    const baseColumn: TableProps<CountryStateListImportDto>['columns'] = [
        {
            title: t('detailError'),
            width: 300,
            hidden: isValid, 
            render: (_, dto) => {
                return <ErrorCell errors={dto.listErrorValidData || []}/>;
            }
        },
        {
            title: t('ma'),
            dataIndex: 'stateCode',
            key: 'stateCode',
            width: 150
        },
        {
            title: t('ten'),
            dataIndex: 'stateName',
            key: 'stateName',
            width: 150
        },       {
            title: t('stateLevel'),
            dataIndex: 'stateLevel',
            key: 'stateLevel',
            width: 150
        },
    ]

    const [columns, setColumns] = useState<ColumnType<CountryStateListImportDto>[]>(baseColumn);


    useEffect(() => {
        reset();
        setDataExcel(datasource);
    }, [datasource]);

    const reset = () => {
        setTabBarExtra && setTabBarExtra(null);
        setHiddenButton(false);
        setColumns(baseColumn);
        setSaving(false);
        setDataExcel([]);
    }

    const handlerSave = async () => {
        setSaving(true);
        UiUtils.setBusy();
        try {
            const response = await CountryStateApiResourceService.import({
                body: dataExcel as CountryStateDto[]
            });
            UiUtils.showSuccess(t('actionDone', {ns: 'common'}));
            setColumns([...baseColumn, {
                title: l.transCommon('status'),
                dataIndex: 'isValid',
                align: 'center',
                width: 140,
                render: (_: boolean) => <StatusCell isActived={_}
                                                    trueText={l.transCommon("success")}
                                                    falseText={l.transCommon("failed")}
                />
            }]);
            const dataResult = (response.data?.data || []) as CountryStateListImportDto[];
            setDataExcel(dataResult);
            setHiddenButton(true);
            setTabBarExtra && setTabBarExtra(
                <GroupButtonFileExcel fileValid={response!.data!.files![0]}
                                      fileInValid={response!.data!.files![1]}
                                      countValid={dataResult?.filter(x => x.isValid)?.length || 0}
                                      countInValid={dataResult?.filter(x => !x.isValid)?.length || 0}
                />);
        } catch {
            setMessage && setMessage(t('actionError'));
        } finally {
            UiUtils.clearBusy();
        }
    }

    const downloadFileError = async () => {
        try {
            await handleDownloadFileByFileInfo(fileInfo);
        } catch {
            setMessage && setMessage(t('actionError'));
        }
    }
    return (<>
        <Table
            columns={columns.filter(Boolean)}
            dataSource={dataExcel.map((row, index) => ({
                key: index,
                ...row
            }))}
        />
        {
            !isValid && datasource.length > 0 && fileInfo?.documentId &&
            <div className={'mt-2 float-right'}>
                <Button onClick={downloadFileError} loading={saving}
                        icon={<DownloadOutlined/>}>{t('downloadListInValid', {ns: 'excel'})}</Button>
            </div>
        }
        {
            isValid && datasource.length > 0 &&
            <div className={'mt-2 float-right'}>
                <Button onClick={handlerSave} hidden={hiddenButton} loading={saving} type={'primary'}
                        icon={<SaveOutlined/>}>{t('saveListValid', {ns: 'excel'})}</Button>
            </div>
        }
    </>);
}

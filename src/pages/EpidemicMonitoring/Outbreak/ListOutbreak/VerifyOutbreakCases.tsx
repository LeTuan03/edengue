import React, {useEffect, useState} from "react";
import {Button, Col, Form, Input, Row, Space, Table, TableColumnsType} from "antd";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import {t} from "i18next";
import {debounce} from "lodash";
import dateUtil from "@ord-core/utils/date.util";
import tableUtil from "@ord-core/utils/table.util";
import {useStore} from "@ord-store/index";
import {DetailCasePageViewDto} from "@api/my-shop/index.defs";

export const VerifyOutbreakCases = (props: {
    outbreakId?: string;
}) => {
    const {outbreakStore: mainStore, detailCaseStore} = useStore();
    const columnPatients: TableColumnsType<any> = tableUtil.getColumns([
        {
            title: 'stt',
            width: 60,
            align: 'center',
            render: (_, record: any, index) => <div>{index + 1}</div>,
        },
        {
            title: 'fullName',
            dataIndex: 'fullName',
            width: 150,
        },
        {
            dataIndex: 'permanentAddress.fullAddress',
            title: 'Address',
            width: 200,
            render: (value, dto) => {
                return dto.permanentAddress.fullAddress;
            }
        },
        {
            title: 'hospitalAdmissionDiagnosisName',
            dataIndex: 'hospitalAdmissionDiagnosisName',
            width: 150,
        },
        {
            dataIndex: 'diseaseStartDate',
            title: 'diseaseStartDate',
            width: 130,
            render: (value, dto) => {
                return dateUtil.showWithFormat(dto.diseaseStartDate, 'dd/MM/yyyy');
            }
        },
        {
            dataIndex: 'hospitalizationDate',
            title: 'hospitalizationDate',
            width: 130,
            render: (value, dto) => {
                return dateUtil.showWithFormat(dto.hospitalizationDate, 'dd/MM/yyyy');
            }
        }
    ], {ns: mainStore.getNamespaceLocale(), hiddenRowIndex: true});

    const [filterText, setFilterText] = useState<string>('');
    const [data, setData] = useState<DetailCasePageViewDto[]>([]);
    const [shouldSearch, setShouldSearch] = useState(false);

    const onClick = async () => {
        const result = await detailCaseStore.apiService().getPaged({
            body: {
                ...{outbreakId: props.outbreakId, skipCount: 0, maxResultCount: 9999999, filter: filterText}
            }
        }, {})
        setData(result.items ?? [])
    }

    const reset = () => {
        setFilterText('');
        setShouldSearch(true);
    }

    useEffect(() => {
        onClick()
    }, [props.outbreakId])

    useEffect(() => {
        if (shouldSearch) {
            onClick();
            setShouldSearch(false);
        }
    }, [shouldSearch])

    return (
        <>
            <Row gutter={9} className="mb-2 mt-2">
                <Col flex="1 1 150px">
                    <Space.Compact style={{width: '100%'}}>
                        <Input placeholder={t("filterSearch")} allowClear
                               value={filterText}
                               onChange={(e) => setFilterText(e.target.value)}
                               disabled={false}/>
                    </Space.Compact>
                </Col>
                <Col flex={'0 1 215px'}>
                    <Space>
                        <Button type='primary' className={'search-btn'}
                                disabled={false}
                                onClick={onClick}
                                style={{width: 104, height: 39}}
                                icon={<IconlyLight width={22} type={'Search.svg'}/>}>
                            {t('search')}
                        </Button>
                        <Button className={'btn-other'}
                                disabled={false}
                                type='default'
                                style={{width: 140, height: 39}}
                                icon={<IconlyLight width={22} type={'Reload.svg'}/>}
                                onClick={reset}>
                            {t('resetSearch')}
                        </Button>
                    </Space>
                </Col>
            </Row>
            <Row gutter={9}>
                <Col span="24">
                    <Table columns={columnPatients} dataSource={data}
                           scroll={{x: 'max-content'}}
                           className={"custom-ant-table"}
                           sticky={{offsetHeader: 1}}
                           bordered={false}
                           pagination={false}
                    ></Table>
                </Col>
            </Row>
        </>
    )
}

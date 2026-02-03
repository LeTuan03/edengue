import { CountryStateApiResourceService } from "@api/my-shop/CountryStateApiResourceService";
import {CountryDistrictListImportDto, CountryStateImportDto, CountryStateListImportDto, TplFileInfo} from "@api/my-shop/index.defs";
import { IItemRoute, OrdBreadcrumb } from "@ord-components/common/page/PageBreadcrumb";
import { ImportExcelButton } from "@ord-components/excel/ImportExcelButton";
import { ReturnIcon } from "@ord-components/icon/ReturnIcon";
import { Alert, Badge, Button, Card, Col, Row, Space, Tabs } from "antd";
import { observer } from "mobx-react-lite";
import React, {ReactNode, useEffect, useReducer, useState} from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import {useStore} from "@ord-store/index";
import { CountryDistrictDataTableExcel } from "./tableData";
import useReadExcelToData from "./useReadExcelToData";
import { CountryDistrictApiResourceService } from "@api/my-shop/CountryDistrictApiResourceService";

const itemsRoute: IItemRoute[] = [
    {
        title: 'menu.district',
        route: '/master-data/country-distrct'
    }
]

const initialState = {
    binaryStrExcel: "",
    message: "",
    fileInfo: undefined as TplFileInfo | undefined,
    validList: [] as CountryStateListImportDto[],
    invalidList: [] as CountryStateListImportDto[],
    tabBarExtra: null as ReactNode | null,
};

type Action =
    | { type: "SET_BINARY_STR"; payload: string }
    | { type: "SET_MESSAGE"; payload: string }
    | { type: "SET_FILE_INFO"; payload: TplFileInfo | undefined }
    | { type: "SET_VALID_LIST"; payload: CountryDistrictListImportDto[] }
    | { type: "SET_INVALID_LIST"; payload: CountryDistrictListImportDto[] }
    | { type: "SET_TAB_BAR_EXTRA"; payload: ReactNode | null }
    | { type: "CLEAR_LISTS" };

function reducer(state: typeof initialState, action: Action) {
    switch (action.type) {
        case "SET_BINARY_STR":
            return {...state, binaryStrExcel: action.payload};
        case "SET_MESSAGE":
            return {...state, message: action.payload};
        case "SET_FILE_INFO":
            return {...state, fileInfo: action.payload};
        case "SET_VALID_LIST":
            return {...state, validList: action.payload};
        case "SET_INVALID_LIST":
            return {...state, invalidList: action.payload};
        case "SET_TAB_BAR_EXTRA":
            return {...state, tabBarExtra: action.payload};
        case "CLEAR_LISTS":
            return {...state, validList: [], invalidList: []};
        default:
            return state;
    }
}

const ImportExcelCountryDistrict = () => {
    const {selectDataSourceStore} = useStore();
    const {t} = useTranslation('district');
    const {t: tExcel} = useTranslation('excel');
    const [state, dispatch] = useReducer(reducer, initialState);
    const dataExcel = useReadExcelToData(state.binaryStrExcel);

    const validateData = async (items: any[]) => {
        try {
            const response = await CountryDistrictApiResourceService.validateData({body: items});
            dispatch({type: "SET_MESSAGE", payload: ""});
            dispatch({
                type: "SET_VALID_LIST",
                payload: response?.listData?.filter((x: any) => !x.isError) || []
            });
            dispatch({
                type: "SET_INVALID_LIST",
                payload: response?.listData?.filter((x: any) => x.isError) || []
            });
            dispatch({type: "SET_FILE_INFO", payload: response.fileInfo});
        } catch {
            dispatch({type: "SET_MESSAGE", payload: t("uploadError")});
        }
    }

    useEffect(() => {
        dispatch({type: "CLEAR_LISTS"});

        if (dataExcel.data.length > 0) {
            dispatch({type: "SET_MESSAGE", payload: ""});
            validateData(dataExcel.data).then();
        } else if (state.binaryStrExcel && !dataExcel.data?.length) {
            dispatch({type: "SET_MESSAGE", payload: tExcel("notDataOrIncorrectFile")});
        }
    }, [dataExcel.data]);

    useEffect(() => {
        dispatch({type: "SET_MESSAGE", payload: tExcel(dataExcel?.error || "")});
    }, [dataExcel.error]);

    useEffect(() => {
        return () => {
            selectDataSourceStore.clearByName("CountryState");
        };
    }, []);


    const BadgeComp = ({count, color}: { count: number , color: string}) => {
        return <Badge
            color={color}
            overflowCount={99999}
            className="ms-2"
            showZero
            count={count}
        />
    }

    return (<>
        <div
            className="flex flex-wrap items-center justify-between mb-3">
                <OrdBreadcrumb mainTitle={'menu.importDistrict'} itemsRoute={itemsRoute} />
                <div className="flex items-center">
                    <Space wrap>
                        <Link to={'/master-data/district'}>
                            <Button><ReturnIcon></ReturnIcon>{t('returnList', {
                                ns: 'common'
                            })}</Button>
                        </Link>
                    </Space>
                </div>
        </div>
        <Card title={t('importExcelTitle')}>
            <Row>
                <Col span={24}>
                    <ImportExcelButton messageError={state.message}
                                       onChangeBinaryStr={(binaryStr) => dispatch({type: "SET_BINARY_STR", payload: binaryStr})}
                                       urlDownloadTemplate="/excels/master/mau-danh-sach-huyen.xls"
                                       />
                </Col>
                <Col span={24}>
                    {
                        !!state.binaryStrExcel && !state.message && (
                            <>
                                {
                                    (dataExcel.data.length > 0) &&
                                    <Tabs defaultActiveKey="1"
                                          tabBarExtraContent={state.tabBarExtra}
                                          items={[
                                        {
                                            key: '1',
                                            label: <>
                                                {t("listValid", {ns: "excel"})}{" "}
                                                <BadgeComp count={state.validList.length} color='green'/>
                                            </>,
                                            children: <CountryDistrictDataTableExcel
                                                setTabBarExtra={(content) => dispatch({
                                                    type: "SET_TAB_BAR_EXTRA",
                                                    payload: content
                                                })}
                                                setMessage={(msg) => dispatch({
                                                    type: "SET_MESSAGE",
                                                    payload: msg
                                                })}
                                                datasource={state.validList}
                                                isValid={true}
                                            />,
                                        },
                                        {
                                            key: "2",
                                            label: (
                                                <>
                                                    {t("listInvalid", {ns: "excel"})}
                                                    <BadgeComp count={state.invalidList.length} color='red'/>
                                                </>
                                            ),
                                            children: <CountryDistrictDataTableExcel
                                                setMessage={(msg) => dispatch({
                                                    type: "SET_MESSAGE",
                                                    payload: msg
                                                })}
                                                fileInfo={state.fileInfo}
                                                datasource={state.invalidList}
                                                isValid={false}
                                            />,
                                        }
                                    ]}/>
                                }
                            </>
                        )

                    }

                </Col>
            </Row>
        </Card>
    </>);
}
export default observer(ImportExcelCountryDistrict);

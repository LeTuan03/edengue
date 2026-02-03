import {IItemRoute, OrdBreadcrumb} from "@ord-components/common/page/PageBreadcrumb";
import {ReturnIcon} from "@ord-components/icon/ReturnIcon";
import {useStore} from "@ord-store/index";
import {Badge, Button, Card, Col, Radio, RadioChangeEvent, Row, Space, Tabs, Upload} from "antd";
import {observer} from "mobx-react-lite";
import {ReactNode, useEffect, useReducer, useState} from "react";
import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";
import {ImportJsonButton} from "@ord-components/import-json/ImportExcelButton";
import {ImportStructure} from "./importStructure";
import {ImportBoundaryLv2} from "./importBoundaryLv2";
import {ImportBoundaryLv3} from "./importBoundaryLv3";
import {UploadOutlined} from "@ant-design/icons";
import utils from "@ord-core/utils/utils";
import {ReportOutbreakSummaryApiResourceService} from "@api/my-shop/ReportOutbreakSummaryApiResourceService";
import UiUtils from "@ord-core/utils/ui.utils";

const itemsRoute: IItemRoute[] = [
    {
        title: 'menu.ward',
        route: '/master-data/ward'
    }
]

const initialState = {
    binaryStrExcel: "",
    message: "",
    // fileInfo: undefined as TplFileInfo | undefined,
    // validList: [] as CountryWardListImportDto[],
    // invalidList: [] as CountryWardListImportDto[],
    tabBarExtra: null as ReactNode | null,
};

type Action =
    | { type: "SET_BINARY_STR"; payload: string }
    | { type: "SET_MESSAGE"; payload: string }
    // | { type: "SET_FILE_INFO"; payload: TplFileInfo | undefined }
    // | { type: "SET_VALID_LIST"; payload: CountryWardListImportDto[] }
    // | { type: "SET_INVALID_LIST"; payload: CountryWardListImportDto[] }
    | { type: "SET_TAB_BAR_EXTRA"; payload: ReactNode | null }
    | { type: "CLEAR_LISTS" };

function reducer(state: typeof initialState, action: Action) {
    switch (action.type) {
        case "SET_BINARY_STR":
            return {...state, binaryStrExcel: action.payload};
        case "SET_MESSAGE":
            return {...state, message: action.payload};
        // case "SET_FILE_INFO":
        //     return { ...state, fileInfo: action.payload };
        // case "SET_VALID_LIST":
        //     return { ...state, validList: action.payload };
        // case "SET_INVALID_LIST":
        //     return { ...state, invalidList: action.payload };
        case "SET_TAB_BAR_EXTRA":
            return {...state, tabBarExtra: action.payload};
        case "CLEAR_LISTS":
            return {...state, validList: [], invalidList: []};
        default:
            return state;
    }
}

const ImportExcelCustomer = () => {
    const {selectDataSourceStore} = useStore();
    const {t} = useTranslation('ward');
    const {t: tExcel} = useTranslation('excel');
    const [state, dispatch] = useReducer(reducer, initialState);
    const [file, setFile] = useState<File | undefined>(undefined);

    const validateData = async (items: any[]) => {
        try {
            dispatch({type: "SET_MESSAGE", payload: ""});
        } catch {
            dispatch({type: "SET_MESSAGE", payload: t("uploadError")});
        }
    }

    // useEffect(() => {
    //     dispatch({ type: "CLEAR_LISTS" });

    //     if (dataExcel.data.length > 0) {
    //         dispatch({ type: "SET_MESSAGE", payload: "" });
    //         validateData(dataExcel.data).then();
    //     } else if (state.binaryStrExcel && !dataExcel.data?.length) {
    //         dispatch({ type: "SET_MESSAGE", payload: tExcel("notDataOrIncorrectFile") });
    //     }
    // }, [dataExcel.data]);

    // useEffect(() => {
    //     dispatch({ type: "SET_MESSAGE", payload: tExcel(dataExcel?.error || "") });
    // }, [dataExcel.error]);

    useEffect(() => {
        return () => {
            selectDataSourceStore.clearByName("CountryWard");
        };
    }, []);
    const [value, setValue] = useState(1);
    const onChange = (e: RadioChangeEvent) => {
        setValue(e.target.value);
    };
    const BadgeComp = ({count, color}: { count: number, color: string }) => {
        return <Badge
            color={color}
            overflowCount={99999}
            className="ms-2"
            showZero
            count={count}
        />
    }

    const handleChange = (d: any) => {
        if (utils.isNullOrEmpty(d.fileList) || d.fileList.length <= 0) {
            return;
        }

        let newFileList = [...d.fileList];
        UiUtils.setBusy();
        ReportOutbreakSummaryApiResourceService.importHamlet({
            file: d.file
        }).finally(() => {
            UiUtils.clearBusy();
        }).then();
    };

    return (<>
        <div
            className="flex flex-wrap items-center justify-between mb-3">
            <OrdBreadcrumb mainTitle={'menu.importWard'} itemsRoute={itemsRoute}></OrdBreadcrumb>
            <div className="flex items-center">
                <Space wrap>
                    <Link to={'/master-data/ward'}>
                        <Button><ReturnIcon></ReturnIcon>{t('returnList', {
                            ns: 'common'
                        })}</Button>
                    </Link>
                </Space>
            </div>
        </div>
        <Card title={t('importExcelTitle')}>
            <Radio.Group
                value={value}
                name="radiogroup"
                defaultValue={1}
                onChange={onChange}
                options={[
                    {value: 1, label: 'Structure'},
                    {value: 2, label: 'Boundary Level 2'},
                    {value: 3, label: 'Boundary Level 3'},
                    {value: 4, label: 'Boundary Level 3 v2'},
                    {value: 5, label: 'District Socio'},
                    {value: 6, label: 'Commune Socio'},
                    {value: 7, label: 'Hamlet'},
                ]}
            />
            {value == 1 && <Row>
                <Col span={24}>
                    <ImportJsonButton messageError={state.message} onChangeFile={setFile}
                                      onChangeBinaryStr={(binaryStr) => dispatch({
                                          type: "SET_BINARY_STR",
                                          payload: binaryStr
                                      })}
                    />
                </Col>
                <ImportStructure
                    setMessage={(msg) => dispatch({
                        type: "SET_MESSAGE",
                        payload: msg
                    })}
                    // datasource={dataExcel.data}
                    isValid={true}
                    file={file}
                />
            </Row>}
            {value == 2 && <Row>
                <Col span={24}>
                    <ImportJsonButton messageError={state.message} onChangeFile={setFile}
                                      onChangeBinaryStr={(binaryStr) => dispatch({
                                          type: "SET_BINARY_STR",
                                          payload: binaryStr
                                      })}
                    />
                </Col>
                <ImportBoundaryLv2
                    setMessage={(msg) => dispatch({
                        type: "SET_MESSAGE",
                        payload: msg
                    })}
                    // datasource={dataExcel.data}
                    isValid={true}
                    file={file}
                />
            </Row>}
            {value == 3 && <Row>
                <Col span={24}>
                    <ImportJsonButton messageError={state.message} onChangeFile={setFile}
                                      onChangeBinaryStr={(binaryStr) => dispatch({
                                          type: "SET_BINARY_STR",
                                          payload: binaryStr
                                      })}
                    />
                </Col>
                <ImportBoundaryLv3
                    setMessage={(msg) => dispatch({
                        type: "SET_MESSAGE",
                        payload: msg
                    })}
                    // datasource={dataExcel.data}
                    isValid={true}
                    file={file}
                    version={"Boundary Level 3"}
                />
            </Row>}
            {value == 4 && <Row>
                <Col span={24}>
                    <ImportJsonButton messageError={state.message} onChangeFile={setFile}
                                      onChangeBinaryStr={(binaryStr) => dispatch({
                                          type: "SET_BINARY_STR",
                                          payload: binaryStr
                                      })}
                    />
                </Col>
                <ImportBoundaryLv3
                    setMessage={(msg) => dispatch({
                        type: "SET_MESSAGE",
                        payload: msg
                    })}
                    // datasource={dataExcel.data}
                    isValid={true}
                    file={file}
                    version={"Boundary Level 3 V2"}
                />
            </Row>}
            {value == 5 && <Row>
                <Col span={24}>
                    <ImportJsonButton messageError={state.message} onChangeFile={setFile}
                                      onChangeBinaryStr={(binaryStr) => dispatch({
                                          type: "SET_BINARY_STR",
                                          payload: binaryStr
                                      })}
                    />
                </Col>
                <ImportBoundaryLv3
                    setMessage={(msg) => dispatch({
                        type: "SET_MESSAGE",
                        payload: msg
                    })}
                    // datasource={dataExcel.data}
                    isValid={true}
                    file={file}
                    version={"District Socio"}
                />
            </Row>}
            {value == 6 && <Row>
                <Col span={24}>
                    <ImportJsonButton messageError={state.message} onChangeFile={setFile}
                                      onChangeBinaryStr={(binaryStr) => dispatch({
                                          type: "SET_BINARY_STR",
                                          payload: binaryStr
                                      })}
                    />
                </Col>
                <ImportBoundaryLv3
                    setMessage={(msg) => dispatch({
                        type: "SET_MESSAGE",
                        payload: msg
                    })}
                    isValid={true}
                    file={file}
                    version={"Commune Socio"}
                />
            </Row>}
            {value == 7 && <Row>
                <Upload
                    multiple
                    onChange={(info) => {
                        setTimeout(() => handleChange(info), 0);
                    }}
                    beforeUpload={() => false} // Ngăn tải lên ngay lập tức
                    customRequest={(options) => {
                        const {onSuccess, onError, file, onProgress} = options;
                        // @ts-ignore
                        onSuccess("Ok");
                    }}
                    accept=".xlsx, .xls"
                    maxCount={1000}
                    showUploadList={false}
                >
                    <Button icon={<UploadOutlined/>}>{t('selectFileExcelPlaceholder')}</Button>
                </Upload>
            </Row>}
        </Card>
    </>);
}
export default observer(ImportExcelCustomer);

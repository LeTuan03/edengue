import {ReactNode, useEffect, useMemo, useState} from "react";
import {Badge, Tabs} from "antd";
import {useTranslation} from "react-i18next";
import {observer} from "mobx-react-lite";
import {CommonResultDtoDetailedCaseImportOutputDto, DetailedCaseImportDto, DetailedCaseImportOutputDto} from "@api/my-shop/index.defs";
import UiUtils from "@ord-core/utils/ui.utils";
import ListShopUnitInvalid from "./ListDataInvalid";
import ListShopUnitValid from "./ListDataValid";
import { DetailCaseApiResourceService } from "@api/my-shop/DetailCaseApiResourceService";

interface IProps {
    setMessage: (message: string) => void
    file: File | undefined | any
    type: number
    setDataDto: (data: DetailedCaseImportDto[]) => void
}

const ValidateDataTable = (props: IProps) => {
    const {file,type, setMessage,setDataDto} = props;
    const {t} = useTranslation('excel');
    const [tabBarExtra, setTabBarExtra] = useState<ReactNode | any>(null);
    const [result, setResult] = useState<DetailedCaseImportOutputDto>({});

    useEffect(() => {
        if (file) {
            onValidate();
        }else{
            setResult({})
        }
    }, [file]);

    const onValidate = async () => {
        try {
            UiUtils.setBusy();
            setMessage('');
            const response: CommonResultDtoDetailedCaseImportOutputDto = await DetailCaseApiResourceService.validateImportExcel({
                file: file,
                type: type
            });

            if (!response.isSuccessful) {
                setResult({});
                throw new Error(response.errorTranslate);
            } else {
                setResult(response.data??{});
            }

        } catch (ex) {
            setResult({});
            // @ts-ignore
            setMessage(ex.message);
        } finally {
            UiUtils.clearBusy()
        }
    }

    const countValid = () => {
        return dataValid.length;
    }

    const countInValid = () => {
        return dataInValid.length;
    }

    const dataValid = useMemo(() => {
        const data =  result?.listData?.filter(x => x.isValid) || [];
        setDataDto(data);
        return data
    }, [result]);


    const dataInValid = useMemo(() => {
        return result?.listData?.filter(x => !x.isValid) || [];
    }, [result]);

    return (<div className={'mt-2'}>
        {
            !!result?.listData?.length &&
            <>
                <Tabs tabBarExtraContent={tabBarExtra} defaultActiveKey="1" items={[
                    {
                        key: '1',
                        label: <>
                            {t('listValid')} <Badge overflowCount={999999} color={'green'} className={'ms-2'}
                                                           showZero
                                                           count={countValid()}></Badge>
                        </>,
                        children: <ListShopUnitValid file={file} data={dataValid} setTabBarExtra={setTabBarExtra}
                                                    setMessage={setMessage}/>,
                    },
                    {
                        key: '2',
                        label: <>
                            {t('listInvalid')}
                            <Badge color={'red'} className={'ms-2'}
                                   showZero
                                   overflowCount={999999}
                                   count={countInValid()}></Badge>
                        </>,
                        children: <ListShopUnitInvalid fileInfo={{}} data={dataInValid}
                                                      setMessage={setMessage}/>
                    }
                ]}/>
            </>
        }
    </div>);
}
export default observer(ValidateDataTable);

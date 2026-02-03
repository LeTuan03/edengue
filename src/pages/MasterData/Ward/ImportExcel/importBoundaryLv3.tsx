import {SaveOutlined} from "@ant-design/icons";
import {ProvinceApiResourceService} from "@api/my-shop/ProvinceApiResourceService";
import UiUtils from "@ord-core/utils/ui.utils";
import {Button} from "antd";
import {ReactNode, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";


export const ImportBoundaryLv3 = (props: {
    file: File | undefined | any,
    // datasource: any[],
    isValid: boolean,
    setMessage?: (message: string) => void
    setTabBarExtra?: (element: ReactNode | any) => void,
    version?: 'Boundary Level 3' | 'Boundary Level 3 V2' | 'District Socio' | 'Commune Socio'
}) => {
    const {t} = useTranslation('ward');
    const {file, setTabBarExtra, setMessage, isValid} = props;
    const [saving, setSaving] = useState(false);
    const [hiddenButton, setHiddenButton] = useState(false);
    const [mount, setMount] = useState<boolean | any>(false);

    const reset = () => {
        setTabBarExtra && setTabBarExtra(null);
        setHiddenButton(false);
        setSaving(false);
    }

    const handlerSave = async () => {
        setSaving(true);
        UiUtils.setBusy();
        try {
            const importFunctions = {
                'Commune Socio': ProvinceApiResourceService.importCommuneSocio,
                'District Socio': ProvinceApiResourceService.importDistrictSocio,
                'Boundary Level 3 V2': ProvinceApiResourceService.importBoundaryLv3V2,
            };

            // @ts-ignore
            const importFunction = importFunctions[props.version] || ProvinceApiResourceService.importBoundaryLv3;
            const response =  await importFunction({ file });

            // @ts-ignore
            if (response['isSuccessful'] === false) {
                // @ts-ignore
                throw new Error(response['errorTranslate']);
            } else {
                setSaving(false);
            }
        } catch {
            setMessage && setMessage(t('actionError'));
            setSaving(false);
        } finally {
            UiUtils.clearBusy();
        }
    }

    return (<>
        {
            <div className={'mt-2 float-right'}>
                <Button onClick={handlerSave} hidden={hiddenButton} loading={saving} type={'primary'}
                        icon={<SaveOutlined/>}>{t('saveListValid', {ns: 'excel'})}</Button>
            </div>
        }
    </>);
}

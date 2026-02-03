import {SaveOutlined} from "@ant-design/icons";
import {ProvinceApiResourceService} from "@api/my-shop/ProvinceApiResourceService";
import UiUtils from "@ord-core/utils/ui.utils";
import {Button} from "antd";
import {ReactNode, useEffect, useState} from "react";
import {useTranslation} from "react-i18next";


export const ImportBoundaryLv2 = (props: {
    file: File | undefined | any,
    isValid: boolean,
    setMessage?: (message: string) => void
    setTabBarExtra?: (element: ReactNode | any) => void
}) => {
    const {t} = useTranslation('ward');
    const {file, setTabBarExtra, setMessage, isValid} = props;
    const [saving, setSaving] = useState(false);
    const [hiddenButton, setHiddenButton] = useState(false);

    const handlerSave = async () => {
        setSaving(true);
        UiUtils.setBusy();
        try {
            const response = await ProvinceApiResourceService.importBoundaryLv2({
                file: file
            });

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
            isValid &&
            <div className={'mt-2 float-right'}>
                <Button onClick={handlerSave} hidden={hiddenButton} loading={saving} type={'primary'}
                        icon={<SaveOutlined/>}>{t('saveListValid', {ns: 'excel'})}</Button>
            </div>
        }
    </>);
}

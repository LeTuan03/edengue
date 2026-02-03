import {IActionBtn} from "@ord-components/crud/OrdCrudPage";
import {checkPermissionUser} from "@ord-core/utils/auth.utils";
import {useStore} from "@ord-store/index";
import {useTranslation} from "react-i18next";
import AddNewEntity from "@ord-components/btn-action/AddNewEntity";
import {Space} from "antd";
import ExportExcelBtn from "@ord-components/btn-action/ExportExcelBtn";
import {useHotkeys} from "react-hotkeys-hook";
import {HotKeyScope} from "@ord-core/AppConst";
import {useRef} from "react";
import ImportExcelBtn from "@ord-components/btn-action/ImportExcelBtn";
import PrintBtn from "@ord-components/btn-action/PrintBtn";

export const TopAction = (prop: {
    topActions?: IActionBtn[],
    hotkeyScope?: string
}) => {
    const elementRef = useRef(null);
    const {t} = useTranslation('common');
    const {sessionStore} = useStore();
    const clickDefault = (it: IActionBtn) => {
        if (it.onClick) {
            it.onClick();
        }
    }
    const checkIfUnderModal = () => {
        let hasModalVisible = false;
        const modals = document.querySelectorAll(".ant-modal-wrap");
        if (modals.length > 0) {
            modals.forEach(modal => {
                const isVisible = getComputedStyle(modal).display !== "none" && getComputedStyle(modal).visibility !== "hidden";
                if (isVisible) {
                    hasModalVisible = true;
                }
            });
        }

        return hasModalVisible;
    }

    // useHotkeys('F2', (event) => {
    //     if (!checkIfUnderModal() && prop.topActions) {
    //         prop.topActions.forEach(it => {
    //             if (it.title === 'addNew') {
    //                 clickDefault(it);
    //             }
    //         });
    //     }
    //     event.preventDefault();
    //
    //
    // }, {scopes: [prop.hotkeyScope || HotKeyScope.crudPageBase], enableOnFormTags: true});
    return (
        <>
            <div className="flex items-center" ref={elementRef}>
                {
                    prop?.topActions &&
                    prop.topActions.filter(it => {
                        return checkPermissionUser(sessionStore.appSession, it?.permission);
                    }).map(it => {
                        if (it.title === 'addNew') {
                            return (<AddNewEntity onClick={() => clickDefault(it)} ></AddNewEntity>);
                        }
                        if (it.title === 'exportExcel') {
                            return (<ExportExcelBtn onClick={() => clickDefault(it)} disabled={it.disable}></ExportExcelBtn>);
                        }
                        if (it.title === 'importExcel') {
                            return (<ImportExcelBtn onClick={() => clickDefault(it)}></ImportExcelBtn>);
                        }
                        if (it.title === 'print') {
                            return (<PrintBtn onClick={() => clickDefault(it)} disabled={it.disable}></PrintBtn>);
                        }
                        return it?.content;
                    }).map((it, idx) => {
                        return <Space key={idx} className="ms-3">{it}</Space>
                    })
                }
            </div>
        </>
    );
}

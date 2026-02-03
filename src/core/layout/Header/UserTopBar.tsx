import React, { useState } from "react";
import { Dropdown, MenuProps, Space } from "antd";
import { InfoCircleOutlined, KeyOutlined, LogoutOutlined, QrcodeOutlined, FilePdfOutlined } from "@ant-design/icons";
import { useStore } from "@ord-store/index";
import { useTranslation } from "react-i18next";
import jwtUtils from "@ord-core/utils/jwt.utils";
import PasswordChangeModal from "./ChangePassword/ModalChangPassword";
import ModalUserInfo from "./ModalUserInfo/ModalUserInfo";
import { AuthorityApiResourceService } from "@api/my-shop/AuthorityApiResourceService";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import ModalQrCode from "./ModalQrCode/ModalQrCode";
import PdfViewerModal from "./PdfViewerModal";

const UserTopBar: React.FC = () => {
    const { sessionStore } = useStore();
    const { t } = useTranslation(["common"]);

    const [open, setOpen] = useState(false);
    const [openUserInfo, setOpenUserInfo] = useState(false);
    const [openQrCode, setOpenQrCode] = useState(false);


    const [openHelp, setOpenHelp] = useState(false);

    const showModal = () => setOpen(true);
    const closeModal = () => setOpen(false);

    const showModalUserInfo = () => setOpenUserInfo(true);
    const closeModalUserInfo = () => setOpenUserInfo(false);

    const showModalQrCode = () => setOpenQrCode(true);
    const closeModalQrCode = () => setOpenQrCode(false);

    const helpPdfSrc = "/manuals/HDSD _EDENGUE.pdf";

    const items: MenuProps['items'] = [
        {
            label: (<div >
                <span className="text-blue-500 font-bold">
                    {sessionStore.appSession.user?.name}
                </span>
            </div>),
            key: '0',
        },
        {
            label: (<span><InfoCircleOutlined className="me-1" /> {t('userInfo')}</span>),
            key: '1',
            onClick: async () => {
                showModalUserInfo()
            }
        },
        // {
        //     label: (<span><QrcodeOutlined className="me-1" /> {t('qrCode')}</span>),
        //     key: '2',
        //     onClick: async () => {
        //         showModalQrCode()
        //     }
        // },
        {
            type: 'divider',
        },
        {
            label: (<span><KeyOutlined className="me-1" /> {t('changePassword.change')}</span>),
            key: '3',
            onClick: async () => {
                showModal()
            }
        },
        {
            label: (<span><LogoutOutlined className="me-1" /> {t('logout')}</span>),
            key: '4',
            onClick: async () => {
                try {
                    await AuthorityApiResourceService.logout();
                } catch {

                }
                jwtUtils.signOut();
            },
        },
        // {
        //     label: (
        //         <span>
        //             <FilePdfOutlined className="me-1" /> {t("userManual") ?? "Hướng dẫn sử dụng"}
        //         </span>
        //     ),
        //     key: "5",
        //     onClick: () => setOpenHelp(true),
        // },
    ];

    return (
        <Space>
            <Dropdown menu={{ items }} placement="bottomRight">
                <Space className="cursor-pointer">
                    <IconlyLight type={'header-avatar.png'} width={32} className="mt-0" />
                    <span className="header-text">{sessionStore.appSession?.user?.name}</span>
                    <IconlyLight type={'Arrow - Down 2.png'} className="mt-0" />
                </Space>
            </Dropdown>
            <PasswordChangeModal isVisible={open} onClose={closeModal} />
            <ModalUserInfo isVisible={openUserInfo} onClose={closeModalUserInfo} />
            <ModalQrCode isVisible={openQrCode} onClose={closeModalQrCode} />


            <PdfViewerModal
                open={openHelp}
                onClose={() => setOpenHelp(false)}
                src={helpPdfSrc}
                title={t("userManual") ?? "Hướng dẫn sử dụng"}
            />
        </Space>
    );
};

export default UserTopBar;

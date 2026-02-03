import {Button, Dropdown, MenuProps} from "antd";
import {CaretRightOutlined} from "@ant-design/icons";
import {IconlyLight} from "@ord-components/icon/IconlyLight";
import ModalComment from "./ModalComment/ModalComment";
import {useState} from "react";

export const HeaderSupport = () => {
    const [openModal, setOpenModal] = useState(false);
    const _supports = [
            {
                title: 'Liên hệ chăm sóc khác hàng',
                content: 'SDT: 0123.456.789'
            },
            {
                title: 'Hỗ trợ từ xa',
                content: 'Tải xuống phần mền ultraview',
                onClick: () => {
                    window.open("https://www.ultraviewer.net/vi/download.html", "_blank");
                }
            },
            {
                title: 'Tài liệu',
                content: 'Hướng dẫn sử dụng hệ thống.'
            },
            {
                title: 'Tài liệu',
                content: 'Tài liệu hướng dẫn nghiệp vụ bán hàng.'
            },
            {
                title: 'Góp ý',
                content: 'Gửi ý kiến đóng góp.',
                onClick: () => {
                    setOpenModal(true);
                }
            },
        ]
    ;
    const supportItems: MenuProps['items'] = _supports.map((it, idx) => {
        return {
            label: (<div className="flex">
                <div className="flex flex-col w-[200px]">
                    <h5 className="font-semibold"><CaretRightOutlined/> {it.title}</h5>
                    <div className="mt-0 whitespace-normal">{it.content}</div>
                </div>
            </div>),
            key: idx,
            onClick: () => {
                if (it.onClick) {
                    it.onClick();
                }
            },
        }
    });
    const closeModal = () => {
        setOpenModal(false);
    };
    return (<>
        <Dropdown menu={{items: supportItems}} placement='bottomRight'>
            <Button className={'btn-other border-0'} icon={<IconlyLight type={'Support.svg'}/>}></Button>
        </Dropdown>
        <ModalComment isVisible={openModal} onClose={closeModal}></ModalComment>
    </>);
}

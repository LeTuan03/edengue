import React, { useEffect, useState } from 'react';
import { Layout, Menu, theme } from 'antd';
import { Outlet, useLocation } from 'react-router-dom';
import './AppTopMenuLayout.css';
import MenuUtils from "@ord-core/layout/menu.utils";
import { useStore } from "@ord-store/index";
import HeaderRight from "@ord-core/layout/Header/HeaderRight";
import { EnumUserSettingDtoThem } from "@api/my-shop/index.defs";
import { AntDesignConfig } from "@ord-core/theme/ant-design.config.token";
import type { MenuTheme } from "antd/es/menu/MenuContext";

const { Header, Content, Footer } = Layout;
const AppTopMenuLayout = () => {
    const { sessionStore } = useStore();
    const location = useLocation();
    const selectedKeys = [location.pathname];
    const [menuItems, setMenuItems] = useState([]);
    const {
        token: { borderRadiusLG },
    } = theme.useToken();

    const [menuTheme, setMenuTheme] = useState<MenuTheme>("light");

    useEffect(() => {
        setMenuItems(MenuUtils.getMenuItems(sessionStore.appSession));

        if (sessionStore.appSession.theme === EnumUserSettingDtoThem.LIGHT) {
            setMenuTheme('light');
        } else if (sessionStore.appSession.theme === EnumUserSettingDtoThem.DARK) {
            setMenuTheme('dark');
        }
    }, [sessionStore, location]);

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{
                position: 'fixed',
                width: '100%',
                top: 0,
                zIndex: 1000, // Đảm bảo header nằm trên các phần tử khác
                background: menuTheme === 'dark' ? '#001529' : '#fff',
                boxShadow: menuTheme === 'dark' ? '0 2px 8px rgba(255, 255, 255, 0.05)' : '0 2px 8px rgba(0, 0, 0, 0.1)',
                padding: 0,
                display: 'flex',
                height: '64px',
                justifyContent: 'space-between'
            }}>
                <div className="header-logo">
                    <img src="/images/logo/e-dengue-logo.jpg" alt="logo" />
                </div>
                <Menu
                    theme={menuTheme}
                    mode="horizontal"
                    items={menuItems}
                    selectedKeys={selectedKeys}
                    style={{
                        flex: 1,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        maxWidth: 'calc(100vw - 400px)'
                    }}
                >
                </Menu>
                <HeaderRight />
            </Header>
            <Layout>
                <Content
                    style={{
                        margin: '0px',
                        marginTop: '72px',
                        padding: 15,
                        minHeight: 280,
                        background: menuTheme === 'dark' ? '#141414' : 'transparent', // đổi màu theo theme
                        color: menuTheme === 'dark' ? '#fff' : '#000', // thêm màu chữ nếu cần
                        borderRadius: borderRadiusLG,
                    }}
                >
                    <Outlet />
                </Content>
                {/*<Footer style={{textAlign: 'center'}}>Orenda</Footer>*/}
            </Layout>
        </Layout>
    );
};

export default AppTopMenuLayout;

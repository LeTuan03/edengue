import './AppSidebarLayout.scss';
import React, { useEffect, useState } from 'react';
import { Button, Layout, Menu, theme } from 'antd';
import { useStore } from "@ord-store/index";
import MenuUtils from "@ord-core/layout/menu.utils";
import HeaderRight from "@ord-core/layout/Header/HeaderRight";
import { BrowserView, MobileView } from 'react-device-detect';
import MobileLayout from "@ord-core/layout/MobileLayout";
import HeaderOperations from './Header/HeaderOperations';
import AppCommonEntityFormModal from "@ord-components/crud/AppCommonEntityFormModal";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";

const { Header, Sider, Content, Footer } = Layout;
const AppSidebarLayout: React.FC = () => {
    const location = useLocation();
    const selectedKeys = [location.pathname];
    const [collapsed, setCollapsed] = useState(window.innerWidth <= 920);
    const [menuItems, setMenuItems] = useState([]);
    const [defaultOpenKeys, setDefaultOpenKeys] = useState<string[]>();
    const [canHoverSlider, setCanHoverSlider] = useState(false);
    const navigate = useNavigate();

    const {
        token: { borderRadiusLG },
    } = theme.useToken();

    const { sessionStore } = useStore();

    useEffect(() => {
        setMenuItems(MenuUtils.getMenuItems(sessionStore.appSession));
    }, [sessionStore]);
    useEffect(() => {
        setDefaultOpenKeys(MenuUtils.getOpenKeys(selectedKeys));
    }, [location.pathname]);

    const changeCollapse = (val: boolean) => {
        if (canHoverSlider)
            setCollapsed(val);
    }

    const toggleMenuClicked = () => {
        setCollapsed(!collapsed);
        setCanHoverSlider(!collapsed);
    }
    const [width, setWidth] = useState(window.innerWidth > 1400 ? 250 : 190);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1400) {
                setWidth(250);
            } else {
                setWidth(200);
            }
            if (window.innerWidth <= 920) {
                setCollapsed(true);
            }
        };

        // Lắng nghe sự kiện resize
        window.addEventListener('resize', handleResize);

        // Cleanup sự kiện khi component bị unmount
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    return (
        <>
            <BrowserView>
                <Layout style={{ minHeight: '100vh' }}>
                    <Sider trigger={null} collapsible collapsed={collapsed}
                        width={width}
                        onMouseOver={() => changeCollapse(false)} onMouseLeave={() => changeCollapse(true)}>
                        <div className="logo-vertical">
                            <Link to={'/dashboard'}>
                                {collapsed ? <img id="logo-img"
                                    className="w-[40px] mt-[14px]"
                                    onClick={() => navigate("/")}
                                    src="/images/logo/e-dengue.ico"
                                    alt="Logo" /> :
                                    <img id="logo-img" className="ps-[0px] w-[180px]" src="/images/logo/e-dengue-logo.jpg"
                                        alt="Logo" />}
                            </Link>
                        </div>
                        {
                            defaultOpenKeys && <Menu
                                inlineIndent={16}
                                mode="inline"
                                className={'ord-sidebar-menu'}
                                items={menuItems}
                                selectedKeys={selectedKeys}
                                defaultOpenKeys={defaultOpenKeys}
                            />
                        }

                    </Sider>
                    <Layout>
                        <Header style={{
                            background: '#100C2A',
                            color: '#505050',
                            padding: 0,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            height: 80
                        }}>
                            <Button
                                type="text"
                                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                                onClick={() => toggleMenuClicked()}
                                style={{
                                    marginLeft: '-10px',
                                    marginRight: '10px',
                                    fontSize: '16px',

                                    color: '#ffffff'
                                }}
                            />
                            <HeaderOperations />
                            <HeaderRight />
                        </Header>
                        <Content
                            style={{
                                margin: '0px 0px',
                                padding: '8px 12px',
                                minHeight: 280,
                                background: '#f1f1f1',
                                borderRadius: borderRadiusLG,
                            }}
                        >
                            <Outlet />
                        </Content>
                        {/* <Footer style={{ textAlign: 'center', padding: '6px' }}>
                            <b className={'text-primary'}>Copyright © 2024 VIETTEL. All rights reserved</b>
                        </Footer> */}
                    </Layout>
                </Layout>
                <AppCommonEntityFormModal />
            </BrowserView>
            <MobileView>
                <MobileLayout>
                    <Outlet />
                </MobileLayout>
            </MobileView>
        </>
    );
};

export default AppSidebarLayout;

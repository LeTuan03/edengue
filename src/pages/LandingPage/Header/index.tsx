import { useEffect, useMemo, useState } from "react";
import { Layout, Menu, Input, Button, Drawer, Space } from "antd";
import { Link, useLocation } from "react-router-dom";
import "./HeaderStyles.scss";
import { ArrowRightOutlined, MenuOutlined } from "@ant-design/icons";
import SwitchLangue from "@ord-core/layout/Header/SwitchLangue";
import { useTranslation } from "react-i18next";
import { PostCategoryDto } from "@api/my-shop/index.defs";
import { PostCategoryApiResourceService } from "@api/my-shop/PostCategoryApiResourceService";
import { useNavigate } from "react-router";

const { Header } = Layout;
const { Search } = Input;

const AppHeader = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { t } = useTranslation('landing-page');
    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };
    const [postCategories, setPostCategories] = useState<PostCategoryDto[]>([]);
    const { pathname } = useLocation();

    const selectedKey = useMemo(() => {
        if (pathname === "/" || pathname.startsWith("/landing-page")) return "home";
        if (pathname.startsWith("/category/")) return pathname.split("/")[2] || "home";
        if (pathname.startsWith("/danh-gia-nguy-co")) return "risk";
        if (pathname.startsWith("/project-infomation")) return "projects";
        return ""; // nothing selected
    }, [pathname]);

    const navigate = useNavigate();

    useEffect(() => {
        PostCategoryApiResourceService.getPaged({
            body: {
                skipCount: 0,
                maxResultCount: 100,
            }
        }).then((res) => {
            setPostCategories(res.items || []);
        });
    }, []);


    return (
        <Header className="app-header" style={{ background: "#002a52", padding: 0 }}>
            <div className="top-bar">
                <div className="container mx-auto flex justify-between items-center px-4">

                    <div className="flex items-center gap-4 left">


                        <Drawer
                            title="Menu"
                            placement="left"
                            onClose={toggleMobileMenu}
                            open={mobileMenuOpen}
                        >
                            <Menu mode="vertical" onClick={toggleMobileMenu}>
                                <Menu.Item key="home">
                                    <Link to="/landing-page">{t('footerMainPage')}</Link>
                                </Menu.Item>
                                <Menu.Item key="info">
                                    <Link to="/category/infomation">{t('footerCaseInfo')}</Link>
                                </Menu.Item>
                                <Menu.Item key="guide">
                                    <Link to="/category/guild">{t('footerGuild')}</Link>
                                </Menu.Item>
                                <Menu.Item key="risk">
                                    <Link to="/danh-gia-nguy-co">{t('assessRisk')}</Link>
                                </Menu.Item>
                                <Menu.Item key="projects">
                                    <Link to="/project-infomation/current-project">{t('footerProjectInfo')}</Link>
                                </Menu.Item>
                                <Menu.Item key="login">
                                    <a onClick={() => window.location.href = "/auth/login"}>{t('headerLogin')}</a>
                                </Menu.Item>
                                <Menu.Item key="edengue.com"><Link to="https://info.edengue.com/vn/?page_id=252">{t('headerLinkPage')}</Link></Menu.Item>
                            </Menu>
                        </Drawer>
                        <div className="flex gap-2 text-white font-bold">
                            {t('headerTitle')}
                        </div>
                    </div>

                    <div className="flex items-center gap-4 right">
                        <div className="lang-chip lang-chip--compact">
                            <SwitchLangue />
                        </div>
                    </div>
                </div>
            </div>

            <div className="header-wrapper">
                <div className="container">
                    <Link to="/landing-page" className="flex logo" style={{ flexShrink: 0 }}>
                        <img src="/images/logo/e-dengue-logo.jpg" alt="E-DENGUE" className='py-2' />
                    </Link>
                    <div className="main-menu">
                        <div
                            className="main-menu__trigger"
                            onClick={toggleMobileMenu}
                            role="button"
                            aria-label="Open menu"
                        >
                            <MenuOutlined className="toggle-icon" />
                        </div>
                        <Menu mode="horizontal" className="main-menu__desktop" selectedKeys={[selectedKey]} style={{ maxWidth: 1290, background: "transparent", flex: 1 }}>
                            <Menu.Item key="home">
                                <Link to="/landing-page">{t("footerMainPage")}</Link>
                            </Menu.Item>

                            {postCategories.map((cat) => (
                                <Menu.Item key={cat.slug}>
                                    <Link to={`/category/${cat.slug}`}>{t(`${cat.slug}`)}</Link>
                                </Menu.Item>
                            ))}

                            <Menu.Item key="risk">
                                <Link to="/danh-gia-nguy-co">{t("assessRisk")}</Link>
                            </Menu.Item>

                            <Menu.Item key="projects">
                                <Link to="/project-infomation/current-project">{t("footerProjectInfo")}</Link>
                            </Menu.Item>

                            <Menu.Item key="spacer" style={{ marginLeft: "auto" }} />
                            {/* <Menu.Item key="edengue.com" className="menu-linkpage">
                                <a
                                    href="https://info.edengue.com/vn/?page_id=252"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="linkpage-anchor"
                                >
                                    <Button type="primary" className="linkpage-btn">
                                        {t("headerLinkPage")}
                                    </Button>
                                </a>
                            </Menu.Item> */}

                            <Menu.Item key="login">
                                <Button type="primary" onClick={() => navigate("/auth/login")}
                                    icon={<ArrowRightOutlined />}
                                    iconPosition="end">
                                    {t('headerLogin')}
                                </Button>
                            </Menu.Item>

                        </Menu>
                    </div>
                </div>
            </div>

        </Header>
    );
};

export default AppHeader;

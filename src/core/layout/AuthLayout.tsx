import { Card, Col, Row } from 'antd';
import { Outlet, useNavigate } from "react-router-dom";
import './AuthLayout.scss';
import { useEffect, useState } from 'react';
import { useStore } from "@ord-store/index";
import DocumentTitle from "react-document-title";

const AuthLayout = () => {
    const { sessionStore } = useStore();
    const [isLoading, setIsLoading] = useState(true);
    let navigate = useNavigate();
    useEffect(() => {
        if (sessionStore.isLogined) {
            navigate('/');
        } else {
            setIsLoading(false);
        }
    }, [sessionStore.isLogined]);
    const content = <DocumentTitle title={'E-Dengue - Đăng nhập'}>
        <div className="auth-layout-wrapper">
            <div className="video-background">
                <video autoPlay loop muted playsInline className="video-content">
                    <source src="/videos/login-video-bg.mp4" type="video/mp4" />
                </video>
                <div className="video-overlay"></div>
            </div>

            <div className="auth-content">
                <div className="auth-card-wrapper">
                    <div className="auth-branding max-md:hidden">
                        <div className="branding-glass">
                            <h1 className="branding-title">
                                PHẦN MỀM CUNG CẤP THÔNG TIN<br />
                                 VÀ CẢNH BÁO DỊCH SỐT XUẤT HUYẾT <span className="highlight">E-DENGUE</span>
                            </h1>
                            {/* <div className="branding-divider"></div> */}
                            {/* <p className="branding-subtitle">Hệ thống giám sát dịch bệnh thông minh</p> */}
                        </div>
                    </div>

                    <div className="auth-form-container">
                        <div className="form-glass">
                            <Outlet context={{ sessionStore }} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </DocumentTitle>;

    return (
        <>
            {
                isLoading === true ? <></> : content
            }
        </>

    )
}

export default AuthLayout;

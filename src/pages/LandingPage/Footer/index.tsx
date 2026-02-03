import { Layout, Row, Col, BackTop } from 'antd';
import './FooterStyles.scss';
import { UpOutlined } from "@ant-design/icons";
import { useTranslation } from 'react-i18next';

const { Footer } = Layout;
const AppFooter = () => {
  const { t } = useTranslation('landing-page');
  return (
    <Footer className="app-footer">
      <div className="footer-inner container-ft">
        <Row gutter={[32, 24]} align="top" justify="space-between">

          <Col xs={24} md={12}>
            <div className="brand">
              <img src="/images/logo/e-dengue-logo.jpg" alt="Logo" className="brand-logo" />
              <h3 className="brand-title">
                Trang Thông Tin Báo Cáo Sốt Xuất Huyết EDENGUE
              </h3>
            </div>
            <p className="footer-desc">{t('footerMessage')}</p>
          </Col>
          <Col xs={12} md={4}>
            <h3 className="footer-title">{t('footerInfo')}</h3>

            <ul className="footer-links">
              <li><a href="/landing-page">{t('footerMainPage')}</a></li>
              <li><a href="/project-infomation/current-project">{t('footerProjectInfo')}</a></li>
              <li><a href="/category/guild">{t('footerGuild')}</a></li>
              <li><a href="/category/infomation">{t('footerCaseInfo')}</a></li>
              <li><a href="#">{t('footerSecurity')}</a></li>
            </ul>
          </Col>
          <Col xs={12} md={4}>
            <h3 className="footer-title">{t('footerProject')}</h3>

            <h4 className="footer-subtitle">{t('footerEDengue')}</h4>
            <p className="footer-host">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M1.667 18.333H18.334" stroke="#94A3B8" strokeLinecap="round" />
                <path d="M14.167 1.667H5.833C3.333 1.667 2.5 3.158 2.5 5v13.333H17.5V5c0-1.842-.833-3.333-3.333-3.333Z" stroke="#94A3B8" />
                <path d="M11.716 12.5H8.275c-.425 0-.783.35-.783.783v5.05h5v-5.05c.008-.433-.342-.783-.776-.783Z" stroke="#94A3B8" />
                <path d="M10 5v4.167M7.917 7.083h4.167" stroke="#94A3B8" strokeWidth="1.5" />
              </svg>
              {t('footerHost')}: <strong></strong>
            </p>
          </Col>


          <Col xs={12} md={4}>
            <h3 className="footer-title">{t('footerLink')}</h3>

            <ul className="footer-links">
              <li><a href="#">{t('footerPartner')}</a></li>
            </ul>
          </Col>
        </Row>
      </div>

      {/* Dòng copyright */}
      <div className="copyright">
        <div className="container">
          <div className="text">
            <ul>
              <li><a href="#1">Privacy Policy & Terms</a></li>
              <li><a href="#1">Site Credits</a></li>
            </ul>
          </div>
          <div className="text">© 2025 All Rights Reserved</div>
        </div>
      </div>

      {/* BackTop */}
      <BackTop>
        <div className="backtop-btn"><UpOutlined /></div>
      </BackTop>
    </Footer>
  );
};

export default AppFooter;

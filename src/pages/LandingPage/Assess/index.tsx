import './Assess.scss';
import {Breadcrumb} from "antd";
import RiskAssessmentForm from "./RiskAssessmentForm";
import backgroundImage from '../../../../public/images/bg1.png';
import {useTranslation} from "react-i18next";

function DefaultLayout() {
    const {t} = useTranslation('landing-page');
    return (
        <>
            <div className="bg-breadcrumb" style={{background: `url(${backgroundImage}) no-repeat`}}>
                <div className="container">
                    <Breadcrumb style={{marginBottom: "16px"}}>
                        <Breadcrumb.Item>{t('assessHome')}</Breadcrumb.Item>
                        <Breadcrumb.Item>{t('assessRisk')}</Breadcrumb.Item>
                    </Breadcrumb>
                </div>
            </div>

            <div className="container">
                <div className="risk-assessment-form">
                    <RiskAssessmentForm/>
                </div>
            </div>
        </>
    )
}

export default DefaultLayout;

import React from "react";
import {Card, Row, Col} from "antd";
import "antd/dist/reset.css";
import {CommuneForecast, DistrictForecast, Prediction} from "@api/my-shop/index.defs";
import dayjs from "dayjs";
import Utils from "@ord-core/utils/utils";
import { useTranslation } from "react-i18next";

interface DistrictForecastCardProps {
    communes: CommuneForecast[];
}

const DistrictForecastCard: React.FC<DistrictForecastCardProps> = ({communes}) => {
    const {t} = useTranslation('forecast-information');
    return (
        <Row gutter={[8, 8]}>
            {communes?.map((commune: CommuneForecast, index: number) => {
                // @ts-ignore
                const prediction = commune.data?.slice().reverse().find((item: Prediction) => item?.pred_case_mean > 0);
                let classColor = "";

                const risk_level = Utils.getRiskLevel(prediction);
                switch (risk_level) {
                    case  "High":
                        classColor = "bg-red";
                        break ;
                    case  "Moderate":
                        classColor = "bg-orange";
                        break ;
                    case  "Low":
                        classColor = "bg-green";
                        break ;
                }

                return (
                    <Col span={24} key={index}>
                        <Card bordered={true}>
                            <h3 className={classColor} style={{color: "#fff"}}>{commune.name}</h3>
                            <div className={"cnt " }>
                                <p>{t('pred_date')}: <span>{prediction?.pred_date ? dayjs(prediction?.pred_date).format("DD/MM/YYYY") : ''}</span>
                                </p>
                                <p>{t('pred_case_95lb')}: <span>{prediction?.pred_case_95lb || ''} - {prediction?.pred_case_95ub || ''}</span>
                                </p>
                                <p>{t('high_risk_prob')}: <span>{prediction?.high_risk_prob || ''}</span></p>
                                <p>{t('risk_abs')}: <span>{prediction?.risk_abs || ''}</span></p>
                            </div>
                        </Card>
                    </Col>
                );
            })}
        </Row>
    );
};

export default DistrictForecastCard;

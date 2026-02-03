import React, {useEffect, useState} from "react";
import {Row, Col, Card} from "antd";
import {EpidemicDashboardChartData, TypeFilterDashboardEnum} from "@api/my-shop/index.defs";
import {DashboardApiResourceService} from "@api/my-shop/DashboardApiResourceService";
import NumberUtil from "@ord-core/utils/number.util";
import useUserValidation from "@ord-core/config/useUserValidation";
import {useStore} from "@ord-store/index";
import {useTranslation} from "react-i18next";

interface EpidemicByRegionCardProps {
    typeFilter?: TypeFilterDashboardEnum;
    month?: number;
    week?: number;
    provinceId?: string;
    // districtId?: string;
    communeId?: string;
}

const EpidemicByRegionCard: React.FC<EpidemicByRegionCardProps> = (props) => {
    const [dataMap, setDataMap] = useState<EpidemicDashboardChartData[]>([]);
    const {t} = useTranslation('chart');
    const {sessionStore} = useStore();

    useEffect(() => {
        getData();
    }, []);

    useEffect(() => {
        getData();
    }, [props.provinceId, props.communeId, props.districtId, props.typeFilter, props.month, props.week]);

    const getData = () => {
        const isValidUser = useUserValidation(props.provinceId, sessionStore?.appSession?.user);
        if (!isValidUser) {
            return;
        }

        const req = {
            body: {
                provinceId: props.provinceId,
                // districtId: props.districtId,
                communeId: props.communeId,
                typeFilter: props.typeFilter,
                month: props.month,
                week: props.week
            }
        };

        DashboardApiResourceService.aggregateEpidemicByRegion(req)
            .then((result: EpidemicDashboardChartData[]) => {
                setDataMap(result);
            });
    }

    return (
        <>
            {dataMap?.length > 0 &&
                <div className={"border district-card"}>
                    <div className={"scrollbar"}>
                        <Row>
                            {dataMap.map((district, index) => (
                                <Col span={24} key={index}
                                     className={(district.outbreakDetection || 0) > 0 ? "red" : "green"}>
                                    <Card bordered={true}>
                                        <h3>{district.addressName}</h3>
                                        <div className="cnt">
                                            <p>{t('dashboardEpidemicByRegionCase')}: <span>{NumberUtil.formatNumber(district.totalCases || 0)} / {NumberUtil.formatNumber(district.totalCasesUnder15 || 0)}</span>
                                            </p>
                                            <p>{t('dashboardEpidemicByRegionCritical')}: <span>{NumberUtil.formatNumber(district.severeCases ?? 0)}/{NumberUtil.formatNumber(district.deaths || 0)}</span>
                                            </p>
                                            <p>{t('dashboardEpidemicByRegionSum')}: <span>{NumberUtil.formatNumber(district.cumulativeCases || 0)} / {NumberUtil.formatNumber(district.referenceCumulativeCases || 0)}</span>
                                            </p>
                                            <p>{t('dashboardEpidemicByRegionOutbreak')}: <span>{NumberUtil.formatNumber(district.outbreakHandle ?? 0)} / {NumberUtil.formatNumber(district.outbreakDetection ?? 0)}</span>
                                            </p>
                                        </div>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>
                </div>
            }
        </>
    );
};

export default EpidemicByRegionCard;

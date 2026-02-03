import React from "react";
import { Card, Row, Col } from "antd";
import { ProjectInformationChildDto } from "@api/my-shop/index.defs";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import "./Section.scss";
interface ProjectInfoSectionProps {
    articles: ProjectInformationChildDto[];
}

const ProjectInfoSection = ({ articles = [] }: ProjectInfoSectionProps) => {
    const { t } = useTranslation("landing-page");
    if (!articles?.length) return null;

    const items = articles.slice(0, 4);
    const to = (slug?: string) => `/project-infomation/${slug ?? ""}`;
    const imgOf = (a: ProjectInformationChildDto) =>
        a?.image || "/images/placeholder-4x3.png";

    return (
        <section className="project-info">
            <div className="project-info__head">
                <h2 className="project-info__title">{t("footerProjectInfo")}</h2>
                <Link className="project-info__more" to="/project-infomation/current-project">
                    {t("homeViewAll")} <span>›</span>
                </Link>
            </div>

            <Row gutter={[16, 16]}>
                {items.map((a, i) => (
                    <Col xs={24} sm={12} md={12} lg={6} key={i}>
                        <Card
                            bordered={false}
                            className="project-card"
                            bodyStyle={{ padding: 0 }}
                            cover={
                                <Link to={to(a.slug)} className="project-card__cover">
                                    
                                    <img loading="lazy" src={imgOf(a)} alt={a?.name} />
                                </Link>
                            }
                        >
                            <h3 className="project-card__title">
                                <Link to={to(a.slug)}>{a?.name}</Link>
                            </h3>
                        </Card>
                    </Col>
                ))}
            </Row>
        </section>
    );
};

export default ProjectInfoSection;

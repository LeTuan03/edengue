import './Project.scss';
import {Breadcrumb, Col, Form, Row} from "antd";
import React, {useEffect, useState} from "react";
import {ProjectInformationApiResourceService} from "@api/my-shop/ProjectInformationApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import {ProjectInformationChildDto, ProjectInformationDto} from "@api/my-shop/index.defs";
import {useParams} from "react-router-dom";
import RelatedPostProject from "./RelatedPostProject";
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";
import {useTranslation} from "react-i18next";
import Utils from "@ord-core/utils/utils";

export const Project = () => {
    const [project, setProject] = useState<ProjectInformationDto>();
    const [lstRelated, setLstRelated] = useState<ProjectInformationChildDto[]>([]);
    const {slug} = useParams();
    const {t} = useTranslation('landing-page');

    useEffect(() => {
        const fetch = async () => {
            try {
                const result = await ProjectInformationApiResourceService.getBySlug({
                    slug: slug || "current-project"
                });
                if (result.isSuccessful) {
                    setProject(result.data?.main)
                    const lstNew = result.data?.lstRelated?.map((x: ProjectInformationChildDto) => {
                        return {
                            ...x,
                            image: GetFileUrl(x.imageUrl || '')
                        }
                    })
                    setLstRelated(lstNew || []);
                } else {
                    uiUtils.showError(result.errorTranslate)
                }
            } catch (error) {
                uiUtils.showError(t('errorDefaultMessage'))
            }
        };
        fetch().then(); // Gọi hàm async
    }, [slug]);

    return (
        <>
            <div className="container">
                <Breadcrumb style={{marginBottom: "16px"}}>
                    <Breadcrumb.Item>{t('assessHome')}</Breadcrumb.Item>
                    <Breadcrumb.Item>{t('footerProjectInfo')}</Breadcrumb.Item>
                </Breadcrumb>
            </div>

            <div className="container">
                <div className="project-details">
                    <div className="box-1">
                        {project &&
                            <Row gutter={16}>
                                <Col flex="200px" className="flex-shrink-0">
                                    <img src={GetFileUrl(project.imageUrl || "")} alt={project.name || ""}/>
                                </Col>
                                <Col flex="1">
                                    <h2 className={"project-name"}>{project.name}</h2>
                                    <p className={"flex"}>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                             xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.66675 1.66669V4.16669" stroke="#BDBDBD" stroke-width="1.5"
                                                  stroke-miterlimit="10" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                            <path d="M13.3333 1.66669V4.16669" stroke="#BDBDBD" stroke-width="1.5"
                                                  stroke-miterlimit="10" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                            <path d="M2.91675 7.57501H17.0834" stroke="#BDBDBD" stroke-width="1.5"
                                                  stroke-miterlimit="10" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                            <path
                                                d="M17.5 7.08335V14.1667C17.5 16.6667 16.25 18.3334 13.3333 18.3334H6.66667C3.75 18.3334 2.5 16.6667 2.5 14.1667V7.08335C2.5 4.58335 3.75 2.91669 6.66667 2.91669H13.3333C16.25 2.91669 17.5 4.58335 17.5 7.08335Z"
                                                stroke="#BDBDBD" stroke-width="1.5" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M13.0788 11.4167H13.0863" stroke="#BDBDBD" stroke-width="2"
                                                  stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M13.0788 13.9167H13.0863" stroke="#BDBDBD" stroke-width="2"
                                                  stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M9.99632 11.4167H10.0038" stroke="#BDBDBD" stroke-width="2"
                                                  stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M9.99632 13.9167H10.0038" stroke="#BDBDBD" stroke-width="2"
                                                  stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M6.91185 11.4167H6.91933" stroke="#BDBDBD" stroke-width="2"
                                                  stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M6.91185 13.9167H6.91933" stroke="#BDBDBD" stroke-width="2"
                                                  stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        <span className={"pl-1"}>
                                            {t('projectTime')}:{" "}
                                            {new Date(project.startDate || "").toLocaleDateString("vi-VN")} -{" "}
                                            {new Date(project.endDate || "").toLocaleDateString("vi-VN")}
                                        </span>
                                    </p>
                                    <p className={"flex"}>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none"
                                             xmlns="http://www.w3.org/2000/svg">
                                            <path d="M1.66675 18.3333H18.3334" stroke="#BDBDBD" stroke-width="1.5"
                                                  stroke-miterlimit="10" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                            <path
                                                d="M14.1667 1.66669H5.83333C3.33333 1.66669 2.5 3.15835 2.5 5.00002V18.3334H17.5V5.00002C17.5 3.15835 16.6667 1.66669 14.1667 1.66669Z"
                                                stroke="#BDBDBD" stroke-width="1.5" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round"/>
                                            <path
                                                d="M11.7167 12.5H8.27502C7.85002 12.5 7.4917 12.85 7.4917 13.2833V18.3333H12.4917V13.2833C12.5 12.85 12.15 12.5 11.7167 12.5Z"
                                                stroke="#BDBDBD" stroke-width="1.5" stroke-miterlimit="10"
                                                stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M10 5V9.16667" stroke="#BDBDBD" stroke-width="1.5"
                                                  stroke-miterlimit="10" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                            <path d="M7.91675 7.08331H12.0834" stroke="#BDBDBD" stroke-width="1.5"
                                                  stroke-miterlimit="10" stroke-linecap="round"
                                                  stroke-linejoin="round"/>
                                        </svg>
                                        <span className={"pl-1"}> {t('projectHost')}: {project.organization}</span>
                                    </p>
                                </Col>
                            </Row>
                        }
                    </div>
                    <div dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml(project?.content || "")}}></div>
                </div>
            </div>

            <div className="related-post">
                <div className="container">
                    <RelatedPostProject articles={lstRelated} pageSize={3} ignoreId={project?.id ?? ""}/>
                </div>
            </div>
        </>
    )
}

export default Project;

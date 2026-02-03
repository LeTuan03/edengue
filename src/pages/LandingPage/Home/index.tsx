import React, { useEffect, useMemo, useState } from "react";
import { Row, Col } from "antd";
import HeroSection from "./HeroSection";
import { RelatedLinks } from "./RelatedLinks";
import FormHome from "./FormHome";
import './HomeStyles.scss';
import { PostApiResourceService } from "@api/my-shop/PostApiResourceService";
import { CategoryPostGroupDto, PostBySlugChildDto, ProjectInformationChildDto } from "@api/my-shop/index.defs";
import uiUtils from "@ord-core/utils/ui.utils";
import { GetFileUrl } from "@ord-core/service-proxies/axios.base";
import { useTranslation } from "react-i18next";
import DiseaseInfoSection from "@pages/LandingPage/Home/DiseaseInfoSection";
import ProjectInfoSection from "@pages/LandingPage/Home/ProjectInfoSection";
import GuidelineSection from "@pages/LandingPage/Home/GuidelineSection";
import RelatedNews from "./RelatedNews";
export const Home = () => {
    const { t } = useTranslation('landing-page');

    const [lstPosts, setLstPosts] = useState<PostBySlugChildDto[]>([]);
    const [postsBySlug, setPostsBySlug] = useState<Record<string, CategoryPostGroupDto>>({});
    const [categoryMetaList, setCategoryMetaList] = useState<{ slug: string; name: string }[]>([]);
    const [listProject, setListProject] = useState<ProjectInformationChildDto[]>([]);
    const [information, setInformation] = useState<CategoryPostGroupDto>();

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const result = await PostApiResourceService.getPostsLandingPage();
                if (result.isSuccessful) {
                    const lstNew = (result.data?.lstNew || []).map(x => ({
                        ...x,
                        image: GetFileUrl(x.imageUrl || '')
                    }));
                    setLstPosts(lstNew);

                    const dynamicList = result.data?.dynamicCategories || [];
                    const mappedBySlug: Record<string, CategoryPostGroupDto> = {};
                    const metaList: { slug: string; name: string }[] = [];

                    let index = 0;
                    dynamicList.forEach(group => {
                        const slug = group.categorySlug;
                        const name = group.categoryName || slug;
                        if (!slug || !name) return;

                        group.posts = (group.posts || []).map(x => ({
                            ...x,
                            image: GetFileUrl(x.imageUrl || '')
                        }));

                        if (index === 0) setInformation(group);
                        else {
                            mappedBySlug[slug] = group;
                            metaList.push({ slug, name });
                        }
                        index++;
                    });

                    const listProject = (result.data?.listProject || []).map(x => ({
                        ...x,
                        image: GetFileUrl(x.imageUrl || '')
                    }));

                    setPostsBySlug(mappedBySlug);
                    setCategoryMetaList(metaList);
                    setListProject(listProject);
                } else {
                    uiUtils.showError(result.errorTranslate);
                }
            } catch {
                uiUtils.showError(t('errorDefaultMessage'));
            }
        };
        fetchCategories();
    }, []);

    const postsSorted = useMemo(() => {
        return [...lstPosts].sort((a, b) => {
            const ta = a?.publishedDateTime ? new Date(a.publishedDateTime as any).getTime() : 0;
            const tb = b?.publishedDateTime ? new Date(b.publishedDateTime as any).getTime() : 0;
            return tb - ta;
        });
    }, [lstPosts]);

    return (
        <>
            <div className="container home-stack home-projects">
                <HeroSection articles={postsSorted} />

                <div className="home-container">
                    <Row gutter={24}>
                        <ProjectInfoSection articles={listProject} />
                    </Row>
                </div>

                <DiseaseInfoSection articles={information || {}} />

                {categoryMetaList.map((cat) => (
                    <GuidelineSection
                        key={cat.slug}                       
                        articles={postsBySlug[cat.slug] || []}
                    />
                ))}
            </div>

            <div className="home-bottom-space">
                <FormHome />
            </div>
        </>
    );

};

export default Home;

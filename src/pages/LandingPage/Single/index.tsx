import {useParams, Link, useSearchParams} from "react-router-dom";
import {Breadcrumb, Col, Row, Empty} from "antd";
import React, {useEffect, useMemo, useState} from "react";
import "./Single.scss";
import RelatedPost from "./RelatedPost";
import Sidebar from "./Sidebar";
import {PostApiResourceService} from "@api/my-shop/PostApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import {PostDto, PostBySlugChildDto} from "@api/my-shop/index.defs";
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";
import {useTranslation} from "react-i18next";
import Utils from "@ord-core/utils/utils";

export const SinglePost = () => {
    const {slug} = useParams();
    const [searchParams] = useSearchParams();
    const catParamRaw = searchParams.get("cat") || undefined;
    // Chuẩn hoá catParam (trim + lowercase) để tránh lệch
    const catParam = catParamRaw?.trim().toLowerCase();

    const [post, setPost] = useState<Partial<PostDto>>({});
    const [lstByCategory, setLstByCategory] = useState<PostBySlugChildDto[]>([]);
    const {t} = useTranslation("landing-page");

    // 1) Lấy bài hiện tại
    useEffect(() => {
        const fetch = async () => {
            try {
                const result = await PostApiResourceService.getPostBySlug({slug: slug || ""});
                if (result.isSuccessful) {
                    const p = result.data?.post || {};
                    setPost(p);
                } else {
                    uiUtils.showError(result.errorTranslate);
                }
            } catch (error) {
                uiUtils.showError(t("errorDefaultMessage"));
            }
        };
        fetch();
    }, [slug, t]);

    // Helper map API item -> PostBySlugChildDto
    const mapToChild = (x: any): PostBySlugChildDto => ({
        title: x.title,
        slug: x.slug,
        imageUrl: x.imageUrl,
        image: GetFileUrl(x.imageUrl || ""),
        description: x.description,
        author: x.author,
        publishedDateTime: x.publishedDateTime,
    });

    const uniqBySlug = (arr: PostBySlugChildDto[]) => {
        const seen = new Set<string>();
        return arr.filter((it) => {
            const key = it.slug || "";
            if (!key || seen.has(key)) return false;
            seen.add(key);
            return true;
        });
    };
    const extractPosts = (data: any): any[] => {
        if (!data) return [];
        if (Array.isArray(data)) return data;               // data là mảng trực tiếp
        if (Array.isArray(data.items)) return data.items;   // { items: [...] }
        if (Array.isArray(data.posts)) return data.posts;   // { posts: [...] }
        if (Array.isArray(data.data)) return data.data;     // { data: [...] }
        // nếu API lồng sâu hơn:
        if (data.data) return extractPosts(data.data);
        return [];
    };

    // 2) Related by category — CHỈ THEO catParam nếu có; nếu không có catParam thì chọn 1 category đầu tiên (nếu muốn)
    useEffect(() => {
        const loadByCategory = async () => {
            // Nếu có ?cat=... → luôn dùng chính catParam để query (KHÔNG union, KHÔNG includes check)
            let effectiveCat: string | undefined = catParam;

            // Nếu không có ?cat=... → (tuỳ nghiệp vụ) chọn category đầu tiên trong post.category (nếu có)
            if (!effectiveCat) {
                const postCats = (post.category || []).filter(Boolean).map((c) => String(c).trim());
                effectiveCat = postCats.length ? postCats[0] : undefined;
            }

            if (!effectiveCat) {
                setLstByCategory([]);
                return;
            }

            try {
                const rs = await PostApiResourceService.getPostByCategorySlug({
                    body: {
                        categorySlug: effectiveCat,  // đổi field nếu API yêu cầu khác
                        skipCount: 0,
                        maxResultCount: 24,
                    },
                });

                if (rs?.isSuccessful) {
                    const items: any[] = extractPosts(rs.data); // <-- CHỈNH Ở ĐÂY
                    const mapped: PostBySlugChildDto[] = items
                        .map(mapToChild)
                        .filter((x) => x.slug !== post.slug);

                    const unique = uniqBySlug(mapped).sort((a, b) => {
                        const ta = a.publishedDateTime ? new Date(a.publishedDateTime).getTime() : 0;
                        const tb = b.publishedDateTime ? new Date(b.publishedDateTime).getTime() : 0;
                        return tb - ta;
                    });

                    setLstByCategory(unique);
                } else {
                    setLstByCategory([]);
                }

            } catch {
                setLstByCategory([]);
            }
        };

        if (slug) loadByCategory();
    }, [slug, catParam, post.category, post.slug]);

    const relatedArticles = useMemo(() => lstByCategory, [lstByCategory]);

    return (
        <>
            <div className="container">
                <Breadcrumb style={{marginBottom: "16px"}}>
                    <Breadcrumb.Item>
                        <Link to="/">{t("assessHome")}</Link>
                    </Breadcrumb.Item>
                    <Breadcrumb.Item>{t("singlePost")}</Breadcrumb.Item>
                </Breadcrumb>

                <Row gutter={16} className="single" style={{marginTop: 16}}>
                    <Col xs={24} md={16} className="single-l">
                        <div className="cnt">
                            <h2>{post.title}</h2>
                            <p className="time">
                                {post.publishedDateTime && (
                                    <span>
                                        <img src="/images/Icon.svg" alt="calendar"/>{" "}
                                        {new Date(post.publishedDateTime).toLocaleDateString("vi-VN")}
                                    </span>
                                )}
                                {post.author?.userName && (
                                    <span>
                                        <img src="/images/Icon2.svg" alt="author"/> by {post.author.userName}
                                    </span>
                                )}
                            </p>

                            <div className="except">
                                <div
                                    dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml(`${post.description || ""}`)}}/>
                            </div>
                            <div dangerouslySetInnerHTML={{__html: Utils.sanitizeHtml(post.content || "")}}/>
                        </div>

                        <div className="related-single">
                            {relatedArticles.length === 0 ? (
                                <Empty description={t("noRelatedArticles") || "Không có bài viết liên quan"}/>
                            ) : (
                                <RelatedPost
                                    articles={relatedArticles}
                                    pageSize={4}
                                    currentPostSlug={post.slug}
                                />
                            )}
                        </div>
                    </Col>

                    <Col xs={24} md={8} className="single-r">
                        <Sidebar/>
                    </Col>
                </Row>
            </div>
        </>
    );
};

export default SinglePost;

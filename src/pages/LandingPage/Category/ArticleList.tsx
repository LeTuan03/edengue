import React, {useEffect, useMemo, useState} from "react";
import {Pagination, Card} from "antd";
import {Link, useParams, useSearchParams} from "react-router-dom";
import {PostBySlugChildDto} from "@api/my-shop/index.defs";
import {useTranslation} from "react-i18next";

type Props = {
    articles: PostBySlugChildDto[];
    pageSize: number;
    total: number;
    onChangePage: (page: number) => void;
};

const getImg = (a: PostBySlugChildDto) =>
    a.image || a.imageUrl || "/images/placeholder-16x9.png";

const ArticleList: React.FC<Props> = ({articles, pageSize, total, onChangePage}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const {t} = useTranslation("landing-page");
    const [searchParams] = useSearchParams();
    const catFromQuery = searchParams.get("cat") || "";
    const {slug: catFromRoute} = useParams();
    const cat = (catFromQuery || catFromRoute || "").trim();

    const buildLink = (slug?: string) => {
        if (!slug) return "#";
        return cat ? `/single/${slug}?cat=${encodeURIComponent(cat)}` : `/single/${slug}`;
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [articles, pageSize, cat]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        onChangePage(page);
    };

    const selectedArticles = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return (articles || []).slice(startIndex, startIndex + pageSize);
    }, [articles, currentPage, pageSize]);

    return (
        <div className="article-list">
            <h2 className="title-h2">{t("categoryPost")}</h2>
            <div className="articles-grid">
                {selectedArticles.map((article) => (
                    <Card bordered={false}
                          key={article.slug || article.title}
                          cover={
                              <Link to={buildLink(article.slug)} onClick={() => window.scrollTo(0, 0)}>
                                  <img alt={article.title || ""} src={getImg(article)}/>
                              </Link>
                          }
                          style={{marginBottom: 20, cursor: 'pointer'}}
                    >
                        <Card.Meta
                            title={
                                <Link to={buildLink(article.slug)} onClick={() => window.scrollTo(0, 0)}>
                                    {article.title}
                                </Link>
                            }
                        />
                        <div className="hero-meta">
                            {article.author?.userName && (
                                <span className="author">
                                  
                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" aria-hidden>
                                        <circle cx="8.5" cy="6" r="3" fill="#BACCE1"/>
                                        <path d="M2 14c1.2-3 4-4 6.5-4s5.3 1 6.5 4" stroke="#BACCE1"/>
                                    </svg>
                                    &nbsp;By {article.author.userName}
                                </span>
                            )}
                            {article.publishedDateTime && (
                                <span className="date" style={{marginLeft: 12}}>
                                    <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden>
                                        <rect x="2" y="3" width="14" height="11" stroke="#BACCE1"/>
                                        <path d="M5 1v4M13 1v4M2 6h14" stroke="#BACCE1"/>
                                    </svg>
                                    &nbsp;{new Date(article.publishedDateTime).toLocaleDateString("vi-VN")}
                                </span>
                            )}
                        </div>
                    </Card>
                ))}
            </div>

            <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={total}
                onChange={handlePageChange}
                style={{textAlign: "center", marginTop: 20}}
                showSizeChanger={false}
            />
        </div>
    );
};

export default ArticleList;

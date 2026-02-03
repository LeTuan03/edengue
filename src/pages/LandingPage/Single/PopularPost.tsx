import React, { useState } from "react";
import { Pagination, Card } from "antd";
import { Link } from "react-router-dom";
import {PostBySlugChildDto} from "@api/my-shop/index.defs";

const PopularPost = (props: { articles: PostBySlugChildDto[], pageSize: number }) => {
    const [currentPage, setCurrentPage] = useState(1);

    const startIndex = (currentPage - 1) * props.pageSize;
    const selectedArticles = props.articles.slice(startIndex, startIndex + props.pageSize);

    return (
        <div className="related-list">
            <div className="articles-grid">
                {selectedArticles.map((article, index) => (
                    <Card
                        key={index}
                        cover={
                            <Link to={`/single/${article.slug}`} onClick={() => window.scrollTo(0, 0)}>
                                <img alt={article.title} src={article.image} />
                            </Link>
                        }
                    >
                        <Card.Meta
                            title={<Link to={`/single/${article.slug}`}  onClick={() => window.scrollTo(0, 0)}>{article.title}</Link>}
                        />
                        {article.publishedDateTime &&
                            <div className="hero-meta">
                                <span className="date"><img src="/images/Icon.svg" alt="calendar" />  {new Date(article.publishedDateTime).toLocaleDateString("vi-VN")}</span>
                            </div>
                        }
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default PopularPost;

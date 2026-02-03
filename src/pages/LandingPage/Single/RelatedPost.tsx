import React, { useEffect, useMemo, useState } from "react";
import { Pagination, Card, Empty } from "antd";
import { Link, useSearchParams } from "react-router-dom";
import { PostBySlugChildDto } from "@api/my-shop/index.defs";
import { useTranslation } from "react-i18next";

type Props = {
  articles: PostBySlugChildDto[];
  pageSize: number;
  currentPostSlug?: string;
};

const getImg = (a: PostBySlugChildDto) =>
  a.image || a.imageUrl || "/images/placeholder-16x9.png";

const toVNDate = (d?: Date | string) => {
  if (!d) return "";
  try {
    const nd = typeof d === "string" ? new Date(d) : d;
    return nd.toLocaleDateString("vi-VN");
  } catch {
    return "";
  }
};

const RelatedPost: React.FC<Props> = ({ articles, pageSize, currentPostSlug }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { t } = useTranslation("landing-page");

  const [searchParams] = useSearchParams();
  const cat = searchParams.get("cat") || "";

  const buildLink = (slug?: string) => {
    if (!slug) return "#";
    return cat ? `/single/${slug}?cat=${encodeURIComponent(cat)}` : `/single/${slug}`;
  };

  const filtered = useMemo(
    () => (articles || []).filter((a) => (currentPostSlug ? a.slug !== currentPostSlug : true)),
    [articles, currentPostSlug]
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [filtered]);

  const startIndex = (currentPage - 1) * pageSize;
  const selectedArticles = filtered.slice(startIndex, startIndex + pageSize);

  return (
    <div className="related-list">
      <h2 className="title-h2">{t("singleRelate")}</h2>

      {filtered.length === 0 ? (
        <Empty description={t("noRelatedArticles") || "Không có bài viết liên quan"} />
      ) : (
        <>
          <div className="articles-grid">
            {selectedArticles.map((article) => (
              <Card
                key={article.slug || article.title}
                cover={
                  <Link to={buildLink(article.slug)} onClick={() => window.scrollTo(0, 0)}>
                    <img alt={article.title || ""} src={getImg(article)} />
                  </Link>
                }
              >
                <Card.Meta
                  title={
                    <Link to={buildLink(article.slug)} onClick={() => window.scrollTo(0, 0)}>
                      {article.title}
                    </Link>
                  }
                />
                {article.publishedDateTime && (
                  <div className="hero-meta">
                    <span className="date">
                      <img src="/images/Icon.svg" alt="calendar" /> {toVNDate(article.publishedDateTime)}
                    </span>
                  </div>
                )}
              </Card>
            ))}
          </div>

          <div style={{ marginTop: 16, textAlign: "center" }}>
            <Pagination
              current={currentPage}
              pageSize={pageSize}
              total={filtered.length}
              onChange={setCurrentPage}
              showSizeChanger={false}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default RelatedPost;

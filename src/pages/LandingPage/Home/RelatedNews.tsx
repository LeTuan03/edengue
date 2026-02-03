import React, { useMemo } from "react";
import { Row, Col } from "antd";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./RelatedNews.scss";
export interface Author { userName?: string }
export interface PostDto {
  title?: string;
  slug?: string;
  imageUrl?: string;
  image?: string;
  description?: string;
  author?: Author;
  publishedDateTime?: Date | string;
}

type Props = {
  articles: PostDto[];            // danh sách đã sort mới → cũ
  moreHref?: string;              // link "Xem thêm"
  startIndex?: number;            // bắt đầu lấy từ bài thứ mấy (mặc định 3 = bài #4)
};

const getImg = (a?: PostDto) => a?.image || a?.imageUrl || "/images/placeholder-16x9.png";
const stripHtml = (s?: string) => (s ? s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "");
const truncate = (s = "", n = 140) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

const RelatedNews: React.FC<Props> = ({ articles = [], moreHref = "/news", startIndex = 3 }) => {
  const { t } = useTranslation("landing-page");

  const data = useMemo(() => {
    const take = articles.slice(startIndex, startIndex + 5); // lấy #4..#8
    return { left: take[0], right: take.slice(1, 5) };
  }, [articles, startIndex]);

  if (!data.left) return null;

  const left = data.left;
  const right = data.right;

  return (
    <section className="related-news">
      <div className="rn__head">
        <h2 className="rn__title">{t("relatedNews") || "Tin tức liên quan"}</h2>
        <Link className="rn__more" to={moreHref}>
          {t("homeViewAll") || "Xem thêm"} <span>›</span>
        </Link>
      </div>

      <Row gutter={[32, 32]}>
        {/* LEFT big card */}
        <Col xs={24} md={12}>
          <Link to={`/single/${left.slug}`} className="rn__left" aria-label={left.title}>
            <div className="rn__left-img" style={{ backgroundImage: `url(${getImg(left)})` }} />
            <h3 className="rn__left-title">{left.title}</h3>
            {left.description && (
              <p className="rn__left-desc">{truncate(stripHtml(left.description), 190)}</p>
            )}
            <span className="rn__readmore">{t("readMore") || "Đọc tiếp"}</span>
          </Link>
        </Col>

        {/* RIGHT grid 2x2 (ảnh trên, chữ dưới) */}
        <Col xs={24} md={12}>
          <Row gutter={[32, 32]}>
            {right.map((a, i) => (
              <Col xs={24} sm={12} key={i}>
                <article className="rn__item">
                  <Link to={`/single/${a.slug}`} className="rn__thumb" aria-label={a.title}>
                    <img src={getImg(a)} alt={a.title} loading="lazy" />
                  </Link>
                  <div className="rn__content">
                    <h4 className="rn__item-title">
                      <Link to={`/single/${a.slug}`}>{a.title}</Link>
                    </h4>
                    {a.description && (
                      <p className="rn__item-desc">{truncate(stripHtml(a.description), 110)}</p>
                    )}
                    <Link to={`/single/${a.slug}`} className="rn__link">
                      {t("readMore") || "Đọc tiếp"}
                    </Link>
                  </div>
                </article>
              </Col>
            ))}
          </Row>
        </Col>
      </Row>
    </section>
  );
};

export default RelatedNews;

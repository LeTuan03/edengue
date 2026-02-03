import React, { useMemo } from "react";
import { Row, Col } from "antd";
import { Link } from "react-router-dom";
import { CategoryPostGroupDto } from "@api/my-shop/index.defs";
import { useTranslation } from "react-i18next";
import "./DiseaseInfoSection.scss";

type Props = { articles: CategoryPostGroupDto };

const getImg = (a?: any) => a?.image || a?.imageUrl || "/images/placeholder-16x9.png";
const stripHtml = (s?: string) => (s ? s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "");
const truncate = (s = "", n = 140) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

const DiseaseInfoSection: React.FC<Props> = ({ articles }) => {
  const { t } = useTranslation("landing-page");

  const posts = articles?.posts || [];
  const data = useMemo(() => {
    const take = posts.slice(0, 5);
    return { left: take[0], right: take.slice(1, 5) };
  }, [posts]);

  if (!data.left) return null;

  const left = data.left;
  const right = data.right;

  const categorySlug =
    (articles as any)?.categorySlug ??
    (articles as any)?.slug ??
    "infomation";

  return (
    <section className="disease-news">
      <div className="dn__head">
        <h2 className="dn__title">{articles?.categoryName || t("diseaseInfoTitle")}</h2>
        <Link className="dn__more" to={`/category/${categorySlug}`}>
          {t("homeViewAll")} <span>›</span>
        </Link>
      </div>

      <Row gutter={[32, 32]}>
        <Col xs={24} md={12}>
          <Link
            to={`/single/${left.slug}?cat=${encodeURIComponent(categorySlug)}`}
            className="dn__left"
            aria-label={left.title}
          >
            <div className="dn__left-img" style={{ backgroundImage: `url(${getImg(left)})` }} />
            <h3 className="dn__left-title">{left.title}</h3>
            {left.description && <p className="dn__left-desc">{truncate(stripHtml(left.description), 190)}</p>}
            <span className="dn__readmore">{t("readMore")}</span>
          </Link>
        </Col>

        <Col xs={24} md={12}>
          <Row gutter={[24, 24]}>
            {right.map((a, i) => (
              <Col xs={24} sm={12} key={i}>
                <article className="dn__item">
                  <Link
                    to={`/single/${a.slug}?cat=${encodeURIComponent(categorySlug)}`}
                    className="dn__thumb"
                    aria-label={a.title}
                  >
                    <img src={getImg(a)} alt={a.title} loading="lazy" />
                  </Link>
                  <div className="dn__content">
                    <h4 className="dn__item-title">
                      <Link to={`/single/${a.slug}?cat=${encodeURIComponent(categorySlug)}`}>{a.title}</Link>
                    </h4>
                    {a.description && <p className="dn__item-desc">{truncate(stripHtml(a.description), 110)}</p>}
                    <Link to={`/single/${a.slug}?cat=${encodeURIComponent(categorySlug)}`} className="dn__link">
                      {t("readMore")}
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

export default DiseaseInfoSection;

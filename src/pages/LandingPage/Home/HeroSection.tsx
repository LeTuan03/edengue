import React, { useRef, useMemo } from "react";
import { Button, Carousel } from "antd";
import { LeftOutlined, RightOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./HeroSplit.scss";

export interface Author { userName?: string; }
export interface PostBySlugChildDto {
  title?: string;
  slug?: string;
  imageUrl?: string;
  image?: string;
  description?: string;
  author?: Author;
  publishedDateTime?: Date | string;
}

type Props = {
  articles: PostBySlugChildDto[];
  height?: number;
  className?: string;
  fullBleed?: boolean;
};


const getImage = (a: PostBySlugChildDto) => a.image || a.imageUrl || "/images/placeholder-16x9.png";
const toVNDate = (d?: Date | string) => {
  if (!d) return undefined;
  const date = new Date(String(d));
  return isNaN(date.getTime()) ? undefined : date.toLocaleDateString("vi-VN");
};
const plainText = (html?: string) => (html ? html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : "");
const truncate = (s: string, max = 300) => (s.length > max ? s.slice(0, max - 1) + "…" : s);

const HeroSplit: React.FC<Props> = ({ articles, height = 520, className, fullBleed }) => {
  const { t } = useTranslation("landing-page");
  const sliderRef = useRef<any>(null);


  const list = useMemo(() => {
    if (!Array.isArray(articles)) return [];
    const sorted = [...articles]
      .filter(Boolean)
      .sort((a, b) => {
        const da = a?.publishedDateTime ? new Date(a.publishedDateTime as any).getTime() : 0;
        const db = b?.publishedDateTime ? new Date(b.publishedDateTime as any).getTime() : 0;
        return db - da; 
      });
    return sorted.slice(0, 3);
  }, [articles]);

  if (!list.length) return null;

  const goPrev = () => sliderRef.current?.prev?.();
  const goNext = () => sliderRef.current?.next?.();

  return (
    <div
      className={`hero-split ${fullBleed ? "is-bleed" : ""} ${className ?? ""}`}
      style={{ ["--hero-h" as any]: `${height}px` }}
    >
      <button aria-label="Previous" className="nav-btn nav-left" onClick={goPrev}>
        <LeftOutlined />
      </button>
      <button aria-label="Next" className="nav-btn nav-right" onClick={goNext}>
        <RightOutlined />
      </button>

      <Carousel ref={sliderRef} dots={false} draggable swipe>
        {list.map((a, idx) => {
          const dateStr = toVNDate(a.publishedDateTime);
          const desc = truncate(plainText(a.description || ""), 300);
          const img = getImage(a);
          const title = a.title || "";
          const slug = a.slug || "";

          return (
            <div className="slide" key={idx}>
              <div className="split-wrap">
           
                <div className="left-pane">
                  <h1 className="title">{title}</h1>
                  {desc && <p className="desc">{desc}</p>}
                  <div className="meta">
                    {dateStr && (
                      <>
                        <span className="calendar" aria-hidden>📅</span>
                        <span>{dateStr}</span>
                      </>
                    )}
                    {a.author?.userName && (
                      <>
                        {dateStr && <span className="dot">•</span>}
                        <span>{a.author.userName}</span>
                      </>
                    )}
                  </div>
                  <div className="cta-row">
                    <Link to={`/single/${slug}`}>
                      <Button type="primary" ghost size="large" shape="round" className="cta-btn">
                        <span className="label">{t("goToArticle") || "Đi đến bài viết"}</span>
                        <span className="icon-circle"><ArrowRightOutlined /></span>
                      </Button>
                    </Link>
                  </div>
                  <div className="shape-corner" />
                </div> 
                <div className="right-pane">
                  <Link to={`/single/${slug}`} className="image-link" aria-label={title}>
                    <div
                      className="hero-image"
                      style={{ backgroundImage: `url(${img})` }}
                      role="img"
                      aria-label={title}
                    />
                    <div className="img-overlay" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </Carousel>
    </div>
  );
};

export default HeroSplit;

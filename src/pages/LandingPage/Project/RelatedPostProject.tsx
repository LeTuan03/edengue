import React, { useEffect, useState } from "react";
import { Pagination, Card, Space, Input } from "antd";
import { Link } from "react-router-dom";
import { ProjectInformationChildDto } from "@api/my-shop/index.defs";
import uiUtils from "@ord-core/utils/ui.utils";
import { ProjectInformationApiResourceService } from "@api/my-shop/ProjectInformationApiResourceService";
import { useTranslation } from "react-i18next";
const { Search } = Input;

const RelatedPostProject = (props: { articles: ProjectInformationChildDto[], pageSize: number, ignoreId: string }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedArticles, setSelectedArticles] = useState<any[]>([]);
    const { t } = useTranslation('landing-page');

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    const startIndex = (currentPage - 1) * props.pageSize;
    useEffect(() => {
        setSelectedArticles(props.articles.slice(startIndex, startIndex + props.pageSize));
    }, [props.articles])
    const [searchValue, setSearchValue] = useState<string>("")
    const onSearch = async (d: string) => {
        try {
            const result = await ProjectInformationApiResourceService.getRelated({
                body: {
                    ignoreId: props.ignoreId,
                    filter: d,
                    pageSize: props.pageSize
                }
            })
            if (result.isSuccessful) {
                setSelectedArticles(result.data?.slice(startIndex, startIndex + props.pageSize) ?? [])
            }
            else {
                uiUtils.showError(result.errorTranslate)
            }
        } catch (error) {
            uiUtils.showError(t('errorDefaultMessage'))
        }
        setSearchValue("");
    }

    return (
        <div className="article-list">
            <div className="title-h2 space-between">
                <h2 >
                    {t('projectPost')}
                </h2>
                <Space direction="vertical" className="search-form" style={{width:'40%'}}>
                    <Search placeholder={t('projectSearchPlacehold')} onSearch={onSearch} value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
                </Space>
            </div>
            <div className="articles-grid">
                {selectedArticles.map((article, index) => (
                    <Card bordered={false}
                        key={index}
                        cover={
                            <Link to={`/project-infomation/${article.slug}`} onClick={() => window.scrollTo(0, 0)}>
                                <img alt={article.name} src={article.image} />
                            </Link>
                        }
                        style={{ marginBottom: 20 }}
                    >
                        <div className="hero-meta">
                            {article.author &&
                                <span className="author"><svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none">
                                    <g clip-path="url(#clip0_498_1114)">
                                        <path d="M13.918 2.34667C13.1713 1.6 12.3091 1.02222 11.3313 0.613333C10.3535 0.204444 9.33132 0 8.26465 0C7.19798 0 6.17576 0.204444 5.19798 0.613333C4.2202 1.02222 3.35798 1.6 2.61132 2.34667C1.86465 3.09333 1.28687 3.95555 0.877982 4.93333C0.469093 5.91111 0.264648 6.93333 0.264648 8C0.264648 9.06667 0.469093 10.0889 0.877982 11.0667C1.28687 12.0444 1.86465 12.9067 2.61132 13.6533C3.35798 14.4 4.2202 14.9778 5.19798 15.3867C6.17576 15.7956 7.19798 16 8.26465 16C9.33132 16 10.3535 15.7956 11.3313 15.3867C12.3091 14.9778 13.1713 14.4 13.918 13.6533C14.6646 12.9067 15.2424 12.0444 15.6513 11.0667C16.0602 10.0889 16.2646 9.06667 16.2646 8C16.2646 6.93333 16.0602 5.91111 15.6513 4.93333C15.2424 3.95555 14.6646 3.09333 13.918 2.34667ZM3.73132 13.44C3.83798 12.6933 4.10465 12.0089 4.53132 11.3867C4.95798 10.7644 5.5002 10.2756 6.15798 9.92C6.81576 9.56444 7.51798 9.38667 8.26465 9.38667C8.86909 9.38667 9.44687 9.50222 9.99798 9.73333C10.5491 9.96444 11.038 10.2933 11.4646 10.72C12.2113 11.4667 12.6558 12.3733 12.798 13.44C12.158 13.9378 11.4558 14.3289 10.6913 14.6133C9.92687 14.8978 9.11798 15.04 8.26465 15.04C7.41132 15.04 6.60243 14.8978 5.83798 14.6133C5.07354 14.3289 4.37132 13.9378 3.73132 13.44ZM8.26465 8.42667C7.58909 8.42667 7.01132 8.18667 6.53132 7.70667C6.05132 7.22667 5.81132 6.65778 5.81132 6C5.81132 5.34222 6.05132 4.77333 6.53132 4.29333C7.01132 3.81333 7.58909 3.57333 8.26465 3.57333C8.9402 3.57333 9.51798 3.81333 9.99798 4.29333C10.478 4.77333 10.718 5.34222 10.718 6C10.718 6.65778 10.478 7.22667 9.99798 7.70667C9.51798 8.18667 8.9402 8.42667 8.26465 8.42667ZM13.598 12.64C13.3491 11.6444 12.8691 10.7911 12.158 10.08C11.5891 9.47556 10.9135 9.04889 10.1313 8.8C10.5935 8.48 10.958 8.07111 11.2246 7.57333C11.4913 7.07556 11.6246 6.53333 11.6246 5.94667C11.6246 5.36 11.4735 4.80889 11.1713 4.29333C10.8691 3.77778 10.4602 3.36889 9.94465 3.06667C9.42909 2.76444 8.86909 2.61333 8.26465 2.61333C7.6602 2.61333 7.1002 2.76444 6.58465 3.06667C6.06909 3.36889 5.6602 3.77778 5.35798 4.29333C5.05576 4.80889 4.90465 5.36 4.90465 5.94667C4.90465 6.53333 5.03798 7.07556 5.30465 7.57333C5.57132 8.07111 5.93576 8.48 6.39798 8.8C5.68687 9.04889 5.06465 9.42222 4.53132 9.92C3.71354 10.6667 3.1802 11.5733 2.93132 12.64C2.39798 12 1.9802 11.28 1.67798 10.48C1.37576 9.68 1.22465 8.85333 1.22465 8C1.22465 6.72 1.53576 5.53778 2.15798 4.45333C2.7802 3.36889 3.63354 2.51556 4.71798 1.89333C5.80243 1.27111 6.98465 0.96 8.26465 0.96C9.54465 0.96 10.7269 1.27111 11.8113 1.89333C12.8958 2.51556 13.7491 3.36889 14.3713 4.45333C14.9935 5.53778 15.3046 6.72 15.3046 8C15.3046 8.85333 15.1535 9.68 14.8513 10.48C14.5491 11.28 14.1313 12 13.598 12.64Z" fill="#BACCE1" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_498_1114">
                                            <rect width="16.53" height="16" fill="white" transform="matrix(1 0 0 -1 0 16)" />
                                        </clipPath>
                                    </defs>
                                </svg>By {article.author.userName || "Admin"}</span>
                            }
                            {article.publishedDateTime &&
                                <span className="date"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="16" viewBox="0 0 18 16" fill="none">
                                    <g clip-path="url(#clip0_498_1120)">
                                        <path d="M14.8848 1.22667H13.4448V0.48C13.4448 0.337777 13.4004 0.222221 13.3115 0.133333C13.2226 0.0444441 13.1071 0 12.9648 0C12.8226 0 12.7071 0.0444441 12.6182 0.133333C12.5293 0.222221 12.4848 0.337777 12.4848 0.48V1.22667H5.44484V0.48C5.44484 0.337777 5.4004 0.222221 5.31151 0.133333C5.22262 0.0444441 5.10707 0 4.96484 0C4.82262 0 4.70707 0.0444441 4.61818 0.133333C4.52929 0.222221 4.48484 0.337777 4.48484 0.48V1.22667H3.04484C2.47595 1.22667 1.98707 1.43111 1.57818 1.84C1.16929 2.24889 0.964844 2.73778 0.964844 3.30667V13.92C0.964844 14.4889 1.16929 14.9778 1.57818 15.3867C1.98707 15.7956 2.47595 16 3.04484 16H14.8848C15.4537 16 15.9426 15.7956 16.3515 15.3867C16.7604 14.9778 16.9648 14.4889 16.9648 13.92V3.30667C16.9648 2.73778 16.7604 2.24889 16.3515 1.84C15.9426 1.43111 15.4537 1.22667 14.8848 1.22667ZM3.04484 2.24H4.48484V2.77333C4.48484 2.88 4.52929 2.98667 4.61818 3.09333C4.70707 3.2 4.82262 3.25333 4.96484 3.25333C5.10707 3.25333 5.22262 3.2 5.31151 3.09333C5.4004 2.98667 5.44484 2.88 5.44484 2.77333V2.24H12.4848V2.77333C12.4848 2.88 12.5293 2.98667 12.6182 3.09333C12.7071 3.2 12.8226 3.25333 12.9648 3.25333C13.1071 3.25333 13.2226 3.2 13.3115 3.09333C13.4004 2.98667 13.4448 2.88 13.4448 2.77333V2.24H14.8848C15.2048 2.24 15.4626 2.34667 15.6582 2.56C15.8537 2.77333 15.9515 3.02222 15.9515 3.30667V4.48H1.97818V3.30667C1.97818 3.02222 2.07595 2.77333 2.27151 2.56C2.46707 2.34667 2.72484 2.24 3.04484 2.24ZM14.8848 14.9867H3.04484C2.72484 14.9867 2.46707 14.8889 2.27151 14.6933C2.07595 14.4978 1.97818 14.24 1.97818 13.92V5.49333H15.9515V13.92C15.9515 14.24 15.8537 14.4978 15.6582 14.6933C15.4626 14.8889 15.2048 14.9867 14.8848 14.9867Z" fill="#BACCE1" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_498_1120">
                                            <rect width="16.53" height="16" fill="white" transform="matrix(1 0 0 -1 0.700195 16)" />
                                        </clipPath>
                                    </defs>
                                </svg> {new Date(article.publishedDateTime).toLocaleDateString("vi-VN")}</span>}
                        </div>
                        <Card.Meta
                            title={<Link to={`/project-infomation/${article.slug}`} onClick={() => window.scrollTo(0, 0)}>{article.name}</Link>}
                        />
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default RelatedPostProject;

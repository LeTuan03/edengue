import ArticleList from "./ArticleList";
import ArticleListRandom from "./ArticleListRandom";
import './Category.scss';
import {Breadcrumb} from "antd";
import {useParams} from "react-router-dom";
import {PostApiResourceService} from "@api/my-shop/PostApiResourceService";
import {useEffect, useState} from "react";
import uiUtils from "@ord-core/utils/ui.utils";
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";
import {useTranslation} from "react-i18next";

export const Category = () => {
    const {slug} = useParams();
    const [lstData, setLstData] = useState<any[]>([]);
    const [lstDataRandom, setLstDataRandom] = useState<any[]>([]);
    const [categoryName, setCategoryName] = useState<string>("");
    const [total, setTotal] = useState<any>();
    const {t} = useTranslation('landing-page');

    const onSearch = async (currentPage: number) => {
        try {
            const result = await PostApiResourceService.getPostByCategorySlug({
                body: {
                    categorySlug: slug,
                    skipCount: ((currentPage - 1) * 9),
                    maxResultCount: 9
                }
            });
            if (result.isSuccessful) {
                let lstArticles = result.data?.posts?.map(x => {
                    return {
                        ...x,
                        image: GetFileUrl(x.imageUrl || '')
                    }
                })
                setLstData(lstArticles || []);
                setLstDataRandom(lstArticles || []);
                setCategoryName(result.data?.categoryName || "")
                setTotal(result.data?.total)
            } else {
                uiUtils.showError(t('errorDefaultMessage'))
            }
        } catch (error) {
            uiUtils.showError(t('errorDefaultMessage'))
        }
    }
    const handleChangePage = (currentPage: number) => {
        onSearch(currentPage).then()
    };
    useEffect(() => {
        onSearch(1).then()
    }, [slug]);
    return (
        <>
            <div className='container'>
                <Breadcrumb style={{marginBottom: "16px"}}>
                    <Breadcrumb.Item>{t('assessHome')}</Breadcrumb.Item>
                    <Breadcrumb.Item>{categoryName}</Breadcrumb.Item>
                </Breadcrumb>
                <ArticleListRandom articles={lstDataRandom}/>
                <ArticleList articles={lstData} pageSize={9} total={total} onChangePage={handleChangePage}/>
            </div>
        </>
    )
}

export default Category;

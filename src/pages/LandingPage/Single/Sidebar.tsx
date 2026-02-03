import React, { useEffect, useState } from 'react';
import { Input, Space, Tabs } from 'antd';
import type { TabsProps } from 'antd';
const { Search } = Input;
import NewPost from "./NewPost";
import PopularPost from "./PopularPost";
import { PostApiResourceService } from '@api/my-shop/PostApiResourceService';
import { PostBySlugChildDto } from '@api/my-shop/index.defs';
import uiUtils from '@ord-core/utils/ui.utils';
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";
import { useTranslation } from 'react-i18next';

const onChange = (key: string) => {
};

const Sidebar = () => {
    const { t } = useTranslation('landing-page');
    const [lstByView, setLstByView] = useState<PostBySlugChildDto[]>([]);
    const [lstByNew, setLstByNew] = useState<PostBySlugChildDto[]>([]);
    const items: TabsProps['items'] = [
        {
            key: '1',
            label: t('singleNewest'),
            children: <NewPost articles={lstByNew} pageSize={4} />,
        },
        {
            key: '2',
            label: t('singlePopular'),
            children: <PopularPost articles={lstByView} pageSize={3} />,
        },
    ];
    const [searchValue, setSearchValue] = useState<string>("")
    const onSearch = async (d: string) => {
        try {
            const result = await PostApiResourceService.getPostByViews({
                body: {
                    filter: d
                }
            })
            if (result.isSuccessful) {
                let lstView = result.data?.postByViews?.map(x => {
                    return {
                        ...x,
                        image: GetFileUrl(x.imageUrl || ''),
                    }
                })
                let lstNew = result.data?.postByNews?.map(x => {
                    return {
                        ...x,
                        image: GetFileUrl(x.imageUrl || ''),
                    }
                })
                setLstByView(lstView || []);
                setLstByNew(lstNew || []);
            }
            else {
                uiUtils.showError(result.errorTranslate)
            }
        } catch (error) {
            uiUtils.showError(t('errorDefaultMessage'))
        }
        setSearchValue("");
    }
    useEffect(()=>{
        onSearch("").then()
    },[])
    return (
        <div>
            <Space direction="vertical" className="search-form">
                <Search placeholder={t('singleSearchPlacehold')} onSearch={onSearch} value={searchValue} onChange={(e) => setSearchValue(e.target.value)} />
            </Space>

            <Tabs defaultActiveKey="1" items={items} onChange={onChange} className="tab-sidebar" />

            <div className="sidebar-images">
                <img src="/images/banner4.png" alt="banner4" />
                <img src="/images/banner5.png" alt="banner5" />
            </div>

        </div>
    );
};

export default Sidebar;

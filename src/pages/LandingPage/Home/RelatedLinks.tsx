import React, { useEffect, useState } from "react";
import {LinkPageDto} from "@api/my-shop/index.defs";
import {useStore} from "@ord-store/index";
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";
import { useTranslation } from "react-i18next";

const RelatedLinks = () => {
    const { t } = useTranslation('landing-page');
    const [linkPage, setLinkPage] = useState<LinkPageDto[]>([]);
    const { linkPageStore: mainStore } = useStore();

    useEffect(() => {
        mainStore.apiService().getAll().then((result: LinkPageDto[]) => {
            setLinkPage(result);
        });
    }, []);

    return (
        <div className="related-links">
            <h2 className="title-h2">{t('homeLinkPage')}</h2>
            {linkPage.map((item, index) => (
                <a key={index} href={item.url} target="_blank" rel="noopener noreferrer">
                    <img
                        src={GetFileUrl(item.imageUrl || "")}
                        alt={item.title || ""}
                        style={{ maxWidth: "100%", height: "auto" }}
                    />
                </a>
            ))}
        </div>
    );
};

export { RelatedLinks };

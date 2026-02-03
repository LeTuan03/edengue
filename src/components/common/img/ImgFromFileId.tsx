import React, {ImgHTMLAttributes, useEffect, useState} from "react";
import {GetFileUrl} from "@ord-core/service-proxies/axios.base";

interface Prop extends ImgHTMLAttributes<any> {
    fileId: string | null | undefined,
}

export const ImgFromFileId = (props: Prop) => {
    const {fileId, ...rest} = props;
    const [imageUrl, setImageUrl] = useState<string>();
    useEffect(() => {
        if (props.fileId) {
            setImageUrl(GetFileUrl(props.fileId));
        }
    }, [props.fileId]);
    return (
        <img src={imageUrl ? imageUrl : "/images/product-placeholder.png"} {...rest}/>
    )
}

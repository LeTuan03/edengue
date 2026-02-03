import React, { useState, useEffect } from "react";
import { GetFileUrl } from "@ord-core/service-proxies/axios.base";

export const ImageDetail = (props: { value?: string[] }) => {
    const [imageUrls, setImageUrls] = useState<string[]>([]);

    useEffect(() => {
        if (props.value && Array.isArray(props.value)) {
            const urls = props.value.map((id) => GetFileUrl(id));
            setImageUrls(urls);
        }
    }, [props.value]);

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "10px",
            }}
        >
            {imageUrls.map((url, index) => (
                <div
                    key={index}
                    style={{
                        width: "100%",
                        aspectRatio: "1 / 1", // giữ hình vuông
                        overflow: "hidden",
                        borderRadius: "8px",
                        border: "1px solid #ccc",
                    }}
                >
                    <img
                        src={url}
                        alt={`Image ${index}`}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                        }}
                    />
                </div>
            ))}
        </div>
    );
};

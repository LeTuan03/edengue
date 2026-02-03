import React, {useEffect} from "react";

const CustomActiveDot = (props : any) => {
    const { cx, cy, setActiveDotPos } = props;

    useEffect(() => {
        setActiveDotPos({ x: cx, y: cy });
    }, [setActiveDotPos]);

    return (
        <svg
            x={cx - 19.5254}
            y={cy - 16}
            width="39"
            height="38"
            viewBox="0 0 39 38"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <g filter="url(#filter0_d_2239_157550)">
                <circle cx="19.5254" cy="16" r="6" fill="#EE0034" />
            </g>
            <circle cx="19.5256" cy="16" r="4" fill="white" />
            <defs>
                <filter
                    id="filter0_d_2239_157550"
                    x="0.858724"
                    y="-2.38419e-07"
                    width="37.3333"
                    height="37.3333"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix
                        in="SourceAlpha"
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                        result="hardAlpha"
                    />
                    <feOffset dy="2.66667" />
                    <feGaussianBlur stdDeviation="5.33333" />
                    <feColorMatrix
                        type="matrix"
                        values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.16 0"
                    />
                    <feBlend
                        mode="normal"
                        in2="BackgroundImageFix"
                        result="effect1_dropShadow_2239_157550"
                    />
                    <feBlend
                        mode="normal"
                        in="SourceGraphic"
                        in2="effect1_dropShadow_2239_157550"
                        result="shape"
                    />
                </filter>
            </defs>
        </svg>
    );
};

export default CustomActiveDot;

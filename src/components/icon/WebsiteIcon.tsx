import {CustomIconComponentProps} from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";

const WebsiteSvg = (data: any) => (
    <>
        <img
            width={24} height={24}
            src="/icon-svg/website.svg"
            alt="image"
        />
    </>
);
export const WebsiteIcon = (props: Partial<CustomIconComponentProps>) => (
    <Icon component={WebsiteSvg} {...props} />
);

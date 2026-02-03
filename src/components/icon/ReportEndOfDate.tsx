import { CustomIconComponentProps } from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";

const Svg = () => {
    return (
        <svg viewBox="64 64 896 896" focusable="false" data-icon="calendar" width="1em" height="1em" fill="currentColor" aria-hidden="true">
            <path d="M880 184H792V112c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v72H312V112c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v72H144c-17.7 0-32 14.3-32 32v672c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V216c0-17.7-14.3-32-32-32zm-40 664H184V424h656v424zm0-520H184V248h96v72c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-72h408v72c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8v-72h96v80z" />
        </svg>
    );
}

export const ReportEndOfDateIcon = (props: Partial<CustomIconComponentProps>) => (
    <Icon component={Svg} {...props} />
);

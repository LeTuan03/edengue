import { theme, ThemeConfig } from "antd";
import type { ComponentToken as TableComponentToken } from "antd/es/table/style";

const BASE_CONTROL_HEIGHT = 38;
const BASE_CONTROL_BORDER_RADIUS = 3;
const GREEN_COLOR = '#2D336B';
const RED_PRIMARY = '#2D336B';

const PRIMARY = '#2D336B';
const PRIMARY_HOVER = '#454F9D';

export const AntDesignConfig: ThemeConfig = {
    algorithm: theme.defaultAlgorithm,
    token: {
        colorPrimary: GREEN_COLOR,
        colorTextDisabled: '#000000FF',
        controlItemBgActiveDisabled: '#000000FF',
        colorError: '#F5413D',
        borderRadius: 0,
        fontSize: 16,
    },
    components: {
        Button: {
            colorPrimary: PRIMARY,
            colorPrimaryHover: PRIMARY_HOVER,
            colorPrimaryActive: PRIMARY,
            primaryShadow: 'none',
            dangerShadow: 'none',
            defaultShadow: 'none',
            borderRadius: 8,
            paddingInline: 12,
            controlHeight: BASE_CONTROL_HEIGHT,
            fontWeight: 500
        },
        Card: {
            headerHeight: 38,
            padding: 8
        },
        Checkbox: {
            controlInteractiveSize: 25,
            colorPrimaryBorder: PRIMARY,
            colorPrimary: PRIMARY,
            colorPrimaryHover: PRIMARY
        },
        Switch: {
            // colorPrimaryBorder: RED_PRIMARY,
            // colorPrimary: RED_PRIMARY,
            // colorPrimaryHover: RED_PRIMARY
        },
        Table: {
            headerBg: '#E2E2E2',
            headerColor: '#212123'
        } as TableComponentToken,
        Layout: {
            siderBg: "#FFF",
        },
        Menu: {
            itemSelectedColor: "#FFF",
            itemSelectedBg: "#2D336B",
            fontSize: 16,
            itemBorderRadius: 0,
        },
        Input: {
            controlHeight: BASE_CONTROL_HEIGHT,
            paddingInline: 10,
            borderRadius: BASE_CONTROL_BORDER_RADIUS,
        },
        Select: {
            controlHeight: BASE_CONTROL_HEIGHT,
            optionHeight: 40,
            borderRadius: BASE_CONTROL_BORDER_RADIUS,
        },
        DatePicker: {
            controlHeight: BASE_CONTROL_HEIGHT,
        },
        InputNumber: {
            controlHeight: BASE_CONTROL_HEIGHT,
            borderRadius: BASE_CONTROL_BORDER_RADIUS,
        },
        Tag: {
            fontSizeSM: 15
        },
        Pagination: {
            controlHeight: BASE_CONTROL_HEIGHT
        },
        Radio: {
            radioSize: 20,
            dotSize: 12,
            /// Style color file layout.css
        },
        Form: {
            itemMarginBottom: 8
        },
        Modal: {
            colorPrimary: RED_PRIMARY,
            colorPrimaryHover: '#2D336B',
        }
    }
}

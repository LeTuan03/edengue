import { UserSettingApiResourceService } from "@api/my-shop/UserSettingApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import { WidgetSettingDto } from "@api/my-shop/index.defs";  // Import kiểu dữ liệu cho WidgetSettingDto
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Form } from "antd";

interface WidgetWidthUpdateParams {
    widgetKey: string;
    width: number; // Chiều rộng mới
}

const UserSettingComponent: React.FC = () => {
    const [lstWidget, setLstWidget] = useState<WidgetSettingDto[]>([]);
    const { t } = useTranslation('user-setting');
    const [form] = Form.useForm();

    const onUpdateWidgetWidth = async (widgetId: string, newWidth: number): Promise<void> => {
        try {
            const result = await UserSettingApiResourceService.updateWidgetSize({
                body: [{ widgetKey: widgetId, width: newWidth }]
            });

            if (result.isSuccessful) {
                const updatedWidgets: WidgetSettingDto[] = lstWidget.map((widget: WidgetSettingDto) =>
                    widget.key === widgetId ? { ...widget, w: newWidth } : widget
                );

                setLstWidget(updatedWidgets);
                form.setFieldsValue({
                    widgets: updatedWidgets
                });
            } else {
                uiUtils.showError(t(result.errorTranslate || ''));
            }
        } catch (error) {
            uiUtils.showCatchError(error);
        }
    };

    return (
        <div>
            {/* Your UI components here */}
        </div>
    );
};

export default UserSettingComponent;

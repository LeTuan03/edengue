import {Button, Form, FormInstance} from "antd";
import React from "react";
import {debounce} from "lodash";

interface SubmitButtonProps {
    form: FormInstance;
    onOk: () => void;
    loading?: boolean;
}

export const FormSubmitButton: React.FC<React.PropsWithChildren<SubmitButtonProps>> = ({form, onOk, children, loading}) => {
    const [submittable, setSubmittable] = React.useState<boolean>(true);

    // Watch all values
    const values = Form.useWatch([], form);

    // Tạm bỏ "Không disable nút Lưu nữa"
    // React.useEffect(() => {
    //     form
    //         .validateFields({validateOnly: true})
    //         .then(() => setSubmittable(true))
    //         .catch(() => setSubmittable(false));
    // }, [form, values]);

    const onOkClick = () => {
        onOk();
    }
    const debouncedClick = debounce(onOkClick, 50);

    return (
        <Button type="primary" htmlType={'button'} disabled={loading} loading={loading} onClick={debouncedClick}>
            {children}
        </Button>
    );
};

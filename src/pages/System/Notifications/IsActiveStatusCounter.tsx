import {Badge, Form, Segmented, Space} from "antd";
import React, {useEffect, useState} from "react";
import {useDebounce} from "use-debounce";
import {useTranslation} from "react-i18next";
import {CounterByIsActivedStatusDto, NotificationPagedInputDto} from "@api/my-shop/index.defs";

export const IsReadStatusCounter = (props: {
    getCountApi(
        params: {
            input: NotificationPagedInputDto;
        }
    ): Promise<CounterByIsActivedStatusDto>
}) => {
    const {getCountApi} = props;
    const form = Form.useFormInstance();
    const [t] = useTranslation('system-notification');
    const onSearchBeginning_w = Form.useWatch('onSearchBeginning', form);
    const [moveStatusChange, setMoveStatusChange] = useState(0);
    const [debouncedMoveStatus] = useDebounce(moveStatusChange, 500);
    const [statusOptions, setStatusOptions] = useState<any>();
    const getCount = async () => {
        try {
            const ret = await getCountApi({
                input: {
                    ...form.getFieldsValue()
                }
            });
            const options = [
                {
                    label: <Space wrap>
                        <span>{t('all')}</span>
                        <Badge count={ret.total} showZero overflowCount={Number.MAX_VALUE}></Badge>
                    </Space>,
                    value: null
                }, {
                    label: <Space wrap >
                        <span>{t('read')}</span>
                        <Badge count={ret.totalTrue} showZero overflowCount={Number.MAX_VALUE}></Badge>
                    </Space>,
                    value: 1
                }, {
                    label: <Space wrap >
                        <span>{t('notRead')}</span>
                        <Badge count={ret.totalFalse} showZero overflowCount={Number.MAX_VALUE}></Badge>
                    </Space>,
                    value: 0
                }
            ]
            setStatusOptions(options as any);
        } catch {

        } finally {

        }
    }
    useEffect(() => {
        if (onSearchBeginning_w > 0) {
            getCount();
        }
    }, [onSearchBeginning_w]);
    const handlerChange = () => {

        setMoveStatusChange(Number(new Date()));
    }
    useEffect(() => {
        if (debouncedMoveStatus > 0) {
            form.submit();
        }
    }, [debouncedMoveStatus]);
    return (<div className="w-full mb-3 rounded-md mt-[-10px] ord-status-counter ">
        <Form.Item name='status' initialValue={null}>
            <Segmented
                style={{color: "#000", backgroundColor: "#EEEEEE"}}
                options={statusOptions}
                onChange={handlerChange}
            />
        </Form.Item>
    </div>);
}

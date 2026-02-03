import React, { useEffect, useState } from "react";
import { useStore } from "@ord-store/index";
import { Trans, useTranslation } from "react-i18next";
import { PageTopTitleAndAction } from "@ord-components/common/page/PageTopTitleAndAction";
import { Button, Checkbox, Col, Dropdown, Form, Input, InputNumber, MenuProps, Row, Select, Space, Tooltip } from "antd";
import { debounce } from "lodash";
import uiUtils from "@ord-core/utils/ui.utils";
import FloatLabel from "@ord-components/forms/FloatLabel";
import { ColSpanResponsive } from "@ord-components/common/ColSpanResponsive";
import OrdSelect from "@ord-components/forms/select/OrdSelect";
import { useSelectTheme } from "@ord-components/forms/select/selectDataSource/useSelectTheme";
import { UserSettingApiResourceService } from "@api/my-shop/UserSettingApiResourceService";
import './index.scss';
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { WidgetSettingDto } from "@api/my-shop/index.defs";
import { DeleteOutlined, InfoCircleOutlined, QrcodeOutlined } from "@ant-design/icons";

interface WidgetView extends WidgetSettingDto {
    name: string,
    isDeleted: boolean
}

const UserSetting: React.FC = () => {
    const thClassName = "py-2 px-1 border border-gray-200";
    const { userSettingStore: mainStore } = useStore();
    const { t } = useTranslation('user-setting');
    const { t: tEnum } = useTranslation('enum');
    const [form] = Form.useForm()
    const [lstWiget, setLstWiget] = useState<WidgetView[]>([])
    useEffect(() => {
        const fetch = async () => {
            try {
                const result = await UserSettingApiResourceService.getByCurrentUser();
                if (result.isSuccessful) {
                    setIntData(result.data);
                }
                else {
                    uiUtils.showError(result.errorTranslate)
                }
            } catch (error) {
                uiUtils.showError(t('errorDefaultMessage'))
            }
        };
        fetch().then(); // Gọi hàm async
    }, [])
    const onFinish = async (d: any) => {
        try {
            uiUtils.setBusy();
            // Cập nhật các widget và chỉ gửi giá trị cần thiết
            const updatedWidgets = d.widgets.map((widget: WidgetView) => ({
                ...widget,
                w: widget.w || 6,  // Nếu không có giá trị "w", dùng giá trị mặc định là 6
            }));

            // Gọi API cập nhật cài đặt người dùng
            const ret = await mainStore.apiService().createOrUpdate({
                body: { ...d, widgets: updatedWidgets },  // Đảm bảo gửi đúng dữ liệu
            });

            if (ret.isSuccessful) {
                uiUtils.showSuccess(t('success'));
                window.location.reload();
            } else {
                uiUtils.showError(t(ret.errorTranslate || ''));
            }
        } catch (error) {
            uiUtils.showCatchError(error);
        } finally {
            uiUtils.clearBusy();
        }
    };

    const onReset = async () => {
        try {
            uiUtils.setBusy();
            const result = await UserSettingApiResourceService.getDefaultSetting();
            if (result.isSuccessful) {
                setIntData(result.data)
            } else {
                uiUtils.showError(t(result.errorTranslate || ''))
            }
        } catch (error) {
            uiUtils.showCatchError(error);
        } finally {
            uiUtils.clearBusy();
        }
    };

    const setIntData = (data: any) => {
        form.setFieldsValue(data);
        const lst: WidgetView[] = data?.widgets?.map((x: any) => {
            return {
                ...x,
                name: tEnum('ComboEnum.WidgetEnum.' + x.key),
            }
        }) ?? [];
        setLstWiget(lst);
        const widgetsView = lst.filter(c => !c.isDeleted);
        form.setFieldValue("widgetsView", widgetsView);
        form.setFieldValue("searchText", "");
        form.setFieldValue("searchView", null);
    }
    const removeVietnameseTones = (str: string) => {
        return str
            .normalize("NFD") // Tách các dấu khỏi ký tự
            .replace(/[\u0300-\u036f]/g, "") // Xóa dấu
            .replace(/đ/g, "d")
            .replace(/Đ/g, "D")
            .toLowerCase();
    };

    const searchWidget = () => {
        const searchText = form.getFieldValue("searchText");
        const searchView = form.getFieldValue("searchView");
        let lst = lstWiget.filter(c => c.name.toLowerCase().indexOf(searchText.toLowerCase()) > -1);
        if (searchView != null) {
            lst = lst.filter(c => c.show == searchView);
        }
        lst = lst.filter(c => !c.isDeleted);
        form.setFieldValue("widgetsView", lst);
    };

    const onChangeShow = (key: number, value: any, widgetId: string) => {
        let index = lstWiget.findIndex(x => x.key == widgetId);
        if (index > -1) {
            lstWiget[index].show = value.target.checked;
        }
        form.setFieldsValue({
            widgets: lstWiget
        });
    }

    const onDelete = (widgetId: string) => {
        let index = lstWiget.findIndex(x => x.key == widgetId);
        if (index == -1) {
            return;
        }

        uiUtils.showConfirm({
            title: t('confirmDelete'),
            icon: "remove",
            isDanger: true,
            content: (<Trans
                ns={mainStore.getNamespaceLocale()}
                i18nKey="confirmRemove"
                values={lstWiget[index]}
                components={{ italic: <i />, bold: <strong /> }}></Trans>),
            onOk: (d) => {
                lstWiget[index].show = false;
                lstWiget[index].isDeleted = true;
                form.setFieldsValue({
                    widgets: lstWiget
                });
                searchWidget();
                uiUtils.showSuccess(t('removeSuccess'))
            },
        });

    }

       const onDragEnd = (result: any) => {
        const { destination, source } = result;
        if (!destination) return; // Nếu không thả trong khu vực hợp lệ

        const reorderedWidgets = Array.from(lstWiget);
        const [removed] = reorderedWidgets.splice(source.index, 1);
        reorderedWidgets.splice(destination.index, 0, removed);

        setLstWiget(reorderedWidgets); // Cập nhật lại thứ tự trong state
        form.setFieldsValue({
            widgets: reorderedWidgets, // Cập nhật lại dữ liệu trong form
        });
    };

    const onEdit = (widgetId: string, isShow: boolean) => {
        let index = lstWiget.findIndex(x => x.key == widgetId);
        if (index > -1) {
            lstWiget[index].show = isShow;
        }
        form.setFieldsValue({
            widgets: lstWiget
        });
        searchWidget()
    }

    const resetClick = () => {
        form.setFieldValue("searchText", "");
        form.setFieldValue("searchView", null);
        searchWidget()
    }
    const onWidgetWidthChange = (widgetId: string, newWidth: number) => {
        let index = lstWiget.findIndex(x => x.key === widgetId);
        if (index > -1) {
            // Chỉ cập nhật khi chiều rộng "w" thay đổi
            if (lstWiget[index].w !== newWidth) {
                lstWiget[index].w = newWidth;  // Cập nhật giá trị "w" của widget
            }
        }

        // Cập nhật lại giá trị vào form và state
        setLstWiget([...lstWiget]);  // Đảm bảo cập nhật lại state
        form.setFieldsValue({
            widgets: lstWiget,  // Cập nhật lại các widget trong form
        });
    };

    const getMenuItems = (widgetId: string, isShow: boolean): MenuProps['items'] => [
        {
            label: (<div>{(isShow ?? false) ?
                <Space>
                    <IconlyLight type={'action-eye.svg'} />
                    {t('hide')}
                </Space> :
                <Space>
                    <IconlyLight type={'action-eye.svg'} />
                    {t('show')}
                </Space>
            }</div>
            ),
            key: '1',
            onClick: () => {
                onEdit(widgetId, !(isShow ?? false))
            },
        },
        {
            label: (
                <span>
                    <DeleteOutlined style={{ marginLeft: '5px', marginRight: '15px' }} />
                    {t('actionBtn.remove')}
                </span>
            ),
            danger: true,
            key: '2',
            onClick: () => {
                onDelete(widgetId)
            }
        },
    ];
    
    return (<>
        <PageTopTitleAndAction>
        </PageTopTitleAndAction>
        <Form form={form}
            layout='vertical'
            onFinish={debounce((d) => {
                onFinish(d).then()
            }, 250)}
            onFinishFailed={() => uiUtils.showCommonValidateForm()}>
            <div className="user-setting ord-container-box">
                <Row gutter={[16, 16]}>
                    <ColSpanResponsive span={8}>
                        <FloatLabel label={t('theme')} >
                            <Form.Item name='them' >
                                <OrdSelect datasource={useSelectTheme()} allowClear ></OrdSelect>
                            </Form.Item>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={16} className="text-end">
                        <Button type="default" onClick={onReset} >
                            {t('defaultSetting')}
                        </Button>
                        <Button htmlType="submit" type="primary" >
                            {t("save")}
                        </Button>
                    </ColSpanResponsive>
                    <ColSpanResponsive span={24}>
                        <FloatLabel label={t('widgetTitle')} >
                            <Row gutter={9}>
                                <Col span={4}>
                                    <Form.Item name='searchView' className='flex-auto'>
                                        <OrdSelect
                                            placeholder={t('showStatus')}
                                            datasource={{
                                                data: [
                                                    { value: true, label: t('show') },
                                                    { value: false, label: t('hide') },
                                                ]
                                            }}
                                            allowClear
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Form.Item name='searchText' className='flex-auto'>
                                        <Input placeholder={t("filterSearch")}
                                            allowClear
                                            autoFocus
                                        />
                                    </Form.Item>
                                </Col>
                                <Col span={8}>
                                    <Space>
                                        <Tooltip placement="top" title={t('search')}>
                                            <Button type='primary' className={'search-btn'}
                                                onClick={searchWidget}
                                                style={{ width: 104, height: 39 }}
                                                icon={<>
                                                    <IconlyLight width={22} type={'Search.svg'} />
                                                </>}>
                                                {t('search')}
                                            </Button>
                                        </Tooltip>
                                        <Tooltip placement="top" title={t('refreshDataTable')}>
                                            <Button className={'btn-other'} type='default' style={{ width: 140, height: 39 }}
                                                icon={<IconlyLight width={22} type={'Reload.svg'} />}
                                                onClick={debounce(resetClick, 250)}
                                            >
                                                {t('resetSearch')}
                                            </Button>
                                        </Tooltip>
                                    </Space>
                                </Col>
                            </Row>
                            <table className="min-w-full">
                                <thead className="ant-table-thead">
                                    <tr>
                                        <th className={thClassName + ' w-[30px] text-center'} >
                                            {t('stt')}
                                        </th>
                                        <th className={thClassName + ' w-[200px]'} >
                                            {t('Widget')}
                                        </th>
                                        <th className={thClassName + ' w-[60px] text-center'} >
                                            {t('width')}
                                        </th>
                                        <th className={thClassName + ' w-[60px] text-center'} >
                                            {t('show')}
                                        </th>
                                        <th className={thClassName + ' w-[60px] text-center'} >
                                            {t('action')}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <Form.List name="widgetsView">
                                        {(fields, { add, remove }) => (
                                            <>
                                                {fields.map(({ key, name, ...restField }, index) => {
                                                    const widgetId = form.getFieldValue(["widgetsView", name, "key"]);
                                                    const isShow = form.getFieldValue(["widgetsView", name, "show"]);
                                                    return (
                                                        <tr className="even:bg-gray-50 grid-form" key={key}>
                                                            <td className="text-center">
                                                                <span>{index + 1}</span>
                                                            </td>
                                                            <td>
                                                                <span>{tEnum('ComboEnum.WidgetEnum.' + widgetId)}</span>
                                                            </td>
                                                            <td style={{ padding: 5 }}>
                                                                <Form.Item {...restField} name={[name, "w"]} noStyle>
                                                                    <Select
                                                                        placeholder={t('placeholder')}
                                                                        style={{ width: '100%' }}
                                                                        onChange={(value) => onWidgetWidthChange(widgetId, value)}  // Truyền giá trị trực tiếp từ Select
                                                                       
                                                                    >
                                                                        <Select.Option value={3}>3</Select.Option>
                                                                        <Select.Option value={6}>6</Select.Option>
                                                                        <Select.Option value={12}>12</Select.Option>
                                                                    </Select>
                                                                </Form.Item>
                                                            </td>
                                                            <td className="text-center">
                                                                <Form.Item {...restField} name={[name, "show"]} valuePropName="checked" noStyle>
                                                                    <Checkbox onChange={(value) => onChangeShow(key, value, widgetId)} disabled></Checkbox>
                                                                </Form.Item>
                                                            </td>
                                                            <td className="text-center">
                                                                <Dropdown menu={{ items: getMenuItems(widgetId, isShow) }}>
                                                                    <Button style={{ width: 36, height: 36, borderColor: '#5e5a5a' }}
                                                                        icon={<IconlyLight type={'Group.svg'} />}>
                                                                    </Button>
                                                                </Dropdown>
                                                            </td>
                                                        </tr>)
                                                })}
                                            </>
                                        )}
                                    </Form.List>
                                </tbody>
                            </table>
                        </FloatLabel>
                    </ColSpanResponsive>
                    <Form.Item name='id' hidden >
                        <Input />
                    </Form.Item>
                    <Form.Item name='userId' hidden >
                        <Input />
                    </Form.Item>
                    <Form.Item name='widgets' hidden />
                </Row>
            </div>
        </Form>
    </>
    )
        ;
}
export default UserSetting;

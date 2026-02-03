import { ShopOutlined, StarTwoTone } from "@ant-design/icons";
import { Avatar, Button, Divider, Form, Modal, Segmented, Space } from "antd";
import React, { useEffect, useState } from "react";
import { useStore } from "@ord-store/index";
import { l } from "@ord-core/language/lang.utils";
import { useTranslation } from "react-i18next";
import CurrentShopUtil from "@ord-core/utils/currentShop.util";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { AuthorityApiResourceService } from "@api/my-shop/AuthorityApiResourceService";
import UiUtils from "@ord-core/utils/ui.utils";
import jwtUtils from "@ord-core/utils/jwt.utils";
import './SwitchShop.scss';

const SwitchShop = () => {
    const [shopName, setShopName] = useState(l.transCommon('selectShopPlaceholder'));
    const [shopId, setShopId] = useState<string>('');
    const { sessionStore } = useStore();
    const [open, setOpen] = useState(false);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [form] = Form.useForm();
    const [t] = useTranslation('shop-list');
    useEffect(() => {
        const currentShopId = CurrentShopUtil.getShop();
        if (!!currentShopId) {
            setShopId(currentShopId);
            const f = sessionStore.shops.find(x => x.shopIdHash === currentShopId);
            if (f) {
                setShopName(f.shopName || l.transCommon('selectShopPlaceholder'));
            }
        }
    }, [sessionStore.shops]);
    const onFinish = (values: any) => {
        const { shopId } = values;
        setShopCurrent(shopId);
    };
    const setShopCurrent = async (shopId: any) => {
        UiUtils.setBusy();
        try {
            const changeShopUtil = await AuthorityApiResourceService.changeShop({
                body: {
                    shopPublishViewId: shopId
                }
            });
            if (changeShopUtil.isSuccessful) {
                // @ts-ignore
                jwtUtils.saveToken(changeShopUtil.data!.accessToken);
                // @ts-ignore
                jwtUtils.saveRefreshToken(changeShopUtil.data!.refreshToken);
                CurrentShopUtil.setShop(shopId);
                location.reload();
            }

        } catch {

        } finally {
            UiUtils.clearBusy();
        }
    }

    const showModal = () => {
        const currentShopId = CurrentShopUtil.getShop();
        if (!!currentShopId) {
            setShopId(currentShopId);
        }
        setOpen(true);
    };

    const handleOk = () => {
        setConfirmLoading(true);
        form.submit();
    };

    const handleCancel = () => {
        setOpen(false);
    };

    return (
        <Space>
            <Button onClick={showModal} className="btn-other border-0" type="default"
                icon={<IconlyLight type={'Location.svg'} />} size="middle">
                <div className={'hidden ord-switch-shop-md:block'}>{shopName}</div>
            </Button>
            <Modal
                title={t('changeShopTitle')}
                open={open}
                okText={t('changeShop')}
                cancelText={t('actionBtn.close')}
                onOk={handleOk}
                confirmLoading={confirmLoading}
                // width={900}
                onCancel={handleCancel}>
                <div className='text-center shop-form'>
                    <Form form={form} onFinish={onFinish} layout="vertical" autoComplete="off">
                        <Form.Item name='shopId' initialValue={shopId}>
                            <Segmented size="middle" vertical
                                options={[
                                    ...sessionStore.shops.map(it => {
                                        return {
                                            label: (<>
                                                <div style={{ padding: '10px 0 10px 10px', minWidth: '300px' }}>
                                                    <div style={{ textAlign: "left" }}>
                                                        {!it.isMain ?
                                                            <Avatar
                                                                style={{ backgroundColor: '#87d068' }}
                                                                icon={<ShopOutlined />} /> :
                                                            <Avatar
                                                                style={{ backgroundColor: '#87d068' }}
                                                                icon={<StarTwoTone twoToneColor="white"/>} />
                                                        }
                                                        <span style={{ textAlign: "left", textWrap: "pretty", marginTop: 3, marginLeft: 10 }} >
                                                            {/* <b>{it.shopCode?.toLocaleUpperCase()}</b> -  */}
                                                            {it.shopName}</span>
                                                    </div>
                                                </div>
                                                <Divider type="horizontal" style={{ margin: 0 }} />
                                            </>
                                            ),
                                            value: it.shopIdHash,
                                        }
                                    }),
                                ]}
                            />

                        </Form.Item>
                    </Form>
                </div>

            </Modal>
        </Space>
    )
}
export default SwitchShop;

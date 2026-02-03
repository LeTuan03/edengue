import {useTranslation} from "react-i18next";
import {Button, Col, Form, Input, Row, Space, Tooltip} from "antd";
import React, {useRef} from "react";
import {ISearchProp} from "@ord-components/forms/search/ISearchProp";
import {useResponsiveSpan} from "@ord-core/hooks/useResponsiveSpan";
import {debounce} from "lodash";
import {useHotkeys} from "react-hotkeys-hook";
import useAutoFocus from "@ord-core/hooks/useAutoFocus";
import {HotKeyScope} from "@ord-core/AppConst";
import {IconlyLight} from "@ord-components/icon/IconlyLight";

interface SearchFilterTextProp extends ISearchProp {
    onReset?: () => void;
    hasAdvanceSearchBtn?: boolean;
    ignoreAutoFocus?: boolean;
    placeHolder?: string;
}

export const SearchFilterText = (props: SearchFilterTextProp) => {
    const {t} = useTranslation('common');
    const {hasAdvanceSearchBtn, placeHolder, ...rest} = props;
    const form = Form.useFormInstance();
    const inputSearch = props.ignoreAutoFocus == true ? useRef(null) : useAutoFocus();
    const btnSearch = useRef(null);
    const resetClick = () => {
        if (props.onReset) {
            props.onReset();
        }
        if (form) {
            form.setFieldValue('extendResetTick', Number(new Date()));
        }
    }

    // useHotkeys('F3', (event) => {
    //     // @ts-ignore
    //     inputSearch.current.focus();
    //     if (btnSearch.current && inputSearch.current) {
    //         // @ts-ignore
    //         btnSearch.current.click();
    //     }
    //     event.preventDefault();
    // }, {scopes: [form.getFieldValue('hotKeyScopeId') || HotKeyScope.crudPageBase], enableOnFormTags: true});

    const onShowAdvanceSearch = () => {
        form.setFieldValue('isShowAdvanceSearch', !!!isShowAdvanceSearch_w);
    }
    const isShowAdvanceSearch_w = Form.useWatch('isShowAdvanceSearch', form);
    return (<>
        <Col {...rest} {...useResponsiveSpan(props?.span || 6)}>
            <Row gutter={9}>
                <Col flex="1 1 150px">
                    <Space.Compact style={{width: '100%'}}>
                        <Form.Item name='filter' className='flex-auto'>
                            <Input placeholder={placeHolder ? placeHolder : t("filterSearch")}
                                   allowClear
                                   autoFocus
                                   ref={inputSearch}/>
                        </Form.Item>
                    </Space.Compact>
                </Col>
                <Col flex={'0 1 ' + (hasAdvanceSearchBtn ? 215 : 40) + 'px'}>
                    <Space>
                        <Tooltip placement="top" title={t('search')}>
                            <Button type='primary' htmlType={'submit'} className={'search-btn'} ref={btnSearch}
                                    style={{width: 104, height: 39}}
                                    icon={<>
                                        <IconlyLight width={22} type={'Search.svg'}/>
                                    </>}>
                                    {t('search')}
                            </Button>
                        </Tooltip>
                        <Tooltip placement="top" title={t('refreshDataTable')}>
                            <Button className={'btn-other'} type='default' style={{width: 140, height: 39}}
                                    icon={<IconlyLight width={22} type={'Reload.svg'}/>}
                                    onClick={debounce(resetClick, 250)}>
                                {t('resetSearch')}
                            </Button>
                        </Tooltip>
                    </Space>
                </Col>
            </Row>
            <Row gutter={9}>
                {
                    hasAdvanceSearchBtn &&
                    <Button type="link" onClick={onShowAdvanceSearch} className="advanced-search-btn">
                        {isShowAdvanceSearch_w ? t('hiddenSearchAdvance') : t("showSearchAdvance")}
                        {isShowAdvanceSearch_w ? <IconlyLight type={'up.svg'}/> : <IconlyLight type={'down.svg'}/>}
                    </Button>
                }
            </Row>
        </Col>
            <Form.Item noStyle name='extendResetTick' hidden>
                <Input/>
            </Form.Item>
            <Form.Item noStyle name='isShowAdvanceSearch' initialValue={false} hidden>
                <Input/>
            </Form.Item>
    </>);
}

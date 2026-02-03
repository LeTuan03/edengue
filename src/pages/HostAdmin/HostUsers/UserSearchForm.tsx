import {Col, Form, FormInstance} from "antd";
import React from "react";
import {useTranslation} from "react-i18next";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {SearchIsActived} from "@ord-components/forms/search/SearchIsActived";

export const UserSearchForm = (props: {
    searchFormRef: FormInstance
}) => {
    const {t} = useTranslation('common');
    return (<>
        <SearchIsActived span={4}/>
        <SearchFilterText span={8}/>
    </>);
}

import React from "react";
import {SearchFilterText} from "@ord-components/forms/search/SearchFilterText";
import {SearchIsActived} from "@ord-components/forms/search/SearchIsActived";

interface ISearchProp {
    placeHolder?: string
}
export const SearchFilterAndIsActived = (prop?: ISearchProp) => {
    return (<>
        <SearchIsActived/>
        <SearchFilterText span={10} placeHolder={prop?.placeHolder}/>
    </>);
}

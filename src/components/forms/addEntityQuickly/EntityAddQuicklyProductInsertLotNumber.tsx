import {observer} from "mobx-react-lite";
import {ProductGroupDto} from "@api/index.defs";
import React from "react";
import {EntityAddQuickly} from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";
import ProductInventoryLotUpsertModal from "@pages/ProductManagement/Product/forms/stock/upgrade/ProductInventoryLotUpsertModal";

export const EntityAddQuicklyProductInsertLotNumber = observer((props: {
    onSavedSuccess: (newEntity: ProductGroupDto) => void,
    title: string,
}) => {
    return (<>
        <EntityAddQuickly
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={ProductInventoryLotUpsertModal}
            translationKey="product"
            modalWidth={700}
            titleCustom={props.title}
        />
    </>);
});

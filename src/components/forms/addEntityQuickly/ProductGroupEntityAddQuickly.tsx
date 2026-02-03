import {observer} from "mobx-react-lite";
import {ProductGroupDto} from "@api/index.defs";
import React from "react";
import {ProductGroupCreateOrUpdateForm} from "@pages/ProductManagement/ProductGroup/forms/CreateOrUpdateForm";
import {ProductGroupApiResourceService} from "@api/my-shop/ProductGroupApiResourceService";
import {EntityAddQuickly} from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";

export const ProductGroupEntityAddQuickly = observer((props: {
    onSavedSuccess: (newEntity: ProductGroupDto) => void
}) => {
    return (<>
        <EntityAddQuickly
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={ProductGroupCreateOrUpdateForm}
            apiService={ProductGroupApiResourceService.create}
            translationKey="product-group-list"
            modalWidth={600}
        />
    </>);
});

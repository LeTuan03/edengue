import { observer } from "mobx-react-lite";
import { MoveReasonTypeDto, ProductGroupDto } from "@api/index.defs";
import React, { useState } from "react";
import { EntityAddQuickly } from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";
import { AccountMoveReasonTypeDto, CommonResultDto, PartnerDto, PartnerTypeEnum } from "@api/my-shop/index.defs";
import { SupplierApiResourceService } from "@api/my-shop/SupplierApiResourceService";
import { PartnerCustomerEntityForm } from "@pages/Partner/Customer/Forms/PartnerCustomerEntityForm";
import { CustomerApiResourceService } from "@api/my-shop/CustomerApiResourceService";

export const PartnerCustomerEntityAddQuickly = observer((props: {
    onSavedSuccess: (newEntity: PartnerDto) => void;
    titleCustom?: string
}) => {
    return (<>
        <EntityAddQuickly
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={PartnerCustomerEntityForm}
            apiService={CustomerApiResourceService.createOrUpdate}
            translationKey="customer"
            titleCustom={props.titleCustom}
            modalWidth={1200}
        />
    </>);
});

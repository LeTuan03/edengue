import { observer } from "mobx-react-lite";
import { MoveReasonTypeDto, ProductGroupDto } from "@api/index.defs";
import React, { useState } from "react";
import { EntityAddQuickly } from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";
import { AccountMoveReasonTypeDto, CommonResultDto, PartnerDto, PartnerTypeEnum } from "@api/my-shop/index.defs";
import { CustomerApiResourceService } from "@api/my-shop/CustomerApiResourceService";
import { PartnerSupplierEntityForm } from "@pages/Partner/CustomerSupplier/Forms/PartnerSupplierEntityForm";
import { SupplierApiResourceService } from "@api/my-shop/SupplierApiResourceService";

export const PartnerSupplierEntityAddQuickly = observer((props: {
    onSavedSuccess: (newEntity: PartnerDto) => void;
    titleCustom?: string
}) => {
    return (<>
        <EntityAddQuickly
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={PartnerSupplierEntityForm}
            apiService={SupplierApiResourceService.createOrUpdate}
            translationKey="customer-supplier"
            titleCustom={props.titleCustom}
            modalWidth={1200}
        />
    </>);
});

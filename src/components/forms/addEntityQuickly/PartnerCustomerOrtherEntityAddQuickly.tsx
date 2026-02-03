import { observer } from "mobx-react-lite";
import { MoveReasonTypeDto, ProductGroupDto } from "@api/index.defs";
import React, { useState } from "react";
import { EntityAddQuickly } from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";
import { AccountMoveReasonTypeDto, CommonResultDto, PartnerDto, PartnerTypeEnum } from "@api/my-shop/index.defs";
import { OtherPartnerApiResourceService } from "@api/my-shop/OtherPartnerApiResourceService";
import { PartnerCustomerOrtherEntityForm } from "@pages/Partner/CustomerOrther/Forms/PartnerCustomerOrtherEntityForm";

export const PartnerCustomerOrtherEntityAddQuickly = observer((props: {
    onSavedSuccess: (newEntity: PartnerDto) => void;
    titleCustom?: string
}) => {
    return (<>
        <EntityAddQuickly
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={PartnerCustomerOrtherEntityForm}
            apiService={OtherPartnerApiResourceService.createOrUpdate}
            translationKey="customer-orther"
            titleCustom={props.titleCustom}
            modalWidth={800}
        />
    </>);
});

import { observer } from "mobx-react-lite";
import { MoveReasonTypeDto, ProductGroupDto } from "@api/index.defs";
import React from "react";
import { EntityAddQuickly } from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";
import { AccountMoveReasonTypeApiResourceService } from "@api/my-shop/AccountMoveReasonTypeApiResourceService";
import { AccountMoveReasonTypeDto } from "@api/my-shop/index.defs";
import { CreateOrUpdateReasonTypeForm } from "@pages/AccountantManagement/reasonType/CreateOrUpdateReasonTypeForm";

export const AccountMoveReasonTypeEntityAddQuickly = observer((props: {
    onSavedSuccess: (newEntity: AccountMoveReasonTypeDto) => void;
    titleCustom?: string 
}) => {
    return (<>
        <EntityAddQuickly
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={CreateOrUpdateReasonTypeForm}
            apiService={AccountMoveReasonTypeApiResourceService.createOrUpdate}
            translationKey="reason-type"
            titleCustom={props.titleCustom}
            modalWidth={600}
        />
    </>);
});

import { observer } from "mobx-react-lite";
import { MoveReasonTypeDto, ProductGroupDto } from "@api/index.defs";
import React, { useState } from "react";
import { EntityAddQuickly } from "@ord-components/forms/addEntityQuickly/EntityAddQuickly";
import { AccountMoveReasonTypeDto, CommonResultDto, PartnerDto, PartnerTypeEnum } from "@api/my-shop/index.defs";
import { OtherPartnerApiResourceService } from "@api/my-shop/OtherPartnerApiResourceService";
import { PartnerCustomerOrtherEntityForm } from "@pages/Partner/CustomerOrther/Forms/PartnerCustomerOrtherEntityForm";
import { UserEntityForm } from "@pages/Admin/Users/CreateOrUpdateModal/Forms/UserEntityForm";
import { EntityAddQuicklyForUser } from "./EntityAddQuicklyForUser";
import { UserApiResourceService } from "@api/my-shop/UserApiResourceService";

export const UserEntityAddQuickly = observer((props: {
    onSavedSuccess: (newEntity: PartnerDto) => void;
    titleCustom?: string
}) => {

    return (<>
        <EntityAddQuicklyForUser
            onSavedSuccess={props.onSavedSuccess}
            entityFormComponent={UserEntityForm}
            apiService={UserApiResourceService.createUser}
            translationKey="user-list"
            titleCustom={props.titleCustom}
            modalWidth={1200}
        />
    </>);
});

import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import { IOrdSelectOption } from "@ord-components/forms/select/OrdSelect";
import { useTranslation } from "react-i18next";

export const useSelectApprovalStatus = (): SelectDataSource => {
    const { t } = useTranslation('post-report'); // Dùng useTranslation để lấy t

    return {
        data: [
            { label: t("APPROVED"), value: "APPROVED" },
            { label: t("REJECTED"), value: "REJECTED" },
            { label: t("PENDING"), value: "PENDING" },
        ],
    };
};
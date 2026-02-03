import { MessageTypeEnum } from "@api/my-shop/index.defs";
import { SelectDataSource } from "@ord-components/forms/select/selectDataSource/selectDataSource";
import { useSelectDataSource } from "@ord-core/hooks/useSelectDataSource";
import { useTranslation } from "react-i18next";

export const useSelectMessageType = (): SelectDataSource => {
  const { t } = useTranslation("message");
  const key = `messageType`;

  return useSelectDataSource(key, async () => {
    return [
      {
        value: MessageTypeEnum.ZNS,
        label: t("ZNS"),
      },
      {
        value: MessageTypeEnum.SMS,
        label: t("SMS"),
      },
    ];
  });
};

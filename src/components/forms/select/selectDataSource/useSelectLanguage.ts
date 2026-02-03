import { SelectDataSource } from "./selectDataSource";

export const useSelectLanguage = (): SelectDataSource => {
    return {
        data: [
            { label: "Tiếng Việt", value: "VI" },
            { label: "English", value: "EN" }
        ]
    };
};

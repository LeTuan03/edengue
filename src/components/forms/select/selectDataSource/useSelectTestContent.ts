import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";

export const useSelectTestContent = (): SelectDataSource => {
    const key = 'testContent';

    return useSelectDataSource(key, async () => {
        return [{
            value: "TC",
            label: "TC",
        }, {
            value: "CD",
            label: "CD",
        }];
    });
};

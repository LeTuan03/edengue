import {useHotkeys} from "react-hotkeys-hook";

interface UseGlobalHotkeysProps {
    onF8?: (event: KeyboardEvent) => void;
    onF10?: (event: KeyboardEvent) => void;
    enabled?: boolean;
    scopeName?: string;
}

export const useHotKeySaveAndClose = ({
                                          onF8,
                                          onF10,
                                          enabled = true,
                                          scopeName = 'global-hotkeys'
                                      }: UseGlobalHotkeysProps) => {
    useHotkeys(
        "F8",
        (event) => {
            if (onF8) onF8(event);
            event.preventDefault();
        },
        {
            scopes: scopeName,
            enableOnFormTags: true,
            enabled,
        }
    );

    useHotkeys(
        "F10",
        (event) => {
            if (onF10) onF10(event);
            event.preventDefault();
        },
        {
            scopes: scopeName,
            enableOnFormTags: true,
            enabled,
        }
    );
};

import {InputNumber, InputNumberProps} from "antd";
import Utils from "@ord-core/utils/utils";
import NumberUtil from "@ord-core/utils/number.util";

export interface DecimalNumberInputProp extends InputNumberProps<number> {
    decimalLimit?: number; // Số chữ số thập phân
    integerLimit?: number; // Số chữ số phần nguyên
    isOnlyNumberInput?: boolean; // Chỉ cho phép nhập số
    allowNegative?: boolean; // Cho phép nhập số âm
}

export const DecimalNumberInput = (props: DecimalNumberInputProp) => {
    const {
        integerLimit = 13,
        decimalLimit = 5,
        allowNegative,
        isOnlyNumberInput,
        ...restProps
    } = props;

    const formatNumberWithCommas = (value: number | undefined): string => {
        if (!!value) {
            return NumberUtil.formatNumber(value);
        }
        return '';
    };

    const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
        const charCode = event.which || event.keyCode;
        const charStr = String.fromCharCode(charCode);
        const cursorPosition = event.currentTarget.selectionStart;
        const currentValue = event.currentTarget.value;
        const isInputIntegerPart = getIsInputIntegerPart(currentValue || '', cursorPosition || 0);

        let [integerPart, decimalPart] = currentValue
            .replace('-', '')
            .replace(/,/g, '')
            .split('.');
        if (integerPart) {
            integerPart = integerPart.replace(/,/g, '');
        }
        // Xử lý khi chỉ cho phép nhập số
        if (isOnlyNumberInput) {
            if (!/\d/.test(charStr)) {
                event.preventDefault();
                return;
            }
            if (currentValue.replace(/,/g, '').length >= integerLimit) {
                event.preventDefault();
                return;
            }
            return;
        } else {
            if (
                !/[\d.-]/.test(charStr) || // Chỉ cho phép số, dấu '.' và '-'
                (charStr === '.' && currentValue.includes('.')) || // Không cho phép nhiều dấu '.'
                (charStr === '-' && (currentValue.includes('-') || !allowNegative)) || // Không cho phép nhiều dấu '-' hoặc không cho phép số âm
                (charStr === '-' && currentValue.length > 0) // Dấu '-' chỉ được ở đầu
            ) {
                event.preventDefault();
                return;
            }
        }
        // Giới hạn độ dài phần nguyên
        if (integerPart && integerPart.length > integerLimit) {
            event.preventDefault();
            return;
        }

        if (integerPart.length == integerLimit) {

            if (/\d/.test(charStr) && (currentValue.indexOf('.') == -1 || isInputIntegerPart)) {
                event.preventDefault();
                return;
            }
        }
        if (!decimalPart) {
            if (integerLimit == integerPart.length
                && /\d/.test(charStr)
                && currentValue.indexOf('.') == -1) {
                event.preventDefault();
                return;
            }
        } else {
            const cursorPosition = event.currentTarget.selectionStart;
            if (cursorPosition == currentValue.length &&
                decimalLimit && decimalPart.length == decimalLimit) {
                event.preventDefault();
                return;
            }
        }
    };
    const getIsInputIntegerPart = (currentValue: string, cursorPosition: number) => {
        const splitCommas = currentValue.split('.');
        if (splitCommas.length == 1) {
            return true;
        }
        return cursorPosition <= splitCommas[0].length;
    }
    const truncateDecimals = (value: string): number => {
        if (Utils.isNullOrEmpty(value)) {
            return null as unknown as number;
        }
        return +value;
    }
    return (
        <InputNumber<number>
            className="w-full"
            {...restProps}
            formatter={formatNumberWithCommas}
            parser={(value) => {
                if (value) {
                    const parsedValue = value.replace(/\$\s?|(,*)/g, '');
                    const [integerPart, decimalPart] = parsedValue.split('.');

                    const limitedIntegerPart = integerLimit
                        ? integerPart.slice(0, integerLimit)
                        : integerPart;

                    const limitedDecimalPart = decimalPart
                        ? decimalPart.slice(0, decimalLimit)
                        : '';

                    const finalValue = limitedDecimalPart
                        ? `${limitedIntegerPart}.${limitedDecimalPart}`
                        : limitedIntegerPart;

                    return truncateDecimals(finalValue);
                }
                return '' as unknown as number;
            }}
            onKeyPress={handleKeyPress}
        />
    );
}

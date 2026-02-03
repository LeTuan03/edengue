

class NumberUtil {
    formatNumber(numberValue : number | null, integerLimit = 20, decimalLimit = 5) {
        if(numberValue === 0)
            return '0';
        if (!numberValue) {
            return '';
        }
        return this.formatString(numberValue.toString(), integerLimit, decimalLimit) || '';
    }

    formatString(numberStr: string | null, integerLimit = 20, decimalLimit = 5) {
        if (!numberStr) {
            return null;
        }
        const isNegative = numberStr.includes('-');
        const absoluteValue = numberStr.replace(/-/, '');
        const [integerPart, decimalPart] = absoluteValue.split('.');
        const limitedIntegerPart = integerLimit
            ? integerPart.slice(0, integerLimit)
            : integerPart;

        const formattedInteger = limitedIntegerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

        const limitedDecimalPart = decimalPart
            ? decimalPart.slice(0, decimalLimit)
            : '';

        const result = limitedDecimalPart
            ? `${formattedInteger}.${limitedDecimalPart}`
            : formattedInteger;

        return isNegative ? `-${result}` : result;

    }
}

export default new NumberUtil();

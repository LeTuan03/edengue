import {ReadDataExcelBase} from "@ord-components/excel/readDataExcelBase";
import {CountryStateDto} from "@api/my-shop/index.defs";

export class ReadDataExcel extends ReadDataExcelBase<CountryStateDto> {
    fieldLength = 0;
    mapHeader(headerExcel: string) {
        if (headerExcel.indexOf('ma') > -1) {
            this.fieldLength++;
            return 'stateCode';
        }
        if (headerExcel.indexOf('ten') > -1) {
            this.fieldLength++;
            return 'stateName';
        }
        if (headerExcel.indexOf('ten tieng anh') > -1) {
            this.fieldLength++;
            return 'stateEnglish';
        }
        if (headerExcel.indexOf('cap') > -1) {
            this.fieldLength++;
            return 'stateLevel';
        }
        if (!!headerExcel) {
            throw new Error("notDataOrIncorrectFile");
        }

        return null;
    }

    parseCellValue2Data(header: string, cellValue: any, newItem: CountryStateDto): void {
        if (header) {
            // @ts-ignore
            newItem[header] = cellValue;
        }
    }

}

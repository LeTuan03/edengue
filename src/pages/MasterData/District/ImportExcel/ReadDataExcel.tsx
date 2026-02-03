import { CountryDistrictDto } from "@api/my-shop/index.defs";
import { ReadDataExcelBase } from "@ord-components/excel/readDataExcelBase";

export class ReadDataExcel extends ReadDataExcelBase<CountryDistrictDto> {
    fieldLength = 0;
    mapHeader(headerExcel: string) {
        if (headerExcel.indexOf('ma') > -1 && headerExcel.indexOf('ma tp') == -1) {
            this.fieldLength++;
            return 'districtCode';
        }
        if (headerExcel.indexOf('ten') > -1 && headerExcel.indexOf('ten tieng anh') == -1) {
            this.fieldLength++;
            return 'districtName';
        }
        if (headerExcel.indexOf('ten tieng anh') > -1) {
            this.fieldLength++;
            return 'districtEnglish';
        }
        if (headerExcel.indexOf('cap') > -1) {
            this.fieldLength++;
            return 'districtLevel';
        }
        if (headerExcel.indexOf('ma tp') > -1) {
            this.fieldLength++;
            return 'stateCode';
        }
        if (headerExcel.indexOf('tinh / thanh pho') > -1) {
            this.fieldLength++;
            return 'stateName';
        }

        if (!!headerExcel) {
            throw new Error("notDataOrIncorrectFile");
        }

        return null;
    }

    parseCellValue2Data(header: string, cellValue: any, newItem: any): void {
        if (header) {
            // @ts-ignore
            newItem[header] = cellValue;
        }
    }

}

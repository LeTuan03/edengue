import Utils from "@ord-core/utils/utils";

export abstract class ReadDataExcelBase<TData> {
    isIncludeRowIndex = false;

    mapData(jsonData: any[][], headerRow: number): TData[] {
        if (!jsonData || !(jsonData.length > 0)) {
            return [];
        }
        const items: TData[] = [];
        const lstHeaderName: string[] = [];
        jsonData.forEach((row, index) => {
            let finish = false;
            if (index >= headerRow) {
                
                if (lstHeaderName.length === 0) {
                    const fts = row.map(it => {
                        return Utils.toLowerCaseNonAccentVietnamese(it);
                    });
                    fts.forEach(it => {
                        const header = this.mapHeader(it);
                        if (!!header) {
                            if (lstHeaderName.length === 0 && this.isIncludeRowIndex) {
                                lstHeaderName.push('rowId');
                            }
                            lstHeaderName.push(header);
                        }
                    });
                } else {
                    if (finish){
                        return;
                     }
                    if (row && row.length > 0) {
                        // @ts-ignore
                        const newItem: TData = {};
                        let idx = 0;
                        row.forEach(cellValue => {
                            if (cellValue == 'Cộng'){
                                finish = true;
                            }
                            if (cellValue != '') {
                                try {
                                    this.parseCellValue2Data(lstHeaderName[idx], cellValue, newItem);
                                } catch {

                                }
                            }
                            idx++;
                        });
                        if (!finish){
                            items.push(newItem);
                        }
                    }
                }
            }
        });
        return items;
    }

    abstract mapHeader(headerExcel: string): string | null;

    abstract parseCellValue2Data(header: string, cellValue: any, newItem: TData): void;
}

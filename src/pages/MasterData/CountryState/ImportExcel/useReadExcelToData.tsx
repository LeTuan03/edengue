import {useEffect, useState} from "react";
import * as XLSX from "xlsx";
import XlsxUtil from "@ord-core/utils/xlsx.util";
import { useTranslation } from "react-i18next";
import { ReadDataExcel } from "./readDataExcel";
const FIELD_LENGTH = 4;

const useReadExcelToData = (binaryStrExcel: string) => {
    const {t} = useTranslation("contry-state")
    const [data, setData] = useState<any[]>([]);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        try {
            setError('');
            if (!binaryStrExcel) {
                setData([]);
                return;
            }
            const workbook = XLSX.read(binaryStrExcel, {type: 'binary'});
            const jsonData = XlsxUtil.readTableData(workbook, 0);
            const readData = new ReadDataExcel();
            readData.fieldLength = 0;
            const items: any[] = readData.mapData(jsonData  as any, 2);
            if (readData.fieldLength != FIELD_LENGTH) {
                setData([]);
                throw new Error('notDataOrIncorrectFile');
            }

            if (!items?.length) {
                setData([]);
                throw new Error('notDataOrIncorrectFile');
            }

            setData(items || []);
        } catch (ex) {
            // @ts-ignore
            setError(ex?.message);
        }
    }, [binaryStrExcel]);
    return {data, error}
}
export default useReadExcelToData;

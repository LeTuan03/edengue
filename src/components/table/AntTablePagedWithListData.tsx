import React, { useState } from "react";
import { Table, Pagination } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useTranslation } from "react-i18next";

interface CustomTableProps<T> {
  items: T[]; // Dữ liệu bảng
  columns: ColumnsType<T>; // Cấu hình cột
}

const AntTablePagedWithListData = <T extends object>({ items, columns }: CustomTableProps<T>) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [t] = useTranslation();
  const handlePageChange = (page: number, size?: number) => {
    setCurrentPage(page);
    if (size) setPageSize(size);
  };

  return (
    <div>
      <Table
        key={'id'}
        columns={columns}
        dataSource={items.slice((currentPage - 1) * pageSize, currentPage * pageSize)}
        pagination={false}
        scroll={{ x: "max-content" }}
      />
      <div className="custom-pagination mt-3 flex flex-wrap items-center justify-between">
        <div>
          <span className="me-1">{t('totalRecord')}:</span>
          <span className="font-semibold">{items.length} {t('record')}</span>
        </div>
        <div className="flex items-center">
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={items.length}
            showSizeChanger
            onChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default AntTablePagedWithListData;

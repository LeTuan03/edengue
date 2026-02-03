import React, { useRef } from "react";
import OrdCrudPage, { IActionBtn } from "@ord-components/crud/OrdCrudPage";
import { useStore } from "@ord-store/index";
import { TableColumnsType, Dropdown, Button, Space, Modal } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { DownOutlined, FileExcelOutlined, ImportOutlined } from "@ant-design/icons";
import { MenuProps } from "antd/lib";
import { useNavigate } from "react-router-dom";
import { CommonResultDtoBoolean, CommonResultDtoString } from "@api/my-shop/index.defs";
import { HamletCreateOrUpdateForm } from "./CreateOrUpdateForm";
import { HamletFilter } from "@pages/MasterData/Hamlet/HamletFilter";
import { HamletApiResourceService } from "@api/my-shop/HamletApiResourceService";
import uiUtils from "@ord-core/utils/ui.utils";
import FileSaver from "file-saver";

const Hamlet: React.FC = () => {
    const { hamletStore: mainStore } = useStore();
    const { t } = useTranslation('hamlet');
    const navigate = useNavigate();
    const filterRef = useRef<any>();

    const columns: TableColumnsType<any> = TableUtil.getColumns([
        {
            title: 'hamletCode',
            dataIndex: 'code',
            width: 100,
            sorter: true
        },
        {
            dataIndex: 'fullName',
            title: 'hamletName',
            width: 200,
            sorter: true
        },
        {
            dataIndex: 'communeName',
            title: 'communeName',
            width: 200,
            sorter: true
        },
        // {
        //     dataIndex: 'districtName',
        //     title: 'districtName',
        //     width: 200,
        //     sorter: true
        // },
        {
            dataIndex: 'provinceName',
            title: 'provinceName',
            width: 200,
        },
    ], {
        actions: [
            {
                title: 'view',
                permission: 'MasterData.Hamlet',
                onClick: (d) => {
                    mainStore.openViewDetailModal(d);
                }
            },
            {
                title: 'edit',
                permission: 'MasterData.Hamlet.CreateOrUpdate',
                onClick: (d) => {
                    mainStore.openUpdateModal(d);
                }
            },
            {
                title: 'remove',
                permission: 'MasterData.Hamlet.Remove',
                onClick: (d) => {
                    mainStore.openRemoveById(d);
                }
            }
        ],
        ns: mainStore.getNamespaceLocale()
    }
    );


    const excelItems: MenuProps["items"] = [
        {
            key: "import",
            label: (
                <Space>
                    <ImportOutlined />
                    {t("actionBtn.importExcel")}
                </Space>
            )
        }
    ];
    const onExcelMenuClick: MenuProps["onClick"] = ({ key }) => {
        if (key === "import") {
            navigate("/master-data/ward/import-excel");
        }
    };

    const syncHamlet = () => {
        uiUtils.setBusy();
        HamletApiResourceService.syncHamlet()
            .then((_: CommonResultDtoBoolean) => { })
            .catch(() => { })
            .finally(() => uiUtils.clearBusy());
    };

    const removeHamlet = () => {
        const filterValues = filterRef.current?.getValues?.();
        Modal.confirm({
            title: 'Xác nhận xóa',
            content: 'Bạn có chắc chắn muốn xóa các thôn/xóm theo điều kiện lọc hiện tại?',
            okText: 'Xóa',
            cancelText: 'Hủy',
            okType: 'danger',
            onOk: () => {
                uiUtils.setBusy();
                return HamletApiResourceService.removeByCondition({
                    body: {
                        provinceCode: filterValues.provinceCode,
                        // districtCode: filterValues.districtCode,
                        communeId: filterValues.communeId,
                        filter: filterValues.filter
                    }
                })
                    .then((result: CommonResultDtoString) => {
                        if (result.isSuccessful) {
                            uiUtils.showSuccess(result.data);
                        }
                    })
                    .catch(() => { })
                    .finally(() => uiUtils.clearBusy());
            }
        });
    };

    const handlerExcel = async () => {
        try {
            uiUtils.setBusy();
            const blobResult = (await HamletApiResourceService.exportExcelReport(
                { body: { ...mainStore.searchFormRef?.getFieldsValue() } },
                { responseType: "blob" }
            )) as any;

            const now = new Date();
            const pad = (n: number) => n.toString().padStart(2, "0");
            const formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(
                now.getHours()
            )}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;
            const fileName = `${t("fileExcel.FileReportName").replace(".xlsx", "")} ${formattedDate}.xlsx`;

            FileSaver.saveAs(blobResult, fileName);
        } catch {
            uiUtils.showCommonValidateForm();
        } finally {
            uiUtils.clearBusy();
        }
    };

    const updateHamletNameByFullName = async () => {
        uiUtils.setBusy();
        try {
            const result = await HamletApiResourceService.updateHamletNameByFullName();
            if (result.isSuccessful) {
                uiUtils.showSuccess(t("success"));
                mainStore.refreshGridData();
            } else {
                uiUtils.showError(result.errorTranslate || "Error");
            }
        } catch {
            uiUtils.showError(t("API call failed"));
        } finally {
            uiUtils.clearBusy();
        }
    };

    const updateHamletNameAllReport = async () => {
        uiUtils.setBusy();
        try {
            const result = await HamletApiResourceService.updateHamletNameAllReport();
            if (result.isSuccessful) {
                uiUtils.showSuccess(t("success"));
            } else {
                uiUtils.showError(result.errorTranslate || "Error");
            }
        } catch {
            uiUtils.showError(t("API call failed"));
        } finally {
            uiUtils.clearBusy();
        }
    };


    const actionItems: MenuProps["items"] = [
        {
            key: "sync",
            label: <Space>{t("Đồng bộ TCQG")}</Space>
        },
        {
            key: "removeByCond",
            label: <Space>{t("Xóa thôn xóm với điều kiện")}</Space>
        },
        {
            key: "normalize",
            label: <Space>{t("Chuẩn hóa tên thôn")}</Space>
        },
        {
            key: "updateReport",
            label: <Space>{t("Cập nhật tên thôn cho báo cáo")}</Space>
        }
    ];
    const onActionMenuClick: MenuProps["onClick"] = ({ key }) => {
        switch (key) {
            case "sync":
                syncHamlet();
                break;
            case "removeByCond":
                removeHamlet();
                break;
            case "normalize":
                updateHamletNameByFullName();
                break;
            case "updateReport":
                updateHamletNameAllReport();
                break;
        }
    };

    const topActions: IActionBtn[] = [
        // {
        //     content: (
        //         <Dropdown menu={{ items: actionItems, onClick: onActionMenuClick }} trigger={["hover"]}>
        //             <Button
        //                 style={{ background: "#007cba", borderColor: "#007cba", color: "#fff" }}
        //                 onMouseEnter={(e) => {
        //                     e.currentTarget.style.background = "#006aa6";   
        //                     e.currentTarget.style.borderColor = "#006aa6"
        //                 }}
        //                 onMouseLeave={(e) => {
        //                     e.currentTarget.style.background = "#007cba";
        //                     e.currentTarget.style.borderColor = "#007cba";
        //                 }}
        //             >
        //                 <Space>
        //                     {t("Thao tác")}
        //                     <DownOutlined />
        //                 </Space>
        //             </Button>
        //         </Dropdown>
        //     ),
        //     permission: "MasterData.Hamlet.CreateOrUpdate"


        // },
        {
            title: "exportExcel",
            permission: "MasterData.Hamlet.CreateOrUpdate",
            onClick: () => {
                handlerExcel().then();
            }
        },
        // {
        //     content: (
        //         <Dropdown
        //             className={"btn-secondary"}
        //             menu={{ items: excelItems, onClick: onExcelMenuClick }}
        //             trigger={["hover"]}
        //         >
        //             <Button>
        //                 <Space>
        //                     <FileExcelOutlined />
        //                     {t("actionBtn.actionExcel")}
        //                     <DownOutlined />
        //                 </Space>
        //             </Button>
        //         </Dropdown>
        //     ),
        //     permission: "MasterData.Hamlet.CreateOrUpdate"
        // },
        {
            title: "addNew",
            permission: "MasterData.Hamlet.CreateOrUpdate",
            onClick: () => {
                mainStore.openCreateModal();
            }
        },

    ];

    return (
        <>
            <OrdCrudPage
                stored={mainStore}
                topActions={topActions}
                columns={columns}
                searchForm={() => <HamletFilter ref={filterRef} />}
                entityForm={() => <HamletCreateOrUpdateForm />}
            />
        </>
    );
};

export default Hamlet;

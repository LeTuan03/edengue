import React, { useEffect, useRef, useState } from "react";
import { Button, Col, Row } from "antd";
import { useTranslation } from "react-i18next";
import { DocumentViewDto, EnumFolderDtoType, FolderDocumentViewDto, FolderDto, UserTypeEnum } from "@api/my-shop/index.defs";
import uiUtils from "@ord-core/utils/ui.utils";
import { FileManageApiResourceService } from "@api/my-shop/FileManageApiResourceService";
import './index.scss';
import '../epidemic-monitoring-style.css';
import ListFileTable from "./fileManageTable";
import FolderModal from "./fileFolderModal";
import FileUploadModal from "./fileFileUploadModal";
import FileEditModal from "./fileFileEditModal";
import { PageTopTitleAndAction } from "@ord-components/common/page/PageTopTitleAndAction";
import { useStore } from "@ord-store/index";
import { checkPermissionUser } from "@ord-core/utils/auth.utils";

type ChildRefType = {
    searchList: (ignoreFilter: boolean) => void;
};

const ReportingFile = () => {
    const { t } = useTranslation('file-manage');
    const {sessionStore} = useStore();
    const [folderData, setFolderData] = useState<FolderDto | undefined>(undefined);
    const [folderDataTable, setFolderDataTable] = useState<FolderDto | undefined>(undefined);
    const [folderDisable, setFolderDisable] = useState<boolean>(true);
    const [fileData, setFileData] = useState<DocumentViewDto>();
    const [openFolderModal, setOpenFolderModal] = useState<boolean>(false);
    const [openFileModal, setOpenFileModal] = useState<boolean>(false);
    const [openFileEditModal, setOpenFileEditModal] = useState<boolean>(false);
    const [createReportFolder, setCreateReportFolder] = useState<boolean>(false);
    const [createOrUpdate, setCreateOrUpdate] = useState<boolean>(false);
    const [isCreateReportFolder, setIsCreateReportFolder] = useState<boolean>(false);
    const tabs = [
        { id: 0, name: "lstFilePrivate" },
        { id: 1, name: "lstFileShared" },
        { id: 2, name: "lstFileReport" }
    ];
    const [activeTab, setActiveTab] = useState<number>(0);
    const searchRef = useRef<ChildRefType | null>(null);
    const callChildFunction = (ignoreFilter: boolean = false) => {
        if (searchRef.current) {
            searchRef.current?.searchList(ignoreFilter);
        }
    };
    const onEditFolder = async (d: FolderDocumentViewDto, disable: boolean) => {
        uiUtils.setBusy();
        try {
            await FileManageApiResourceService.getFolderById({
                id: d.id ?? ""
            }).then((ret) => {
                if (ret.isSuccessful) {
                    setIsCreateReportFolder(ret.data?.type == EnumFolderDtoType.REPORT)
                    setFolderData(ret.data);
                    setFolderDisable(disable)
                    setOpenFolderModal(true);
                } else {
                    uiUtils.showError(ret.errorTranslate)
                }
            })
        } catch (e) {
            console.error(e);
        } finally {
            uiUtils.clearBusy();
        }
    }
    const onEditFile = async (d: FolderDocumentViewDto) => {
        uiUtils.setBusy();
        try {
            await FileManageApiResourceService.getDocumentById({
                id: d.id ?? ""
            }).then((ret) => {
                if (ret.isSuccessful) {
                    setFileData(ret.data);
                    setOpenFileEditModal(true);
                } else {
                    uiUtils.showError(ret.errorTranslate)
                }
            })
        } catch (e) {
            console.error(e);
        } finally {
            uiUtils.clearBusy();
        }
    }
    const onViewFolder = (d: any) => {
        setFolderDataTable({
            id: d.id,
            name: d.name,
            type: d.type
        });
        setTimeout(() => callChildFunction(true), 100);
    }
    const onBackToMain = () => {
        setFolderDataTable(undefined);
        setTimeout(() => callChildFunction(), 100);
    }
    const onCreateFolder = (isCreateReportFolder:boolean) => {
        setIsCreateReportFolder(isCreateReportFolder)
        setFolderData(undefined);
        setFolderDisable(false)
        setOpenFolderModal(true);
    }
    const onCloseModalFolder = () => {
        setOpenFolderModal(false)
        callChildFunction()
    }
    const onCloseModalUpload = () => {
        setOpenFileModal(false)
        callChildFunction()
    }
    const onCloseModalEditFile = () => {
        setOpenFileEditModal(false)
        callChildFunction()
    }
    useEffect(()=>{
        onBackToMain()
    },[activeTab])
    useEffect(()=>{
        setCreateReportFolder(checkPermissionUser(sessionStore.appSession, 'Portal.File.CreateReportFolder'));
        setCreateOrUpdate(checkPermissionUser(sessionStore.appSession, 'Portal.File.CreateOrUpdate'));
    },[])
    
    return (

        <div className={'file-manage'}>
            <PageTopTitleAndAction>
            </PageTopTitleAndAction>
            <div className={'tab-content'}>
                <Row gutter={[12, 8]} >
                    <Col span={16}>
                        <div className={'tab-aggregate'}>
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={activeTab === tab.id ? "active" : ""}
                                    style={{
                                        cursor: "pointer",
                                        background: activeTab === tab.id ? "#f5f5f5" : "#ffffff",
                                    }}
                                >
                                    {t(tab.name)}
                                </button>
                            ))}
                        </div>
                    </Col>
                    <Col span={8}>
                        <div className="btn-new-folder">
                            {activeTab == 0 && createOrUpdate &&<>
                                <Button type="primary" style={{ float: "right" }} onClick={() => setOpenFileModal(true)}>{t('uploadFile')}</Button>
                                {folderDataTable == null && <Button type="default" style={{ float: "right", marginRight: 20 }} onClick={()=>onCreateFolder(false)}>{t('addNewFolder')}</Button>}
                            </>}
                            {activeTab == 2 && <>
                                {folderDataTable != null && createOrUpdate && <Button type="primary" style={{ float: "right" }} onClick={() => setOpenFileModal(true)}>{t('uploadFile')}</Button>}
                                {folderDataTable == null && createReportFolder  && <Button type="default" style={{ float: "right"}} onClick={()=>onCreateFolder(true)}>{t('addNewFolder')}</Button>}
                            </>}
                        </div>
                    </Col>
                    <Col span={24}>
                        <div >
                            <ListFileTable
                                folderData={folderDataTable}
                                fileType={activeTab}
                                onEdit={onEditFolder}
                                onView={onViewFolder}
                                onBackToMain={onBackToMain}
                                onEditFile={onEditFile}
                                ref={searchRef} />
                        </div>
                    </Col>
                </Row>
            </div>

            <FolderModal open={openFolderModal} onClose={onCloseModalFolder} disable={folderDisable} data={folderData} isCreateReportFolder={isCreateReportFolder}></FolderModal>
            <FileUploadModal open={openFileModal} folderData={folderDataTable} onClose={onCloseModalUpload} ></FileUploadModal>
            <FileEditModal open={openFileEditModal} onClose={onCloseModalEditFile} fileData={fileData} folderData={folderDataTable}></FileEditModal>
        </div>
    )
}

export default ReportingFile;

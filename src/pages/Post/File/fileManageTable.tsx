import React, { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { Space, TableColumnsType, Table, Button, Col, Row, Input, List, Card, Dropdown, MenuProps, Tooltip } from "antd";
import { useTranslation } from "react-i18next";
import TableUtil from "@ord-core/utils/table.util";
import { EnumFileManageSearchInputDtoFileType, EnumFolderDocumentViewDtoType, FolderDocumentViewDto, FolderDto } from "@api/my-shop/index.defs";
import uiUtils from "@ord-core/utils/ui.utils";
import { FileManageApiResourceService } from "@api/my-shop/FileManageApiResourceService";
import FileSaver from "file-saver";
import './index.scss';
import { AppstoreOutlined, CheckOutlined, DeleteOutlined, FileDoneOutlined, FolderOpenOutlined, MoreOutlined, UnorderedListOutlined } from "@ant-design/icons";
import dateUtil from "@ord-core/utils/date.util";
import { IconlyLight } from "@ord-components/icon/IconlyLight";
import { checkPermissionUser } from "@ord-core/utils/auth.utils";
import { useStore } from "@ord-store/index";

const ListFileTable = forwardRef((prop: {
    onClose?: () => void,
    onEdit: (d: FolderDocumentViewDto, disable: boolean) => void,
    onView: (d: FolderDocumentViewDto) => void,
    onEditFile: (d: FolderDocumentViewDto) => void,
    onBackToMain: () => void,
    folderData: FolderDto | undefined,
    fileType: number
}, ref) => {
    const { t } = useTranslation('file-manage');
    const [data, setData] = useState<any[]>();
    const [isViewList, setIsViewList] = useState<boolean>(false);
    const [dataFolder, setDataFolder] = useState<FolderDocumentViewDto[]>();
    const [dataFile, setDataFile] = useState<FolderDocumentViewDto[]>();
    const [searchValue, setSearchValue] = useState("");
    const { sessionStore } = useStore();
    const [createOrUpdate, setCreateOrUpdate] = useState<boolean>(false);
    const [download, setDownload] = useState<boolean>(false);
    const [remove, setRemove] = useState<boolean>(false);
    useImperativeHandle(ref, () => ({
        searchList,
    }));
    useEffect(() => {
        searchList();
    }, [prop.fileType]);
    useEffect(() => {
        setCreateOrUpdate(checkPermissionUser(sessionStore.appSession, 'Portal.File.CreateOrUpdate'));
        setDownload(checkPermissionUser(sessionStore.appSession, 'Portal.File.Download'));
        setRemove(checkPermissionUser(sessionStore.appSession, 'Portal.File.Remove'));
    }, [])
    const columns: TableColumnsType<FolderDocumentViewDto> = TableUtil.getColumns([
        {
            title: t('stt'),
            width: 50,
            align: "center",
            render: (_, dto, index) => <span>{index + 1} </span>
        },
        {
            title: t('name'),
            dataIndex: 'name',
            width: 200,
            render: (_, dto) =>
                <div> {dto.isFolder ? <FolderOpenOutlined style={{ fontSize: "24px", marginRight: 20, color: '#007cba' }} /> :
                    <FileDoneOutlined style={{ fontSize: "24px", marginRight: 20, color: '#007cba' }} />}  {_} </div>
        },
        {
            title: t('sharedStatus'),
            width: 100,
            render: (_, dto) =>
                <div>
                    {prop.fileType == 1 &&
                        <div>
                            {dto.sharedBy && <span>{dto.sharedBy} - {dateUtil.showWithFormat(dto.sharedAt, 'dd/MM/yyyy HH:mm')}</span>}
                            {(dto.isPublic || dto.type == EnumFolderDocumentViewDtoType.COMMON) && <span>{t('public')}</span>}
                        </div>
                    }
                    {prop.fileType == 0 &&
                        <div>
                            {dto.sharedCount == 0 && <span>{t('private')}</span>}
                            {dto.sharedCount == -1 && <span>{t('public')}</span>}
                            {dto.sharedCount > 0 && <span>{t('shared1')} {dto.sharedCount} {t('shared2')}</span>}
                        </div>
                    }
                    {prop.fileType == 2 &&
                        <>
                            {dto.type == EnumFolderDocumentViewDtoType.REPORT && <span>{t('report')}</span>}
                            {dto.sharedBy && <span>{dto.sharedBy}</span>}
                        </>
                    }
                </div>
        },
    ], {
        actions: [{
            title: 'edit',
            onClick: (d: FolderDocumentViewDto) => {
                prop.onEdit(d, false)
            },
            hiddenIf: (d: FolderDocumentViewDto) => {
                return !d.isFolder || !d.isOwner;
            },
            permission: "Portal.File.CreateOrUpdate"
        },
        {
            title: 'edit',
            onClick: (d: FolderDocumentViewDto) => {
                prop.onEditFile(d)
            },
            hiddenIf: (d: FolderDocumentViewDto) => {
                return d.isFolder || !d.isOwner;
            },
            permission: "Portal.File.CreateOrUpdate"
        },
        {
            title: 'view',
            onClick: (d: FolderDocumentViewDto) => {
                prop.onView(d)
            },
            hiddenIf: (d: FolderDocumentViewDto) => {
                return !d.isFolder;
            },
            permission: "Portal.File.GetPaged"
        },
        {
            title: 'download',
            onClick: async (d: any) => {
                onDownLoad(d)
            },
            hiddenIf: (d: FolderDocumentViewDto) => {
                return d.isFolder ?? true;
            },
            permission: "Portal.File.Download"
        },
        {
            title: 'remove',
            onClick: (d) => {
                onRemove(d)
            },
            hiddenIf: (d: FolderDocumentViewDto) => {
                return !d.isOwner;
            },
            permission: "Portal.File.Remove"
        }],
        ns: "file-manage", hiddenRowIndex: true
    });
    const onBackToMain = () => {
        prop.onBackToMain();
    }
    const onChangeTextSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchValue(e.target.value);
    };
    const onDownLoad = async (d: FolderDocumentViewDto) => {
        try {
            uiUtils.setBusy();
            const blob = await FileManageApiResourceService.downloadDocumentById({
                id: d?.id || ''
            }, { responseType: 'blob' })
            FileSaver.saveAs(blob, d?.name);
        } catch {
            throw new Error();
        } finally {
            uiUtils.clearBusy();
        }
    };
    const onRemove = async (d: FolderDocumentViewDto) => {
        try {
            uiUtils.setBusy();
            FileManageApiResourceService.removeFile({
                body: d
            }).then((ret) => {
                if (ret.isSuccessful) {
                    uiUtils.showSuccess(t('removeSuccess'))
                    searchList()
                } else {
                    uiUtils.showError(ret.errorTranslate)
                }
            })
        } catch (e) {
            console.error(e);
        } finally {
            uiUtils.clearBusy();
        }
    };

    const searchList = (ignoreFilter: boolean = false) => {
        uiUtils.setBusy();
        try {
            FileManageApiResourceService.getListFile({
                body: {
                    folderId: prop?.folderData?.id || "",
                    filter: ignoreFilter ? "" : searchValue,
                    fileType: prop.fileType == 1 ? EnumFileManageSearchInputDtoFileType.COMMON :
                        (prop.fileType == 2 ? EnumFileManageSearchInputDtoFileType.REPORT : EnumFileManageSearchInputDtoFileType.PRIVATE)
                }
            }).then((ret) => {
                if (ret.isSuccessful) {
                    setData(ret.data)
                    const data = ret.data as FolderDocumentViewDto[]
                    setDataFolder(data.filter((x) => x.isFolder))
                    setDataFile(data.filter((x) => !x.isFolder))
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

    const items = (item: any): MenuProps['items'] => {
        const menuItems: MenuProps["items"] = [];
        if (item.isFolder && item.isOwner && createOrUpdate) {
            menuItems.push({
                label: (
                    <a onClick={() => prop.onEdit(item, false)} type={"text"} style={{ textAlign: "left" }}>
                        <Space>
                            <IconlyLight type={'action-edit.svg'} />
                            {t("actionBtn.edit")}
                        </Space>
                    </a>
                ),
                key: "1",
            });
        }
        if (!item.isFolder && item.isOwner && createOrUpdate) {
            menuItems.push({
                label: (
                    <a onClick={() => prop.onEditFile(item)} type={"text"} style={{ textAlign: "left" }}>
                        <Space>
                            <IconlyLight type={'action-edit.svg'} />
                            {t("actionBtn.edit")}
                        </Space>
                    </a>
                ),
                key: "2",
            });
        }
        if (item.isFolder) {
            menuItems.push({
                label: (
                    <a onClick={() => prop.onView(item)} type={"text"} style={{ textAlign: "left" }}>
                        <Space>
                            <IconlyLight type={'action-eye.svg'} />
                            {t("actionBtn.view")}
                        </Space>
                    </a>
                ),
                key: "3",
            });
        }
        if (!item.isFolder && download) {
            menuItems.push({
                label: (
                    <a onClick={() => onDownLoad(item)} type={"text"} style={{ textAlign: "left" }}>
                        <Space>
                            <IconlyLight type={'action-download.svg'} />
                            {t("actionBtn.download")}
                        </Space>
                    </a>
                ),
                key: "4",
            });
        }
        if (item.isOwner && remove) {
            menuItems.push({
                label: (
                    <a onClick={() => onRemove(item)} type={"text"} style={{ textAlign: "left", color: 'red' }}>
                        <Space>
                            <DeleteOutlined />
                            {t("actionBtn.remove")}
                        </Space>
                    </a>
                ),
                key: "5",
            });
        }

        return menuItems;
    };
    return (
        <div>
            <Row gutter={[12, 8]} >
                <Col span={6}>
                    <Input placeholder={t("filterSearch")}
                        allowClear
                        onChange={onChangeTextSearch}
                        value={searchValue} />
                </Col>
                <Col span={6}>
                    <Button type='primary' className={'search-btn'}
                        style={{ height: 39 }}
                        onClick={() => searchList()}
                        icon={<IconlyLight width={22} type={'Search.svg'} />}>
                        {t('search')}
                    </Button>
                </Col>
                <Col span={12} >
                    <div className="switch-button">
                        <Tooltip placement="top" title={t('viewTable')} mouseEnterDelay={0.5} >
                            <Button onClick={() => setIsViewList(false)} className={isViewList ? "switch-left" : "switch-left-selected"} >
                                {isViewList ?
                                    <div><UnorderedListOutlined /></div>
                                    : <div ><CheckOutlined /> &nbsp; <UnorderedListOutlined /></div>
                                }
                            </Button>
                        </Tooltip>
                        <Tooltip placement="top" title={t('viewList')} mouseEnterDelay={0.5} >
                            <Button onClick={() => setIsViewList(true)} className={isViewList ? "switch-right-selected" : "switch-right"}>
                                {isViewList ?
                                    <div ><CheckOutlined /> &nbsp; <AppstoreOutlined /></div>
                                    : <div><AppstoreOutlined /></div>}
                            </Button>
                        </Tooltip>
                    </div>
                </Col>
                <Col span={24}>
                    {prop.folderData && <h2 className="font-bold"><a className="text-primary" onClick={onBackToMain}>{t('rootFolder')}/</a> {prop.folderData?.name}</h2>}
                    {!prop.folderData && <h2 className="text-primary font-bold">{t('rootFolder')}</h2>}
                </Col>
            </Row>
            {!isViewList && <Row gutter={[12, 8]} ><Col span={24}>
                <Table
                    columns={columns}
                    dataSource={data?.map((row, index) => ({
                        key: index,
                        ...row
                    }))}
                    onRow={(record, rowIndex) => {
                        return {
                            onDoubleClick: event => {
                                if (record.isFolder) {
                                    prop.onView(record)
                                }
                            }
                        };
                    }}
                />
            </Col></Row>}
            {isViewList &&
                <Row gutter={[12, 8]} >
                    <Col span={24}>
                        {dataFolder && dataFolder.length > 0 && <div>
                            <h2 className="font-bold mt-2">{t('lstFolder')}</h2>
                            <List
                                grid={{ gutter: 16, column: 4 }}
                                dataSource={dataFolder}
                                renderItem={(item) => (
                                    <List.Item>
                                        <Card className="flex items-center p-2 card-item" onDoubleClick={() => prop.onView(item)}>
                                            <div className="flex items-center card-name" >
                                                {item.isFolder ? (
                                                    <FolderOpenOutlined style={{ fontSize: "24px", marginRight: 20, color: "#007cba" }} />
                                                ) : (
                                                    <FileDoneOutlined style={{ fontSize: "24px", marginRight: 20, color: "#007cba" }} />
                                                )}
                                                {item.name}
                                            </div>
                                            <div className="card-action">
                                                <Dropdown menu={{ items: items(item) }} trigger={["click"]}>
                                                    <MoreOutlined style={{ fontSize: "24px", cursor: "pointer" }} />
                                                </Dropdown>
                                            </div>
                                        </Card>
                                    </List.Item>
                                )}
                            />
                        </div>}
                    </Col>
                    <Col span={24}>
                        {dataFile && <div>
                            <h2 className="font-bold mt-2">{t('lstFile')} </h2>
                            <List
                                grid={{ gutter: 16, column: 4 }}
                                dataSource={dataFile}
                                renderItem={(item) => (
                                    <List.Item>
                                        <Card
                                            className="flex items-center p-2 card-item"
                                        >
                                            <div className="flex items-center card-name">
                                                {item.isFolder ? (
                                                    <FolderOpenOutlined style={{ fontSize: "24px", marginRight: 20, color: "#007cba" }} />
                                                ) : (
                                                    <FileDoneOutlined style={{ fontSize: "24px", marginRight: 20, color: "#007cba" }} />
                                                )}
                                                {item.name}
                                            </div>
                                            <div className="card-action">
                                                <Dropdown menu={{ items: items(item) }} trigger={["click"]}>
                                                    <MoreOutlined style={{ fontSize: "24px", cursor: "pointer" }} />
                                                </Dropdown>
                                            </div>
                                        </Card>
                                    </List.Item>
                                )}
                            />
                        </div>}
                    </Col>
                </Row>}
        </div>
    );
})

export default ListFileTable;

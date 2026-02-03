import { TableColumnsType } from "antd";
import { l } from "@ord-core/language/lang.utils";
import { UserUtil } from "@pages/HostAdmin/HostUsers/user.util";
import { LockOutlined } from "@ant-design/icons";
import { StatusCell } from "@ord-components/table/cells/StatusCell";
import React from "react";
import { UserGetPagedInputDto } from "@api/my-shop/index.defs";

export const UserDataColumns: TableColumnsType<UserGetPagedInputDto> = [
    {
        title: l.transCommon('UserName'),
        dataIndex: 'userName',
        width: 200,
    },
    {
        title: 'Name',
        dataIndex: 'name',
        width: 200,
    },

    {
        title: l.transCommon('PhoneNumber'),
        dataIndex: 'phoneNumber',
        width: 140,
    },
    {
        title: 'roleId',
        dataIndex: 'roleName',
        width: 150,
    },
    {
        title: 'email',
        dataIndex: 'email',
        width: 150,
    },
     {
        title: 'language',
        dataIndex: 'language',
        width: 150,
         render: (text) => {
        return text === 'VI' ? 'Tiếng Việt' : text === 'EN' ? 'English' : text;
    }
    },
    {
        title: 'regionCode',
        dataIndex: 'regionName',
        width: 150,
    },
     {
        title: 'Province',
        dataIndex: 'provinceName',
        width: 150,
    },
    // {
    //     title: 'District',
    //     dataIndex: 'districtName',
    //     width: 150,
    // },
    {
        title: 'Commune',
        dataIndex: 'communeName',
        width: 150,
    },
    {
        title: l.transCommon('status'),
        dataIndex: 'isActive',
        render: (_, record) => (<>
            {UserUtil.isLocked(record) && <div className="text-red-500 mb-2">
                <LockOutlined className="me-1" />Đang bị khóa
            </div>}
            < StatusCell isActived={record.isActive} />
        </>),
        width: 180,
    }
];

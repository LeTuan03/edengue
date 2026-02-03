import {observer} from "mobx-react-lite";
import {Form, Tree, TreeDataNode, TreeProps} from "antd";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import OrdArrayUtil from "@ord-core/utils/array/ord.permission.array.util";
import OrdPermissionArrayUtil from "@ord-core/utils/array/ord.permission.array.util";
import {useStore} from "@ord-store/index";

const ListPermissionInput = (props: {
    value?: any;
    onChange?: (value: any) => void;
    disabled?: boolean
}) => {
    const {value, onChange} = props;
    const {sessionStore} = useStore();
    const {t} = useTranslation('permission');
    const [granted, setGranted] = useState<string[]>([]);
    const [treeData, setTreeData] = useState<TreeDataNode[]>([]);
    const [defaultExpandedKeys, setDefaultExpandedKeys] = useState<string[]>([]);
    const form = Form.useFormInstance();
    const formCode_w = Form.useWatch(['code'], form);

    useEffect(() => {
        setTreeData(OrdArrayUtil.getTreeDataRoot(sessionStore.appSession, formCode_w));
        setDefaultExpandedKeys(['root']);
        setGranted(OrdPermissionArrayUtil.ignorePermissionBaseWhenSetGranted(value || []));
    }, [formCode_w]);

    useEffect(() => {
        // @ts-ignore
        setGranted(OrdPermissionArrayUtil.ignorePermissionBaseWhenSetGranted(value || []));
    }, [value]);

    const onCheck: TreeProps['onCheck'] = (checkedKeys, info) => {
        const granted = checkedKeys as string[];
        const permission = granted.filter(s => s !== 'root' && !s.startsWith('group'));

        onChange?.(permission);
    };

    const getParentKeys = (checkedKeys: String[]) => {
        const parentKeys = new Set();

        const findParent = (nodes: any[], parentKey = null) => {
            nodes.forEach((node) => {
                if (node.children) {
                    const hasCheckedChild = node.children.some((child: any) =>
                        checkedKeys.includes(child.key)
                    );

                    if (hasCheckedChild) {
                        parentKeys.add(node.key);
                    }

                    findParent(node.children, node.key);
                }
            });
        };

        findParent(treeData);
        return Array.from(parentKeys);
    };

    return (<>{
        (treeData.length > 0 && granted) &&
        <Tree
            disabled={props?.disabled}
            checkable
            defaultExpandedKeys={defaultExpandedKeys}
            checkedKeys={granted}
            onCheck={onCheck}
            treeData={treeData}
        />
    }</>);
}
export default observer(ListPermissionInput)

class PermissionUtil {
    crudPermission(baseEntityPermission: string) {
        return {
            base: baseEntityPermission,
            create: baseEntityPermission + '.Create',
            edit: baseEntityPermission + '.Update',
            remove: baseEntityPermission + '.Remove',
            createOrUpdate: baseEntityPermission + '.CreateOrUpdate',
        }
    }
}

export default new PermissionUtil();

import { PERMISSION_APP } from "@ord-core/config/permissions";
import { CRUD_ACTIONS } from "@ord-core/config/permissions/const";

export const HOST_PERMISSION_TREE = [
    {
        groupName: 'group-dashboard',
        items: [
            {
                name: PERMISSION_APP.dashboard.viewDashboard,
            },
            // {
            //     name: PERMISSION_APP.dashboard.earlyForecastInformation,
            // },
            // {
            //     name: PERMISSION_APP.dashboard.earlyForecastInformationV2,
            // },
        ]
    },
    {
        groupName: 'group-epidemic-monitoring',
        items: [
            {
                name: PERMISSION_APP.epidemicMonitoring.dengueCase,
                actions: [...CRUD_ACTIONS, "DetailCase", "VerifyCase"]
            },
            {
                name: PERMISSION_APP.epidemicMonitoring.infectionVector,
                actions: [...CRUD_ACTIONS]
            },
            // {
            //     name: PERMISSION_APP.epidemicMonitoring.testSample,
            //     actions: [...CRUD_ACTIONS]
            // },
            // {
            //     name: PERMISSION_APP.epidemicMonitoring.normalCurve,
            //     actions: [...CRUD_ACTIONS]
            // }
        ]
    },
    {
        groupName: 'group-media-management',
        items: [
            {
                name: PERMISSION_APP.activityMonitoring.outbreak,
                actions: [...CRUD_ACTIONS, "Outbreak", "HandleOutbreak", "VerifyOutbreak"]
            },

            {
                name: PERMISSION_APP.activityMonitoring.mediaCampaignManagement,
                actions: [...CRUD_ACTIONS]
            },
            // {
            //     name: PERMISSION_APP.activityMonitoring.spraying,
            //     actions: [...CRUD_ACTIONS]
            // },
            // {
            //     name: PERMISSION_APP.activityMonitoring.larvae,
            //     actions: [...CRUD_ACTIONS]
            // },
            //  {
            //     name: PERMISSION_APP.activityMonitoring.household,
            //     actions: [...CRUD_ACTIONS]
            // },
            {
                name: PERMISSION_APP.activityMonitoring.feedback,
                actions: ['GetPaged']
            },
            {
                name: PERMISSION_APP.activityMonitoring.answer,
                actions: ['GetPaged']
            },
            // {
            //     name: PERMISSION_APP.activityMonitoring.wideScaleOutbreakRecord,
            //     actions: [...CRUD_ACTIONS]
            // },
            // {
            //     name: PERMISSION_APP.activityMonitoring.larvalControlCampaignRecord,
            //     actions: [...CRUD_ACTIONS]
            // }
        ]
    },
    {
        groupName: 'group-portal',
        items: [
            {
                name: PERMISSION_APP.portal.project,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.portal.category,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.portal.post,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.portal.linkPage,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.portal.resource,
                actions: [...CRUD_ACTIONS]
            },
            // {
            //     name: PERMISSION_APP.portal.file,
            //     actions: [...CRUD_ACTIONS, "CreateReportFolder", "Download"]
            // },
        ]
    },
    {
        groupName: 'group-category',
        items: [
            {
                name: PERMISSION_APP.masterData.country,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.masterData.province,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.masterData.district,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.masterData.ward,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.masterData.hamlet,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.masterData.systemDictionary,
                actions: [...CRUD_ACTIONS]
            },
            {
                name: PERMISSION_APP.masterData.question,
                actions: [...CRUD_ACTIONS]
            }
        ]
    },
    {
        groupName: 'group-system',
        items: [
            {
                name: PERMISSION_APP.hostAdmin.role,
                actions: ['GetPaged', 'Create', 'Update', 'Remove', 'SetPermission']
            },
            {
                name: PERMISSION_APP.hostAdmin.user,
                actions: ['GetPaged', 'Create', 'Update', 'Remove', 'SetPermission']
            },
            // {
            //     name: PERMISSION_APP.admin.setting,
            //     actions: ['GetPaged', 'SetValue']
            // },
            // {
            //     name: PERMISSION_APP.hostAdmin.userLog,
            //     actions: ['GetPaged']
            // },
            // {
            //     name: PERMISSION_APP.hostAdmin.hostSetting
            // },
            // {
            //     name: PERMISSION_APP.hostAdmin.notification,
            //     actions: [...CRUD_ACTIONS, 'SendNotification']
            // },
            // {
            //     name: PERMISSION_APP.hostAdmin.publicUser,
            //     actions: ['GetPaged', 'Update',]
            // },
        ]
    },

]

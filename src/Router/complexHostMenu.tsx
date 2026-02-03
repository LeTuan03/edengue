import {DashboardOutlined, FileDoneOutlined, WindowsOutlined} from "@ant-design/icons";
import {SideNavInterface} from "@ord-core/model/side-nav.type";
import {PERMISSION_APP} from "@ord-core/config/permissions";

export default [
    {
        icon: <DashboardOutlined/>,
        title: 'menu.dashboard',
        children: [
            {
                title: 'menu.dashboardChild',
                path: '/dashboard',
                permission: PERMISSION_APP.dashboard.viewDashboard ,
            },
        ]
    },
    {
        icon: <FileDoneOutlined/>,
        title: 'menu.epidemicMonitoringManagement',
        children: [
            {
                path: '/epidemic-monitor/dengue-case',
                permission: PERMISSION_APP.epidemicMonitoring.dengueCase + ".GetPaged",
                title: 'menu.dengueCaseManagement'
            },
            {
                path: '/epidemic-monitor/infection-vector',
                permission: PERMISSION_APP.epidemicMonitoring.infectionVector + ".GetPaged",
                title: 'menu.infectionVectorManagement'
            },
        ]
    },
    {
        icon: <FileDoneOutlined/>,
        title: 'menu.mediaManagement',
        children: [
            {
                path: '/epidemic-monitor/outbreak',
                permission: PERMISSION_APP.activityMonitoring.outbreak + ".GetPaged",
                title: 'menu.outbreakManagement'
            },
            {
                path: '/media-management/campaign',
                permission: PERMISSION_APP.activityMonitoring.mediaCampaignManagement,
                title: 'menu.mediaCampaignManagement'
            },
            {
                path: '/media-management/answer',
                permission: PERMISSION_APP.activityMonitoring.answer,
                title: 'menu.answer'
            },
            {
                path: '/media-management/feedback',
                permission: PERMISSION_APP.activityMonitoring.feedback,
                title: 'menu.feedback'
            },
        ]
    },
    {
        icon: <FileDoneOutlined/>,
        title: 'menu.postTitle',
        children: [
            {
                path: '/portal/project',
                permission: PERMISSION_APP.portal.project,
                title: 'menu.project'
            },
            {
                path: '/portal/category',
                permission: PERMISSION_APP.portal.category,
                title: 'menu.postCategory'
            },
            {
                path: '/portal/post',
                permission: PERMISSION_APP.portal.post,
                title: 'menu.post'
            },
             {
                path: '/portal/post-report',
                permission: PERMISSION_APP.portal.postReport,
                title: 'menu.postReport'
            },
            {
                path: '/portal/link-page',
                permission: PERMISSION_APP.portal.linkPage,
                title: 'menu.linkPage'
            },
        ]
    },
    {
        icon: <FileDoneOutlined/>,
        title: 'menu.category',
        children: [
            // {
            //     path: '/master-data/country',
            //     permission: PERMISSION_APP.masterData.country,
            //     title: 'menu.country'
            // },
            //   {
            //       path: '/master-data/country-state',
            //       permission: PERMISSION_APP.masterData.state,
            //       title: 'menu.countryState'
            //   },
            // {
            //     path: '/master-data/region',
            //     permission: PERMISSION_APP.masterData.region,
            //     title: 'menu.region'
            // },
            {
                path: '/master-data/province',
                permission: PERMISSION_APP.masterData.province,
                title: 'menu.province'
            },
            // {
            //     path: '/master-data/district',
            //     permission: PERMISSION_APP.masterData.district,
            //     title: 'menu.district'
            // },
            {
                path: '/master-data/ward',
                permission: PERMISSION_APP.masterData.ward,
                title: 'menu.ward'
            },
            {
                path: '/master-data/hamlet',
                permission: PERMISSION_APP.masterData.ward,
                title: 'menu.hamlet'
            },
            {
                path: '/master-data/system-dictionary',
                permission: PERMISSION_APP.masterData.systemDictionary,
                title: 'menu.systemDictionary'
            },
            {
                path: '/master-data/question',
                permission: PERMISSION_APP.masterData.question,
                title: 'menu.question'
            }
        ]
    },
    {
        icon: <WindowsOutlined/>,
        title: 'menu.admin',
        children: [
            {
                path: '/host/roles',
                permission: PERMISSION_APP.hostAdmin.role,
                title: 'menu.role'
            },
            {
                path: '/host/users',
                permission: PERMISSION_APP.hostAdmin.user,
                title: 'menu.user'
            },
        ]
    }
] as SideNavInterface[];

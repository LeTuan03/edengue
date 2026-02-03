export const PERMISSION_APP = {
    hostAdmin: {
        role: 'AuthPlugin.HostRole',
        user: 'AuthPlugin.HostUser',
        userLog: "AuthPlugin.HostLog",
        hostSetting: 'System.HostSetting',
        notification: 'System.Notification',
        publicUser: 'System.PublicUser'
    },
    masterData: {
        region: 'MasterData.Region',
        country: 'MasterData.Country',
        province: 'MasterData.Province',
        district: 'MasterData.District',
        ward: 'MasterData.Ward',
        hamlet: 'MasterData.Hamlet',
        systemDictionary: 'MasterData.SystemDictionary',
        question: 'MasterData.Question',
    },
    dashboard: {
        viewDashboard: 'ViewDashboard',
        earlyForecastInformation: 'EarlyForecastInformation',
        earlyForecastInformationV2: 'EarlyForecastInformationV2',
    },
    epidemicMonitoring: {
        dengueCase: 'EpidemicMonitoring.DengueCase',
        infectionVector: 'EpidemicMonitoring.InfectionVector',
        testSample: 'EpidemicMonitoring.TestSample',
        normalCurve: 'EpidemicMonitoring.NormalCurve',
    },
    activityMonitoring: {
        outbreak: 'ActivityMonitoring.Outbreak',
        mediaCampaignManagement: 'ActivityMonitoring.MediaCampaignManagement',
        spraying: 'ActivityMonitoring.Spraying',
        larvae: 'ActivityMonitoring.Larvae',
        household:'ActivityMonitoring.Household',
        wideScaleOutbreakRecord: 'ActivityMonitoring.WideScaleOutbreakRecord',
        larvalControlCampaignRecord: 'ActivityMonitoring.LarvalControlCampaignRecord',
        feedback: 'ActivityMonitoring.Feedback',
        answer: 'ActivityMonitoring.Answer',
    },
    portal: {
        post: 'Portal.Post',
        postReport: 'Portal.PostReport',
        category: 'Portal.Category',
        project: 'Portal.Project',
        linkPage: 'Portal.LinkPage',
        resource: 'Portal.Resource',
        file: 'Portal.File',
    },

}

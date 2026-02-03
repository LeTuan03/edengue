import settingDb from "@ord-core/db/setting.db";

export const FAILED_COUNT = 'LOGIN_FAILED_COUNT';

class CaptchaLoginService {

    private static MAX_FAILED_COUNT_MUST_CAPTCHA = 3;

    async getFailedCount() {
        let failedCount = await settingDb.getSetting(FAILED_COUNT);
        if (!failedCount) {
            return 0;
        }
        return +failedCount;
    }

    isMustCaptcha(failedCountValue?: string | null) {
        let failedCount = 0;
        if (failedCountValue) {
            failedCount = +failedCountValue;
        }
        return failedCount >= CaptchaLoginService.MAX_FAILED_COUNT_MUST_CAPTCHA;
    }

    async incrementFailed() {
        let failedCount: number = await this.getFailedCount();
        await settingDb.setSetting(FAILED_COUNT, (failedCount + 1) + '');
    }

    async clear() {
        await settingDb.deleteSetting(FAILED_COUNT);
    }

}

export default new CaptchaLoginService();

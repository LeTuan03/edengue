import Dexie from 'dexie';

class SettingDb extends Dexie {
    versionSettings: Dexie.Table<{ key: string; value: string }, string>;

    constructor() {
        super('MyShopPosSetting');
        this.version(1).stores({
            versionSettings: 'key'
        });

        this.versionSettings = this.table('versionSettings');
    }

    async getSetting(key: string): Promise<string | undefined> {
        const setting = await this.versionSettings.get(key);
        return setting?.value;
    }

    async setSetting(key: string, value: string): Promise<void> {
        await this.versionSettings.put({key, value});
    }

    async deleteSetting(key: string): Promise<void> {
        await this.versionSettings.delete(key);
    }
}

export default new SettingDb();

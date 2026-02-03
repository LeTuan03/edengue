import BaseDexie from 'dexie';
import {
    LastModificationTimeSyncTable
} from "@ord-core/db/tables/lastModificationTimeEntity";
import {AppBootstrapDto} from "@api/index.defs";
import settingDb from "@ord-core/db/setting.db";

type DexieTables =
    & LastModificationTimeSyncTable;
export type Dexie<T extends any = DexieTables> = BaseDexie & T;

class OrdDbClientDexie {
    private _db: Dexie;
    private static DB_SETTING_KEY = 'DB_SETTING_VERSION';
    private static CURRENT_VERSION = '4.0.2';

    async setDbName(appBootstrapDto: AppBootstrapDto) {
        const dbName = 'MyShopPos-' + appBootstrapDto.user?.id;
        const storedVersion = await settingDb.getSetting(OrdDbClientDexie.DB_SETTING_KEY);
        if (storedVersion !== OrdDbClientDexie.CURRENT_VERSION) {
            await BaseDexie.delete(dbName);

            // Cập nhật phiên bản mới
            await settingDb.setSetting(OrdDbClientDexie.DB_SETTING_KEY, OrdDbClientDexie.CURRENT_VERSION);
        }

        this._db = new BaseDexie(dbName) as Dexie;
        const schema = Object.assign({},);
        this._db.version(2).stores(schema);
    }

    db() {
        return this._db;
    }
}

export const OrdDbClient = new OrdDbClientDexie();
export const db = () => OrdDbClient.db();

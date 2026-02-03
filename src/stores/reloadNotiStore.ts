import { action, makeObservable, observable } from 'mobx';
import Utils from "@ord-core/utils/utils";

class ReloadNotiStore {
    loadNoti = 0;
    constructor() {
        makeObservable(this, {
            loadNoti: observable,
            setLoadNoti: action,
        });
    }

    get getLoadNoti() {
        return this.loadNoti;
    }

    setLoadNoti() {
        const randomValue = Date.now() + Math.floor(Utils.secureRandom() * 1000);
        this.loadNoti = randomValue;
    }
}

export default ReloadNotiStore;

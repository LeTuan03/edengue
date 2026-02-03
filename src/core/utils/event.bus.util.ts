declare let ord: any;

class EventBusUtil {
    on(eventName: string, callBack: Function) {
        ord.event.on(eventName, callBack);
    }

    off(eventName: string) {
        ord.event.offAllByName(eventName);
    }

    trigger(eventName: string, payload?: any) {
        ord.event.trigger(eventName, {
            ...payload
        });
    }
}

export default new EventBusUtil();

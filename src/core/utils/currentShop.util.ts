class CurrentShopUtil {
    KEY_SHOP = 'shopCurrent';

    setShop(currentShopId: any) {
        sessionStorage.setItem(this.KEY_SHOP, currentShopId);
    }

    getShop() {
        return sessionStorage.getItem(this.KEY_SHOP);
    }
}

export default new CurrentShopUtil();

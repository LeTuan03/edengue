import {UserCurrentShopAssign} from "@api/index.defs";
import {EnumUserSettingDtoThem, UserTypeEnum} from "@api/my-shop/index.defs";

export class AppBootstrapDto implements AppBootstrapDto {
    isLogined: boolean;
    user?: UserInformationDto;
    permissionGranted?: any;
    setting?: { [key: string]: any; } | undefined;
    theme?: EnumUserSettingDtoThem;

    constructor() {
        this.isLogined = false;
    }

    isGrantedPermission(permissionName: string) {
        if (!this.user) {
            return false;
        }
        if (this.user?.isSuperAdmin === true) {
            return true;
        }
        return this.permissionGranted && this.permissionGranted[permissionName] === true;
    }
}

export interface UserInformationDto {
    id?: string;
    username: string;
    level?: string;
    email: string;
    phoneNumber: string;
    name?: string;
    fullName: string;
    userType: string;
    provinceId?: string;
    provinceCode: string;
    provinceName: string;
    // districtId?: string;
    districtCode: string;
    districtName: string;
    communeId?: string;
    communeCode: string;
    communeName: string;
    organization: string;
    listPermission: string[];
    isSuperAdmin: boolean;
    latitude?: number;
    longitude?: number;

     regionId?: string;
    regionCode?: string;
    regionName?: string;
    language?: 'VI' | 'EN'; 
}

export interface UserLoginInfoDto {
    name?: string;
    surname?: string;
    userName?: string;
    emailAddress?: string;
}

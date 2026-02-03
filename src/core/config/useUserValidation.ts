import Utils from "@ord-core/utils/utils";
import {UserTypeEnum} from "@api/my-shop/index.defs";
import {UserInformationDto} from "@ord-core/service-proxies/session/dto";

const useUserValidation = (provinceId?: string, user?: UserInformationDto): boolean => {
    return !(user?.level === "user" && user?.userType !== UserTypeEnum.COUNTRY && Utils.isNullOrEmpty(provinceId));
};

export default useUserValidation;


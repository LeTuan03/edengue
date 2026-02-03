import {useTranslation} from "react-i18next";
import {SelectDataSource} from "@ord-components/forms/select/selectDataSource/selectDataSource";
import Utils from "@ord-core/utils/utils";
import {useSelectDataSource} from "@ord-core/hooks/useSelectDataSource";
import {CustomerDto, EmployeeDto} from "@api/index.defs";
import {Space, Tag} from "antd";
import {PhoneOutlined} from "@ant-design/icons";
import {ShopWorkShiftService} from "@api/ShopWorkShiftService";

export const useSelectEmployee = (): SelectDataSource => {
    const {t} = useTranslation('common');
    const key = 'PartnerEmployee';

    return useSelectDataSource(key, async () => {
        const result = await ShopWorkShiftService.getEmployeeComboOptions();
        if (!result || result.length === 0) {
            return [];
        }
        return result.map(it => {
            return {
                ...EmployeeRenderSelectItem(it.data)
            }
        });
    });
};


export const EmployeeRenderSelectItem = (dto: EmployeeDto) => {
    return {
        value: dto.id,
        label: dto.fullUserName,
        data: {...dto},
        fts: Utils.removeAccentVietnamese([
            dto.fullUserName,
            dto.email]),
    }
}


export const EmployeeOptionLabel = (props: {
    dto: CustomerDto
}) => {
    const {dto} = props;
    return (<>
        {
            dto && (<>
                <Space.Compact>
                    <b>{dto?.name}</b>
                    {
                        dto.code && <Tag className='ms-1'>{dto.code}</Tag>
                    }
                    {
                        dto.phone && <Tag color={'blue'}>
                            <PhoneOutlined></PhoneOutlined> {dto.phone}
                        </Tag>
                    }

                </Space.Compact>
                {
                    dto.address && <div className='italic'>{dto.address}</div>
                }
            </>)

        }
    </>)
}

import {CustomIconComponentProps} from "@ant-design/icons/es/components/Icon";
import Icon from "@ant-design/icons";

const Content = (props: {
    type: IconLightType,
    width?: number
}) => {
    const {width, type} = props;
    return (
        <img alt={''} src={'/images/icon/Light/' + type} width={width || 25}/>
    );
}
type IconLightType = 'Arrow - Right.png' | 'Arrow - Right 2.png' | 'Search.svg'
    | 'Reload.svg' | 'Group.svg' | 'Profile.svg' | 'Notification.svg' | 'Support.svg'
    | 'Location.svg' | 'Paper.svg' |'Stock.svg' 
    | 'login-username.svg' | 'login-password.svg' | 'email.svg' | 'header-download.svg'
    | 'header-huongdan.svg' | 'menu.svg' | 'header-notification.svg' | 'Plus.svg'
    | 'header-avatar.png' | 'header-arrow-down.svg' | 'down.svg' | 'up.svg'
    | 'action-eye.svg' | 'action-edit.svg' | 'action-import.svg' | 'action-download.svg' | 'action-printer.svg'
    | 'action-import-excel.svg' | 'action-download-white.svg'
    | 'Arrow - Down 2.png' | 'Notification_white.svg' | 'check.svg' | 'Danger Triangle.svg';

interface Props extends Partial<CustomIconComponentProps> {
    type: IconLightType,
    width?: number
}

export const IconlyLight = (props: Props) => (
    <Icon component={() => <Content type={props.type} width={props.width}/>} {...props} />
);




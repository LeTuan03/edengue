class RegexUtil {
    CodeRegex = /^[a-zA-Z0-9_]*$/;
    ProductLotNumberRegex = /^[a-zA-Z0-9_\- ]*$/;
    CodeTenantRegex = /^[a-z0-9]*$/;
    Password = /^(?=.*[A-Z])^(?=.*[a-z])(?=.*\d)[A-Za-z\d$@$!%*#?&]{8,}$/;
    UserName = /^[a-z0-9_]{5,30}$/;  // cho phép số, sau phục vụ số điện thoại
    // Email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    Email = /^(?!.*[!#$%^&*()+=\[\]{}|;:'\",<>?/\\`~])(?!.*\.\.)(?!^\.)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(?<!\.)$/;
    PhoneVn = /^(0)(2[0-9][0-9]|3[2-9]|5[2|6|8|9]|7[0|6-9]|8[0-9]|9[0-9])[0-9]{7}$/;
    CCCD = /^(\d{12}|\d{9})$/;
    NumberOnly= /^\d*$/;
    AlphaNumeric= /^[a-zA-Z0-9]*$/;
    UserName2=/^[a-z0-9]+(_[a-z0-9]+)*$/;
    TaxCode = /^\d{10}(-\d{3})?$/;
    CodeNameRegex= /^[a-z0-9_]*$/;
    Slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
    Url = /^(https?:\/\/)?([\w\-]+\.)+[\w]{2,}(\/\S*)?$/;
}

export default new RegexUtil();

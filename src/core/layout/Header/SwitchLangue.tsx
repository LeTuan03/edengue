import { Select } from "antd";
import React, { useState } from "react";
import { LangUtil } from "@ord-core/language/lang.utils";

interface ILang {
  key: string;
  name: string;
  fullName: string;
  flag: string;
}

const SwitchLangue = () => {
  const [currentLang, setCurrentLang] = useState(LangUtil.getLang());

  const changeLang = (key: string) => {
    LangUtil.setLangAndApply(key);
    setCurrentLang(key);
    window.dispatchEvent(new Event("language-changed"));
    window.location.reload();
  };

  const languages: ILang[] = [
    { key: "vn", name: "VIE", fullName: "Tiếng Việt", flag: "/images/vietnam.png" },
    { key: "en", name: "ENG", fullName: "English",     flag: "/images/english.png" },
  ];

  const items = languages.map((it, idx) => ({
    value: it.key,
    label: (
      <span className="flex items-center gap-2 font-semibold">
        <img
          src={it.flag}
          alt={it.fullName}
          style={{ width: 18, height: 12, borderRadius: 2, objectFit: "cover" }}
        />
        {it.name}
      </span>
    ),
    key: idx,
    fullName: it.fullName,
    flag: it.flag,
  }));

  const renderOption = (opt: any) => (
    <span className="flex items-center gap-2">
      <img
        src={opt.data?.flag}
        alt={opt.data?.fullName}
        style={{ width: 18, height: 12, borderRadius: 2, objectFit: "cover" }}
      />
      <span className="font-semibold">{opt.data?.fullName}</span>
    </span>
  );

  return (
    <Select
      className="lang-switch"
      options={items}
      value={currentLang}
      onChange={changeLang}
      style={{ width: 100 }}
      optionRender={renderOption}
     
    />
  );
};

export default SwitchLangue;

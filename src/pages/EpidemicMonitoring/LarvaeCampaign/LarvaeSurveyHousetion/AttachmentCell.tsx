import React, { useEffect, useRef, useState } from "react";
import { Button, Form, Input, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";

export type ExistingAttachment = {
  uid: string;
  name: string;
  documentId: string;
  isNew: false;
};
export type NewAttachment = {
  uid: string;
  name: string;
  size?: number;
  type?: string;
  originFileObj: File;
  isNew: true;
};
export type RowAttach = ExistingAttachment | NewAttachment;

type Props = {
  namePath: (string | number)[];
  mode?: "addNew" | "update" | "viewDetail" | string;
  acceptExt?: string;
  allowedMime?: string[];
  maxMB?: number;
  onDownloadExisting?: (file: ExistingAttachment) => Promise<void> | void;
  dedupeBy?: (a: RowAttach, b: RowAttach) => boolean;
};

const DEFAULT_ACCEPT_EXT = ".png,.jpg,.jpeg,.svg,.pdf";
const DEFAULT_ALLOWED_MIME = [
  "image/png",
  "image/jpeg",
  "image/jpg",
  "image/svg+xml",
  "application/pdf",
];
const DEFAULT_MAX_MB = 100;

const AttachmentCell: React.FC<Props> = ({
  namePath,
  mode = "",
  acceptExt = DEFAULT_ACCEPT_EXT,
  allowedMime = DEFAULT_ALLOWED_MIME,
  maxMB = DEFAULT_MAX_MB,
  onDownloadExisting,
  dedupeBy,
}) => {
  const form = Form.useFormInstance();
  // đăng ký field + lấy giá trị
  const list: RowAttach[] = Form.useWatch(namePath, form) ?? [];
  const [err, setErr] = useState("");
  const readOnly = mode === "viewDetail";
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Bảo đảm field tồn tại trong form để useWatch theo dõi được
  useEffect(() => {
    const curr = form.getFieldValue(namePath);
    if (curr === undefined) {
      form.setFieldValue(namePath, []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setList = (next: RowAttach[]) => form.setFieldValue(namePath, next);

  const invalidType = (m?: string) => !m || !allowedMime.includes(m);
  const invalidSize = (s?: number) => !!s && s > maxMB * 1024 * 1024;

  const onChange = (info: any) => {
    setErr("");

    // Antd luôn có info.file; còn info.fileList có thể rỗng lần đầu trên 1 số browser
    const candidates = (info?.fileList?.length ? info.fileList : [info.file])
      .map((u: any) => u?.originFileObj as File)
      .filter(Boolean) as File[];

    if (!candidates.length) return;

    const typeErr: string[] = [];
    const sizeErr: string[] = [];

    const added: RowAttach[] = candidates.map((f) => {
      if (invalidType(f.type)) typeErr.push(f.name);
      if (invalidSize(f.size)) sizeErr.push(f.name);
      return {
        uid: `${Date.now()}_${f.name}_${Math.random()}`,
        name: f.name,
        size: f.size,
        type: f.type,
        originFileObj: f,
        isNew: true,
      } as NewAttachment;
    });

    let msg = "";
    if (typeErr.length) msg += `Sai định dạng (chỉ: ${acceptExt}): ${typeErr.join("; ")}`;
    if (sizeErr.length) msg += (msg ? " | " : "") + `Vượt ${maxMB}MB: ${sizeErr.join("; ")}`;
    if (msg) {
      setErr(msg);
      return;
    }

    // gộp + chống trùng (mặc định theo name)
    const merged = [...(list ?? []), ...added].filter((it, idx, arr) => {
      const same = (x: RowAttach) => (dedupeBy ? dedupeBy(x, it) : x.name === it.name);
      return idx === arr.findIndex(same);
    });

    setList(merged);

    // Cho phép chọn lại cùng 1 file liên tiếp
    try {
      if (inputRef.current) (inputRef.current as any).value = "";
    } catch {}
  };

  const onRemove = (item: RowAttach) => {
    setList((list ?? []).filter((x) => x.uid !== item.uid));
  };

  const onDownload = async (item: RowAttach) => {
    if (item.isNew || !onDownloadExisting) return;
    await onDownloadExisting(item as ExistingAttachment);
  };

  return (
    <div className="flex flex-col gap-2">
      <Upload
        multiple
        beforeUpload={() => false}
        showUploadList={false}
        accept={acceptExt}
        onChange={(info) => setTimeout(() => onChange(info), 0)}
        disabled={readOnly}
        maxCount={20}
      >
        {/* giữ nguyên nút icon như yêu cầu */}
        <Button icon={<UploadOutlined />} />
      </Upload>

      {/* input ẩn để kiểm soát giá trị chọn lại cùng tên file */}
      <input ref={inputRef} type="file" style={{ display: "none" }} />

      {!!list?.length && (
        <div className="flex flex-col gap-1 text-sm">
          {list.map((it) => (
            <div key={it.uid} className="flex items-center justify-between">
              <span className="truncate">{it.name}</span>
              <div className="flex items-center gap-2">
                {!it.isNew && onDownloadExisting && (
                  <Button size="small" type="link" onClick={() => onDownload(it)}>
                    Tải xuống
                  </Button>
                )}
                {!readOnly && (
                  <Button size="small" type="link" danger onClick={() => onRemove(it)}>
                    Xóa
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {err && <div style={{ color: "red" }}>{err}</div>}

      {/* ĐĂNG KÝ field trong Form để useWatch hoạt động */}
      <Form.Item name={namePath} hidden>
        <Input />
      </Form.Item>
    </div>
  );
};

export default AttachmentCell;

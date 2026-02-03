import { useEffect, useRef, useState } from "react";
import './form.scss';
import 'ckeditor5/ckeditor5.css';
import { CKEditor } from '@ckeditor/ckeditor5-react';
import {
    AutoLink,
    Bold,
    CKFinder,
    CKFinderUploadAdapter,
    ClassicEditor,
    Essentials,
    Font,
    GeneralHtmlSupport,
    Heading,
    Image,
    ImageToolbar,
    ImageUpload,
    Italic,
    Link,
    Paragraph,
    SourceEditing,
    Table
} from 'ckeditor5';
import { GetUrlUploadImageCkeditor } from "@ord-core/service-proxies/axios.base";

export const EditorInput = (props: {
    value?: string;
    onChange?: (value: string) => void;
    disabled?: boolean;
}) => {
    const [data, setData] = useState(props.value || '');

    useEffect(() => {
        if (props.value !== data) {
            setData(props.value || '');
        }
    }, [props.value]);

    const changeValue = (value: string) => {
        // setData(value);
        props.onChange?.(value);
    };

    return (
        <CKEditor
            editor={ClassicEditor as any}
            config={{
                licenseKey: 'GPL',
                ckfinder: {
                    uploadUrl: GetUrlUploadImageCkeditor()
                },
                plugins: [Essentials, Paragraph, Bold, Italic, Font, SourceEditing, GeneralHtmlSupport, Image, ImageUpload, ImageToolbar, CKFinder, CKFinderUploadAdapter, Link, AutoLink, Heading, Table],
                toolbar: [
                    'sourceEditing', 'heading', '|',
                    'bold', 'italic', 'link', '|',
                    'fontFamily', 'fontsize', 'fontcolor', 'fontBackgroundColor', '|',
                    'bulletedList', 'numberedList', '|',
                    'blockQuote', '|',
                    'undo', 'redo', '|',
                    'imageUpload', '|',
                    'insertTable'
                ],
                image: {
                    toolbar: [
                        'imageTextAlternative',
                        '|',
                        'imageStyle:full',
                        'imageStyle:side'
                    ]
                },
                htmlSupport: {
                    allow: [
                        {
                            name: /.*/,  // Cho phép tất cả các thẻ HTML, bao gồm thẻ <div>
                            styles: true,
                            classes: [/.*/],
                            attributes: [/.*/],
                        }
                    ],
                }
            }}
            disabled={props.disabled}
            data={data}
            onChange={(event, editor) => {
                const data = editor.getData();
                changeValue(data);
            }}
        />
    );
};

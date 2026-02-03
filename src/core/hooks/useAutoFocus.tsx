import {useEffect, useRef} from 'react';

const useAutoFocus = () => {
    const inputRef = useRef(null); // Tạo ref cho input

    useEffect(() => {
        if (inputRef.current) {
            // @ts-ignore
            inputRef.current.focus(); // Focus vào input khi component render
        }
        setTimeout(() => {
            if (inputRef.current) {
                // @ts-ignore
                inputRef.current.focus(); // Focus vào input khi component render
            }
        }, 500);
    }, []);

    return inputRef;
};

export default useAutoFocus;

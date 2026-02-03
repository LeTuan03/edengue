import React, { useEffect, useMemo, useState } from 'react';
import { GetFileUrl } from '@ord-core/service-proxies/axios.base';

type Props = {
  value?: string;
  width?: number;   
  height?: number;  
  alt?: string;
  radius?: number;  
};

export const ImageDetail: React.FC<Props> = ({
  value,
  width = 60,
  height = 70,
  alt = '',
  radius = 4,
}) => {
  const [src, setSrc] = useState<string>();

  useEffect(() => {
    if (value) setSrc(GetFileUrl(value));
  }, [value]);


  if (!src) {
    return (
      <div
        style={{
          width,
          height,
          borderRadius: radius,
          background: '#f2f3f5',
        }}
      />
    );
  }

  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        overflow: 'hidden',
        flex: '0 0 auto',
      }}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',    
          display: 'block',
        
        }}
      />
    </div>
  );
};

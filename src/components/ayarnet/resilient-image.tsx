import { useState, type ImgHTMLAttributes } from "react";

import { assets, fallbackAssets } from "@/data/ayarnet";

type ResilientImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  asset: keyof typeof assets;
};

export function ResilientImage({ asset, onError, onLoad, ...props }: ResilientImageProps) {
  const [src, setSrc] = useState<string>(assets[asset]);
  const fallbackSrc = fallbackAssets[asset];

  return (
    <img
      {...props}
      src={src}
      onLoad={onLoad}
      onError={(event) => {
        onError?.(event);
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
    />
  );
}

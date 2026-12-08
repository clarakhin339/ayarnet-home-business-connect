import { useEffect, useState, type ImgHTMLAttributes } from "react";

import { assets, fallbackAssets } from "@/data/ayarnet";

type ResilientImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  asset: keyof typeof assets;
};

export function ResilientImage({ asset, onError, onLoad, ...props }: ResilientImageProps) {
  const [src, setSrc] = useState<string>(assets[asset]);
  const [loaded, setLoaded] = useState(false);
  const fallbackSrc = fallbackAssets[asset];

  useEffect(() => {
    if (src === fallbackSrc || loaded) return;
    const timeout = window.setTimeout(() => setSrc(fallbackSrc), 1500);
    return () => window.clearTimeout(timeout);
  }, [fallbackSrc, loaded, src]);

  return (
    <img
      {...props}
      src={src}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        onError?.(event);
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
    />
  );
}

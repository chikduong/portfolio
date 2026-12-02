import { ImgHTMLAttributes, useEffect, useState } from 'react';

/**
 * An <img> that hides itself if the file is missing or fails to load,
 * so visitors see the neutral card background instead of a broken-image icon.
 */
export function SafeImage({ src, onError, style, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => { setFailed(!src); }, [src]);

  return (
    <img
      {...rest}
      src={src}
      decoding="async"
      style={failed ? { ...style, visibility: 'hidden' } : style}
      onError={e => { setFailed(true); onError?.(e); }}
    />
  );
}

import { useEffect, useRef, useState } from "react";
import { imageSrcSet, imageUrl, sizes as sizePresets } from "../lib/images";

interface PictureProps {
  src: string;
  alt: string;
  /** Valor do atributo sizes, ex.: "(min-width: 768px) 33vw, 50vw" */
  sizes: string;
  widths?: number[];
  /** Proporção da foto. Ignorada quando `fill` é true. */
  width?: number;
  height?: number;
  /** Ocupa todo o elemento pai (o pai precisa ser relative). */
  fill?: boolean;
  /** Foto do topo: carrega já, sem lazy loading. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Foto com placeholder (fundo bege com brilho) até carregar,
 * lazy loading, srcset em WebP e proporção reservada (sem "pulos" na página).
 */
export function Picture({
  src,
  alt,
  sizes,
  widths = sizePresets.card,
  width,
  height,
  fill = false,
  priority = false,
  className = "",
  imgClassName = "",
}: PictureProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // A foto pode terminar de carregar antes do React assumir a página.
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  const middle = widths[Math.floor(widths.length / 2)];
  const frameStyle = !fill && width && height ? { aspectRatio: `${width} / ${height}` } : undefined;

  return (
    <div
      className={`photo-frame overflow-hidden ${fill ? "absolute inset-0" : "relative"} ${loaded ? "is-loaded" : ""} ${className}`}
      style={frameStyle}
    >
      <img
        ref={imgRef}
        src={imageUrl(src, middle)}
        srcSet={imageSrcSet(src, widths)}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

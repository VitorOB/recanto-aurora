import { useEffect, useRef, useState, type CSSProperties } from "react";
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
  /** Recorte: retângulo, arco ou cantos suaves */
  shape?: "rect" | "arch" | "soft";
  /** Cortina ao entrar na tela (uma vez) */
  reveal?: boolean;
  revealDelay?: number;
  /** Zoom lento ao passar o mouse */
  zoom?: boolean;
  className?: string;
  imgClassName?: string;
}

const shapes = { rect: "rounded-[3px]", arch: "arch", soft: "rounded-[18px]" };

/**
 * Foto com placeholder até carregar, lazy loading, srcset em WebP
 * e proporção reservada (a página não "pula").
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
  shape = "rect",
  reveal = false,
  revealDelay = 0,
  zoom = false,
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
  const style: CSSProperties = {};
  if (!fill && width && height) style.aspectRatio = `${width} / ${height}`;
  if (revealDelay) (style as Record<string, string>)["--reveal-delay"] = `${revealDelay}ms`;

  return (
    <div
      className={`photo-frame overflow-hidden ${fill ? "absolute inset-0" : "relative"} ${shapes[shape]} ${zoom ? "zoom" : ""} ${
        loaded ? "is-loaded" : ""
      } ${className}`}
      style={style}
      data-reveal={reveal ? "image" : undefined}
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
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

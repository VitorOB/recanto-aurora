import { Fragment } from "react";
import { ui } from "../content/siteConfig";

/**
 * Mostra um texto destacando os marcadores a preencher, como "[nota no Google]".
 * Depois que o cliente real preenche o siteConfig.ts, o texto sai normal.
 */
export function Marked({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) =>
        /^\[[^\]]+\]$/.test(part) ? (
          <span key={i} className="marker" title={ui.markerHint}>
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

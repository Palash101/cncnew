/* TEMPORARY: colour-combination testing. Delete this folder once a combination is chosen. */
"use client";

import { DEFAULT_PALETTE, ENABLED_KEY, ORIGINAL, STORAGE_KEY, paletteVars } from "./palettes";

/*
 * Restores the saved combination before first paint. In production the preview only
 * switches on for visitors who open the site with ?colors (and off with ?colors=off).
 */
const DEFAULT_VARS = paletteVars(DEFAULT_PALETTE);
const SCRIPT = `(function(){try{var q=new URLSearchParams(location.search).get("colors");if(q!==null){q==="off"?(localStorage.removeItem("${ENABLED_KEY}"),localStorage.removeItem("${STORAGE_KEY}")):localStorage.setItem("${ENABLED_KEY}","1")}var s=JSON.parse(localStorage.getItem("${STORAGE_KEY}")||"null");var p=s&&s.palette;var d=document.documentElement;var selected=p&&s.vars?{palette:p,vars:s.vars}:{palette:${JSON.stringify(DEFAULT_PALETTE)},vars:${JSON.stringify(DEFAULT_VARS)}};if(selected.palette.id!=="${ORIGINAL.id}"){for(var k in selected.vars)d.style.setProperty(k,selected.vars[k]);d.dataset.palette=selected.palette.id}else{for(var k in ${JSON.stringify(paletteVars(DEFAULT_PALETTE))})d.style.removeProperty(k);delete d.dataset.palette}}catch(e){}})()`;

export default function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}

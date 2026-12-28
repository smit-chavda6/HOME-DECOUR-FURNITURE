/**
 * Writes the h-chair app icons: app/icon.svg, plus PNGs rendered with
 * headless Chrome (app/apple-icon.png, public/icon-192.png, public/icon-512.png).
 *
 * Run: node scripts/brand/icons.mjs
 * favicon.ico (16/32/48 px) is made from a large render of icon.svg with Pillow.
 */
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
// Same geometry as MARK in src/components/layout/logo-mark.tsx: an h that is also a chair.
const frame = "M11.5 5H15a1.5 1.5 0 0 1 1.5 1.5V25H37a1.5 1.5 0 0 1 1.5 1.5v15A1.5 1.5 0 0 1 37 43h-3.5a1.5 1.5 0 0 1-1.5-1.5v-10H16.5v10A1.5 1.5 0 0 1 15 43h-3.5a1.5 1.5 0 0 1-1.5-1.5v-35A1.5 1.5 0 0 1 11.5 5z";
const cushion = "M20.5 18.5H36a2.5 2.5 0 0 1 0 5H20.5a2.5 2.5 0 0 1 0-5z";

// Cotton tile, the mark centred on it. rx 0 for maskable/apple icons (the OS rounds them), 11 for the favicon.
// The favicon draws the mark larger, because it is seen at 16 px; the others keep the maskable safe area.
const icon = (rx, scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="${rx}" fill="#eeeae0"/><g transform="translate(24 24) scale(${scale}) translate(-24.25 -24)"><path d="${frame}" fill="#1e2b5c"/><path d="${cushion}" fill="#7a4a26"/></g></svg>`;

writeFileSync(path.join(root, "src/app/icon.svg"), icon(11, 0.92));

const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const tmp = mkdtempSync(path.join(tmpdir(), "hd-icons-"));
const src = path.join(tmp, "icon.svg");
writeFileSync(src, icon(0, 0.72));
for (const [out, size] of [["src/app/apple-icon.png", 180], ["public/icon-192.png", 192], ["public/icon-512.png", 512]]) {
  const html = path.join(tmp, `i${size}.html`);
  writeFileSync(html, `<html><body style="margin:0"><img src="icon.svg" width="${size}" height="${size}" style="display:block"></body></html>`);
  execFileSync(chrome, ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${path.join(tmp, "prof")}`, `--window-size=${size},${size}`, `--screenshot=${path.join(root, out)}`, `file:///${html.replaceAll("\\", "/")}`], { stdio: "ignore" });
  console.log("wrote", out);
}

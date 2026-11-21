#!/usr/bin/env node
/**
 * 一键截图：用本机 Chrome（无头模式）把各个页面导出成 PNG。
 *
 * 用法（需要 Node 18+）：
 *   node tools/shot.mjs                    # 截全部页面
 *   node tools/shot.mjs 04-portfolio       # 只截某个目录下的 index.html
 *
 * 说明：Windows 下会自动找 Chrome / Edge；找不到时可以用环境变量
 *   set CHROME_PATH=C:\Program Files\Google\Chrome\Application\chrome.exe
 * 指定。
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "docs", "screenshots");

const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);

const chrome = CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error("没找到 Chrome/Edge，请设置 CHROME_PATH 环境变量后重试。");
  process.exit(1);
}

/** 要截的页面：[源文件, 输出文件名, 视口宽, 视口高] */
const TARGETS = [
  ["01-css-basics/index.html", "css-basics.png", 1280, 900],
  ["01-css-basics/demo/external.html", "demo-external.png", 1000, 800],
  ["01-css-basics/demo/internal.html", "demo-internal.png", 1000, 800],
  ["01-css-basics/demo/inline.html", "demo-inline.png", 1000, 800],
  ["02-box-model/card-before.html", "box-card-before.png", 1000, 900],
  ["02-box-model/card-after.html", "box-card-after.png", 1000, 900],
  ["02-box-model/demo/box-demo.html", "box-demo.png", 1280, 900],
  ["04-portfolio/index.html", "portfolio-desktop.png", 1280, 900],
];

const filter = process.argv[2] ?? "";
mkdirSync(OUT, { recursive: true });

for (const [src, out, w, h] of TARGETS) {
  if (filter && !src.includes(filter)) continue;
  const abs = join(ROOT, src);
  if (!existsSync(abs)) {
    console.warn(`跳过（不存在）：${src}`);
    continue;
  }
  const dest = join(OUT, out);
  const url = pathToFileURL(abs).href;
  try {
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        `--window-size=${w},${h}`,
        `--screenshot=${dest}`,
        "--virtual-time-budget=3000",
        url,
      ],
      { stdio: "ignore" },
    );
    console.log(`✓ ${src}  →  docs/screenshots/${out}`);
  } catch (err) {
    console.error(`✗ ${src}: ${err.message}`);
  }
}

console.log("\n全部完成。截图在 docs/screenshots/");

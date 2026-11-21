/**
 * 无头 Chrome 截图脚本（基于 CDP，支持精确视口宽度 + 整页截图）
 *
 * 用法：
 *   node tools/shot.mjs                # 截全部页面
 *   node tools/shot.mjs portfolio      # 按名字过滤（模糊匹配 key）
 *
 * 说明：
 * - 用 Emulation.setDeviceMetricsOverride 设定视口，避免 --window-size 在 Windows
 *   上被最小窗口宽度 / DPI 缩放带偏（曾经出现 390 宽实际渲染成 497 宽的问题）。
 * - 用 Page.captureScreenshot + captureBeyondViewport 拿整页长图。
 * - 只依赖 Node 内置模块，无需 npm install。
 */

import { spawn } from "node:child_process";
import { mkdir, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_DIR = path.join(ROOT, "docs", "screenshots");
const PORT = 9527;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

/** 要截图的页面：key → 文件 + 视口 */
const TARGETS = [
  { key: "portfolio-desktop", file: "04-portfolio/index.html", width: 1280 },
  { key: "portfolio-mobile", file: "04-portfolio/index.html", width: 390, mobile: true },
  { key: "css-basics", file: "01-css-basics/index.html", width: 1280 },
  { key: "box-card-before", file: "02-box-model/card-before.html", width: 1100 },
  { key: "box-card-after", file: "02-box-model/card-after.html", width: 1100 },
  { key: "box-demo", file: "02-box-model/demo/box-demo.html", width: 1280 },
];

function findChrome() {
  const hit = CHROME_CANDIDATES.find((p) => existsSync(p));
  if (!hit) {
    throw new Error(
      "找不到 Chrome / Edge。请设置环境变量 CHROME_PATH 指向浏览器可执行文件。",
    );
  }
  return hit;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 极简 CDP 客户端：一条连接、按 id 收响应 */
class Cdp {
  constructor(ws) {
    this.ws = ws;
    this.seq = 0;
    this.pending = new Map();
    this.buf = "";
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(typeof ev.data === "string" ? ev.data : ev.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
      }
    });
  }

  static async connect(port) {
    for (let i = 0; i < 40; i++) {
      try {
        const list = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
        const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page) {
          const ws = new WebSocket(page.webSocketDebuggerUrl);
          await new Promise((res, rej) => {
            ws.addEventListener("open", res, { once: true });
            ws.addEventListener("error", rej, { once: true });
          });
          return new Cdp(ws);
        }
      } catch {
        /* 浏览器还没起来 */
      }
      await sleep(250);
    }
    throw new Error("连接 CDP 失败：Chrome 没有在预期时间内启动");
  }

  send(method, params = {}) {
    const id = ++this.seq;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    try {
      this.ws.close();
    } catch {
      /* ignore */
    }
  }
}

async function shootOne(cdp, target) {
  const url = "file:///" + path.join(ROOT, target.file).replaceAll("\\", "/");
  const width = target.width;
  const height = target.mobile ? 844 : 900;

  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: Boolean(target.mobile),
  });
  await cdp.send("Page.navigate", { url });
  await sleep(700);

  // 等到文档加载完毕，再把懒加载图片“唤醒”
  await cdp.send("Runtime.evaluate", {
    expression: `new Promise((done) => {
      document.querySelectorAll('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
      if (document.readyState === 'complete') return done(1);
      window.addEventListener('load', () => done(1), { once: true });
      setTimeout(() => done(1), 4000);
    })`,
    awaitPromise: true,
  });
  await sleep(600);

  const { result } = await cdp.send("Runtime.evaluate", {
    expression: "document.documentElement.scrollHeight",
    returnByValue: true,
  });
  const fullHeight = Math.max(1, Math.ceil(result.value));

  const { data } = await cdp.send("Page.captureScreenshot", {
    format: "png",
    captureBeyondViewport: true,
    clip: { x: 0, y: 0, width, height: fullHeight, scale: 1 },
  });

  const outPath = path.join(OUT_DIR, `${target.key}.png`);
  await writeFile(outPath, Buffer.from(data, "base64"));
  return { outPath, width, height: fullHeight };
}

async function main() {
  const filter = process.argv[2];
  const targets = filter
    ? TARGETS.filter((t) => t.key.includes(filter))
    : TARGETS;

  if (targets.length === 0) {
    console.error(`没有匹配「${filter}」的页面。可选：${TARGETS.map((t) => t.key).join(", ")}`);
    process.exit(1);
  }

  const chrome = findChrome();
  await mkdir(OUT_DIR, { recursive: true });

  const userDataDir = path.join(ROOT, ".chrome-shot-profile");
  await rm(userDataDir, { recursive: true, force: true });

  const proc = spawn(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      `--user-data-dir=${userDataDir}`,
      `--remote-debugging-port=${PORT}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );

  let cdp;
  try {
    cdp = await Cdp.connect(PORT);
    for (const target of targets) {
      const r = await shootOne(cdp, target);
      console.log(`✓ ${path.relative(ROOT, r.outPath)}  ${r.width}×${r.height}`);
    }
  } finally {
    cdp?.close();
    proc.kill();
    await rm(userDataDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error("✗", err.message);
  process.exit(1);
});

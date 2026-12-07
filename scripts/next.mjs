// Launches the Next.js CLI, falling back to the WebAssembly SWC compiler when the
// native binary cannot load (e.g. blocked by Windows Smart App Control / WDAC).
// The WASM compiler does not support Turbopack, so webpack is used in that case.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const args = process.argv.slice(2);
const env = { ...process.env };

const nativePkg = `@next/swc-${process.platform}-${process.arch}${process.platform === "win32" ? "-msvc" : ""}`;
let nativeOk = false;
try {
  require(nativePkg);
  nativeOk = true;
} catch {
  // missing or blocked
}

if (!nativeOk) {
  const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
  env.NEXT_TEST_WASM_DIR = wasmDir;
  if (["dev", "build"].includes(args[0]) && !args.includes("--webpack")) {
    args.push("--webpack");
  }
  console.log(`[next] Native SWC unavailable; using WASM compiler with webpack.`);
}

const nextBin = require.resolve("next/dist/bin/next");
const child = spawn(process.execPath, [nextBin, ...args], { stdio: "inherit", env });
child.on("exit", (code, signal) => (signal ? process.kill(process.pid, signal) : process.exit(code ?? 0)));

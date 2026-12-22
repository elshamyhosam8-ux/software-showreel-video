import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const chromeCandidates = [
  process.env.CHROME_BIN,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];
const chrome = chromeCandidates.find((candidate) => candidate && existsSync(candidate));
const args = [
  "remotion",
  "render",
  "src/index.ts",
  "Showreel",
  "out/showreel.mp4",
  "--codec=h264",
  "--crf=18",
];

if (chrome) args.push(`--browser-executable=${chrome}`);

const result = spawnSync("npx", args, { stdio: "inherit", shell: process.platform === "win32" });
if (result.error) throw result.error;
process.exit(result.status ?? 1);

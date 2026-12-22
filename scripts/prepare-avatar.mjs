import { copyFile, mkdir, readdir, stat, writeFile } from "node:fs/promises";
import { basename, extname, join, relative, resolve } from "node:path";

const root = process.cwd();
const publicDir = join(root, "public");
const destination = join(publicDir, "avatar.png");
const imageExtensions = new Set([".png", ".jpg", ".jpeg", ".webp"]);
const ignoredDirectories = new Set([".git", "node_modules", "out", "build"]);
const preferred = [
  ...((await readdir(root)).filter((name) =>
    /^file_000000005d0c8210b10967d84/i.test(name),
  )),
  "public/avatar.jpg",
  "avatar.jpg",
];

async function findImageAssets(directory, found = []) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        await findImageAssets(join(directory, entry.name), found);
      }
    } else if (imageExtensions.has(extname(entry.name).toLowerCase())) {
      found.push(relative(root, join(directory, entry.name)));
    }
  }
  return found;
}

const candidates = [...new Set([...preferred, ...(await findImageAssets(root))])];

let source;
for (const candidate of candidates) {
  const path = resolve(root, candidate);
  if (!imageExtensions.has(extname(path).toLowerCase())) continue;
  try {
    if ((await stat(path)).isFile()) {
      source = path;
      break;
    }
  } catch {
    // Missing candidate; continue to the next supported avatar source.
  }
}

await mkdir(publicDir, { recursive: true });
await mkdir(join(root, "src", "generated"), { recursive: true });
if (source) {
  await copyFile(source, destination);
  await writeFile(
    join(root, "src", "generated", "avatar.ts"),
    'export const AVATAR_ASSET = "avatar.png";\n',
  );
  console.log(`Using portrait asset: ${basename(source)}`);
} else {
  await writeFile(
    join(root, "src", "generated", "avatar.ts"),
    'export const AVATAR_ASSET = "avatar-placeholder.svg";\n',
  );
  console.warn("No portrait found; using the designed monogram placeholder.");
}

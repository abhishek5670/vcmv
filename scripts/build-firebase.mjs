// Builds the site as plain files in /out for Firebase Hosting. Used by `npm run deploy:firebase`.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Set to true once vcmv.in opens the Firebase site, so link previews (WhatsApp) use it
const DOMAIN_CONNECTED = false;

const readJson = async (file) => JSON.parse(await readFile(file, "utf8"));

let host = process.env.SITE_HOST;
if (!host && DOMAIN_CONNECTED) host = "vcmv.in";
if (!host) {
  const project = existsSync(".firebaserc") && (await readJson(".firebaserc")).projects?.default;
  if (!project) {
    console.error('No Firebase project chosen yet. Run "firebase use --add" and type "default" as the alias.');
    process.exit(1);
  }
  host = `${project}.web.app`;
}

await rm("out", { recursive: true, force: true });
const build = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, FIREBASE_BUILD: "1", SITE_HOST: host },
});
if (build.status !== 0) process.exit(build.status ?? 1);

// Firebase Hosting cannot resize photos, so every size a phone or desktop asks for is made here
const { device, image } = await readJson("image-sizes.json");
const from = "out/_next/static/media";
const to = "out/img";
await mkdir(to, { recursive: true });
const photos = (await readdir(from)).filter((file) => /\.(jpe?g|png|avif|webp)$/i.test(file));
for (const file of photos) {
  await Promise.all(
    [...device, ...image].map((width) =>
      sharp(path.join(from, file))
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 74 })
        .toFile(path.join(to, `${path.parse(file).name}-${width}.webp`))
    )
  );
}
console.log(`\nReady in /out for https://${host}: ${photos.length} photos in ${device.length + image.length} sizes.`);

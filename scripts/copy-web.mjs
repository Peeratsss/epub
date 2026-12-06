import { mkdir, copyFile } from "node:fs/promises";

const files = ["index.html", "style.css", "app.js"];
await mkdir("www", { recursive: true });
for (const file of files) {
  await copyFile(file, `www/${file}`);
}
console.log("Prepared shared Reader web files for Capacitor.");

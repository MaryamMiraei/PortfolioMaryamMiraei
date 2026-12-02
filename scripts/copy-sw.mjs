import { copyFileSync, existsSync } from "node:fs";

const source = "public/sw.js";
const destination = "out/sw.js";

if (!existsSync(source)) {
  throw new Error("Service Worker was not generated: public/sw.js");
}

if (!existsSync("out")) {
  throw new Error("Static export directory was not generated: out");
}

copyFileSync(source, destination);

console.log("Service Worker copied to out/sw.js");

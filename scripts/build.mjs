import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("index.html", "dist/index.html");
await cp("about.html", "dist/about.html");
await cp("folio.html", "dist/folio.html");
await cp("styles.css", "dist/styles.css");
await cp("main.js", "dist/main.js");
await cp("fonts", "dist/fonts", { recursive: true });

import tailwind from "bun-plugin-tailwind";
import { $ } from "bun";

await $`rm -rf dist out`;

await Bun.build({
  entrypoints: ["src/index.ts"],
  outdir: "dist",
  target: "browser",
  packages: "external",
  dts: true,
});

// Copied rather than built: it is source for the app's own Tailwind build.
await $`cp -r src/theme.css src/palette.css src/app.css src/themes dist/`;

await Bun.build({
  entrypoints: ["demo/index.html"],
  outdir: "out",
  minify: true,
  plugins: [tailwind],
});

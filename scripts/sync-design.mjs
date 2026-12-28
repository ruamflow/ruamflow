// คัดลอกสี ฟอนต์ และโลโก้จากชุดออกแบบกลาง · ใช้: node scripts/sync-design.mjs [ที่อยู่ของ design-system]
import { copyFileSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = join(dirname(fileURLToPath(import.meta.url)), "..")
const set = resolve(process.argv[2] ?? join(here, "../design-system"))
const out = (...path) => join(here, "assets", ...path)

copyFileSync(join(set, "tokens.css"), out("tokens.css"))
for (const [name, file] of Object.entries({ brand: "brand", pharmacy: "pharmacy", hr: "people", accounting: "billing" }))
  copyFileSync(join(set, `assets/logo/${file}-mark.svg`), out("logo", `${name}.svg`))

const source = readFileSync(join(set, "tokens/fonts.css"), "utf8")
const faces = [...source.matchAll(/@import "(@fontsource\/[^"]+)";/g)].map(([, path]) => {
  const css = readFileSync(join(set, "node_modules", path), "utf8")
  const file = css.match(/files\/([^)"']+\.woff2)/)[1]
  copyFileSync(join(set, "node_modules", dirname(path), "files", file), out("fonts", file))
  return css
    .replace(/\/\*.*?\*\//gs, "")
    .replace(/src:[^;]+;/, `src: url(./fonts/${file}) format("woff2");`)
    .trim()
})
const spare = source.split("\n").filter((line) => line.startsWith("@font-face"))
writeFileSync(
  out("fonts.css"),
  `/* สร้างด้วย scripts/sync-design.mjs อย่าแก้ตรง ๆ */\n${[...faces, ...spare].join("\n")}\n`,
)
console.log(`${faces.length} ฟอนต์ ${spare.length} ฟอนต์สำรอง 4 โลโก้`)

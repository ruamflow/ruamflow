// สร้าง index.html (ไทย) และ en/index.html (อังกฤษ) จาก src/index.html · ใช้: node scripts/build.mjs [--check]
// ใน src/index.html ข้อความไทยอยู่ใน [[ ]] ใน assets/site.js อยู่ใน t("") คำแปลทั้งหมดอยู่ใน src/en.json
import { existsSync, readFileSync, writeFileSync } from "node:fs"

const site = "https://ruamflow.github.io/ruamflow/"
const source = readFileSync("src/index.html", "utf8")
const script = readFileSync("assets/site.js", "utf8")
const english = JSON.parse(readFileSync("src/en.json", "utf8"))
const tidy = (text) => text.replace(/\s+/g, " ").trim()

const onPage = [...source.matchAll(/\[\[([\s\S]+?)\]\]/g)].map(([, text]) => tidy(text))
const inScript = [...script.matchAll(/\bt\("([^"]+)"/g)].map(([, text]) => text)
const used = new Set([...onPage, ...inScript])
const missing = [...used].filter((text) => !english[text])
const extra = Object.keys(english).filter((text) => !used.has(text))
if (missing.length || extra.length) {
  if (missing.length) console.error(`ยังไม่มีคำแปลใน src/en.json:\n${missing.map((text) => `  ${JSON.stringify(text)}: "",`).join("\n")}`)
  if (extra.length) console.error(`คำแปลที่ไม่มีใครใช้แล้ว:\n  ${extra.join("\n  ")}`)
  process.exit(1)
}

const pages = {
  "index.html": { lang: "th", locale: "th_TH", root: "", path: "", suffix: "", other: "en/", otherLang: "en", otherName: "EN", words: "{}" },
  "en/index.html": {
    lang: "en", locale: "en_US", root: "../", path: "en/", suffix: "-en", other: "../", otherLang: "th", otherName: "ไทย",
    words: JSON.stringify(Object.fromEntries(inScript.map((text) => [text, english[text]]))).replaceAll("<", "\\u003c"),
  },
}
let stale = false
for (const [file, values] of Object.entries(pages)) {
  const html = source
    .replace(/\[\[([\s\S]+?)\]\]/g, (_, text) => (values.lang === "en" ? english[tidy(text)] : tidy(text)))
    .replace(/\{\{(\w+)\}\}/g, (_, name) => ({ ...values, site })[name])
    .replace("<!doctype html>", "<!doctype html>\n<!-- สร้างด้วย scripts/build.mjs ให้แก้ที่ src/ -->")
  if (process.argv.includes("--check")) stale ||= !existsSync(file) || readFileSync(file, "utf8") !== html
  else writeFileSync(file, html)
}
if (stale) {
  console.error("หน้าเว็บไม่ตรงกับ src/ ให้รัน node scripts/build.mjs")
  process.exit(1)
}
console.log(`2 ภาษา ${used.size} ข้อความ`)

// ตรวจก่อนเปิดเว็บ: ไฟล์ที่อ้างต้องมีจริง ลิงก์ในหน้าต้องไปถึง และต้องมีช่องทางติดต่อ
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const html = readFileSync("index.html", "utf8")
const css = readFileSync("assets/fonts.css", "utf8")
const wrong = []
for (const [folder, page] of [[".", html], ["en", readFileSync("en/index.html", "utf8")]]) {
  for (const [, path] of page.matchAll(/(?:href|src)="([^"#:]+)"/g)) if (!existsSync(join(folder, path))) wrong.push(`${folder}: ไม่มีไฟล์ ${path}`)
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) if (!page.includes(`id="${id}"`)) wrong.push(`${folder}: ไม่มีหัวข้อ #${id}`)
}
for (const [, path] of css.matchAll(/url\(\.\/([^)]+)\)/g)) if (!existsSync(`assets/${path}`)) wrong.push(`ไม่มีไฟล์ assets/${path}`)
for (const image of ["assets/og.png", "assets/og-en.png"]) if (!existsSync(image)) wrong.push(`ไม่มีภาพสำหรับแชร์ ${image}`)
if (!/data-(line|email|phone)="[^"]+"/.test(html)) wrong.push("ยังไม่ได้ใส่ช่องทางติดต่อ (data-line, data-email หรือ data-phone ใน src/index.html)")
try {
  execFileSync(process.execPath, ["scripts/build.mjs", "--check"], { stdio: "pipe" })
} catch (error) {
  wrong.push(String(error.stderr).trim())
}
const line = html.match(/data-line="([^"]*)"/)[1]
if (line && !line.startsWith("@")) wrong.push("data-line ต้องขึ้นต้นด้วย @")

if (wrong.length) {
  console.error(wrong.join("\n"))
  process.exit(1)
}
console.log("พร้อมเปิดเว็บ")

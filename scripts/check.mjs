// ตรวจก่อนเปิดเว็บ: ไฟล์ที่อ้างต้องมีจริง ลิงก์ในหน้าต้องไปถึง และต้องมีช่องทางติดต่อ
import { existsSync, readFileSync } from "node:fs"

const html = readFileSync("index.html", "utf8")
const css = readFileSync("assets/fonts.css", "utf8")
const wrong = []
for (const [, path] of html.matchAll(/(?:href|src)="([^"#:]+)"/g)) if (!existsSync(path)) wrong.push(`ไม่มีไฟล์ ${path}`)
for (const [, path] of css.matchAll(/url\(\.\/([^)]+)\)/g)) if (!existsSync(`assets/${path}`)) wrong.push(`ไม่มีไฟล์ assets/${path}`)
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) if (!html.includes(`id="${id}"`)) wrong.push(`ไม่มีหัวข้อ #${id}`)
if (!existsSync("assets/og.png")) wrong.push("ไม่มีภาพสำหรับแชร์ assets/og.png")
if (!/data-(line|email|phone)="[^"]+"/.test(html)) wrong.push("ยังไม่ได้ใส่ช่องทางติดต่อ (data-line, data-email หรือ data-phone ใน index.html)")
const line = html.match(/data-line="([^"]*)"/)[1]
if (line && !line.startsWith("@")) wrong.push("data-line ต้องขึ้นต้นด้วย @")

if (wrong.length) {
  console.error(wrong.join("\n"))
  process.exit(1)
}
console.log("พร้อมเปิดเว็บ")

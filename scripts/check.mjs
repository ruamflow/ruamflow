// ตรวจก่อนเปิดเว็บ: ไฟล์ที่อ้างต้องมีจริง ลิงก์ในหน้าต้องไปถึง และต้องมีช่องทางติดต่อ
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync } from "node:fs"

const html = readFileSync("index.html", "utf8")
const css = readFileSync("assets/fonts.css", "utf8")
const wrong = []
const sitemap = readFileSync("sitemap.xml", "utf8")
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
const site = urls[0]
const titles = new Set()
const descriptions = new Set()
const local = (url) => decodeURIComponent(url.slice(site.length))
if (new Set(urls).size !== urls.length) wrong.push("Duplicate sitemap URLs")
for (const url of urls) {
  const page = readFileSync(local(url) + "index.html", "utf8")
  const slug = url.slice(site.length).replace(/^en\//, "")
  const title = page.match(/<title>(.*?)<\/title>/)?.[1]
  const description = page.match(/name="description" content="([^"]+)"/)?.[1]
  if (!title || titles.has(title) || !description || descriptions.has(description)) wrong.push(url + " missing or duplicate metadata")
  titles.add(title)
  descriptions.add(description)
  if (page.split("<h1>").length !== 2 || !page.includes('rel="canonical" href="' + url + '"')) wrong.push(url + " H1/canonical")
  const data = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/)?.[1] ?? "{}")
  if (data.url !== url || !data["@type"]) wrong.push(url + " JSON-LD")
  for (const lang of ["th", "en", "x-default"]) {
    const target = site + (lang === "en" ? "en/" : "") + slug
    if (!urls.includes(target) || !page.includes('rel="alternate" hreflang="' + lang + '" href="' + target + '"')) wrong.push(url + " hreflang " + lang)
  }
  for (const [, href] of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = new URL(href, url)
    if (!target.href.startsWith(site)) {
      if (!href.includes(":")) wrong.push(url + " outside site " + href)
      continue
    }
    const id = target.hash.slice(1)
    target.hash = ""
    const file = local(target.href) + (target.pathname.endsWith("/") ? "index.html" : "")
    if (!existsSync(file) || (id && !readFileSync(file, "utf8").includes('id="' + id + '"'))) wrong.push(url + " broken link " + href)
  }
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

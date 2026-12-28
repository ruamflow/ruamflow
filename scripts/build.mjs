// สร้างเว็บไซต์สองภาษาและ sitemap จาก src/ · ใช้: node scripts/build.mjs [--check]
// ใน src/index.html ข้อความไทยอยู่ใน [[ ]] ใน assets/site.js อยู่ใน t("") คำแปลหน้าแรกอยู่ใน src/en.json
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname } from "node:path"
import { products, guides } from "../src/content.mjs"

const site = "https://ruamflow.github.io/ruamflow/"
const template = (name) => readFileSync("src/" + name + ".html", "utf8")
const layout = (name) => template(name).replace("{{head}}", template("head")).replace("{{header}}", template("header"))
const front = layout("index")
const page = layout("page")
const source = front + "\n" + page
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

const json = (data) => JSON.stringify(data).replaceAll("<", "\\u003c")
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;")
const urls = []
function emit(file, content) {
  if (process.argv.includes("--check")) {
    if (!existsSync(file) || readFileSync(file, "utf8") !== content) throw Error(file + " ไม่ตรงกับ src/ ให้รัน node scripts/build.mjs")
  } else {
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, content)
  }
}

for (const lang of ["th", "en"]) {
  const en = lang === "en"
  const pick = (thai, eng) => en ? eng : thai
  const prefix = pick("", "en/")
  const suffix = pick("", "-en")
  const publisher = { "@type": "Organization", name: "RuamFlow", url: site }
  const blog = pick("บทความสำหรับกิจการไทย", "Guides for businesses in Thailand")
  function render(slug, { title, intro, palette = "ocean", label, action = "", body }, kind = "WebPage") {
    const path = prefix + slug
    const root = "../".repeat(path.split("/").length - 1)
    const home = "../".repeat(slug.split("/").length - 1)
    const url = site + path
    const article = kind === "BlogPosting"
    const name = slug ? title + " | RuamFlow" : title
    const values = {
      site, path, root, slug, home, palette, label, action, body, lang, suffix,
      title: escape(name), heading: escape(title), description: escape(intro),
      brand: home || "#main", target: home || "#", end: home ? "/" : "",
      other: root + pick("en/", "") + slug, otherLang: pick("en", "th"), otherName: pick("EN", "ไทย"),
      subset: pick("thai", "latin"), locale: pick("th_TH", "en_US"), type: article ? "article" : "website",
      schema: json({
        "@context": "https://schema.org", "@type": kind, url, name, description: intro, inLanguage: lang, publisher,
        ...(article && { headline: title, author: publisher, image: site + "assets/og" + suffix + ".png" }),
      }),
      words: en ? json(Object.fromEntries(inScript.map((text) => [text, english[text]]))) : "{}",
    }
    const html = (slug ? page : front)
      .replace(/\[\[([\s\S]+?)\]\]/g, (_, text) => en ? english[tidy(text)] : tidy(text))
      .replace(/\{\{(\w+)\}\}/g, (_, key) => {
        if (values[key] == null) throw Error("Missing " + key + " in " + url)
        return values[key]
      })
      .replace("<!doctype html>", "<!doctype html>\n<!-- สร้างด้วย scripts/build.mjs ให้แก้ที่ src/ -->")
    urls.push(url)
    emit(path + "index.html", html)
  }

  render("", {
    title: pick("RuamFlow | โปรแกรมร้านขายยา เงินเดือน และบัญชี", "RuamFlow | Pharmacy, payroll and accounting software"),
    intro: pick("รู้จัก RuamFlow (รวมโฟลว์) สำหรับกิจการไทย ลองเดโมระบบร้านขายยาและโปรแกรมเงินเดือนที่กำลังพัฒนา พร้อมเสนอสิ่งที่อยากให้โปรแกรมบัญชีช่วย",
      "Explore RuamFlow for Thai businesses. Try pharmacy and payroll demos in development and tell us what you need from accounting software."),
  }, "WebSite")

  const sections = (items) => items.map(([heading, text]) =>
    `<section><h2>${escape(heading)}</h2><p>${escape(text)}</p></section>`).join("\n        ")
  const entries = Object.entries(guides)
  const link = (key, guide, base) => `<a class="story" href="${base}${key}/">${escape(guide[lang].title)}</a>`
  for (const [key, product] of Object.entries(products)) {
    const copy = product[lang]
    const state = key === "accounting" ? "เร็ว ๆ นี้" : "กำลังพัฒนา"
    const status = pick(state, english[state])
    const faq = copy.faq.map(([q, a]) => `<details><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join("\n        ")
    const related = entries.filter(([, guide]) => guide.product === key).map(([id, guide]) => link(id, guide, "../blog/")).join("")
    render(key + "/", {
      ...copy, palette: product.palette,
      label: `<p class="name"><img src="${prefix ? "../../" : "../"}assets/logo/${key}.svg" alt="" width="48" height="48" />${product.name} <span class="state">${status}</span></p>`,
      action: `<a class="button bright" href="../#${key}">${escape(copy.action)}</a>`,
      body: `${sections(copy.sections)}
        <h2>${pick("คำถามที่พบบ่อย", "Frequently asked questions")}</h2>
        ${faq}
        <h2>${pick("อ่านต่อ", "Further reading")}</h2>${related}`,
    })
  }
  render("blog/", {
    title: blog, label: '<p class="name">RuamFlow</p>',
    intro: pick("ลองตรวจสต๊อก อ่านสลิป และจัดแฟ้มส่งบัญชีตามตัวอย่างทีละขั้น", "Work through a stock count, a sample payslip and a document handoff step by step."),
    body: entries.map(([key, guide]) => `<section><h2>${link(key, guide, "./")}</h2><p>${escape(guide[lang].intro)}</p></section>`).join("\n        "),
  }, "CollectionPage")
  for (const [key, guide] of entries) {
    const product = products[guide.product]
    render("blog/" + key + "/", {
      ...guide[lang], palette: product.palette,
      label: `<p class="name"><a href="../">${blog}</a></p>`,
      body: `${sections(guide[lang].sections)}
        <a class="button" href="../../${guide.product}/">${pick("รู้จัก", "Explore")} ${product.name}</a>`,
    }, "BlogPosting")
  }
}
emit("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => "  <url><loc>" + url + "</loc></url>").join("\n")}
</urlset>
`)
console.log(urls.length + " pages")

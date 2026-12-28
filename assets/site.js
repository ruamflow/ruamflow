// ตัวอย่างที่ลองกดได้ และตัวช่วยร่างข้อความติดต่อ ไม่มีการส่งข้อมูลออกจากหน้านี้
const $ = (id) => document.getElementById(id)
const checked = (name) => [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value)

const tills = {
  yes: ["danger", "Amoxicillin มีตัวยาที่ลูกค้าบอกว่าแพ้", "เอายานี้ออกจากบิล แล้วปรึกษาเภสัชกร", "ยังรับเงินไม่ได้"],
  no: ["warning", "Amoxicillin เป็นยาอันตราย", "ให้เภสัชกรที่ลงเวรตรวจและใส่ PIN ก่อน", "รอเภสัชกรใส่ PIN"],
  unasked: ["warning", "ยังไม่ได้ถามเรื่องแพ้ยา", "ถามคนใช้ยา แล้วให้เภสัชกรที่ลงเวรใส่ PIN", "รอเภสัชกรใส่ PIN"],
}
$("till").addEventListener("change", ({ target }) => {
  const [tone, title, next, pay] = tills[target.value]
  $("till-notice").dataset.tone = tone
  $("till-notice").querySelector("strong").textContent = title
  $("till-notice").querySelector("span").textContent = next
  $("till-pay").textContent = pay
})

// คำชุดเดียวกับที่ใช้ในระบบ HR
const slips = {
  th: ["สลิปเงินเดือน", "เงินเดือน", "ล่วงเวลา", "เบี้ยขยัน (ไม่สาย)", "รวมรายได้", "ประกันสังคม", "หักคืนเงินเบิกล่วงหน้า", "รวมหัก", "รับสุทธิ"],
  en: ["Payslip", "Salary", "Overtime", "Attendance bonus (no late)", "Total income", "Social security", "Salary advance deduction", "Total deductions", "Net pay"],
  my: ["လစာစာရွက်", "လစာ", "အချိန်ပို", "တက်ရောက်မှု ဆုကြေး (မနောက်ကျ)", "ဝင်ငွေ စုစုပေါင်း", "လူမှုဖူလုံရေး", "ကြိုတင်လစာထုတ်မှု နုတ်ယူခြင်း", "နုတ်ယူမှု စုစုပေါင်း", "အသားတင်လစာ"],
}
$("slip").addEventListener("change", ({ target }) => {
  $("slip-sheet").lang = target.value
  document.querySelectorAll("[data-word]").forEach((word, i) => (word.textContent = slips[target.value][i]))
})

const { line, email, phone } = $("contact").dataset
const form = $("contact-form")
function draft() {
  const [system, work, [want], [branches]] = ["system", "work", "want", "branches"].map(checked)
  const more = form.elements.more.value.trim()
  const text = [
    `สนใจ RuamFlow: ${system.join(", ") || "ยังไม่ได้เลือกระบบ"}`,
    `อยากให้ช่วย: ${want}`,
    `จำนวนสาขา: ${branches}`,
    work.length && `งานบัญชีที่กินเวลา: ${work.join(", ")}`,
    more && `เพิ่มเติม: ${more}`,
  ]
    .filter(Boolean)
    .join("\n")
  $("draft").textContent = text
  const encoded = encodeURIComponent(text)
  if (line) $("send-line").href = `https://line.me/R/oaMessage/${encodeURIComponent(line)}/?${encoded}`
  if (email) $("send-email").href = `mailto:${email}?subject=${encodeURIComponent("สนใจ RuamFlow")}&body=${encoded}`
  $("sent").textContent = ""
}
$("send-line").hidden = !line
$("send-email").hidden = !email
$("send-phone").hidden = !phone
if (phone) {
  $("send-phone").href = `tel:${phone.replace(/[^+\d]/g, "")}`
  $("send-phone").textContent = `โทร ${phone}`
}
document.addEventListener("input", ({ target }) => target.form === form && draft())
form.addEventListener("submit", (event) => event.preventDefault())
$("soon-send").addEventListener("click", () => {
  form.querySelector('[value="บัญชี"]').checked = true
  draft()
})
$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("draft").textContent)
    $("sent").textContent = "คัดลอกแล้ว"
  } catch {
    getSelection().selectAllChildren($("draft"))
    $("sent").textContent = "คัดลอกเองไม่ได้ เลือกข้อความไว้ให้แล้ว กดคัดลอกจากเครื่องของคุณ"
  }
})
draft()

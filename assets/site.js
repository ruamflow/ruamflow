// ลูกเล่นของหน้าเว็บ และตัวช่วยร่างข้อความติดต่อ ไม่มีการส่งข้อมูลออกจากหน้านี้
const $ = (id) => document.getElementById(id)
const checked = (name) => [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value)
// ข้อความเขียนเป็นไทย คำแปลอยู่ใน src/en.json และ scripts/build.mjs ใส่ไว้ในหน้าอังกฤษ
const said = JSON.parse(document.getElementById("words").textContent)
const t = (text, { n } = {}) => (said[text] ?? text).replace("{n}", () => n)
const calm = matchMedia("(prefers-reduced-motion: reduce)")
const baht = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// ---------- หน้าแรก: กองงาน ลูกกลมชนกันได้ จับโยนได้ แล้วไหลเข้าวงของแต่ละระบบ ----------
{
  const hero = $("hero")
  hero.classList.add("live")
  const rings = [...hero.querySelectorAll(".ring")]
  const discs = rings.map((ring) => {
    const disc = document.createElement("div")
    disc.className = "disc"
    ring.prepend(disc)
    return disc
  })
  const all = rings.flatMap((ring, group) =>
    [...ring.querySelectorAll("li")].map((el, i) => ({ el, group, i, x: 0, y: 0, vx: 0, vy: 0, r: 40, turn: 0 })),
  )
  let balls = [], homes = [], W = 0, floor = 0, sorted = false, frame = 0, still = 0, seen = true, held = null, timer = 0

  function measure() {
    const box = hero.getBoundingClientRect()
    const small = innerWidth <= 704
    W = box.width
    // พื้นที่กองอยู่ที่ขอบล่างของจอ คนเปิดหน้ามาต้องเห็นทันที
    floor = Math.min(box.height, innerHeight)
    // ขนาดจริงของวง ไม่ใช่ขนาดตอนย่ออยู่
    homes = discs.map((disc) => {
      let [x, y] = [disc.offsetWidth / 2, disc.offsetHeight / 2]
      for (let at = disc; at && at !== hero; at = at.offsetParent) (x += at.offsetLeft), (y += at.offsetTop)
      return { x, y, r: disc.offsetWidth / 2 }
    })
    balls = all.filter(({ el }) => !small || el.dataset.extra === undefined)
    const inside = homes[0].r / (small ? 2.85 : 3.15)
    const wide = Math.min(1.45, Math.max(1.15, W / 1000))
    for (const ball of balls) {
      ball.home = inside
      ball.loose = inside * (small ? 1.25 : wide) * (0.92 + ((ball.i * 5) % 7) * 0.035)
      ball.el.style.setProperty("--b", `${Math.round(ball.loose * 2)}px`)
    }
  }
  const scatter = () =>
    balls.forEach((ball, n) => {
      ball.x = W * (0.08 + 0.84 * ((n * 0.618) % 1))
      ball.y = -ball.loose - n * ball.loose * 0.9
      ball.vx = ((n * 7) % 5) - 2
      ball.vy = 4
      ball.r = ball.loose
    })

  function step() {
    for (const ball of balls) {
      ball.r += ((sorted ? ball.home : ball.loose) - ball.r) * 0.08
      if (ball === held) continue
      if (sorted) {
        const home = homes[ball.group]
        ball.vx = (ball.vx + (home.x - ball.x) * 0.012) * 0.88
        ball.vy = (ball.vy + (home.y - ball.y) * 0.012) * 0.88
      } else {
        ball.vy += 0.55
        ball.vx *= 0.992
      }
      ball.x += ball.vx
      ball.y += ball.vy
    }
    for (let pass = 0; pass < 4; pass++) {
      for (let a = 0; a < balls.length; a++)
        for (let b = a + 1; b < balls.length; b++) {
          const [p, q] = [balls[a], balls[b]]
          if (sorted && p.group !== q.group) continue
          const [dx, dy] = [q.x - p.x || 0.01, q.y - p.y]
          const far = Math.hypot(dx, dy)
          const over = p.r + q.r - far
          if (over <= 0) continue
          const [nx, ny] = [dx / far, dy / far]
          const [mp, mq] = p === held ? [0, 1] : q === held ? [1, 0] : [0.5, 0.5]
          p.x -= nx * over * mp
          p.y -= ny * over * mp
          q.x += nx * over * mq
          q.y += ny * over * mq
          const hit = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny
          if (hit < 0) {
            const push = hit * 0.62
            if (p !== held) (p.vx += push * nx), (p.vy += push * ny)
            if (q !== held) (q.vx -= push * nx), (q.vy -= push * ny)
          }
        }
      if (!sorted)
        for (const ball of balls) {
          if (ball === held) continue
          if (ball.x < ball.r) (ball.x = ball.r), (ball.vx = Math.abs(ball.vx) * 0.4)
          if (ball.x > W - ball.r) (ball.x = W - ball.r), (ball.vx = -Math.abs(ball.vx) * 0.4)
          if (ball.y > floor - ball.r) (ball.y = floor - ball.r), (ball.vy = ball.vy > 1.5 ? -ball.vy * 0.35 : 0), (ball.vx *= 0.94)
        }
    }
  }
  function draw() {
    for (const { el, x, y, r, loose, vx } of balls) {
      const tilt = Math.max(-14, Math.min(14, vx * 1.6))
      el.style.transform = `translate(${x - loose}px, ${y - loose}px) rotate(${tilt}deg) scale(${r / loose})`
    }
  }
  let last = 0
  function tick(now) {
    // จอ 120 Hz ต้องเร็วเท่าจอ 60 Hz
    let steps = last ? Math.min(3, Math.round((now - last) / 16.7)) : 1
    if (steps) last = now
    while (steps-- > 0) step()
    draw()
    const moving = held || balls.some((ball) => Math.hypot(ball.vx, ball.vy) > 0.35 || ball.y < 0)
    still = moving ? 0 : still + 1
    frame = seen && still < 40 ? requestAnimationFrame(tick) : 0
    if (!frame) last = 0
  }
  function wake() {
    still = 0
    if (calm.matches) {
      for (let i = 0; i < 500; i++) step()
      draw()
    } else if (!frame) frame = requestAnimationFrame(tick)
  }
  function set(to) {
    clearTimeout(timer)
    sorted = to
    hero.dataset.state = to ? "sorted" : "pile"
    $("sort").textContent = to ? t("เทกองใหม่") : t("จัดให้เข้าที่")
    $("hint").classList.toggle("gone", to)
    measure()
    if (!to) scatter()
    wake()
  }

  measure()
  $("sort").hidden = $("hint").hidden = false
  $("sort").addEventListener("click", () => set(!sorted))
  scatter() // เริ่มจากคนละจุด ไม่อย่างนั้นลูกกลมจะเรียงเป็นแถวเดียว
  set(calm.matches)
  // คนที่ไม่กดอะไรต้องได้เห็นว่ามีระบบอะไรบ้าง
  if (!calm.matches) timer = setTimeout(() => set(true), 6500)

  hero.addEventListener("pointerdown", (event) => {
    const ball = balls.find(({ el }) => el === event.target.closest("li"))
    if (!ball || event.button) return
    clearTimeout(timer)
    const box = hero.getBoundingClientRect()
    const [ox, oy] = [ball.x - event.clientX + box.left, ball.y - event.clientY + box.top]
    held = ball
    ball.el.setPointerCapture(event.pointerId)
    const move = (e) => {
      const at = hero.getBoundingClientRect()
      const [x, y] = [e.clientX - at.left + ox, e.clientY - at.top + oy]
      ball.vx = ball.vx * 0.5 + (x - ball.x) * 0.5
      ball.vy = ball.vy * 0.5 + (y - ball.y) * 0.5
      ball.x = x
      ball.y = y
      wake()
    }
    const drop = () => {
      held = null
      ball.vx = Math.max(-28, Math.min(28, ball.vx))
      ball.vy = Math.max(-28, Math.min(28, ball.vy)) - 3
      ball.el.removeEventListener("pointermove", move)
      wake()
    }
    ball.el.addEventListener("pointermove", move)
    for (const end of ["pointerup", "pointercancel"]) ball.el.addEventListener(end, drop, { once: true })
    wake()
  })
  let width = innerWidth
  addEventListener("resize", () => {
    if (innerWidth === width) return // แถบที่อยู่ของมือถือยืดหด ไม่ใช่การเปลี่ยนขนาดจอ
    width = innerWidth
    measure()
    if (!sorted) scatter()
    wake()
  })
  document.fonts?.ready.then(() => (measure(), wake()))
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting
    if (seen) wake()
  }).observe(hero)
}

// ---------- หนึ่งวันในร้านยา ----------
{
  const steps = [...document.querySelectorAll(".steps li")]
  const till = $("till")
  const minutes = steps.map(({ dataset }) => dataset.time.split(":").reduce((h, m) => h * 60 + +m))
  let now = -1, asked = 0
  function follow() {
    asked = 0
    const small = innerWidth <= 928
    const line = innerHeight * (small ? 0.72 : 0.5)
    const rects = steps.map((step) => step.getBoundingClientRect())
    const at = Math.max(0, rects.findLastIndex(({ top }) => top < line))
    const part = Math.min(1, Math.max(0, (line - rects[at].top) / rects[at].height))
    const whole = Math.min(steps.length - 1, Math.max(0, at + part - (small ? 0.25 : 0.5)))
    // เวลาหยุดตรงกับหัวข้อช่วงที่กำลังอ่าน แล้วค่อยเดินตอนเลื่อนไปขั้นถัดไป
    const from = Math.floor(whole)
    const rest = Math.min(1, Math.max(0, (whole - from - 0.3) / 0.4))
    const clock = Math.round(minutes[from] + ((minutes[from + 1] ?? minutes[from]) - minutes[from]) * rest)
    const day = whole / (steps.length - 1)
    if (!calm.matches) {
      $("till-time").textContent = `${String(Math.floor(clock / 60)).padStart(2, "0")}:${String(clock % 60).padStart(2, "0")}`
      $("sun").style.setProperty("--sx", `${-10 + day * 20}rem`)
      $("sun").style.setProperty("--sy", `${9 - Math.sin(day * Math.PI) * 19}rem`)
    } else $("till-time").textContent = steps[at].dataset.time
    if (at === now) return
    if (now === 2 && till.dataset.net === "off") $("net").click()
    now = at
    till.dataset.step = at
    steps.forEach((step, i) => step.classList.toggle("now", i === at))
  }
  const ask = () => (asked ||= requestAnimationFrame(follow))
  addEventListener("scroll", ask, { passive: true })
  addEventListener("resize", ask)
  follow()

  const answers = {
    yes: ["danger", t("Amoxicillin มีตัวยาที่ลูกค้าบอกว่าแพ้"), t("เอายานี้ออกจากบิล แล้วปรึกษาเภสัชกร"), t("ยังรับเงินไม่ได้")],
    no: ["warning", t("Amoxicillin เป็นยาอันตราย"), t("ให้เภสัชกรที่ลงเวรตรวจและใส่ PIN ก่อน"), t("รอเภสัชกรใส่ PIN")],
    unasked: ["warning", t("ยังไม่ได้ถามเรื่องแพ้ยา"), t("ถามคนใช้ยา แล้วให้เภสัชกรที่ลงเวรใส่ PIN"), t("รอเภสัชกรใส่ PIN")],
  }
  function answer(value, tell) {
    const [tone, title, next, pay] = answers[value]
    $("till-notice").dataset.tone = tone
    $("till-notice").firstElementChild.textContent = title
    $("till-notice").lastElementChild.textContent = next
    $("till-pay").textContent = pay
    if (tell) $("allergy-told").textContent = title
  }
  answer("yes")
  document.querySelectorAll('[name="allergy"]').forEach((input) => input.addEventListener("change", () => answer(input.value, true)))

  // ตัดเน็ตแล้วบิลยังเพิ่ม ต่อเน็ตแล้วบิลที่ค้างส่งเอง
  const totals = [120, 75, 340, 58, 215, 90]
  let bill = 41, selling = 0
  function sell(wait) {
    const row = document.createElement("li")
    row.innerHTML = `<span>${t("บิล {n}", { n: ++bill })}</span><span>${baht(totals[bill % totals.length])}</span><b>${wait ? t("รอส่ง") : t("ส่งแล้ว")}</b>`
    if (wait) row.dataset.wait = ""
    $("bills").prepend(row)
    while ($("bills").children.length > 5) $("bills").lastElementChild.remove()
  }
  sell()
  sell()
  $("net").addEventListener("click", () => {
    const off = till.dataset.net === "on"
    till.dataset.net = off ? "off" : "on"
    $("till-net").textContent = off ? t("เน็ตหลุด") : t("ออนไลน์")
    $("net").textContent = off ? t("ต่อเน็ตกลับ") : t("ลองตัดเน็ต")
    clearInterval(selling)
    if (off) {
      sell(true)
      $("net-told").textContent = t("เน็ตหลุดแล้ว แต่ยังขายได้")
      let more = 2
      selling = setInterval(() => (sell(true), --more || clearInterval(selling)), 1100)
    } else {
      const waiting = [...$("bills").querySelectorAll("[data-wait]")]
      $("net-told").textContent = t("ส่งบิลที่ค้าง {n} ใบแล้ว", { n: waiting.length })
      waiting.reverse().forEach((row, i) =>
        setTimeout(() => {
          delete row.dataset.wait
          row.lastElementChild.textContent = t("ส่งแล้ว")
        }, i * 350),
      )
    }
  })
}

// ---------- เงินเดือน · คำชุดเดียวกับที่ใช้ในระบบ HR ----------
{
  const words = {
    th: { title: "สลิปเงินเดือน", salary: "เงินเดือน", ot: "ล่วงเวลา", bonus: "เบี้ยขยัน (ไม่สาย)", sso: "ประกันสังคม", late: "หักค่าสาย", advance: "หักคืนเงินเบิกล่วงหน้า", net: "รับสุทธิ" },
    en: { title: "Payslip", salary: "Salary", ot: "Overtime", bonus: "Attendance bonus (no late)", sso: "Social security", late: "Late deduction", advance: "Salary advance deduction", net: "Net pay" },
    my: { title: "လစာစာရွက်", salary: "လစာ", ot: "အချိန်ပို", bonus: "တက်ရောက်မှု ဆုကြေး (မနောက်ကျ)", sso: "လူမှုဖူလုံရေး", late: "နောက်ကျ နုတ်ယူမှု", advance: "ကြိုတင်လစာထုတ်မှု နုတ်ယူခြင်း", net: "အသားတင်လစာ" },
  }
  function speak(lang, deal) {
    $("slip").lang = lang
    $("slip").querySelectorAll("[data-word]").forEach((el) => (el.textContent = words[lang][el.dataset.word]))
    if (deal && !calm.matches)
      $("slip").animate([{ translate: "2.5rem -1rem", rotate: "5deg", opacity: 0.4 }, { translate: "0", rotate: "0deg", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,1.2,.4,1)" })
  }
  const page = document.documentElement.lang
  document.querySelector(`[name="slip-lang"][value="${page}"]`).checked = true
  speak(page)
  document.querySelectorAll('[name="slip-lang"]').forEach((input) => input.addEventListener("change", () => speak(input.value, true)))

  let shown = 0, target = 0, frame = 0
  const roll = () => {
    shown = Math.abs(target - shown) < 1 || calm.matches ? target : shown + (target - shown) * 0.22
    $("v-net").textContent = baht(shown)
    frame = shown === target ? 0 : requestAnimationFrame(roll)
  }
  const less = (n) => (n ? `−${baht(n)}` : baht(0))
  function count() {
    const [ot, late, advance] = ["ot", "late", "advance"].map((id) => {
      const input = $(id)
      input.style.setProperty("--at", `${((input.value - input.min) / (input.max - input.min)) * 100}%`)
      return +input.value
    })
    $("ot-out").textContent = t("{n} ชม.", { n: ot })
    $("late-out").textContent = t("{n} นาที", { n: late })
    $("advance-out").textContent = t("{n} บาท", { n: advance.toLocaleString("en-US") })
    const [extra, bonus] = [ot * 93.75, late ? 0 : 500]
    $("v-ot").textContent = baht(extra)
    $("v-bonus").textContent = baht(bonus)
    $("v-late").textContent = less(late)
    $("v-advance").textContent = less(advance)
    target = 15000 + extra + bonus - 750 - late - advance
    if (!frame) roll()
  }
  $("pay-form").addEventListener("input", count)
  $("pay-form").addEventListener("submit", (event) => event.preventDefault())
  count()
}

// ---------- บัญชี: คำตอบกระโดดเข้าวง ----------
{
  const places = [[34, 5], [62, 27], [51, 60], [17, 60], [6, 27]]
  const inputs = [...document.querySelectorAll('[name="work"]')]
  const balls = inputs.map(({ value }, i) => {
    const ball = document.createElement("span")
    ball.textContent = value
    ball.style.setProperty("--x", `${places[i][0]}%`)
    ball.style.setProperty("--y", `${places[i][1]}%`)
    $("wish").append(ball)
    return ball
  })
  const fill = () => {
    inputs.forEach((input, i) => balls[i].classList.toggle("in", input.checked))
    $("wish").classList.toggle("full", inputs.every((input) => input.checked))
  }
  inputs.forEach((input) => input.addEventListener("change", fill))
  fill()
}

// ---------- ติดต่อ ----------
{
  const { line, email, phone } = $("contact").dataset
  const form = $("contact-form")
  const draft = () => {
    const [system, work, [want], [branches]] = ["system", "work", "want", "branches"].map(checked)
    const more = form.elements.more.value.trim()
    const text = [
      t("สนใจ RuamFlow: {n}", { n: system.join(", ") || t("ยังไม่ได้เลือกระบบ") }),
      t("อยากให้ช่วย: {n}", { n: want }),
      t("จำนวนสาขา: {n}", { n: branches }),
      work.length && t("งานบัญชีที่กินเวลา: {n}", { n: work.join(", ") }),
      more && t("เพิ่มเติม: {n}", { n: more }),
    ]
      .filter(Boolean)
      .join("\n")
    $("draft").textContent = text
    const [body, subject] = [text, t("สนใจ RuamFlow")].map(encodeURIComponent)
    if (line) $("send-line").href = `https://line.me/R/oaMessage/${encodeURIComponent(line)}/?${body}`
    if (email) {
      $("send-email").href = `mailto:${email}?subject=${subject}&body=${body}`
      $("send-gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`
    }
    $("sent").textContent = ""
  }
  $("send-line").hidden = !line
  $("send-email").hidden = $("send-gmail").hidden = $("to").hidden = !email
  $("to").lastElementChild.textContent = email
  $("send-phone").hidden = !phone
  if (phone) {
    $("send-phone").href = `tel:${phone.replace(/[^+\d]/g, "")}`
    $("send-phone").textContent = t("โทร {n}", { n: phone })
  }
  document.addEventListener("input", ({ target }) => target.form === form && draft())
  form.addEventListener("submit", (event) => event.preventDefault())
  $("soon-send").addEventListener("click", () => {
    $("want-accounting").checked = true
    draft()
  })
  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("draft").textContent)
      $("sent").textContent = t("คัดลอกแล้ว")
    } catch {
      getSelection().selectAllChildren($("draft"))
      $("sent").textContent = t("คัดลอกเองไม่ได้ เลือกข้อความไว้ให้แล้ว กดคัดลอกจากเครื่องของคุณ")
    }
  })
  draft()
  // เปลี่ยนภาษาแล้วอยู่ที่ส่วนเดิม
  $("lang").addEventListener("click", () => {
    const here = [...document.querySelectorAll("section[id]")].findLast((part) => part.getBoundingClientRect().top < innerHeight / 2)
    $("lang").hash = here?.id ?? ""
  })
}

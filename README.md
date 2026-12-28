# เว็บ RuamFlow

เว็บไซต์สองภาษา เป็น HTML, CSS และ JavaScript ธรรมดา ไม่มีแพ็กเกจต้องติดตั้ง หน้าไทยอยู่ที่ `/` หน้าอังกฤษอยู่ที่ `/en/`

## ดูในเครื่อง

```bash
python3 -m http.server 4188
```

## แก้เนื้อหา

แก้เสร็จแล้วรัน `node scripts/build.mjs` เพื่อสร้างทุกหน้าและ `sitemap.xml` แล้วรัน `node scripts/check.mjs` ก่อน commit ทั้งต้นฉบับและไฟล์ที่สร้าง

- ส่วนหัวอยู่ใน `src/head.html` และ `src/header.html` เนื้อหาหน้าแรกอยู่ใน `src/index.html` (ใน `[[ ]]`) และใน `assets/site.js` (ใน `t("")`) คำแปลของหน้าแรกและเมนูอยู่ใน `src/en.json` ถ้าขาดคำไหนคำสั่ง build จะบอก
- ข้อมูลผลิตภัณฑ์ คำถาม และบทความสองภาษาอยู่ใน `src/content.mjs` ใช้แม่แบบ `src/page.html`
- เมื่อเปลี่ยนสถานะ ให้ตรวจวงกลมและหัวข้อหน้าแรก รวมถึงข้อความใน `src/content.mjs` และ `scripts/build.mjs`
- ช่องทางติดต่ออยู่ที่ `<section id="contact">` ใส่ `data-line`, `data-email` หรือ `data-phone` ช่องที่ว่างจะไม่แสดงปุ่ม
- สี ฟอนต์ และโลโก้มาจากชุดออกแบบกลาง อย่าแก้ใน `assets/tokens.css` หรือ `assets/fonts.css` ให้รัน `node scripts/sync-design.mjs ../design-system`

## เปิดเว็บ

`node scripts/check.mjs` ต้องผ่านก่อน แล้ว push ขึ้น `main` ระบบจะนำขึ้น GitHub Pages ให้เองเมื่อ repo เป็นสาธารณะและตั้ง Pages เป็นแบบ GitHub Actions

เมื่อมีโดเมนหรือเปลี่ยนชื่อ repo ให้แก้ `https://ruamflow.github.io/ruamflow/` ใน `scripts/build.mjs` และ `404.html`

## Google Search Console หลังเผยแพร่

1. ตรวจว่าไฟล์ยืนยันของ Google และ [sitemap](https://ruamflow.github.io/ruamflow/sitemap.xml) เปิดได้บนเว็บจริง เก็บไฟล์ยืนยันไว้หลังยืนยันสำเร็จ
2. เปิด [Search Console](https://search.google.com/search-console) เลือก URL prefix `https://ruamflow.github.io/ruamflow/` และยืนยันด้วยวิธี HTML file
3. ส่ง `sitemap.xml` ใน Sitemaps แล้วใช้ URL Inspection ตรวจหน้าผลิตภัณฑ์ไทยและอังกฤษ
4. เมื่อมีข้อมูล ให้ดู Performance แยกตามหน้าและคำค้น เปรียบเทียบจำนวนคลิก การแสดงผล CTR และอันดับเฉลี่ยทุก 28 วัน ตรวจ Core Web Vitals เมื่อมีข้อมูลผู้ใช้จริงเพียงพอ

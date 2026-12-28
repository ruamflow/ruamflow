# เว็บ RuamFlow

หน้าเดียว สองภาษา เป็น HTML, CSS และ JavaScript ธรรมดา ไม่มีแพ็กเกจต้องติดตั้ง หน้าไทยอยู่ที่ `/` หน้าอังกฤษอยู่ที่ `/en/`

## ดูในเครื่อง

```bash
python3 -m http.server 4188
```

## แก้เนื้อหา

แก้เสร็จแล้วรัน `node scripts/build.mjs` เพื่อสร้าง `index.html` และ `en/index.html` ห้ามแก้สองไฟล์นี้ตรง ๆ

- ข้อความไทยอยู่ใน `src/index.html` (ใน `[[ ]]`) และใน `assets/site.js` (ใน `t("")`) คำแปลอังกฤษทั้งหมดอยู่ใน `src/en.json` ถ้าขาดคำไหนคำสั่ง build จะบอก
- สถานะมีสองที่ คือในวงกลมหน้าแรกและหัวของแต่ละส่วน
- ช่องทางติดต่ออยู่ที่ `<section id="contact">` ใส่ `data-line`, `data-email` หรือ `data-phone` ช่องที่ว่างจะไม่แสดงปุ่ม
- สี ฟอนต์ และโลโก้มาจากชุดออกแบบกลาง อย่าแก้ใน `assets/tokens.css` หรือ `assets/fonts.css` ให้รัน `node scripts/sync-design.mjs ../design-system`

## เปิดเว็บ

`node scripts/check.mjs` ต้องผ่านก่อน แล้ว push ขึ้น `main` ระบบจะนำขึ้น GitHub Pages ให้เองเมื่อ repo เป็นสาธารณะและตั้ง Pages เป็นแบบ GitHub Actions

เมื่อมีโดเมนหรือเปลี่ยนชื่อ repo ให้แก้ `https://ruamflow.github.io/ruamflow/` ใน `scripts/build.mjs` และ `404.html`

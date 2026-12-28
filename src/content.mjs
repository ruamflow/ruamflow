// Each section is a heading and a paragraph. The same keys pair both languages.
export const products = {
  pharmacy: {
    name: "RuamFlow Pharmacy", palette: "mangosteen",
    th: {
      title: "โปรแกรมร้านขายยาและสต๊อกแยกล็อต",
      intro: "RuamFlow Pharmacy กำลังพัฒนาระบบขายหน้าร้านที่เชื่อมบิลกับล็อตยา ลองดูภาพจำลองตั้งแต่เปิดเวรจนถึงช่วงเน็ตหลุด",
      action: "ดูหนึ่งวันในร้านยา",
      sections: [
        ["เมื่อบิลค้างอยู่ที่หน้าเคาน์เตอร์", "ลองกดตัดเน็ตในฉากบ่ายสอง เดโมจะแสดงบิลที่รอส่งในเครื่อง เมื่อเชื่อมต่ออีกครั้งให้สังเกตจำนวนบิลที่ยังค้างอยู่ ลองเทียบกับวิธีที่ร้านคุณตรวจยอดตอนปิดกะ"],
        ["เมื่อยาชนิดเดียวกันมีหลายล็อต", "ตัวอย่างช่วงเย็นแสดงล็อต A230, B118 และ C207 แยกกัน คุณจะเห็นว่าทำไมยอดรวมรายสินค้าอย่างเดียวจึงบอกไม่ได้ว่าระบบจะตัดสต๊อกล็อตไหน"],
      ],
      faq: [
        ["เปิดใช้ขายจริงได้หรือยัง", "ระบบยังอยู่ระหว่างพัฒนา หน้าตัวอย่างใช้ข้อมูลและราคาสมมติ ไม่มีการสร้างบิลจริง"],
        ["เสนอขั้นตอนของร้านได้อย่างไร", "เลือกหัวข้อร้านขายยาในแบบฟอร์มติดต่อ แล้วเล่าว่าตอนรับของ ขาย หรือปิดกะ ต้องจดข้อมูลซ้ำตรงไหน โดยไม่ต้องส่งข้อมูลลูกค้า"],
      ],
    },
    en: {
      title: "Pharmacy POS and stock tracking by lot",
      intro: "RuamFlow Pharmacy is developing a checkout system that links sales to stock lots. Follow a simulated shift from opening time to a network outage.",
      action: "Explore a pharmacy shift",
      sections: [
        ["A queue of unsent receipts", "Disconnect the simulated till in the afternoon scene. Watch the receipts queue locally, then reconnect and check how many are left. How would your team account for them at closing time?"],
        ["One item, several lots", "The evening scene shows A230, B118 and C207 separately. Compare the three dates to see why a single stock total cannot tell you which lot the till will deduct."],
      ],
      faq: [
        ["Can I use it for live sales?", "It is still in development. The demo uses fictional data and prices and creates no real receipts."],
        ["How can I share my workflow?", "Select Pharmacy in the contact form and describe where you enter the same information twice during receiving, checkout or closing. Leave out customer details."],
      ],
    },
  },
  hr: {
    name: "RuamFlow HR", palette: "sea",
    th: {
      title: "โปรแกรมเงินเดือนสำหรับกิจการหลายสาขา",
      intro: "RuamFlow HR กำลังพัฒนาระบบเงินเดือนสำหรับพนักงานประจำและพาร์ตไทม์ ลองปรับโอทีและเงินเบิกล่วงหน้าแล้วดูผลบนสลิปสามภาษา",
      action: "ลองคำนวณเงินเดือน",
      sections: [
        ["ดูที่มาของยอดสุทธิ", "ลองเพิ่มชั่วโมงล่วงเวลาโดยคงค่าอื่นไว้ แล้วดูบรรทัดโอทีและยอดสุทธิ จากนั้นลองเปลี่ยนเวลามาสายเพื่อดูว่าเบี้ยขยันในตัวอย่างเปลี่ยนไปอย่างไร"],
        ["แยกงานของสาขากับสำนักงานใหญ่", "แนวทางที่กำลังพัฒนาคือให้แต่ละสาขาบันทึกเวลาตามรูปแบบการจ้าง และกำหนดว่าใครเห็นข้อมูลของสาขาไหน หากทีมคุณทำเงินเดือนรวมหลายบริษัท ลองเล่าว่าใครตรวจเวลาและใครอนุมัติยอด"],
      ],
      faq: [
        ["สลิปตัวอย่างมีภาษาอะไรบ้าง", "สลิปสลับได้ระหว่างไทย อังกฤษ และเมียนมา โดยตัวเลขในรอบเดิมยังอยู่"],
        ["นำยอดไปจ่ายจริงได้ไหม", "ตัวเลขและเงื่อนไขในเดโมเป็นข้อมูลสมมติสำหรับทดลองเท่านั้น ระบบยังอยู่ระหว่างพัฒนา"],
      ],
    },
    en: {
      title: "Payroll software for multi-branch teams",
      intro: "RuamFlow HR is building payroll tools for full-time and part-time staff. Adjust overtime and advances in a sample payslip available in three languages.",
      action: "Try the payslip demo",
      sections: [
        ["Trace a change in net pay", "Increase overtime while keeping everything else constant. Compare the overtime line with net pay. Then add a few late minutes and watch the attendance bonus change in the example."],
        ["Who reviews each branch?", "The plan is to record time by employment type and limit visibility by branch. If you run payroll across several companies, tell us who checks hours locally and who approves the totals."],
      ],
      faq: [
        ["Which languages can I try?", "Switch the slip between Thai, English and Burmese without resetting the numbers."],
        ["Can I run payroll with the demo?", "The figures and rules are fictional examples for testing. The product is still in development."],
      ],
    },
  },
  accounting: {
    name: "RuamFlow Accounting", palette: "graphite",
    th: {
      title: "โปรแกรมบัญชีสำหรับธุรกิจไทย",
      intro: "RuamFlow Accounting เปิดรับความคิดเห็นก่อนเลือกงานที่จะพัฒนาก่อน ตั้งแต่การตามเอกสารจนถึงการส่งงานให้สำนักงานบัญชี",
      action: "เลือกงานบัญชีที่อยากให้ช่วย",
      sections: [
        ["ใบไหนยังตามอยู่", "ลองนึกถึงครั้งล่าสุดที่ลูกค้าแจ้งว่าโอนแล้ว แต่ทีมยังหาใบที่ตรงกันไม่เจอ คุณใช้เลขใบแจ้งหนี้ ยอดเงิน หรือชื่อผู้โอนเป็นจุดเริ่มต้น แล้วต้องถามใครต่อ"],
        ["ส่งงานสิ้นเดือนอย่างไร", "ถ้าสำนักงานบัญชีขอเอกสารเพิ่มบ่อย ลองบอกว่าเป็นเอกสารชนิดไหน ใครเก็บต้นฉบับ และใช้วิธีไหนเช็กว่าส่งครบแล้ว ข้อมูลนี้ช่วยให้เราเลือกปัญหาที่ควรเริ่มแก้"],
      ],
      faq: [
        ["ตอนนี้ออกใบกำกับภาษีได้ไหม", "ยังไม่ได้ หัวข้อในแบบสอบถามเป็นตัวเลือกเพื่อจัดลำดับการพัฒนา ยังไม่มีระบบให้ใช้งานจริง"],
        ["เลือกหลายปัญหาได้ไหม", "ได้ เลือกทุกงานที่กินเวลา แล้วระบุในข้อความว่าอยากให้เริ่มจากงานใด ใช้ตัวอย่างสมมติแทนการส่งเอกสารจริง"],
      ],
    },
    en: {
      title: "Accounting software for Thai businesses",
      intro: "RuamFlow Accounting is gathering feedback to decide what to build first, from tracking paperwork to handing records over to an accountant.",
      action: "Choose accounting priorities",
      sections: [
        ["Which invoice is still open?", "Think of the last time a customer confirmed a transfer but your team could not match it to an invoice. Did you start with the invoice number, amount or sender’s name? Who did you need to ask next?"],
        ["What happens at month end?", "If your accountant often requests missing documents, tell us which ones, who holds the originals and how you check delivery. That helps us choose a useful first step."],
      ],
      faq: [
        ["Can I issue tax invoices today?", "No. The survey lists potential priorities. The product is not yet available."],
        ["Can I choose several problems?", "Yes. Select all the tasks that take time and tell us which one matters most. Use fictional examples instead of sharing real documents."],
      ],
    },
  },
}

export const guides = {
  "stock-by-lot": {
    product: "pharmacy",
    th: {
      title: "เช็กสต๊อกยาแยกล็อตเมื่อยอดรวมตรงแต่วันหมดอายุไม่ตรง",
      intro: "สมมติว่าบนชั้นมี 30 กล่อง ตรงกับยอดในเครื่องพอดี แต่รายงานบอกว่ามี 12 กล่องใกล้หมดอายุ ทั้งที่นับได้แค่ 8 กล่อง จะเริ่มไล่จากตรงไหน",
      sections: [
        ["ตั้งหน่วยนับให้ตรงกัน", "เลือกสินค้าหนึ่งรหัสและสาขาเดียว จดเวลาที่เริ่มนับแล้วแยกตามเลขล็อตและวันหมดอายุบนกล่อง ถ้าในเครื่องนับเป็นชิ้น ให้แปลงเป็นหน่วยเดียวกันก่อนเทียบ และจดรายการที่เคลื่อนไหวระหว่างนับไว้ด้วย"],
        ["หาผลต่างสองฝั่ง", "ลองทำตารางสี่ช่อง ได้แก่ ล็อต ยอดในเครื่อง ยอดที่นับได้ และผลต่าง ล็อต B118 มี 12 กล่องในเครื่อง แต่นับได้ 8 จึงขาด 4 ส่วน C207 มี 18 แต่นับได้ 22 จึงเกิน 4 ยอดรวม 30 กล่องจึงซ่อนข้อผิดพลาดไว้"],
        ["ย้อนดูบิลครั้งละหนึ่งรายการ", "เริ่มจากบิล 4 กล่องล่าสุด ตรวจว่าล็อตในบิลตรงกับหลักฐานตอนหยิบหรือไม่ แล้วดูใบรับเข้าและรายการโอนสาขา ผลต่างที่หักล้างกันเป็นเพียงเบาะแส ถ้ายังหาสาเหตุไม่ได้ ให้จดทั้งสองยอดไว้ให้ผู้รับผิดชอบตรวจซ้ำ"],
      ],
    },
    en: {
      title: "Why pharmacy stock totals can hide a lot mismatch",
      intro: "The shelf holds 30 boxes, exactly what the system reports. But the expiry report lists 12 boxes in the earlier lot and you can only find eight. Where do you start?",
      sections: [
        ["Count in the same units", "Choose one item code at one branch. Record the start time and group boxes by lot number and expiry date. If the system counts individual units, convert both counts to the same unit and note any movement during the count."],
        ["Look for opposite differences", "Make four columns for lot, recorded count, physical count and difference. B118 shows 12 but you count eight, a shortage of four. C207 shows 18 but you count 22, an excess of four. Both columns still total 30."],
        ["Trace one receipt at a time", "Start with the latest four-box sale. Compare the recorded lot with any picking record, then check deliveries and branch transfers. Equal and opposite differences are a clue. If you cannot explain the gap, keep both counts for a second review."],
      ],
    },
  },
  "sample-payslip": {
    product: "hr",
    th: {
      title: "วิธีคำนวณเงินเดือนสุทธิจากสลิปตัวอย่าง",
      intro: "ลองไล่จากเงินเดือน 15,000 บาทไปถึงยอดสุทธิ 13,500 บาทในเดโม RuamFlow HR ตัวเลขและเงื่อนไขทั้งหมดสมมติขึ้นเพื่อฝึกอ่านสลิปเท่านั้น",
      sections: [
        ["รวมรายรับก่อน", "ตั้งเวลามาสายไว้ที่ศูนย์ โอที 8 ชั่วโมงในตัวอย่างคิดชั่วโมงละ 93.75 บาท ได้ 750 บาท บวกเงินเดือน 15,000 บาทและเบี้ยขยัน 500 บาท รวมเป็น 16,250 บาท"],
        ["แยกเงินที่รับไปแล้ว", "ในสลิปนี้มีรายการหักสมมติ 750 บาท และเงินที่เบิกล่วงหน้าไปแล้ว 2,000 บาท รวม 2,750 บาท เหลือจ่ายรอบนี้ 16,250 − 2,750 = 13,500 บาท ถ้าลองปรับเงินเบิกเป็นศูนย์ ยอดสุทธิจะเพิ่มเป็น 15,500 บาท"],
        ["ทำไมเพิ่มเวลาสายห้านาทีแล้วยอดลด 505 บาท", "ตั้งเงินเบิกกลับเป็น 2,000 บาทแล้วเลื่อนเวลาสายจาก 0 เป็น 5 นาที เดโมหัก 5 บาทและตัดเบี้ยขยัน 500 บาทพร้อมกัน จึงเหลือ 12,995 บาท ลองเลื่อนเป็น 10 นาที คราวนี้จะลดอีกเพียง 5 บาท เพราะเบี้ยขยันเป็นศูนย์อยู่แล้ว"],
      ],
    },
    en: {
      title: "How to calculate net pay on a sample payslip",
      intro: "Trace a 15,000 baht salary to a 13,500 baht payout in the RuamFlow HR demo. All amounts and rules are fictional and only illustrate how to read this slip.",
      sections: [
        ["Add up earnings", "Set late minutes to zero. Eight overtime hours at the example rate of 93.75 baht add 750 baht. Add the 15,000 baht salary and a 500 baht attendance bonus to get 16,250 baht."],
        ["Account for money already received", "The slip includes a sample deduction of 750 baht and a 2,000 baht advance. That totals 2,750 baht, leaving 16,250 − 2,750 = 13,500 baht. Set the advance to zero and the payout rises to 15,500 baht."],
        ["Why do five late minutes cost 505 baht here?", "Restore the 2,000 baht advance and move late minutes from zero to five. The demo subtracts five baht and removes the 500 baht bonus, leaving 12,995 baht. Another five minutes reduce it by just five more baht because the bonus is already zero."],
      ],
    },
  },
  "document-handoff": {
    product: "accounting",
    th: {
      title: "จัดแฟ้มส่งสำนักงานบัญชีให้ตามเอกสารได้ทีละใบ",
      intro: "ถ้ามีคนถามว่าใบเสร็จของสาขาสองส่งไปหรือยัง ชื่อไฟล์อย่าง scan-final.pdf อาจตอบไม่ได้ ลองทำรายการส่งมอบที่ค้นจากเลขเอกสารได้",
      sections: [
        ["กำหนดชื่อไฟล์ร่วมกัน", "ลองใช้ปีเดือน สาขา ประเภทเอกสาร และเลขที่ เช่น 2026-11_B02_receipt_014.pdf ให้คนที่ไม่ได้ตั้งชื่อทดลองค้นจากเลข 014 ถ้าได้หลายไฟล์ ให้เพิ่มรหัสผู้ออกเอกสารเพื่อแยกกัน"],
        ["ใช้หนึ่งแถวต่อหนึ่งเอกสาร", "สร้างช่องเลขที่ สาขา ชื่อไฟล์ ผู้ดูแล สถานะ และวันที่อัปเดต ตัวอย่างเช่น ใบ 014 ของ B02 มีไฟล์แล้วแต่รอส่ง ส่วนใบ 015 ยังรอต้นฉบับจากสาขา จึงมีเอกสารในรายการสองใบแต่มีไฟล์พร้อมส่งเพียงไฟล์เดียว"],
        ["แยกส่งแล้วกับรับแล้ว", "บันทึกวันที่ส่งและรอผู้รับตอบกลับว่าเปิดไฟล์ได้ หากมีการขอแก้ ให้เก็บหมายเหตุและระบุฉบับล่าสุดไว้ในแถวเดิม เมื่อเริ่มรอบถัดไปให้กรองเฉพาะแถวที่ยังไม่มีการยืนยันรับ"],
      ],
    },
    en: {
      title: "Track each document you send to your accountant",
      intro: "Has branch two sent that receipt yet? A file called scan-final.pdf gives few clues. Try a handoff list you can search by document number.",
      sections: [
        ["Agree on a filename", "Combine year and month, branch, document type and number, as in 2026-11_B02_receipt_014.pdf. Ask a colleague to search for 014. If several receipts match, add an issuer code to distinguish them."],
        ["Give each document one row", "Record number, branch, filename, owner, status and last update. For example, receipt 014 from B02 is ready to send, while 015 is waiting for the original. That gives you two entries but only one file ready for delivery."],
        ["Separate sent from received", "Record the send date and ask the recipient to confirm they can open the file. If they request a correction, note the reason and latest version on the same row. Start the next round by filtering for unconfirmed entries."],
      ],
    },
  },
}

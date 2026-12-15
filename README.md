# Admission Words

แฟลชการ์ดศัพท์ 1,855 คำ เกมตอบเร็ว สัตว์เลี้ยง และแข่งคะแนนกับเพื่อนแบบสด
เว็บแอป (PWA) บน GitHub Pages เก็บข้อมูลด้วย Firebase

## ตั้งค่า Firebase (ทำครั้งเดียว)

1. เข้า https://console.firebase.google.com สร้างโปรเจกต์ใหม่ ไม่ต้องเปิด Google Analytics
2. **Authentication** > Get started > Sign-in method > เปิด **Email/Password**
3. **Firestore Database** > Create database > เลือก location ใกล้ไทย เช่น `asia-southeast1` > Production mode
4. ใน Firestore เปิดแท็บ **Rules** ลบของเดิม วางทุกบรรทัดจาก `firestore.rules` แล้วกด Publish
5. **Project settings** (รูปเฟือง) > Your apps > ไอคอนเว็บ `</>` > ตั้งชื่อแอป > Register
6. คัดลอกค่าใน `firebaseConfig` มาใส่แทนใน `firebase-config.js`

ค่าใน `firebase-config.js` ไม่ใช่รหัสลับ ทุกเว็บที่ใช้ Firebase เปิดเผยค่านี้
GitHub อาจส่งอีเมลเตือนว่าเจอ Google API key ข้อมูลผู้ใช้ป้องกันด้วย `firestore.rules` จึงห้ามข้ามข้อ 4

## เปิดเว็บ

Settings > Pages > Deploy from a branch > `main` / `(root)` > Save
รอ 1-2 นาที แล้วเปิด https://bangsyndrome.github.io/admission-words/

## ติดตั้งลงหน้าจอ

- iPhone: เปิดใน Safari > แชร์ > เพิ่มไปยังหน้าจอโฮม
- Android: เปิดใน Chrome > เมนูสามจุด > ติดตั้งแอป

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | หน้าแอปทั้งหมด |
| `words.json` | คำศัพท์ `[คำ, ชนิด, ความหมาย, ข้อความเดิมใน PDF ถ้าแก้]` ห้ามสลับลำดับ เพราะความคืบหน้าผูกกับลำดับ เพิ่มคำใหม่ต่อท้ายได้ และแก้เลข 1855 ใน `firestore.rules` ด้วย |
| `ext.json` | synonym รูปคำ และประโยคของแต่ละคำ `[[synonym], {n,v,a,d}, ประโยคที่เว้นช่องเป็น _, [ลำดับคำที่ห้ามเป็นตัวหลอก]]` ลำดับและจำนวนต้องตรงกับ `words.json` แก้แล้วเปลี่ยนเลข `?v=` ใน `index.html` กับ `sw.js` |
| `read.json` | บทอ่านสำหรับสอบเลื่อนแรงค์คำศัพท์ `[ลำดับคำ\|รูปที่ใช้ในบท]` ทุกคำอยู่ในบทใดบทหนึ่งครั้งเดียว แก้แล้วเปลี่ยนเลข `?v=` ใน `index.html` กับ `sw.js` |
| `novels.json` | นิยายที่แต่งขึ้นใหม่ 3 เรื่อง เรื่องละ 10 ตอน พร้อมคำแปลรายประโยค คำแปลของทุกคำ และสำนวน แก้แล้วเปลี่ยนเลข `?v=` ใน `index.html` กับ `sw.js` |
| `pets.js` | ภาพ ระดับ ราคา และค่า Famous ของสัตว์เลี้ยงกับของแต่ง แก้แล้วต้องเปลี่ยนเลข `?v=` ใน `index.html` กับ `sw.js` ห้ามเปลี่ยนรหัส (เช่น `cat`) ของที่มีอยู่ เพราะผูกกับของที่ผู้เล่นซื้อไว้ |
| `cloud.js` | Firebase SDK และการบันทึก (ไฟล์ที่ build แล้ว) |
| `firebase-config.js` | ค่าโปรเจกต์ Firebase |
| `firestore.rules` | กฎความปลอดภัย วางใน Firebase Console |
| `sw.js` `manifest.webmanifest` `icon-*.png` | ทำให้ติดตั้งและเปิดตอนไม่มีเน็ตได้ |

## แข่งสด

- หนึ่งห้องคือหนึ่งเอกสารใน `matches/` คำตอบต่อท้าย `log` ตามลำดับที่เซิร์ฟเวอร์ได้รับ ทั้งสองเครื่องคิดผลจาก `log` เดียวกัน
- เดิมพันหักตอนเริ่มแข่ง และคิดผลตอนจบ ถ้าปิดแอปกลางเกม ผลจะคิดให้ตอนเปิดครั้งถัดไป
- ตารางแรงค์อยู่ที่ `RK` ใน `index.html`
- แก้ `firestore.rules` แล้วต้องวางใหม่ใน Firebase Console > Firestore Database > Rules > Publish

## แรงค์คำศัพท์

ตารางขั้น จำนวนคำ และเหรียญอยู่ที่ `VR` ใน `index.html` EXP คิดจากจำนวนคำที่จำได้ คูณ 10 ลบ `xd` (EXP ที่ถูกหักเพราะสอบตก)

## คะแนนรายสัปดาห์

บอร์ด "คะแนน" นับใหม่ทุกวันจันทร์ 00:00 เวลาไทย (`tw`, `wk`) คะแนนตลอดมา (`t`) แรงค์ Famous รอบดีสุด และคำที่จำได้ไม่รีเซ็ต

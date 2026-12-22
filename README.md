# profile-site — Nongice

หน้า **about me หน้าเดียว** สไตล์ dark glass: อวาตาร์เรืองแสง, การ์ด presence 2 ใบ, แถวลิงก์โซเชียล, ยอดวิว/ไลก์, modal About me และ music dock ลอยด้านล่าง

เขียนด้วย **HTML / CSS / JavaScript ล้วน** — ไม่มี build step, ไม่มี dependency, ไม่มี tracker และไม่ต้องใช้เฟรมเวิร์กใด ๆ

![ตัวอย่างหน้าเว็บ](docs/preview.jpg)

---

## ฟีเจอร์

- **Identity** — ชื่อ, badge ไอคอนเรืองแสง, สถานะ, ตำแหน่ง และนาฬิกาเวลาจริงตาม timezone
- **การ์ด 2 ใบ** — การ์ด Discord (มีรูปย่อ) และการ์ดโปรไฟล์ที่มีปุ่ม `View Profile`
- **แถวไอคอนลอย** — ลิงก์โซเชียล กดเปิดแท็บใหม่
- **Stats** — ยอดวิว/ไลก์เก็บใน `localStorage` ของเบราว์เซอร์ผู้ชม
- **About modal** — ชีวประวัติ, แท็ก, รายการลิงก์ และปุ่ม `Copy link`
- **Music dock** — ปก, ชื่อเพลง/ศิลปิน, ปุ่ม ⏮ ▶ ⏭, แถบเลื่อนเวลา, พื้นที่เนื้อเพลง
- **ธีมสี** — `mono` (ค่าเริ่มต้น), `red`, `ice`, `violet`, `emerald`, `amber` หรือกำหนด hex เอง
- **พื้นหลัง** — วิดีโอเงียบวนอัตโนมัติ + ภาพนิ่ง fallback + ออร่า/ฝุ่น/เส้นสแกน CRT (ปิดได้ใน `js/data.js`)
- **ไม่ต้อง build** — อัปโหลดทั้งโฟลเดอร์ขึ้น static hosting ได้ทันที

---

## เปิดดูในเครื่อง

ต้องมี Python (สำหรับ static server) แล้วดับเบิลคลิก `serve.bat` — จะเปิดที่ <http://localhost:8000>

หรือสั่งเองใน terminal:

```bat
cd /d "โฟลเดอร์ของโปรเจกต์"
py -3.14 -m http.server 8000
```

แล้วเปิด <http://localhost:8000>

> เปิด `index.html` ด้วยการดับเบิลคลิก (`file://`) ก็ได้ แต่บางเบราว์เซอร์จะบล็อกวิดีโอ/เสียง/clipboard — ใช้ local server จะเสถียรที่สุด

---

## แก้ไขข้อมูล

แก้ไฟล์เดียว: **`js/data.js`** (ในไฟล์มีคอมเมนต์อธิบายทุกฟิลด์)

| ฟิลด์ | ใช้ทำอะไร |
|---|---|
| `name` | ชื่อที่แสดงบนหน้าและ عنوانแท็บ (ใช้ใน modal ด้วย) |
| `handle` | ค่าสำรองสำหรับอ้างอิง (ปัจจุบันยังไม่ถูกนำไปแสดง) |
| `avatar` | รูปโปรไฟล์ใน `assets/` เช่น `"assets/avatar.jpg"` |
| `status`, `statusIcon` | ข้อความสถานะ และไอคอน (`alert`, `check`, `moon`) |
| `roleLead`, `roleName` | บรรทัดใต้ชื่อ เช่น `Swag` + `of us` |
| `location`, `timezone` | ข้อความตำแหน่ง และ IANA timezone สำหรับนาฬิกา เช่น `Asia/Bangkok` |
| `badges[]` | ไอคอนเล็กหลังชื่อ: `{ icon, label }` |
| `theme` | `{ preset }` หรือ `{ accent: "#fb7185" }` |
| `background` | `{ video, image, grayscale, effects }` |
| `presence[0]` | การ์ด Discord: `icon`, `overline`, `title`, `thumb`, `href` |
| `presence[1]` | การ์ดโปรไฟล์: `icon`, `title`, `meta`, `cta` (ปุ่มเปิด modal) |
| `glyphs[]` | แถวลิงก์ลอย: `{ label, icon, url }` |
| `stats` | `views`, `likes`, `location` เริ่มต้น |
| `about` | `bio`, `tags[]`, `links[]`, `foot` ใน modal |
| `music.tracks[]` | เพลย์ลิสต์ (ดูหัวข้อเพลงด้านล่าง) |

### ไอคอน

ดูรายชื่อที่รองรับได้ใน `ICONS` ภายใน `js/app.js` เช่น
`soc`: `tiktok`, `youtube`, `discord`, `github`, `mail`, `instagram`, `x`, `link`
อื่น ๆ: `sparkles`, `headset`, `shield`, `bolt`, `gem`, `layers`, `music`, `eye`, `pin`, `alert`, `moon`, `check`

### ธีมสี

แก้ใน `theme` ของ `js/data.js`:

```js
theme: {
  preset: "mono"          // mono | red | ice | violet | emerald | amber
  // accent: "#fb7185"    // ใส่ hex เพื่อกำหนดสีเอง (override preset)
}
```

---

## เพลงและลิขสิทธิ์

ค่าเริ่มต้นของ **เวอร์ชัน GitHub นี้** ตั้ง `src: ""` ไว้:

- กด ▶ แล้วระบบจะเล่น **เสียง ambient สังเคราะห์สด ๆ ด้วย Web Audio** ภายใต้ชื่อเพลง/ศิลปิน/ปกที่แสดง
- ไม่มีไฟล์ MP3 หรือเนื้อเพลงลิขสิทธิ์แนบอยู่ใน repo นี้
- ชื่อเพลงเป็นลิงก์เปิดต้นทาง (`url`) เช่น YouTube — กดเพื่อฟังต้นฉบับได้

### ถ้าต้องการเล่นไฟล์เสียงจริง

1. วางไฟล์ที่คุณมีสิทธิ์ใน `assets/tracks/` เช่น `assets/tracks/get-you.mp3`
2. แก้ `src` ของเพลงใน `js/data.js`:
   ```js
   src: "assets/tracks/get-you.mp3",
   ```
3. ทดสอบในเครื่องก่อน (กด ▶)
4. **ถ้าจะให้เล่นบน GitHub Pages** ไฟล์ต้องถูก commit ขึ้น repo ด้วย — จึงควรใช้เฉพาะไฟล์ที่คุณเป็นเจ้าของหรือได้รับอนุญาตให้เผยแพร่จริง ๆ
   - `.gitignore` ใน repo นี้ตั้งให้ ignore `assets/tracks/*` ไว้เป็นค่าเริ่มต้น (ยกเว้น `.gitkeep`)
   - ถ้าใช้ไฟล์ของคุณเองและต้องการเผยแพร่ ให้ลบกฎนั้นออกหรือใช้ `git add -f`

> ❌ อย่าอัปโหลดไฟล์เสียงที่ rip มาจาก Spotify/YouTube หรือเพลงที่มีลิขสิทธิ์โดยไม่ได้รับอนุญาต — อาจถูก complaint และ repo ถูกระงับได้

รองรับ `.mp3`, `.ogg`, `.m4a`, `.wav` — ถ้าไฟล์โหลดไม่ได้ ระบบจะ toast แจ้งและ fallback ไปเสียง ambient ให้ (ไม่เงียบ)

---

## Deploy ขึ้น GitHub Pages

repo นี้เป็น static site ล้วน — **ไม่มี build command** และ `index.html` อยู่ที่ root

### วิธีที่ 1: อัปโหลดผ่านเว็บ GitHub

1. สร้าง repository ใหม่บน GitHub (เช่นชื่อ `profile-site`)
2. ในหน้า repo ว่าง เลือก **uploading an existing file**
3. ลาก **ไฟล์และโฟลเดอร์ทั้งหมด *ข้างใน* โฟลเดอร์นี้** ไปวาง (ให้ `index.html` อยู่ระดับบนสุดของ repo ไม่ใช่ในโฟลเดอร์ซ้อนอีกชั้น)
   - ไฟล์ซ่อน `.gitignore` / `.nojekyll` อาจไม่แสดงใน File Explorer ของ Windows — ถ้าอัปไม่ติดไม่เป็นไร เว็บยังทำงานได้
4. กด **Commit changes**
5. ไปที่ **Settings → Pages**
6. ที่ **Build and deployment** เลือก Source: **Deploy from a branch**
7. เลือก Branch: **main** (หรือ `master`) + โฟลเดอร์ **/(root)** → **Save**
8. รอ 1–3 นาที แล้วเปิด:
   ```text
   https://<ชื่อผู้ใช้>.github.io/<ชื่อ-repo>/
   ```

### วิธีที่ 2: ใช้ Git (ถ้าติดตั้ง Git / GitHub Desktop)

```bash
cd profile-site
git init
git add .
git commit -m "Initial profile site"
git branch -M main
git remote add origin https://github.com/<username>/<repo>.git
git push -u origin main
```

แล้วตั้งค่า Pages ตามข้อ 5–8 ด้านบน

### หลัง deploy (ไม่บังคับ)

- แก้ `og:image` ใน `index.html` เป็น URL เต็ม เพื่อให้พรีวิวเวลาแชร์ลิงก์แสดงรูป:
  ```html
  <meta property="og:image" content="https://<username>.github.io/<repo>/assets/avatar.jpg">
  ```
- ถ้าต้องการ custom domain ให้เพิ่มไฟล์ `CNAME` ตามวิธีของ GitHub Pages

> ทุกครั้งที่แก้ `js/data.js` แล้วเว็บยังแสดงค่าเก่า ให้กด **Ctrl+F5** หรือ bump เลข `?v=` ท้าย `<script src="js/data.js?v=17">` / `app.js?v=15` / `style.css?v=14` ใน `index.html`

---

## ก่อนเผยแพร่สาธารณะ (สำคัญ)

repo บน GitHub และ GitHub Pages อาจถูกมองเห็นได้โดยทุกคน — ตรวจสอบก่อนกด publish:

- **`js/data.js` มีข้อมูลจริงของคุณ**: ชื่อ `Nongice`, ตำแหน่ง `Sisaket, TH`, ลิงก์ TikTok / Instagram / Discord / GitHub — ข้อมูลเหล่านี้จะอยู่บนหน้าเว็บสาธารณะ
- **รูปปกเพลง `assets/cover-track.jpg` เป็นรูปถ่ายของคุณ** และจะแสดงบนหน้าเว็บ/ใน repo — ถ้าไม่ต้องการให้รูปตัวเองสาธารณะ ให้แก้ใน `data.js`:
  ```js
  cover: "assets/cover-get-you.svg",
  ```
  แล้วลบ `assets/cover-track.jpg` (และอัปเดต `docs/preview.jpg` ถ้าต้องการ)
- **`docs/preview.jpg`** เป็นภาพหน้าจอเว็บที่มีข้อมูลโปรไฟล์และรูปปกอยู่ — ลบไฟล์นี้และบรรทัด `![ตัวอย่างหน้าเว็บ](docs/preview.jpg)` ใน README ได้ถ้าไม่อยากให้มีใน repo
- **`assets/bg-video.mp4`** เป็นคลิปพื้นหลังจาก Pinterest และ **`assets/avatar.jpg`** เป็นภาพอวาตาร์ — ตรวจสอบสิทธิ์การเผยแพร่หรือเปลี่ยนเป็นสื่อที่คุณสร้างเอง/ได้รับอนุญาตก่อนทำ repo สาธารณะ
- **`assets/bg-clock.jpg`** เป็นภาพ fallback พื้นหลัง — ตรวจสิทธิ์เช่นกัน
- ไม่มี API key / รหัสผ่าน / ไฟล์ `.env` ในชุดนี้

> ถ้าไม่แน่ใจเรื่องลิขสิทธิ์ของสื่อใด ให้แทนที่ด้วยไฟล์ของคุณเองก่อนเผยแพร่

---

## โครงสร้างไฟล์

```text
profile-site/
├── .gitignore              ไม่ให้ commit ไฟล์ขยะ/ไฟล์เสียงใน tracks (ค่าเริ่มต้น)
├── .nojekyll               ปิด Jekyll processing บน GitHub Pages (ไม่บังคับ)
├── index.html              โครงหน้าเดียว + dock + modal
├── serve.bat               เปิด local server (Windows)
├── README.md
├── docs/
│   └── preview.jpg         ภาพตัวอย่างสำหรับ README
├── css/
│   └── style.css           ธีม dark glass, tokens, responsive, reduced-motion
├── js/
│   ├── data.js             ★ ข้อมูลทั้งหมดของเว็บ — แก้ไฟล์นี้
│   └── app.js              render, theme, modal, votes/views, player, ambient audio, background
└── assets/
    ├── avatar.jpg          รูปโปรไฟล์
    ├── bg-clock.jpg        ภาพพื้นหลัง fallback
    ├── bg-video.mp4        วิดีโอพื้นหลังหลัก
    ├── cover-get-you.svg   ปกเพลง SVG (ทางเลือกสำรอง)
    ├── cover-track.jpg     รูปปกเพลงปัจจุบัน
    ├── cover.svg           ปกสำรองของ player / รูปย่อการ์ด Discord
    ├── favicon.svg
    └── tracks/
        └── .gitkeep        ที่สำหรับวางไฟล์เสียงที่คุณมีสิทธิ์
```

### หมายเหตุการทำงาน

- วิดีโอพื้นหลังถูก mute และเล่นวนอัตโนมัติ — บางเบราว์เซอร์อาจรอ user interaction ครั้งแรกก่อนเล่น
- เสียงเพลงต้องกด ▶ เองเสมอ (นโยบาย autoplay ของเบราว์เซอร์)
- `localStorage` keys: `ice-views`, `ice-vote` — เป็นตัวเลขของแต่ละเบราว์เซอร์ ไม่ใช่สถิติรวมบนเซิร์ฟเวอร์
- รองรับ `prefers-reduced-motion: reduce` (ปิดแอนิเมชัน/ฝุ่น/LED กะพริบ)
- Responsive: เดสก์ท็อป / แท็บเล็ต / มือถือ (≤620px) และหน้าจอแคบ ≤380px

---

## เครดิตและลิขสิทธิ์

- แรงบันดาลใจด้านดีไซน์จากหน้า bio-link ของ [halo.rip](https://halo.rip) — โค้ดและงานออกแบบใน repo นี้สร้างใหม่ทั้งหมด ไม่ได้ affiliated และไม่ได้คัดลอกโค้ดจากเว็บนั้น
- โค้ด HTML/CSS/JS เขียนใหม่สำหรับโปรเจกต์นี้ — ไม่ได้แนบไฟล์ `LICENSE` (ค่าเริ่มต้นคือสงวนลิขสิทธิ์) หากต้องการเปิดให้ผู้อื่นนำโค้ดไปใช้ เพิ่มไฟล์ `LICENSE` เช่น MIT ได้ตามต้องการ
- เนื้อหาโปรไฟล์ รูปภาพ และสื่อต่าง ๆ เป็นความรับผิดชอบของผู้เผยแพร่ — ตรวจสอบสิทธิ์ก่อนอัปโหลดขึ้น repo สาธารณะ

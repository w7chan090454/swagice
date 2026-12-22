/* ============================================================
   PROFILE DATA — แก้ไฟล์นี้ไฟล์เดียวก็เปลี่ยนทั้งหน้า
   หน้าเว็บเป็น "about me" หน้าเดียว: โปรไฟล์ + presence + ลิงก์ + เพลง
   หมายเหตุ: ข้อมูลทั้งหมดในไฟล์นี้จะแสดงต่อสาธารณะเมื่อเผยแพร่บน GitHub
   ============================================================ */

window.PROFILE = {
  // ---------- ตัวตน ----------
  name: "Nongice",
  handle: "@ice",
  avatar: "assets/avatar.jpg",
  status: "24/7",                // AWAY | ONLINE | BUSY | BUILDING
  statusIcon: "alert",           // alert | check | moon
  roleLead: "Swag",
  roleName: "of us",
  location: "Sisaket, TH",
  timezone: "Asia/Bangkok",

  // ไอคอนเล็ก ๆ ต่อจากชื่อ (badges)
  badges: [
    { icon: "discord", label: "AI Newsroom" },
    { icon: "instagram",  label: "OmniVoice TTS" },
    { icon: "x",   label: "Human in the loop" },
    { icon: "github",     label: "Local-first" }
  ],

  // ---------- ธีมสี ----------
  // preset: "mono" (ดำ-ขาว) | "red" (ดำ-แดง) | "ice" (ดำ-น้ำเงิน)
  //         "violet" (ดำ-ม่วง) | "emerald" (ดำ-เขียว) | "amber" (ดำ-ทอง)
  // อยากใช้สีอื่นเอง: ใส่ accent เป็น hex เช่น "#fb7185" (จะ override preset ให้ทันที)
  theme: {
    preset: "mono"
    // accent: "#fb7185"
  },

  // ---------- พื้นหลัง ----------
  background: {
    video: "assets/bg-video.mp4?v=10", // คลิปพื้นหลัง (mp4/webm) — เล่นวนอัตโนมัติแบบไม่มีเสียง
    image: "assets/bg-clock.jpg",  // ภาพ fallback ถ้าวิดีโอโหลดไม่ได้
    grayscale: true,               // true = ขาวดำเข้ม ๆ · false = ใช้สีของภาพ/คลิปตามจริง
    // เอฟเฟกต์พื้นหลัง (ซ้อนเหนือวิดีโอ/ภาพ)
    effects: {
      enabled: true,     // false = ปิดเอฟเฟกต์ทั้งหมด
      aura: true,        // แสงออร่าเคลื่อนไหวช้า ๆ (สีตามธีม)
      particles: true,   // ฝุ่น/ประกายเรืองแสงลอยขึ้น (canvas สีตามธีม)
      scanlines: false,  // เส้นสแกน CRT จาง ๆ (เปิดเป็น true ถ้าชอบ)
      intensity: 1       // 0.4 – 2 : ความหนาแน่น/ความสว่างของฝุ่น
    }
  },

  // ---------- การ์ด 2 ใบกลางหน้า ----------
  presence: [
    {
      kind: "discord",
      icon: "discord",
      overline: "@Nongice on Discord",
      title: "Swag of us",
      thumb: "assets/cover.svg",
      href: "https://discord.com/users/1470008357975752715"
    },
    {
      kind: "profile",
      icon: "eye",
      title: "Nirat ice",
      meta: ["miss u"],
      cta: "View Profile"
    }
  ],

  // ---------- แถวไอคอนเรืองแสง ----------
  glyphs: [
    { label: "TikTok",  icon: "tiktok",  url: "https://www.tiktok.com/@www.swagicxzy.io" },
    { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/teeradetcrysenth1ng.io/" },
    { label: "Discord", icon: "discord", url: "https://discord.com/users/1470008357975752715" },
    { label: "GitHub",  icon: "github",  url: "https://github.com/w7chan090454" }
  ],

  // ---------- แถวล่าง ----------
  stats: {
    views: 921,        // ตัวเลขเริ่มต้น (ครั้งถัดไปจะนับเพิ่มใน localStorage)
    likes: 12,
    location: "Sisaket"
  },

  // ---------- เนื้อหาในปุ่ม "View Profile" ----------
  about: {
    bio: "นิราศของice Art is the lie that enables us to realize the truth. ",
    tags: ["l", "L", "O", "V", "E", "U"],
    links: [
      { label: "TikTok",  note: "", icon: "tiktok",  url: "https://www.tiktok.com/@www.swagicxzy.io" },
      { label: "Instagram", note: "", icon: "instagram", url: "https://www.instagram.com/teeradetcrysenth1ng.io/" },
      { label: "Discord", note: "", icon: "discord", url: "https://discord.com/users/1470008357975752715" },
      { label: "GitHub",  note: "โค้ดโปรเจกต์และของทดลอง", icon: "github",  url: "https://github.com/w7chan090454" }
    ],
    foot: "Swag ice · Sisaket, TH"
  },

  // ---------- เครื่องเล่นเพลง (แถบล่างสุด) ----------
  // เวอร์ชัน GitHub นี้ไม่ได้แนบไฟล์เสียงลิขสิทธิ์ → src: "" จึงเล่น ambient สังเคราะห์สด ๆ
  // ด้วย Web Audio แทน; ถ้าคุณมีไฟล์เสียงที่คุณมีสิทธิ์ เตรียมไว้ใน assets/tracks/
  // แล้วใส่ path ใน src เช่น "assets/tracks/song.mp3" (ดู README หัวข้อเพลง)
  // ไม่ใส่เนื้อเพลงลิขสิทธิ์ไว้ — เพิ่ม lyrics ของคุณเองได้ (อาร์เรย์ข้อความสั้น ๆ)
  music: {
    tracks: [
      {
        title: "Get You (feat. Kali Uchis)",
        artist: "Daniel Caesar, Kali Uchis",
        src: "",                      // GitHub Pages: ambient fallback (ไม่แนบ MP3 ลิขสิทธิ์)
        cover: "assets/cover-track.jpg",
        duration: 278,                // 4:38 (ใช้กับโหมดสังเคราะห์/สำรอง)
        url: "https://youtu.be/xyUQKDE57Ag?si=LkNzaCTMO6GriJmt",
        lyrics: []                    // ว่าง = แสดง · · · ; ใส่ข้อความที่คุณมีสิทธิ์เองได้
      }
      /* ตัวอย่างเพลงจริง (ไฟล์เสียงของคุณเอง/ได้รับอนุญาต):
      {
        title: "ชื่อเพลง",
        artist: "ศิลปิน",
        src: "assets/tracks/song.mp3",  // ไฟล์เสียงที่คุณมีสิทธิ์เท่านั้น
        cover: "assets/tracks/cover.jpg",
        duration: 200,
        url: "https://example.com/source",
        lyrics: ["ข้อความช่วงแรก...", "ข้อความช่วงต่อไป..."]
      }
      */
    ]
  }
};

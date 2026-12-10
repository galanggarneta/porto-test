// =========================================================================
// 1. IMAGE FALLBACK UTILITIES (SAFE SVG GENERATORS)
// =========================================================================
function escapeXml(str) {
  return String(str).replace(/[<>&'"]/g, function (ch) {
    switch (ch) {
      case "<": return "&lt;";
      case ">": return "&gt;";
      case "&": return "&amp;";
      case "'": return "&apos;";
      case "\"": return "&quot;";
      default: return ch;
    }
  });
}

function createCertFallbackSVG(titleText, sideLabel, isBack) {
  const bg = isBack ? "#06044A" : "#F5F7FF";
  const border = "#D4AF37";
  const textFill = isBack ? "#F8FAFC" : "#030232";
  const subFill = isBack ? "#F3D266" : "#0D097D";
  const shortTitle = titleText.length > 42 ? titleText.substring(0, 42) + "..." : titleText;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="${bg}"/>
    <rect x="14" y="14" width="372" height="272" rx="10" fill="none" stroke="${border}" stroke-width="3"/>
    <text x="200" y="75" font-family="sans-serif" font-size="12" font-weight="bold" fill="${subFill}" text-anchor="middle">${escapeXml(sideLabel.toUpperCase())}</text>
    <text x="200" y="140" font-family="serif" font-size="15" font-weight="bold" fill="${textFill}" text-anchor="middle">${escapeXml(shortTitle)}</text>
    <text x="200" y="185" font-family="sans-serif" font-size="11" fill="${subFill}" text-anchor="middle">NURTALITA FAZURA DAMAYANTI, A.Md.Tra.</text>
    <text x="200" y="245" font-family="sans-serif" font-size="10" fill="${textFill}" opacity="0.65" text-anchor="middle">Place local JPG file in folder to display scan</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

window.handlePortraitFallback = function (imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  imgEl.onerror = null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 533">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#030232"/>
        <stop offset="50%" stop-color="#090763"/>
        <stop offset="100%" stop-color="#110C99"/>
      </linearGradient>
    </defs>
    <rect width="400" height="533" fill="url(#bg)"/>
    <circle cx="200" cy="185" r="72" fill="#D4AF37" opacity="0.92"/>
    <path d="M85 465 C85 355 315 355 315 465 Z" fill="#D4AF37" opacity="0.92"/>
    <text x="200" y="505" font-family="sans-serif" font-size="15" font-weight="bold" fill="#F8FAFC" text-anchor="middle">NURTALITA FAZURA D., A.Md.Tra.</text>
  </svg>`;
  imgEl.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

window.handleLogoFallback = function (imgEl) {
  if (!imgEl || imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  imgEl.onerror = null;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="45" fill="#090763" stroke="#D4AF37" stroke-width="4"/>
    <text x="50" y="46" font-family="sans-serif" font-size="13" font-weight="bold" fill="#F3D266" text-anchor="middle">POLTRADA</text>
    <text x="50" y="64" font-family="sans-serif" font-size="12" font-weight="bold" fill="#F8FAFC" text-anchor="middle">BALI</text>
  </svg>`;
  imgEl.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
};

window.handleCertImgFallback = function (imgEl, certId, side) {
  if (!imgEl || imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = "true";
  imgEl.onerror = null;
  const lang = typeof currentLang !== "undefined" ? currentLang : "id";
  const list = typeof certificatesData !== "undefined" ? certificatesData : [];
  const cert = list.find(c => c.id === certId);
  const title = cert && cert.title ? cert.title[lang] : "Certificate";
  const isBack = side === "back";
  const dict = typeof i18n !== "undefined" && i18n[lang] ? i18n[lang] : { side_front: "Halaman Depan", side_back: "Halaman Belakang" };
  const sideLabel = isBack ? dict.side_back : dict.side_front;
  imgEl.src = createCertFallbackSVG(title, sideLabel, isBack);
};

// Verify if local static images failed before script.js loaded
(function verifyStaticImages() {
  const portrait = document.getElementById("heroPortraitImg");
  if (portrait && portrait.complete && portrait.naturalWidth === 0) {
    window.handlePortraitFallback(portrait);
  }
  const logo = document.getElementById("poltradaLogoImg");
  if (logo && logo.complete && logo.naturalWidth === 0) {
    window.handleLogoFallback(logo);
  }
})();

// =========================================================================
// 2. BILINGUAL DICTIONARY (ID / EN)
// =========================================================================
const i18n = {
  id: {
    nav_01: "Beranda",
    nav_02: "About Me",
    nav_03: "My Journey",
    nav_04: "The Selection",
    nav_05: "My Achievement",
    nav_06: "My Career",
    nav_07: "My Documentation",
    nav_08: "Certificates",
    nav_09: "Contact",

    hero_kicker: "01 • BERANDA — KEMENTERIAN PERHUBUNGAN RI",
    hero_p1: "Menjadi anak perempuan pertama mengajarkan saya bahwa tumbuh dewasa bukan hanya tentang perjalanan menemukan jati diri, tetapi juga tentang belajar memahami tanggung jawab, menjaga harapan, dan menjadi seseorang yang dapat dibanggakan.",
    hero_p2: "Saya tumbuh dengan mimpi-mimpi yang ingin diwujudkan, bukan hanya untuk diri sendiri, tetapi juga sebagai bentuk rasa syukur atas setiap doa, cinta, dan pengorbanan orang yang ada disekitar saya.",
    hero_p3: "Saya percaya bahwa keberhasilan bukan hanya tentang sejauh mana kita melangkah, tetapi juga tentang siapa saja yang menjadi alasan kita untuk terus bertahan.",
    hero_btn_cert: "Lihat 11 Sertifikat",
    hero_btn_explore: "Jelajahi Kisah Saya",

    about_badge: "ABOUT ME — PROFIL PRIBADI",
    about_title: "Mengenal Nurtalita Lebih Dekat",
    about_text: "Halo! Perkenalkan, saya Nurtalita Fazura Damayanti, anak pertama dari tiga bersaudara yang memiliki semangat untuk terus belajar, berkembang, dan mengeksplorasi hal-hal baru. Saya merupakan lulusan dari Politeknik Transportasi Darat Bali dengan latar belakang pendidikan Manajemen Transportasi Jalan, dan saat ini saya bekerja sebagai Petugas Transportasi Darat. Dalam perjalanan pendidikan maupun karier, saya senantiasa berusaha mengembangkan diri menjadi pribadi yang disiplin, bertanggung jawab, adaptif, serta mampu menjalin kerja sama yang baik dengan berbagai pihak. Bagi saya, setiap pengalaman adalah kesempatan berharga untuk memperluas wawasan, meningkatkan kemampuan, dan membentuk karakter. Dengan tekad untuk terus bertumbuh dan memberikan yang terbaik, saya berharap dapat menghadirkan kontribusi positif melalui setiap peran dan tanggung jawab yang saya jalani.",
    about_stat1: "Anak Pertama dari 3 Bersaudara",
    about_stat2: "Manajemen Transportasi Jalan",
    about_stat3: "Petugas Transportasi Darat",

    edu_heading: "Jejak & Harapan Pendidikan",
    edu_next_tag: "Rencana Studi Lanjut",
    edu_next_title: "Pendidikan Selanjutnya (?)",
    edu_next_desc: "Langkah akademik berikutnya untuk terus bertumbuh, memperluas ilmu transportasi, dan mengabdi lebih luas.",
    edu_arrow_label: "Melangkah Naik",
    edu_last_tag: "Pendidikan Terakhir",
    edu_last_major: "D-III Manajemen Transportasi Jalan (MTJ)",
    edu_last_degree: "Gelar: Ahli Madya Transportasi (A.Md.Tra.)",

    journey_badge: "MY JOURNEY — PERJALANAN MIMPI",
    journey_title: "Berawal dari Doa & Kasih Sayang Keluarga",
    journey_text: "Setiap perjalanan memiliki cerita, setiap proses menyimpan pelajaran, dan setiap pencapaian berawal dari sebuah mimpi. Saya tidak terlahir dari keluarga yang kaya, tetapi saya bersyukur karena saya dilahirkan dari keluarga yang penuh kasih sayang, kehangatan dan kebahagiaan. Sebagai seorang anak pertama, saya ingin menjadi contoh yang baik bagi adik adik saya. Saya ingin menjadi anak yang bisa dibanggakan dan bisa mengangkat derajat kedua orangtua.",
    step1_title: "Mimpi & Doa Keluarga",
    step1_desc: "Tumbuh dalam kehangatan keluarga sederhana dengan tekad kuat sebagai anak pertama untuk menjadi teladan bagi adik-adik.",
    step2_title: "Perjuangan Seleksi Mandiri",
    step2_desc: "Menembus seleksi sekolah kedinasan tanpa bimbingan belajar berbayar—hanya bermodalkan buku, latihan mandiri, dan doa orang tua.",
    step3_title: "Taruni POLTRADA Bali",
    step3_desc: "Menempuh pendidikan D-III Manajemen Transportasi Jalan selama 3 tahun penuh kedisiplinan hingga meraih gelar A.Md.Tra.",
    step4_title: "Pengabdian ASN Kemenhub",
    step4_desc: "Memulai pengabdian nyata sebagai Petugas Transportasi Darat di BPTD Kelas II Kalimantan Tengah untuk negeri.",

    sel_badge: "THE SELECTION — PERJUANGAN SELEKSI",
    sel_title: "Tanpa Koneksi, Hanya Kerja Keras & Doa",
    sel_p1: "Perjalanan mendaftar sekolah kedinasan menjadi salah satu proses yang paling berkesan bagi saya. Saya mempersiapkan diri secara mandiri, tanpa mengikuti bimbingan belajar, hanya bermodalkan buku, latihan soal, dan tryout online yang saya temukan melalui media sosial. Saya bukan berasal dari keluarga berada. Orang tua saya bekerja sebagai petani, tanpa koneksi atau orang dalam yang dapat membantu membuka jalan. Saya hanya memiliki kesempatan, doa orang tua, dan kemauan untuk terus berusaha.",
    sel_p2: "Dengan segala keterbatasan dan rasa tidak percaya diri, termasuk pernah merasa minder dengan kondisi fisik saya yang pada saat itu gendut, saya tetap memilih untuk mencoba. Terlebih, perkataan orang yang pernah meragukan kemampuan saya justru menjadi motivasi untuk membuktikan bahwa saya mampu.",
    sel_p3: "Saya percaya bahwa kesempatan tidak selalu datang kepada mereka yang memiliki banyak kelebihan, tetapi juga kepada mereka yang berani berusaha dan tidak menyerah.",
    sel_quote_sub: "Catatan Perjuangan Seleksi Kedinasan",

    ach_badge: "MY ACHIEVEMENT — KELULUSAN & PENCAPAIAN",
    ach_title: "Membawa Pulang Gelar & Versi Diri yang Lebih Kuat",
    ach_p1: "Kelulusan bukan sekadar tanda bahwa pendidikan telah selesai, melainkan bukti bahwa saya telah berhasil melewati proses panjang yang penuh perjuangan. Saya bangga bukan hanya karena berhasil menyelesaikannya, tetapi karena telah bertumbuh menjadi pribadi yang berbeda dari saat pertama kali memulai perjalanan ini.",
    ach_p2: "Tiga tahun bukanlah waktu yang singkat. Ada tawa, air mata, kegagalan, kebahagiaan, bahkan masa-masa ketika rasa lelah hampir mengalahkan semangat. Setiap orang yang saya temui, setiap masalah yang saya hadapi, dan setiap pengalaman yang saya lalui telah meninggalkan pelajaran berharga. Saat sampai di titik kelulusan, saya menyadari bahwa saya tidak hanya membawa pulang sebuah gelar, tetapi juga membawa banyak pelajaran, kenangan, dan versi diri yang jauh lebih kuat dan dewasa.",
    ach_card_title: "3 Tahun Penuh Makna",
    ach_card_sub: "Politeknik Transportasi Darat Bali — D-III Manajemen Transportasi Jalan",
    ach_point1: "Lulus Pendidikan Kedinasan & Meraih Gelar A.Md.Tra.",
    ach_point2: "Juara 3 Lomba Esai Nasional K3 UPN \"Veteran\" Jakarta",
    ach_point3: "Tersertifikasi Kompetensi Nasional BNSP & Kemenhub",

    car_badge: "MY CAREER — PENGABDIAN DI KEMENHUB",
    car_title: "Babak Baru Pengabdian di Kalimantan Tengah",
    car_role: "Petugas Transportasi Darat",
    car_unit: "Balai Pengelola Transportasi Darat (BPTD) Kelas II Kalimantan Tengah",
    car_loc_label: "Penempatan Tugas",
    car_p1: "Setelah melewati perjalanan panjang dalam dunia pendidikan, saya memulai babak baru dalam kehidupan, yaitu perjalanan karier. Perjalanan ini dimulai di Kalimantan Tengah, tempat yang cukup asing dan jauh dari keluarga. Bukan hal yang mudah untuk memulai kehidupan baru, jauh dari orang-orang terdekat dan lingkungan yang selama ini menjadi tempat saya pulang. Saya percaya, terkadang untuk mencapai sesuatu yang kita impikan, kita harus berani melangkah lebih jauh dari tempat kita berasal.",
    car_p2: "Dititik ini saya bangga terhadap diri saya sendiri karena telah kuat bertahan disegala keadaan, tantangan dan ujian. Di perjalanan baru ini saya mengenal dan banyak belajar dari pengalaman, rekan kerja, lingkungan kerja, beban kerja, kebutuhan diri dan kebahagiaan untuk orang tersayang terutama keluarga saya. Selagi saya bisa melihat kedua orang tua saya tersenyum, saya merasa baik baik saja di dunia yang sangat penuh ketidakpastian ini.",

    doc_badge: "MY DOCUMENTATION — GALERI KENANGAN",
    doc_title: "Dokumentasi Foto & Video Perjalanan",
    doc_subtitle: "Template galeri siap pakai untuk menyimpan dokumentasi masa taruni, wisuda, hingga penugasan ASN.",
    doc_f_all: "Semua Slot",
    doc_f_taruni: "Masa Taruni",
    doc_f_wisuda: "Wisuda & Prestasi",
    doc_f_karier: "Karier Kalteng",
    doc_f_video: "Video Kenangan",
    doc_slot_label: "Slot Dokumentasi Foto",
    doc_video_label: "Slot Video Perjalanan",
    doc1_t: "Pendidikan & Pelatihan Taruni",
    doc1_d: "Momen kebersamaan dan pembentukan karakter di kampus POLTRADA Bali.",
    doc2_t: "Hari Kelulusan & Wisuda",
    doc2_d: "Perayaan kelulusan A.Md.Tra. bersama kedua orang tua dan keluarga tercinta.",
    doc3_t: "Penugasan BPTD Kelas II Kalteng",
    doc3_d: "Dokumentasi lapangan sebagai Petugas Transportasi Darat di Kalimantan Tengah.",
    doc4_t: "Sinergi Rekan Kerja Kemenhub",
    doc4_d: "Kolaborasi bersama tim pengelola sarana dan keselamatan transportasi darat.",
    doc5_t: "Kilas Balik Seleksi hingga Dilantik",
    doc5_d: "Kompilasi video singkat perjalanan perjuangan menuju ASN Kemenhub.",
    doc6_t: "Catatan Harian di Rantau",
    doc6_d: "Cerita visual pengalaman bertugas jauh dari kampung halaman.",

    cert_badge: "CERTIFICATES — SERTIFIKASI & PRESTASI",
    cert_title: "Kredensial, Lisensi & Pelatihan Resmi",
    cert_subtitle: "Klik tombol \"Balik Halaman\" pada sertifikat 2 halaman untuk membalik sisi depan dan belakang layaknya buku, atau klik \"Perbesar\" untuk membaca rinciannya.",
    cert_tab_all: "Semua (11)",
    cert_tab_profesi: "Sertifikasi Profesi (3)",
    cert_tab_bahasa: "Bahasa & Prestasi (2)",
    cert_tab_pelatihan: "Pelatihan & Diklat (6)",

    side_front: "Halaman Depan",
    side_back: "Halaman Belakang",
    book_tag: "Buku 2 Halaman",
    single_tag: "1 Halaman",
    btn_flip: "Balik Halaman",
    btn_inspect: "Perbesar",
    btn_flip_modal: "Balik Halaman (Depan ↔ Belakang)",
    modal_issuer_lbl: "Penerbit:",
    modal_cred_lbl: "Kredensial & Tanggal:",

    con_badge: "CONTACT — TERHUBUNG BERSAMA",
    con_title: "Mari Terhubung & Berkolaborasi",
    con_subtitle: "Terima kasih telah berkunjung dan membaca setiap lembar perjalanan saya. Jangan ragu untuk menyapa melalui email, Instagram, maupun akun TikTok pribadi saya.",
    con_email_label: "Email Pribadi",
    con_send_email: "Kirim Email",
    con_copy_email: "Salin Email",
    con_ig_label: "Instagram Pribadi",
    con_visit_ig: "Kunjungi Instagram",
    con_tt1_label: "TikTok Utama",
    con_visit_tt1: "Kunjungi TikTok Utama",
    con_tt2_label: "TikTok Kedua",
    con_visit_tt2: "Kunjungi TikTok Kedua",
    footer_role: "Petugas Transportasi Darat • Kementerian Perhubungan Republik Indonesia"
  },
  en: {
    nav_01: "Home",
    nav_02: "About Me",
    nav_03: "My Journey",
    nav_04: "The Selection",
    nav_05: "My Achievement",
    nav_06: "My Career",
    nav_07: "My Documentation",
    nav_08: "Certificates",
    nav_09: "Contact",

    hero_kicker: "01 • HOME — MINISTRY OF TRANSPORTATION RI",
    hero_p1: "Being the eldest daughter taught me that growing up is not merely a journey of discovering oneself, but also learning to embrace responsibility, safeguard hope, and become someone my family can be proud of.",
    hero_p2: "I grew up with dreams I strive to fulfill—not only for myself, but as an expression of gratitude for every prayer, love, and sacrifice made by the people around me.",
    hero_p3: "I believe success is not solely measured by how far we walk, but also by who inspires us to keep standing strong.",
    hero_btn_cert: "View 11 Certificates",
    hero_btn_explore: "Explore My Story",

    about_badge: "ABOUT ME — PERSONAL PROFILE",
    about_title: "Getting to Know Nurtalita",
    about_text: "Hello! Allow me to introduce myself. I am Nurtalita Fazura Damayanti, the eldest of three siblings with a strong drive to continuously learn, grow, and explore new horizons. I graduated from Politeknik Transportasi Darat Bali majoring in Road Transportation Management, and I currently serve as a Land Transportation Officer. Throughout both my academic journey and career, I strive to cultivate discipline, accountability, adaptability, and effective collaboration across stakeholders. To me, every experience is a valuable opportunity to broaden perspectives, sharpen capabilities, and build character. With a commitment to keep growing and delivering my best, I aspire to make meaningful contributions in every role and responsibility entrusted to me.",
    about_stat1: "Eldest of 3 Siblings",
    about_stat2: "Road Transportation Management",
    about_stat3: "Land Transportation Officer",

    edu_heading: "Academic Path & Aspiration",
    edu_next_tag: "Future Study Aspiration",
    edu_next_title: "Next Higher Education (?)",
    edu_next_desc: "The next academic milestone to continue growing, deepening transportation expertise, and serving wider communities.",
    edu_arrow_label: "Stepping Up",
    edu_last_tag: "Latest Education",
    edu_last_major: "Diploma III in Road Transportation Management",
    edu_last_degree: "Degree: Associate Expert in Transportation (A.Md.Tra.)",

    journey_badge: "MY JOURNEY — PATH OF DREAMS",
    journey_title: "Rooted in Family Prayers & Warmth",
    journey_text: "Every journey holds a story, every process carries a lesson, and every achievement begins with a dream. I was not born into a wealthy family, yet I am deeply grateful to be raised in a home filled with love, warmth, and happiness. As the firstborn child, I aspire to set a positive example for my younger siblings—to become a daughter my parents can take pride in and elevate their dignity.",
    step1_title: "Family Dreams & Prayers",
    step1_desc: "Raised in a loving, humble household with a strong determination as the eldest child to inspire younger siblings.",
    step2_title: "Self-Taught Selection Fight",
    step2_desc: "Conquering the civil service academy entrance selection without paid tutoring—relying on books, online practice tests, and parents' prayers.",
    step3_title: "Cadet at POLTRADA Bali",
    step3_desc: "Completing three rigorous years of Road Transportation Management studies with discipline to earn the A.Md.Tra. title.",
    step4_title: "Civil Servant at Kemenhub",
    step4_desc: "Embarking on dedicated public service as a Land Transportation Officer at BPTD Class II Central Kalimantan.",

    sel_badge: "THE SELECTION — RESILIENCE & GRIT",
    sel_title: "No Connections, Only Hard Work & Prayers",
    sel_p1: "Applying to a government service academy was one of the most defining chapters of my life. I prepared independently without paid tutoring, relying solely on books, practice questions, and online mock exams found on social media. I did not come from privilege; my parents work as farmers, with no insider connections to pave the way. All I had were opportunity, my parents' prayers, and relentless determination.",
    sel_p2: "Despite insecurities—including feeling self-conscious about my body weight at the time—I chose to step forward and try. Doubts voiced by others became fuel to prove what I was capable of achieving.",
    sel_p3: "I firmly believe opportunity does not belong solely to those born with advantages, but also to those courageous enough to strive and refuse to give up.",
    sel_quote_sub: "Academy Selection Reflection",

    ach_badge: "MY ACHIEVEMENT — GRADUATION & MILESTONES",
    ach_title: "Bringing Home a Degree & a Stronger Self",
    ach_p1: "Graduation is far more than the end of formal schooling—it is proof of enduring a long, demanding journey. I am proud not merely for finishing, but for evolving into a stronger person than when I first took my initial step.",
    ach_p2: "Three years is no brief chapter. There were laughter, tears, setbacks, joy, and moments when exhaustion nearly outweighed spirit. Every person I met, every challenge I faced, and every lesson learned left an indelible mark. Reaching graduation, I realized I was carrying home not only an academic title, but cherished memories and a far more resilient version of myself.",
    ach_card_title: "3 Transformative Years",
    ach_card_sub: "Politeknik Transportasi Darat Bali — Road Transportation Management",
    ach_point1: "Graduated from Civil Service Academy with A.Md.Tra. Title",
    ach_point2: "3rd Place Winner — National OHS Essay Competition (UPNVJ)",
    ach_point3: "Nationally Certified by BNSP & Ministry of Transportation",

    car_badge: "MY CAREER — PUBLIC SERVICE AT KEMENHUB",
    car_title: "A New Chapter of Service in Central Kalimantan",
    car_role: "Land Transportation Officer",
    car_unit: "Land Transportation Management Agency (BPTD) Class II Central Kalimantan",
    car_loc_label: "Duty Station",
    car_p1: "After completing a long academic chapter, I stepped into a new phase of life: my professional career. This journey began in Central Kalimantan—an unfamiliar land far away from home. Starting anew far from loved ones and the place I always called home was never easy. Yet I believe that reaching our dreams sometimes requires stepping far beyond where we started.",
    car_p2: "At this milestone, I am proud of myself for standing resilient through every circumstance, challenge, and test. Along this new path, I continue learning from field experience, colleagues, work responsibilities, personal growth, and creating happiness for my loved ones—especially my parents. As long as I can see both of my parents smiling, I know everything will be alright in this uncertain world.",

    doc_badge: "MY DOCUMENTATION — MEMORY GALLERY",
    doc_title: "Photo & Video Journey Archive",
    doc_subtitle: "Ready-to-use gallery slots structured for academy memories, graduation milestones, and duty assignments.",
    doc_f_all: "All Slots",
    doc_f_taruni: "Cadet Days",
    doc_f_wisuda: "Graduation & Awards",
    doc_f_karier: "Central Kalimantan",
    doc_f_video: "Memory Videos",
    doc_slot_label: "Photo Documentation Slot",
    doc_video_label: "Journey Video Slot",
    doc1_t: "Cadet Education & Character Training",
    doc1_d: "Camaraderie and discipline training moments on the POLTRADA Bali campus.",
    doc2_t: "Graduation & Commencement Day",
    doc2_d: "Celebrating the A.Md.Tra. milestone alongside beloved parents and family.",
    doc3_t: "BPTD Class II Central Kalimantan Assignment",
    doc3_d: "Field duty documentation serving as a Land Transportation Officer in Central Kalimantan.",
    doc4_t: "Ministry of Transportation Team Synergy",
    doc4_d: "Collaborating with fellow officers in road safety and transport operations.",
    doc5_t: "Selection to Inauguration Highlights",
    doc5_d: "Short video compilation capturing the journey toward becoming a Kemenhub civil servant.",
    doc6_t: "Field Notes Away from Home",
    doc6_d: "Visual diary documenting service experiences far from hometown.",

    cert_badge: "CERTIFICATES — CREDENTIALS & HONORS",
    cert_title: "Official Licenses, Certifications & Training",
    cert_subtitle: "Click \"Flip Page\" on 2-page certificates to turn between front and back pages like a book, or click \"Inspect\" to zoom in.",
    cert_tab_all: "All (11)",
    cert_tab_profesi: "Professional Licenses (3)",
    cert_tab_bahasa: "Language & Awards (2)",
    cert_tab_pelatihan: "Training & Courses (6)",

    side_front: "Front Page",
    side_back: "Back Page",
    book_tag: "2-Page Book",
    single_tag: "Single Page",
    btn_flip: "Flip Page",
    btn_inspect: "Inspect",
    btn_flip_modal: "Flip Page (Front ↔ Back)",
    modal_issuer_lbl: "Issuing Body:",
    modal_cred_lbl: "Credential & Date:",

    con_badge: "CONTACT — GET IN TOUCH",
    con_title: "Let's Connect & Collaborate",
    con_subtitle: "Thank you for visiting and reading through every chapter of my journey. Feel free to reach out via my personal email, Instagram, or TikTok accounts.",
    con_email_label: "Personal Email",
    con_send_email: "Send Email",
    con_copy_email: "Copy Email",
    con_ig_label: "Personal Instagram",
    con_visit_ig: "Visit Instagram",
    con_tt1_label: "Primary TikTok",
    con_visit_tt1: "Visit Primary TikTok",
    con_tt2_label: "Second TikTok",
    con_visit_tt2: "Visit Second TikTok",
    footer_role: "Land Transportation Officer • Ministry of Transportation of the Republic of Indonesia"
  }
};

// =========================================================================
// 3. CERTIFICATES DATA (ALL 11 CREDENTIALS — ACCURATE FRONT & BACK PAIRS)
// =========================================================================
const certificatesData = [
  {
    id: "cert-k3",
    category: "profesi",
    isDoubleSided: true,
    frontImg: "k3 (1).jpg",
    backImg: "k3 (2).jpg",
    meta: "No. 52215 1439 5 0000401 2025 • Reg. H.449.00401 2025 • 01 Agu 2025 (3 Tahun)",
    catLabel: { id: "Sertifikasi Profesi • BNSP", en: "Professional License • BNSP" },
    title: {
      id: "Petugas Keselamatan dan Kesehatan Kerja (K3) — Bidang Transportasi dan Pergudangan",
      en: "Occupational Safety and Health (OSH) Officer — Transportation & Warehousing"
    },
    issuer: {
      id: "Badan Nasional Sertifikasi Profesi (BNSP) — LSP Politeknik Transportasi Darat Bali",
      en: "Indonesian Professional Certification Authority (BNSP) — LSP POLTRADA Bali"
    },
    description: {
      id: "Halaman depan memuat lisensi kompetensi nasional K3; halaman belakang merinci 9 unit kompetensi (regulasi & survei pengujian K3, komunikasi K3, pengukuran potensi bahaya, tanggap darurat, pengelolaan APD, pengawasan izin kerja, dokumentasi K3, hingga investigasi kecelakaan kerja).",
      en: "Front page displays the national OSH license; back page details 9 competency units covering OSH laws & testing surveys, safety communication, hazard measurement, emergency response, PPE management, work permit supervision, documentation, and accident investigation."
    }
  },
  {
    id: "cert-parkir",
    category: "profesi",
    isDoubleSided: true,
    frontImg: "parkir (1).jpg",
    backImg: "parkir (2).jpg",
    meta: "No. 52215 1439 5 0000356 2025 • Reg. H.449.00356 2025 • 01 Agu 2025 (3 Tahun)",
    catLabel: { id: "Sertifikasi Profesi • BNSP", en: "Professional License • BNSP" },
    title: {
      id: "Pengelola Lokasi Perparkiran (Site Manager) — Bidang Transportasi dan Pergudangan",
      en: "Parking Area Site Manager — Transportation & Warehousing Division"
    },
    issuer: {
      id: "Badan Nasional Sertifikasi Profesi (BNSP) — LSP Politeknik Transportasi Darat Bali",
      en: "Indonesian Professional Certification Authority (BNSP) — LSP POLTRADA Bali"
    },
    description: {
      id: "Halaman depan memuat sertifikat kompetensi Site Manager Perparkiran; halaman belakang merinci 9 unit kompetensi termasuk penerapan regulasi & SMK3-L area parkir, komunikasi kerja, evaluasi kinerja tim, audit laporan operasional, dan koordinasi pengelola kawasan.",
      en: "Front page certifies Parking Site Manager competence; back page lists 9 competency units including SMK3-L compliance in parking facilities, workplace communication, team performance evaluation, operational reporting audits, and area authority coordination."
    }
  },
  {
    id: "cert-smkpau",
    category: "profesi",
    isDoubleSided: false,
    frontImg: "5.jpg",
    backImg: null,
    meta: "No. SR-DJPD 3255 Tahun 2025 • BA.MK/16/SMK-PAU/VIII/2025 • 28 Agu 2025 (5 Tahun)",
    catLabel: { id: "Sertifikasi Kompetensi • Kemenhub", en: "Competency License • Kemenhub" },
    title: {
      id: "Penilai Sistem Manajemen Keselamatan Perusahaan Angkutan Umum (SMK-PAU)",
      en: "Assessor of Public Transport Company Safety Management System (SMK-PAU)"
    },
    issuer: {
      id: "Direktorat Jenderal Perhubungan Darat, Kementerian Perhubungan RI",
      en: "Directorate General of Land Transportation, Ministry of Transportation RI"
    },
    description: {
      id: "Dinyatakan lulus uji kompetensi sebagai penilai/asesor dokumen Sistem Manajemen Keselamatan Perusahaan Angkutan Umum guna menjamin kepatuhan standar keselamatan operasional perusahaan angkutan jalan.",
      en: "Certified upon passing competency assessment as an official document assessor for Public Transport Company Safety Management Systems (SMK-PAU), ensuring road transport operator safety compliance."
    }
  },
  {
    id: "cert-toefl",
    category: "bahasa",
    isDoubleSided: true,
    frontImg: "toef (1).jpg",
    backImg: "toef (2).jpg",
    meta: "Total Score: 630 (Level 1) • Listening 68 (C1), Structure 60 (B2), Reading 61 (C1) • 13 Des 2024",
    catLabel: { id: "Kemahiran Bahasa • ETS", en: "Language Proficiency • ETS" },
    title: {
      id: "TOEFL ITP® Certificate of Achievement & Official Score Report (Skor 630)",
      en: "TOEFL ITP® Certificate of Achievement & Official Score Report (Score 630)"
    },
    issuer: {
      id: "Educational Testing Service (ETS) — IIEF Jakarta",
      en: "Educational Testing Service (ETS) — IIEF Jakarta"
    },
    description: {
      id: "Halaman depan berupa Certificate of Achievement resmi; halaman belakang memuat Official Score Report Level 1 dengan skor total 630 (Listening 68 / CEFR C1, Structure & Written Expression 60 / CEFR B2, Reading Comprehension 61 / CEFR C1).",
      en: "Front page displays the official Certificate of Achievement; back page presents the Level 1 Official Score Report achieving 630 overall (Listening 68 / CEFR C1, Structure 60 / CEFR B2, Reading 61 / CEFR C1)."
    }
  },
  {
    id: "cert-esai",
    category: "bahasa",
    isDoubleSided: false,
    frontImg: "7.jpg",
    backImg: null,
    meta: "Tingkat Nasional • Tahun 2023",
    catLabel: { id: "Penghargaan Nasional", en: "National Award" },
    title: {
      id: "Juara 3 Lomba Esai Nasional — Webinar Nasional K3 UPN \"Veteran\" Jakarta",
      en: "3rd Place Winner — National OHS Essay Competition (UPN \"Veteran\" Jakarta)"
    },
    issuer: {
      id: "Program Studi Kesehatan Masyarakat, Fakultas Ilmu Kesehatan, UPN \"Veteran\" Jakarta",
      en: "Public Health Study Program, Faculty of Health Sciences, UPN \"Veteran\" Jakarta"
    },
    description: {
      id: "Meraih peringkat ke-3 tingkat nasional dalam lomba penulisan esai ilmiah bertema \"Pentingnya Keselamatan dan Kesehatan Kerja dalam Revolusi Industri 5.0 Guna Mewujudkan Lingkungan Kerja yang Ideal\".",
      en: "Awarded 3rd place nationally in the scientific essay competition themed \"The Importance of Occupational Safety and Health in Industry 5.0 Toward an Ideal Work Environment\"."
    }
  },
  {
    id: "cert-karakter",
    category: "pelatihan",
    isDoubleSided: true,
    frontImg: "pel (2).jpg",
    backImg: "pel (1).jpg",
    meta: "No. 0049794/KEMENHUB/BP3KSDMT/VI/2026 • 8–12 Juni 2026 (38 Jam Pelatihan)",
    catLabel: { id: "Diklat Karakter CPNS", en: "Civil Servant Character Training" },
    title: {
      id: "Pendidikan dan Pelatihan Pembangunan Karakter CPNS Kemenhub (Gelombang 3)",
      en: "Character Building Education & Training for Kemenhub Civil Servants (Batch 3)"
    },
    issuer: {
      id: "Balai Pendidikan dan Pelatihan Pembangunan Karakter SDM Transportasi, BPSDMP Kemenhub",
      en: "Transportation HR Character Building Training Center, BPSDMP Kemenhub"
    },
    description: {
      id: "Halaman depan memuat sertifikat kelulusan diklat; halaman belakang memuat rincian 10 materi pelatihan (38 JP) mencakup self-assessment, team building, ketangguhan fisik & mental, strategi adaptasi Gen Z, serta innovative & social project.",
      en: "Front page displays the completion certificate; back page details 10 training modules (38 credit hours) covering self-assessment, team building, physical & mental resilience, Gen Z workplace adaptation, and innovative & social projects."
    }
  },
  {
    id: "cert-padi",
    category: "pelatihan",
    isDoubleSided: true,
    frontImg: "kpk (2).jpg",
    backImg: "kpk (1).jpg",
    meta: "No. SR.PPSDMAP PADI 1303 Tahun 2025 • 10 November 2025 (16 Jam Pelatihan)",
    catLabel: { id: "Integritas & Antikorupsi • KPK", en: "Integrity & Anti-Corruption • KPK" },
    title: {
      id: "E-Learning Pengetahuan Antikorupsi dan Integritas (PADI)",
      en: "Anti-Corruption and Integrity Knowledge (PADI) E-Learning"
    },
    issuer: {
      id: "PPSDM Aparatur Perhubungan (Kemenhub) & Pusat Edukasi Antikorupsi KPK",
      en: "Transportation Apparatus HR Center (Kemenhub) & KPK Anti-Corruption Education Center"
    },
    description: {
      id: "Halaman depan memuat sertifikat kolaborasi Kemenhub–KPK; halaman belakang memuat rincian 4 modul pembelajaran (16 JP): Mengapa Korupsi Harus Diberantas, Pahami Dulu Baru Lawan, Pilih Strategi Rancang Aksi, dan Aksi Integritas.",
      en: "Front page shows the joint Kemenhub–KPK certificate; back page outlines 4 modules (16 credit hours) on anti-corruption awareness, prevention strategy design, and workplace integrity action."
    }
  },
  {
    id: "cert-pbj",
    category: "pelatihan",
    isDoubleSided: false,
    frontImg: "4.jpg",
    backImg: null,
    meta: "No. SR.BPSDMP PBJ-CPNS 1303 Tahun 2025 • 14 Agustus 2025 (12 Jam Pelatihan)",
    catLabel: { id: "Pembekalan Teknis ASN", en: "Civil Servant Technical Briefing" },
    title: {
      id: "Pembekalan Pengantar Pengadaan Barang/Jasa Pemerintah",
      en: "Introduction to Government Procurement of Goods and Services Briefing"
    },
    issuer: {
      id: "Pusat Pengembangan SDM Aparatur Perhubungan, Kementerian Perhubungan RI",
      en: "Center for Transportation Apparatus HR Development, Ministry of Transportation RI"
    },
    description: {
      id: "Pembekalan khusus bagi Calon ASN jalur Pola Pembibitan mengenai prinsip akuntabilitas, regulasi dasar, serta tata kelola pengadaan barang/jasa di instansi pemerintah.",
      en: "Specialized briefing for academy-track civil servant candidates covering accountability principles, regulatory frameworks, and public procurement governance."
    }
  },
  {
    id: "cert-humas",
    category: "pelatihan",
    isDoubleSided: false,
    frontImg: "6.jpg",
    backImg: null,
    meta: "No. SR.BPSDMP Humas-Polbit 1303 Tahun 2025 • 12 September 2025",
    catLabel: { id: "Komunikasi Publik • Kemenhub", en: "Public Relations • Kemenhub" },
    title: {
      id: "Tips dan Trik Singkat Menjadi Humas Pemerintah Bagi Lulusan Pola Pembibitan",
      en: "Practical Strategies for Government Public Relations for Academy Graduates"
    },
    issuer: {
      id: "Badan Pengembangan SDM Perhubungan, Kementerian Perhubungan RI",
      en: "Transportation Human Resources Development Agency, Ministry of Transportation RI"
    },
    description: {
      id: "Pelatihan komunikasi publik, strategi kehumasan instansi pemerintah, serta penyampaian informasi layanan transportasi yang efektif dan edukatif kepada masyarakat.",
      en: "Training on public communication, government PR strategy, and delivering clear, engaging transportation service information to the public."
    }
  },
  {
    id: "cert-darat",
    category: "pelatihan",
    isDoubleSided: false,
    frontImg: "2.jpg",
    backImg: null,
    meta: "No. SR.PPSDMAP Darat-Polbit 1303 Tahun 2025 • 26 September 2025",
    catLabel: { id: "Pelatihan Teknis • Kemenhub", en: "Technical Training • Kemenhub" },
    title: {
      id: "Pembekalan Pelatihan Teknis Orientasi Transportasi Darat",
      en: "Land Transportation Orientation Technical Training Briefing"
    },
    issuer: {
      id: "Badan Pengembangan SDM Perhubungan, Kementerian Perhubungan RI",
      en: "Transportation Human Resources Development Agency, Ministry of Transportation RI"
    },
    description: {
      id: "Pembekalan teknis menyeluruh mengenai kebijakan penyelenggaraan, tata kelola operasional, dan pengawasan sektor transportasi darat bagi lulusan Pola Pembibitan.",
      en: "Comprehensive technical orientation covering operational governance, policy frameworks, and regulatory oversight in the land transportation sector."
    }
  },
  {
    id: "cert-multimoda",
    category: "pelatihan",
    isDoubleSided: false,
    frontImg: "3.jpg",
    backImg: null,
    meta: "No. SR.BPSDMP ITM-Polbit 1303 Tahun 2025 • 1 Oktober 2025",
    catLabel: { id: "Pelatihan Teknis • Kemenhub", en: "Technical Training • Kemenhub" },
    title: {
      id: "Pembekalan Pelatihan Teknis Pengantar Angkutan Multimoda dan Integrasi Transportasi",
      en: "Introduction to Multimodal Transport and Transportation Integration Briefing"
    },
    issuer: {
      id: "Badan Pengembangan SDM Perhubungan, Kementerian Perhubungan RI",
      en: "Transportation Human Resources Development Agency, Ministry of Transportation RI"
    },
    description: {
      id: "Pembekalan teknis mengenai konektivitas antarmoda, efisiensi rantai pasok logistik, serta perencanaan integrasi sistem transportasi nasional yang berkelanjutan.",
      en: "Technical training on intermodal connectivity, logistics supply chain efficiency, and sustainable national transportation network integration."
    }
  }
];

// =========================================================================
// 4. APPLICATION STATE
// =========================================================================
let currentLang = "id";
let activeCertFilter = "all";
const flippedCardsState = {};

// =========================================================================
// 5. RENDER CERTIFICATES GRID WITH 3D FLIP-BOOK FUNCTIONALITY
// =========================================================================
function renderCertificates() {
  const grid = document.getElementById("certificatesGrid");
  if (!grid) return;

  const filtered = activeCertFilter === "all"
    ? certificatesData
    : certificatesData.filter(c => c.category === activeCertFilter);

  grid.innerHTML = filtered.map(cert => {
    const isFlipped = !!flippedCardsState[cert.id];
    const title = cert.title[currentLang];
    const issuer = cert.issuer[currentLang];
    const desc = cert.description[currentLang];
    const catLabel = cert.catLabel[currentLang];
    const sideText = isFlipped ? i18n[currentLang].side_back : i18n[currentLang].side_front;
    const badgeBookText = cert.isDoubleSided ? i18n[currentLang].book_tag : i18n[currentLang].single_tag;

    return `
      <div class="col-md-6 col-lg-4 cert-grid-item">
        <article class="cert-card">
          <!-- Interactive 3D Book Viewer -->
          <div class="flip-book-scene">
            ${cert.isDoubleSided ? `<div class="book-spine-indicator"></div>` : ""}
            <span class="page-side-pill" id="pill-${cert.id}">
              <i class="bi ${cert.isDoubleSided ? 'bi-book-half' : 'bi-file-earmark-check'} me-1"></i>
              ${cert.isDoubleSided ? sideText : i18n[currentLang].side_front}
            </span>
            <span class="book-mode-badge">
              ${badgeBookText}
            </span>

            <div class="flip-book-inner ${isFlipped ? 'is-flipped' : ''}" id="book-${cert.id}">
              <!-- FRONT SIDE -->
              <div class="flip-face flip-front">
                <img
                  src="${cert.frontImg}"
                  alt="${title} - Front"
                  onerror="window.handleCertImgFallback && window.handleCertImgFallback(this, '${cert.id}', 'front')"
                />
              </div>
              <!-- BACK SIDE (Only for 2-sided certs) -->
              ${cert.isDoubleSided ? `
                <div class="flip-face flip-back">
                  <img
                    src="${cert.backImg}"
                    alt="${title} - Back"
                    onerror="window.handleCertImgFallback && window.handleCertImgFallback(this, '${cert.id}', 'back')"
                  />
                </div>
              ` : ""}
            </div>
          </div>

          <!-- Card Content & Explanation -->
          <div class="p-4 d-flex flex-column flex-grow-1">
            <div>
              <span class="cert-cat-tag">${catLabel}</span>
              <h3 class="h6 fw-bold mb-1" style="color:#030232;line-height:1.45;">${title}</h3>
              <div class="small fw-semibold mb-1" style="color:#0D097D;">${issuer}</div>
              <div class="text-muted mb-3" style="font-size:0.76rem;">
                <i class="bi bi-patch-check-fill me-1" style="color:#110C99;"></i>${cert.meta}
              </div>
              <p class="small text-secondary mb-3" style="line-height:1.65;">${desc}</p>
            </div>

            <!-- Action Buttons -->
            <div class="mt-auto pt-2 border-top d-flex gap-2">
              ${cert.isDoubleSided ? `
                <button type="button" class="btn btn-flip-book flex-grow-1" onclick="toggleCardFlip('${cert.id}')">
                  <i class="bi bi-arrow-repeat me-1"></i> ${i18n[currentLang].btn_flip}
                </button>
              ` : ""}
              <button type="button" class="btn btn-inspect-cert ${cert.isDoubleSided ? '' : 'w-100'}" onclick="openCertModal('${cert.id}')">
                <i class="bi bi-arrows-fullscreen me-1"></i> ${i18n[currentLang].btn_inspect}
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }).join("");
}

window.toggleCardFlip = function (certId) {
  flippedCardsState[certId] = !flippedCardsState[certId];
  const bookEl = document.getElementById(`book-${certId}`);
  const pillEl = document.getElementById(`pill-${certId}`);
  if (bookEl && pillEl) {
    bookEl.classList.toggle("is-flipped", flippedCardsState[certId]);
    const label = flippedCardsState[certId] ? i18n[currentLang].side_back : i18n[currentLang].side_front;
    pillEl.innerHTML = `<i class="bi bi-book-half me-1"></i> ${label}`;
  }
};

// =========================================================================
// 6. FULLSCREEN MODAL BOOK INSPECTION
// =========================================================================
let modalCertObj = null;
let modalIsFlipped = false;
const modalEl = document.getElementById("certInspectModal");
const certModalInstance = modalEl ? new bootstrap.Modal(modalEl) : null;

window.openCertModal = function (certId) {
  modalCertObj = certificatesData.find(c => c.id === certId);
  if (!modalCertObj || !certModalInstance) return;

  modalIsFlipped = !!flippedCardsState[certId];
  const title = modalCertObj.title[currentLang];

  document.getElementById("modalCertCategory").textContent = modalCertObj.catLabel[currentLang];
  document.getElementById("certInspectModalLabel").textContent = title;
  document.getElementById("modalCertIssuer").textContent = " " + modalCertObj.issuer[currentLang];
  document.getElementById("modalCertMeta").textContent = " " + modalCertObj.meta;
  document.getElementById("modalCertDesc").textContent = modalCertObj.description[currentLang];

  const frontImg = document.getElementById("modalFrontImg");
  const backImg = document.getElementById("modalBackImg");
  const modalBookInner = document.getElementById("modalBookInner");
  const flipControls = document.getElementById("modalFlipControls");

  frontImg.src = modalCertObj.frontImg;
  frontImg.onerror = function () {
    this.onerror = null;
    this.src = createCertFallbackSVG(title, i18n[currentLang].side_front, false);
  };

  if (modalCertObj.isDoubleSided) {
    flipControls.classList.remove("d-none");
    flipControls.classList.add("d-flex");
    backImg.src = modalCertObj.backImg;
    backImg.onerror = function () {
      this.onerror = null;
      this.src = createCertFallbackSVG(title, i18n[currentLang].side_back, true);
    };
  } else {
    flipControls.classList.add("d-none");
    flipControls.classList.remove("d-flex");
    modalIsFlipped = false;
  }

  modalBookInner.classList.toggle("is-flipped", modalIsFlipped);
  updateModalSideLabel();
  certModalInstance.show();
};

function updateModalSideLabel() {
  const statusEl = document.getElementById("modalSideStatus");
  if (!statusEl) return;
  statusEl.textContent = modalIsFlipped
    ? `2 / 2 • ${i18n[currentLang].side_back}`
    : `1 / 2 • ${i18n[currentLang].side_front}`;
}

const modalFlipBtn = document.getElementById("modalFlipBtn");
if (modalFlipBtn) {
  modalFlipBtn.addEventListener("click", function () {
    if (!modalCertObj || !modalCertObj.isDoubleSided) return;
    modalIsFlipped = !modalIsFlipped;
    document.getElementById("modalBookInner").classList.toggle("is-flipped", modalIsFlipped);
    updateModalSideLabel();
  });
}

// =========================================================================
// 7. BILINGUAL SWITCHER (ID / EN)
// =========================================================================
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  // Update toggle pill active UI
  document.querySelectorAll(".lang-option").forEach(opt => {
    opt.classList.toggle("active", opt.dataset.lang === lang);
  });

  // Translate all static elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (i18n[lang] && i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });

  // Sync navbar hover tooltips with active language
  document.querySelectorAll("#mainNavbar .nav-link").forEach(link => {
    const labelEl = link.querySelector("[data-i18n]");
    if (labelEl) {
      link.setAttribute("data-tooltip", labelEl.textContent.trim());
    }
  });

  // Sync active section pill text in new language
  updateActiveNavSection();

  // Re-render dynamic certificates in active language
  renderCertificates();
}

const langToggleBtn = document.getElementById("langToggle");
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", function () {
    const nextLang = currentLang === "id" ? "en" : "id";
    applyLanguage(nextLang);
    showToast(nextLang === "id" ? "Bahasa diubah ke Bahasa Indonesia" : "Language switched to English");
  });
}

// =========================================================================
// 8. FILTER TABS FOR CERTIFICATES & DOCUMENTATION
// =========================================================================
document.querySelectorAll("#certFilterTabs .doc-filter-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    document.querySelectorAll("#certFilterTabs .doc-filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    activeCertFilter = this.dataset.certFilter;
    renderCertificates();
  });
});

document.querySelectorAll("#docFilters .doc-filter-btn").forEach(btn => {
  btn.addEventListener("click", function () {
    document.querySelectorAll("#docFilters .doc-filter-btn").forEach(b => b.classList.remove("active"));
    this.classList.add("active");
    const filter = this.dataset.docFilter;
    document.querySelectorAll("#docGrid .doc-item").forEach(item => {
      if (filter === "all" || item.dataset.docCat === filter) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// =========================================================================
// 9. TOAST NOTIFICATION & COPY EMAIL
// =========================================================================
function showToast(message) {
  const toast = document.getElementById("customToast");
  const toastText = document.getElementById("customToastText");
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.style.display = "flex";
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 3200);
}

const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", function () {
    const emailText = document.getElementById("emailDisplayText").textContent.trim();
    const tempInput = document.createElement("textarea");
    tempInput.value = emailText;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand("copy");
      showToast(currentLang === "id" ? `Email disalin: ${emailText}` : `Email copied: ${emailText}`);
    } catch (err) {
      showToast(emailText);
    }
    document.body.removeChild(tempInput);
  });
}

// Auto-collapse mobile navbar after clicking link
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const navCollapse = document.getElementById("navbarNavContent");
    if (navCollapse && navCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    }
  });
});

// =========================================================================
// 10. REAL-TIME NAVBAR ACTIVE SECTION TRACKER (SCROLLSPY)
// =========================================================================
const sectionMetaMap = [
  { id: "beranda", num: "01", i18nKey: "nav_01" },
  { id: "about", num: "02", i18nKey: "nav_02" },
  { id: "journey", num: "03", i18nKey: "nav_03" },
  { id: "selection", num: "04", i18nKey: "nav_04" },
  { id: "achievement", num: "05", i18nKey: "nav_05" },
  { id: "career", num: "06", i18nKey: "nav_06" },
  { id: "documentation", num: "07", i18nKey: "nav_07" },
  { id: "certificates", num: "08", i18nKey: "nav_08" },
  { id: "contact", num: "09", i18nKey: "nav_09" }
];

function updateActiveNavSection() {
  const navbar = document.getElementById("mainNavbar");
  const navHeight = navbar ? navbar.offsetHeight : 72;
  const scrollPos = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  // Update thin gold reading progress bar
  const progressBar = document.getElementById("navScrollProgress");
  if (progressBar && docHeight > 0) {
    const pct = Math.min(100, Math.max(0, (scrollPos / docHeight) * 100));
    progressBar.style.width = pct + "%";
  }

  // Determine which section is currently in view
  const triggerPoint = scrollPos + navHeight + window.innerHeight * 0.25;
  let currentSection = sectionMetaMap[0];

  if (window.innerHeight + scrollPos >= document.documentElement.scrollHeight - 40) {
    currentSection = sectionMetaMap[sectionMetaMap.length - 1];
  } else {
    for (let i = 0; i < sectionMetaMap.length; i++) {
      const secEl = document.getElementById(sectionMetaMap[i].id);
      if (secEl && secEl.offsetTop <= triggerPoint) {
        currentSection = sectionMetaMap[i];
      }
    }
  }

  // Highlight matching nav-link (expands Name on Desktop, keeps others as numbers)
  document.querySelectorAll("#mainNavbar .nav-link").forEach(link => {
    const href = link.getAttribute("href");
    const isMatch = href === "#" + currentSection.id;
    link.classList.toggle("active", isMatch);
    if (isMatch) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // Update live section badge pill on mobile/tablet
  const activeTextEl = document.getElementById("activeSectionText");
  if (activeTextEl && i18n[currentLang]) {
    const label = i18n[currentLang][currentSection.i18nKey] || "";
    activeTextEl.textContent = `${currentSection.num} • ${label}`;
  }
}

let scrollTicking = false;
window.addEventListener("scroll", function () {
  if (!scrollTicking) {
    window.requestAnimationFrame(function () {
      updateActiveNavSection();
      scrollTicking = false;
    });
    scrollTicking = true;
  }
}, { passive: true });

window.addEventListener("resize", updateActiveNavSection, { passive: true });

// =========================================================================
// 11. GSAP 3 + SCROLLTRIGGER BIDIRECTIONAL REPEATING ANIMATIONS (PgUp / PgDn)
// =========================================================================
window.addEventListener("load", function () {
  renderCertificates();
  updateActiveNavSection();

  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Hero entrance repeating when scrolling back up (PgUp) or down (PgDn)
    gsap.fromTo(".hero-anim",
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#beranda",
          start: "top 90%",
          end: "bottom 15%",
          once: false,
          toggleActions: "play reverse play reverse"
        }
      }
    );

    // Upward Education Arrow gentle floating pulse
    gsap.to("#eduUpArrow", {
      y: -7,
      duration: 1.1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // Bidirectional repeating reveal for all sections (plays on PgDn, reverses & replays on PgUp)
    gsap.utils.toArray(".reveal-section").forEach(section => {
      gsap.fromTo(section,
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 86%",
            end: "bottom 12%",
            once: false,
            toggleActions: "play reverse play reverse"
          }
        }
      );
    });

    // Bidirectional repeating animation for individual cards & timeline items
    gsap.utils.toArray(".journey-step-card, .doc-slot-card, .contact-card").forEach((card, idx) => {
      gsap.fromTo(card,
        { y: 28, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          delay: (idx % 4) * 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            end: "bottom 10%",
            once: false,
            toggleActions: "play reverse play reverse"
          }
        }
      );
    });
  }

  // Smooth keyboard PageUp (PgUp) and PageDown (PgDn) navigation
  window.addEventListener("keydown", function (e) {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "PageDown" || e.key === "PageUp") {
      e.preventDefault();
      const direction = e.key === "PageDown" ? 1 : -1;
      const step = window.innerHeight * 0.85;
      window.scrollBy({
        top: direction * step,
        behavior: "smooth"
      });
    }
  });
});

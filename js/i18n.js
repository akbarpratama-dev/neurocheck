/* ============================================================================
   i18n — English is the source language (keys). Indonesian translations live in
   the ID map below. T("english") returns the Indonesian string when the active
   language is 'id' (and a translation exists), otherwise the English original.
   Default language is Indonesian. Academic "Source:" citations and the internal
   PDF export text are intentionally left in English for now.
   ========================================================================== */
window.I18N = {
  lang: localStorage.getItem("adhd_lang") || "id",
  listeners: [],
  setLang(l) {
    if (l !== "id" && l !== "en") return;
    this.lang = l;
    try { localStorage.setItem("adhd_lang", l); } catch (e) {}
    this.listeners.forEach((f) => { try { f(l); } catch (e) {} });
  },
  onChange(fn) { this.listeners.push(fn); }
};

const ID = {
  /* ---------------- scales ---------------- */
  "Never": "Tidak pernah",
  "Rarely": "Jarang",
  "Sometimes": "Kadang-kadang",
  "Often": "Sering",
  "Very Often": "Sangat sering",
  "Occasionally": "Sesekali",
  "No problem": "Tidak ada masalah",
  "Slight problem": "Sedikit masalah",
  "Moderate problem": "Masalah sedang",
  "Significant problem": "Masalah signifikan",

  /* ---------------- shell / nav ---------------- */
  "Assessment": "Asesmen",
  "History": "Riwayat",
  "Profile": "Profil",
  "Settings": "Setelan",
  "Sign out": "Keluar",
  "Language": "Bahasa",
  "Structured screening aid.": "Alat bantu skrining terstruktur.",
  "Create an account to save and track your results.": "Buat akun untuk menyimpan dan melacak hasil Anda.",
  "Sign in to continue.": "Masuk untuk melanjutkan.",
  "This tool is <strong>not a diagnosis</strong>. Results are screening indications only and should be discussed with a qualified health professional.":
    "Alat ini <strong>bukan diagnosis</strong>. Hasil hanya indikasi skrining dan sebaiknya dibahas dengan tenaga kesehatan yang berkualifikasi.",
  "Email": "Email",
  "Password": "Kata sandi",
  "min. 6 characters": "minimal 6 karakter",
  "Sign up": "Daftar",
  "Sign in": "Masuk",
  "Processing...": "Memproses...",
  "Account created. Check your email for the confirmation link, then sign in.":
    "Akun dibuat. Cek email Anda untuk tautan konfirmasi, lalu masuk.",
  "Something went wrong": "Terjadi kesalahan",
  "Already have an account?": "Sudah punya akun?",
  "Don't have an account?": "Belum punya akun?",

  "✓ Saved to your history": "✓ Tersimpan ke riwayat Anda",
  "New Assessment": "Asesmen Baru",
  "Save to my history": "Simpan ke riwayat saya",
  "Saving...": "Menyimpan...",
  "Failed to save: ": "Gagal menyimpan: ",

  "Data storage consent": "Persetujuan penyimpanan data",
  "You are about to save your answers and screening result to your account on the server (Supabase). This data is private and only accessible by your account.":
    "Anda akan menyimpan jawaban dan hasil skrining ke akun Anda di server (Supabase). Data ini bersifat pribadi dan hanya bisa diakses oleh akun Anda.",
  "This result is a <strong>screening indication, not a diagnosis</strong>.": "Hasil ini adalah <strong>indikasi skrining, bukan diagnosis</strong>.",
  "A diagnosis requires a clinical interview by a qualified health professional.": "Diagnosis memerlukan wawancara klinis oleh tenaga kesehatan yang berkualifikasi.",
  "You can delete this data at any time from the History page.": "Anda dapat menghapus data ini kapan saja dari halaman Riwayat.",
  "I understand and agree to save this data.": "Saya mengerti dan setuju menyimpan data ini.",
  "Cancel": "Batal",
  "Agree & save": "Setuju & simpan",

  "Score progression": "Perkembangan skor",
  "Number of endorsed inattention & hyperactivity-impulsivity symptoms over time.": "Jumlah gejala inatensi & hiperaktif-impulsif yang di-endorse dari waktu ke waktu.",
  "Assessment History": "Riwayat Asesmen",
  "Loading...": "Memuat...",
  "Failed to load history: ": "Gagal memuat riwayat: ",
  "No saved assessments yet. Complete an assessment then press \"Save to my history\".":
    "Belum ada asesmen tersimpan. Selesaikan sebuah asesmen lalu tekan \"Simpan ke riwayat saya\".",
  "Start assessment": "Mulai asesmen",
  "Screening positive": "Skrining positif",
  "Screening negative": "Skrining negatif",
  "Inattention": "Inatensi",
  "Hyperactivity-Impulsivity": "Hiperaktif-Impulsif",
  "Download PDF": "Unduh PDF",
  "Delete": "Hapus",
  "Delete this assessment from your history? This cannot be undone.": "Hapus asesmen ini dari riwayat? Tindakan ini tidak bisa dibatalkan.",
  "Failed to delete: ": "Gagal menghapus: ",
  "Failed to generate PDF: ": "Gagal membuat PDF: ",

  "This data helps personalize results and is only visible to you.": "Data ini membantu mempersonalisasi hasil dan hanya terlihat oleh Anda.",
  "Name": "Nama",
  "Name or initials": "Nama atau inisial",
  "Date of birth": "Tanggal lahir",
  "Sex / gender identity": "Jenis kelamin / identitas gender",
  "— choose —": "— pilih —",
  "Personal notes": "Catatan pribadi",
  "Notes for yourself or your health professional": "Catatan untuk diri sendiri atau tenaga kesehatan Anda",
  "Save profile": "Simpan profil",
  "Saved ✓": "Tersimpan ✓",

  "Display Settings": "Setelan Tampilan",
  "Choose a color theme. Changes apply instantly and are saved to your account.": "Pilih warna tema. Perubahan langsung diterapkan dan disimpan ke akun Anda.",
  "Custom primary color": "Warna utama kustom",
  "Theme saved ✓": "Tema tersimpan ✓",
  "Failed to save theme: ": "Gagal menyimpan tema: ",
  "Restore default": "Kembalikan default",

  /* ---------------- engine: render()/nav/topbar ---------------- */
  "ADHD Structured Assessment Aid": "Alat Bantu Asesmen ADHD Terstruktur",
  "Adult track": "Jalur Dewasa",
  "Child/Adolescent track": "Jalur Anak/Remaja",
  "change": "ubah",
  "Step": "Langkah",
  "of": "dari",
  "This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment.":
    "Alat ini adalah bantuan terstruktur untuk klinisi dan tidak mendiagnosis ADHD atau meresepkan pengobatan.",
  "Full disclaimers & clinician notes": "Disclaimer lengkap & catatan klinis",
  "Back": "Kembali",
  "Start New Assessment": "Mulai Asesmen Baru",
  "Continue to Guidance": "Lanjut ke Panduan",
  "Continue": "Lanjut",
  "Yes": "Ya",
  "No": "Tidak",
  "Unsure": "Tidak yakin",

  /* ---------------- gate ---------------- */
  "Step 0 — Respondent Information": "Langkah 0 — Informasi Responden",
  "Required": "Wajib",
  "No symptom items are shown until this step is complete. Age and gender/identity determine which validated instrument track is used and adjust interpretation of the results.":
    "Tidak ada butir gejala yang ditampilkan sampai langkah ini selesai. Usia dan jenis kelamin/identitas menentukan jalur instrumen tervalidasi yang dipakai serta menyesuaikan interpretasi hasil.",
  "Respondent identifier (initials or ID, optional — used only for the exported PDF filename)":
    "Pengenal responden (inisial atau ID, opsional — hanya dipakai untuk nama berkas PDF yang diekspor)",
  "e.g. J.D. or Case #142": "mis. B.S. atau Kasus #142",
  "Age (years)": "Usia (tahun)",
  "e.g. 34": "mis. 34",
  "Male": "Laki-laki",
  "Female": "Perempuan",
  "Non-binary": "Non-biner",
  "Other": "Lainnya",
  "Prefer not to say": "Memilih tidak menjawab",
  "Parent declines to specify": "Orang tua tidak menyebutkan",
  "Sex assigned at birth / gender identity": "Jenis kelamin saat lahir / identitas gender",
  "Informant type": "Jenis informan",
  "Parent/Caregiver (required)": "Orang tua/Pengasuh (wajib)",
  "Teacher (recommended, in addition to parent)": "Guru (disarankan, selain orang tua)",
  "Parent/caregiver form is required to proceed. You can add the teacher form now or note it as recommended follow-up.":
    "Formulir orang tua/pengasuh wajib diisi untuk melanjutkan. Anda bisa menambahkan formulir guru sekarang atau mencatatnya sebagai tindak lanjut yang disarankan.",
  "Age 16 is a transitional age — no single validated instrument set is assigned in this build. Please select which track to use manually; this choice should reflect clinical judgment about developmental stage.":
    "Usia 16 adalah usia transisi — tidak ada satu set instrumen tervalidasi yang otomatis dipilih. Silakan pilih jalur secara manual; pilihan ini sebaiknya mencerminkan pertimbangan klinis tentang tahap perkembangan.",
  "Use Adult track (ASRS-aligned)": "Gunakan Jalur Dewasa (selaras ASRS)",
  "Use Child/Adolescent track (Vanderbilt-aligned)": "Gunakan Jalur Anak/Remaja (selaras Vanderbilt)",
  "This tool is not validated for children under age 6. Preschool-specific protocols are out of scope for this build.":
    "Alat ini tidak tervalidasi untuk anak di bawah usia 6 tahun. Protokol khusus prasekolah di luar cakupan versi ini.",
  "Enter a valid age of 6 or older to continue. This tool is not validated below age 6.":
    "Masukkan usia yang valid, 6 tahun atau lebih, untuk melanjutkan. Alat ini tidak tervalidasi di bawah usia 6.",
  "Select a sex assigned at birth / gender identity option to continue.":
    "Pilih opsi jenis kelamin saat lahir / identitas gender untuk melanjutkan.",
  "Age 16 is transitional — select a track manually to continue.":
    "Usia 16 bersifat transisi — pilih jalur secara manual untuk melanjutkan.",
  "Select at least the Parent/Caregiver informant to continue.":
    "Pilih setidaknya informan Orang tua/Pengasuh untuk melanjutkan.",

  /* ---------------- step titles & group labels ---------------- */
  "Before you begin": "Sebelum Anda mulai",
  "Core Symptom Inventory": "Inventaris Gejala Inti",
  "Core Symptom Inventory — Parent/Caregiver Form": "Inventaris Gejala Inti — Formulir Orang tua/Pengasuh",
  "Core Symptom Inventory — Teacher Form": "Inventaris Gejala Inti — Formulir Guru",
  "Onset & Pervasiveness": "Sejak Kapan & Di Mana Saja Muncul",
  "Functional Impairment (WFIRS-S adapted)": "Gangguan Fungsi (WFIRS-S diadaptasi)",
  "Functional Impairment (WFIRS-P adapted)": "Gangguan Fungsi (WFIRS-P diadaptasi)",
  "Emotional Self-Regulation": "Regulasi Emosi Diri",
  "Rejection Sensitivity Pattern": "Pola Reaksi terhadap Penolakan",
  "Rejection Sensitivity Pattern (older children/early adolescents)": "Pola Reaksi terhadap Penolakan (anak lebih besar/remaja awal)",
  "Masking & Camouflaging Pattern": "Pola Masking & Kamuflase",
  "Sleep & Circadian Screen": "Skrining Tidur & Sirkadian",
  "Reproductive-Stage Context": "Konteks Tahap Reproduksi",
  "Autism Co-Occurrence Screen": "Skrining Ko-okurensi Autisme",
  "Cognitive Disengagement Screen": "Skrining Disengagement Kognitif",
  "Differential & Comorbidity Screen": "Skrining Diferensial & Komorbiditas",
  "Multi-Informant Reconciliation": "Rekonsiliasi Multi-Informan",
  "Assessment Brief": "Ringkasan Asesmen",
  "Treatment & Therapy Guidance": "Panduan Pengobatan & Terapi",
  "Inattention": "Inatensi",
  "Hyperactivity / Impulsivity": "Hiperaktivitas / Impulsivitas",
  "Emotional Lability": "Labilitas Emosi",
  "Masking / Camouflaging (descriptive only)": "Masking / Kamuflase (deskriptif saja)",
  "Sleep / Circadian": "Tidur / Sirkadian",
  "Cognitive Disengagement (descriptive only)": "Disengagement Kognitif (deskriptif saja)",
  "Anxiety": "Kecemasan",
  "Depression": "Depresi",
  "Substance Use": "Penggunaan Zat",
  "Oppositional / Conduct": "Oposisi / Perilaku",

  /* ---------------- likert extra items ---------------- */
  "Additional item": "Butir tambahan",
  "Restless Legs: does resting (especially in the evening) trigger an uncomfortable urge to move the legs that's relieved by movement?":
    "Kaki Gelisah (Restless Legs): apakah beristirahat (terutama di malam hari) memicu dorongan tidak nyaman untuk menggerakkan kaki yang mereda dengan bergerak?",
  "Safety Check": "Pemeriksaan Keselamatan",
  "Always Reviewed First": "Selalu Ditinjau Lebih Dulu",
  "In the past two weeks, have you had thoughts that you would be better off dead, or of hurting yourself in some way?":
    "Dalam dua minggu terakhir, apakah Anda memiliki pikiran bahwa lebih baik Anda mati, atau untuk menyakiti diri sendiri dengan cara tertentu?",
  "Has your child talked about wanting to hurt themselves, or not wanting to be alive?":
    "Apakah anak Anda pernah berbicara tentang ingin menyakiti diri sendiri, atau tidak ingin hidup?",
  "Learning Concerns": "Kekhawatiran Belajar",
  "Is reading, writing, or math notably below grade level despite adequate effort and instruction, or has a teacher raised academic concerns?":
    "Apakah kemampuan membaca, menulis, atau matematika jelas di bawah tingkat kelas meski sudah cukup usaha dan pengajaran, atau apakah guru menyampaikan kekhawatiran akademik?",

  /* ---------------- onset ---------------- */
  "Were several of these difficulties noticeable before age 12?": "Apakah beberapa kesulitan ini sudah tampak sebelum usia 12 tahun?",
  "In which settings are these difficulties noticeable? (select all that apply)": "Di lingkungan mana kesulitan ini tampak? (pilih semua yang sesuai)",
  "DSM-5-TR requires clear evidence of symptoms in two or more settings.": "DSM-5-TR mensyaratkan bukti gejala yang jelas di dua lingkungan atau lebih.",
  "Work": "Pekerjaan",
  "Home / relationships": "Rumah / hubungan",
  "Social settings": "Situasi sosial",
  "Managing finances or admin tasks": "Mengelola keuangan atau tugas administratif",
  "Driving": "Mengemudi",
  "Home": "Rumah",
  "School": "Sekolah",
  "Other adult-supervised activities": "Kegiatan lain yang diawasi orang dewasa",
  "Peer / social settings": "Lingkungan teman sebaya / sosial",
  "Extended family": "Keluarga besar",

  /* ---------------- impairment ---------------- */
  "Rate how much of a problem each area has been.": "Nilai seberapa besar masalah pada tiap area berikut.",
  "Work": "Pekerjaan",
  "Education / Training": "Pendidikan / Pelatihan",
  "Life Skills": "Keterampilan Hidup",
  "Self-Concept": "Konsep Diri",
  "Social": "Sosial",
  "Family": "Keluarga",
  "Risk": "Risiko",
  "Risky Activities": "Aktivitas Berisiko",

  /* ---------------- RSD ---------------- */
  "Rejection Sensitive Dysphoria (RSD) has no DSM-5 diagnosis or validated cutoff score. These questions capture a clinical <em>pattern</em> only — reported descriptively, never scored numerically.":
    "Rejection Sensitive Dysphoria (RSD) tidak memiliki diagnosis DSM-5 atau nilai ambang tervalidasi. Pertanyaan ini hanya menangkap <em>pola</em> klinis — dilaporkan secara deskriptif, tidak pernah diberi skor numerik.",
  "What tends to trigger an intense reaction to perceived rejection or criticism? (brief description, optional)":
    "Apa yang cenderung memicu reaksi kuat terhadap penolakan atau kritik yang dirasakan? (deskripsi singkat, opsional)",
  "e.g. any correction at work, being left out of plans": "mis. koreksi apa pun di tempat kerja, tidak diajak dalam rencana",
  "How intense is the reaction, typically?": "Seberapa kuat reaksinya, biasanya?",
  "How quickly does the reaction come on and pass?": "Seberapa cepat reaksi itu muncul dan mereda?",
  "Select...": "Pilih...",
  "Fast onset, fast recovery (minutes)": "Muncul cepat, pulih cepat (menit)",
  "Fast onset, slow recovery (hours to a day)": "Muncul cepat, pulih lambat (jam hingga sehari)",
  "Gradual onset, slow recovery (a day or more)": "Muncul bertahap, pulih lambat (sehari atau lebih)",
  "Variable / doesn't follow a clear pattern": "Bervariasi / tidak mengikuti pola yang jelas",
  "Does this pattern show up across more than one setting (e.g., both work and home)?":
    "Apakah pola ini muncul di lebih dari satu lingkungan (mis. baik di tempat kerja maupun di rumah)?",

  /* ---------------- reproductive ---------------- */
  "Offered because ADHD symptom severity and treatment response can fluctuate with hormonal stage. This is intake context, not a scoring input.":
    "Ditanyakan karena keparahan gejala ADHD dan respons pengobatan dapat berfluktuasi mengikuti tahap hormonal. Ini konteks anamnesis, bukan input penilaian.",
  "Reproductive stage": "Tahap reproduksi",
  "Select / prefer not to say": "Pilih / memilih tidak menjawab",
  "Pre-menopausal, regular cycle": "Pramenopause, siklus teratur",
  "Pre-menopausal, irregular cycle": "Pramenopause, siklus tidak teratur",
  "Perimenopausal": "Perimenopause",
  "Postmenopausal": "Pascamenopause",
  "Pregnant or postpartum": "Hamil atau pascapersalinan",
  "Uses hormonal contraception affecting cycle": "Menggunakan kontrasepsi hormonal yang memengaruhi siklus",
  "Not applicable": "Tidak berlaku",
  "Have you noticed ADHD-related symptoms changing with your cycle or hormonal stage?":
    "Apakah Anda memperhatikan gejala terkait ADHD berubah mengikuti siklus atau tahap hormonal Anda?",

  /* ---------------- autism ---------------- */
  "A brief trait flag only — not a diagnostic module. ADHD-autism co-occurrence is common (~30-50% in pediatric samples; ~45% of adults with ADHD show clinically significant autistic traits) and the two conditions often mask each other.":
    "Hanya penanda sifat singkat — bukan modul diagnostik. Ko-okurensi ADHD-autisme umum terjadi (~30-50% pada sampel anak; ~45% orang dewasa dengan ADHD menunjukkan sifat autistik yang signifikan secara klinis) dan kedua kondisi sering saling menutupi.",

  /* ---------------- reconcile ---------------- */
  "Comparing parent and teacher responses on the core 18 symptom items. A discrepancy does not rule out ADHD but should be flagged for clinical discussion — home and school environments differ.":
    "Membandingkan respons orang tua dan guru pada 18 butir gejala inti. Perbedaan tidak menyingkirkan ADHD tetapi perlu ditandai untuk diskusi klinis — lingkungan rumah dan sekolah berbeda.",
  "Item": "Butir",
  "Parent": "Orang tua",
  "Teacher": "Guru",
  "Difference": "Selisih",

  /* ---------------- brief: headline & framing ---------------- */
  "Below threshold": "Di bawah ambang",
  "Combined": "Kombinasi",
  "Predominantly Inattentive": "Dominan Inatentif",
  "Predominantly Hyperactive-Impulsive": "Dominan Hiperaktif-Impulsif",
  "Mild": "Ringan",
  "Moderate": "Sedang",
  "Severe": "Berat",
  "Screening result: Likely ADHD": "Hasil skrining: Kemungkinan ADHD",
  "Screening result: Low likelihood of ADHD": "Hasil skrining: Kemungkinan ADHD rendah",
  "presentation": "presentasi",
  "This is a screening indication, not a diagnosis. Confirm with clinical interview": "Ini indikasi skrining, bukan diagnosis. Konfirmasikan dengan wawancara klinis",
  " and multi-informant history": " dan riwayat multi-informan",

  /* ---------------- guidance ---------------- */
  "Categories of evidence-based options for clinician consideration only — never a prescription. No specific drug names, dosing, or titration schedules are provided; those decisions belong exclusively to the treating clinician.":
    "Kategori pilihan berbasis bukti hanya untuk pertimbangan klinisi — bukan resep. Tidak ada nama obat spesifik, dosis, atau jadwal titrasi; keputusan itu sepenuhnya milik klinisi yang menangani.",
  "Categories of evidence-based options for clinician (and family) consideration only — never a prescription. No specific drug names, dosing, or titration schedules are provided; those decisions belong exclusively to the treating clinician and family.":
    "Kategori pilihan berbasis bukti hanya untuk pertimbangan klinisi (dan keluarga) — bukan resep. Tidak ada nama obat spesifik, dosis, atau jadwal titrasi; keputusan itu sepenuhnya milik klinisi yang menangani dan keluarga.",
  "Screen is not positive for ADHD on this instrument. If clinical suspicion remains despite this result (e.g., strong collateral history, female inattentive-presentation pattern, or masking), consider a full diagnostic interview rather than ruling out ADHD from this screen alone.":
    "Skrining tidak positif untuk ADHD pada instrumen ini. Jika kecurigaan klinis tetap ada meski hasil ini (mis. riwayat kolateral yang kuat, pola presentasi inatentif pada perempuan, atau masking), pertimbangkan wawancara diagnostik lengkap alih-alih menyingkirkan ADHD hanya dari skrining ini.",
  "Finding": "Temuan",
  "Suggested options for consideration": "Pilihan yang disarankan untuk dipertimbangkan",
  "Any item indicating suicidal ideation, self-harm, abuse, or safety risk is routed to an immediate clinician-alert flag, prioritized above and separate from this guidance.":
    "Setiap butir yang menunjukkan pikiran bunuh diri, menyakiti diri, kekerasan, atau risiko keselamatan diarahkan ke penanda peringatan klinisi segera, diprioritaskan di atas dan terpisah dari panduan ini.",
  "Track B note: applicable minors'-data consent requirements (e.g., parental consent, FERPA/HIPAA in the US or local equivalents) should be verified for your setting before deployment; no specific compliance is asserted by this tool.":
    "Catatan Jalur B: persyaratan persetujuan data anak di bawah umur yang berlaku (mis. persetujuan orang tua, FERPA/HIPAA di AS atau padanan lokal) harus diverifikasi untuk konteks Anda sebelum digunakan; alat ini tidak menyatakan kepatuhan tertentu.",
  "Export": "Ekspor",
  "Download a PDF combining the assessment brief and this guidance, formatted for a clinical chart or EHR note.":
    "Unduh PDF yang menggabungkan ringkasan asesmen dan panduan ini, diformat untuk rekam medis atau catatan EHR.",
  "Clinician review needed before deployment:": "Tinjauan klinisi diperlukan sebelum digunakan:",
  "item wording throughout this build is paraphrased/adapted from ASRS v1.1 and DSM-5-TR / Vanderbilt-aligned criteria for demonstration purposes. A licensed clinician should substitute official, verbatim scale wording, verify the severity/threshold heuristics against current guidance, and review all scoring logic before this tool is used with real respondents.":
    "kalimat butir di seluruh versi ini diparafrasa/diadaptasi dari ASRS v1.1 dan kriteria selaras DSM-5-TR / Vanderbilt untuk keperluan demonstrasi. Klinisi berlisensi sebaiknya mengganti dengan redaksi skala resmi dan verbatim, memverifikasi heuristik keparahan/ambang terhadap panduan terkini, dan meninjau seluruh logika penilaian sebelum alat ini dipakai dengan responden sungguhan.",

  /* ---------------- likert misc ---------------- */
  "Being completed by:": "Diisi oleh:",
  "Parent / Caregiver": "Orang tua / Pengasuh",
  "Please answer all items before continuing.": "Harap jawab semua butir sebelum melanjutkan.",
  "Please rate all items before continuing.": "Harap nilai semua butir sebelum melanjutkan.",
  "Please answer the onset question and select at least one setting.": "Harap jawab pertanyaan awitan dan pilih setidaknya satu lingkungan.",
  "Please answer the onset question to continue.": "Harap jawab dulu pertanyaan di atas untuk melanjutkan.",
  "Please select at least one setting.": "Harap pilih setidaknya satu lingkungan.",
  "(optional)": "(opsional)",
  "Start a new assessment? This clears the current responses.": "Mulai asesmen baru? Ini akan menghapus jawaban saat ini.",
  "Generating PDF...": "Membuat PDF...",
  "PDF downloaded.": "PDF terunduh.",
  "PDF generation failed: ": "Gagal membuat PDF: ",
  "Possible school masking pattern:": "Kemungkinan pola masking di sekolah:",
  "parent-reported scores ran notably higher than teacher-reported scores across the core items. This can reflect a genuine cross-setting difference, but it also matches the commonly described pattern of a child \"holding it together\" (masking) in the structured school environment and unmasking once home. Worth asking about directly rather than assuming lower severity at school.":
    "skor yang dilaporkan orang tua jauh lebih tinggi daripada skor guru pada butir-butir inti. Ini bisa mencerminkan perbedaan lintas-lingkungan yang nyata, tetapi juga cocok dengan pola yang umum digambarkan: anak \"bertahan\" (masking) di lingkungan sekolah yang terstruktur lalu melepasnya saat di rumah. Layak ditanyakan langsung alih-alih menganggap keparahan di sekolah lebih rendah.",

  /* ---------------- adult items ---------------- */
  "How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?":
    "Seberapa sering Anda kesulitan menuntaskan detail akhir sebuah proyek, setelah bagian yang menantang selesai?",
  "How often do you have difficulty getting things in order when a task requires organization?":
    "Seberapa sering Anda kesulitan menata sesuatu ketika suatu tugas membutuhkan pengorganisasian?",
  "How often do you have problems remembering appointments or obligations?":
    "Seberapa sering Anda kesulitan mengingat janji temu atau kewajiban?",
  "When a task requires a lot of thought, how often do you avoid or delay getting started?":
    "Ketika sebuah tugas membutuhkan banyak pemikiran, seberapa sering Anda menghindari atau menunda untuk memulai?",
  "How often do you make careless mistakes when working on a boring or difficult project?":
    "Seberapa sering Anda membuat kesalahan ceroboh saat mengerjakan proyek yang membosankan atau sulit?",
  "How often do you have difficulty keeping your attention when doing boring or repetitive work?":
    "Seberapa sering Anda kesulitan mempertahankan perhatian saat mengerjakan pekerjaan yang membosankan atau berulang?",
  "How often do you have difficulty concentrating on what people say to you, even when they speak to you directly?":
    "Seberapa sering Anda kesulitan berkonsentrasi pada apa yang orang katakan, bahkan saat mereka berbicara langsung kepada Anda?",
  "How often do you misplace things or have difficulty finding things at home or work?":
    "Seberapa sering Anda salah menaruh barang atau kesulitan menemukan barang di rumah atau tempat kerja?",
  "How often are you distracted by activity or noise around you?":
    "Seberapa sering Anda teralihkan oleh aktivitas atau kebisingan di sekitar Anda?",
  "How often do you fidget or squirm with your hands or feet when you have to sit for a long time?":
    "Seberapa sering tangan atau kaki Anda gelisah/tidak bisa diam ketika harus duduk lama?",
  "How often do you feel overly active and compelled to do things, as if driven by a motor?":
    "Seberapa sering Anda merasa terlalu aktif dan terdorong melakukan sesuatu, seperti digerakkan oleh mesin?",
  "How often do you leave your seat in meetings or other situations where you're expected to remain seated?":
    "Seberapa sering Anda meninggalkan tempat duduk dalam rapat atau situasi lain yang mengharuskan Anda tetap duduk?",
  "How often do you feel restless or fidgety?":
    "Seberapa sering Anda merasa gelisah atau tidak bisa diam?",
  "How often do you have difficulty unwinding and relaxing when you have time to yourself?":
    "Seberapa sering Anda kesulitan bersantai dan rileks ketika punya waktu untuk diri sendiri?",
  "How often do you find yourself talking too much in social situations?":
    "Seberapa sering Anda mendapati diri berbicara terlalu banyak dalam situasi sosial?",
  "In conversation, how often do you finish other people's sentences before they can finish them?":
    "Dalam percakapan, seberapa sering Anda menyelesaikan kalimat orang lain sebelum mereka selesai?",
  "How often do you have difficulty waiting your turn in situations that require it?":
    "Seberapa sering Anda kesulitan menunggu giliran dalam situasi yang mengharuskannya?",
  "How often do you interrupt others when they're busy?":
    "Seberapa sering Anda menyela orang lain saat mereka sedang sibuk?",
  "How often do you get frustrated quickly, even over small setbacks?":
    "Seberapa sering Anda cepat frustrasi, bahkan atas kendala kecil?",
  "How often do you have a low tolerance for frustration compared to people around you?":
    "Seberapa sering toleransi Anda terhadap frustrasi rendah dibanding orang di sekitar Anda?",
  "How often do you have temper reactions that feel bigger than the situation calls for?":
    "Seberapa sering reaksi amarah Anda terasa lebih besar daripada yang seharusnya untuk situasi itu?",
  "How often does your mood shift quickly in response to what's happening around you?":
    "Seberapa sering suasana hati Anda berubah cepat menanggapi apa yang terjadi di sekitar Anda?",
  "How often does it take you noticeably longer than others to calm back down after being upset?":
    "Seberapa sering Anda butuh waktu jauh lebih lama daripada orang lain untuk kembali tenang setelah kesal?",
  "How often does mild criticism or teasing feel intensely painful to you?":
    "Seberapa sering kritik ringan atau ejekan terasa sangat menyakitkan bagi Anda?",
  "How often do you have trouble falling asleep at your intended bedtime?":
    "Seberapa sering Anda kesulitan tertidur pada waktu tidur yang Anda inginkan?",
  "How often do you naturally feel most alert and awake much later than a typical schedule allows (a strong 'night owl' pattern)?":
    "Seberapa sering Anda secara alami paling segar dan terjaga jauh lebih larut daripada jadwal biasa (pola 'burung hantu malam' yang kuat)?",
  "How often do you wake up feeling unrefreshed, even after a full night's sleep?":
    "Seberapa sering Anda bangun merasa tidak segar, bahkan setelah tidur semalaman penuh?",
  "How often do you have an uncomfortable urge to move your legs when resting, especially in the evening or at night?":
    "Seberapa sering Anda merasakan dorongan tidak nyaman untuk menggerakkan kaki saat beristirahat, terutama sore atau malam hari?",
  "How often do you catch yourself daydreaming even when you're trying to focus?":
    "Seberapa sering Anda mendapati diri melamun bahkan saat berusaha fokus?",
  "How often do you feel mentally 'foggy' or slow to think clearly?":
    "Seberapa sering Anda merasa pikiran 'berkabut' atau lambat berpikir jernih?",
  "How often do you find yourself staring blankly or feeling 'spacey'?":
    "Seberapa sering Anda mendapati diri menatap kosong atau merasa 'melayang'?",
  "How often are you slow to process information compared to how you'd like to be?":
    "Seberapa sering Anda lambat memproses informasi dibanding yang Anda harapkan?",
  "How often do you lose track of what's happening around you, even in conversation?":
    "Seberapa sering Anda kehilangan jejak apa yang terjadi di sekitar Anda, bahkan dalam percakapan?",
  "How often do people describe you as low-energy or 'in your own world' rather than restless?":
    "Seberapa sering orang menggambarkan Anda sebagai berenergi rendah atau 'di dunia sendiri' alih-alih gelisah?",
  "How often do you consciously suppress fidgeting, restlessness, or impulsive comments in front of others?":
    "Seberapa sering Anda secara sadar menahan gerakan gelisah, kegelisahan, atau komentar impulsif di depan orang lain?",
  "How often do you rehearse or script conversations in advance to avoid seeming disorganized or forgetful?":
    "Seberapa sering Anda melatih atau menyusun percakapan sebelumnya agar tidak terlihat berantakan atau pelupa?",
  "How often do you feel you have to work much harder than people around you just to appear 'on top of things'?":
    "Seberapa sering Anda merasa harus bekerja jauh lebih keras daripada orang di sekitar hanya untuk terlihat 'menguasai keadaan'?",
  "How often do you feel drained or need to 'crash' after a day of holding it together in front of others?":
    "Seberapa sering Anda merasa terkuras atau perlu 'tumbang' setelah seharian menahan diri di depan orang lain?",
  "How often do you feel people wouldn't believe you struggle with attention or organization, because you seem fine on the outside?":
    "Seberapa sering Anda merasa orang tidak akan percaya Anda kesulitan dengan perhatian atau pengorganisasian, karena Anda tampak baik-baik saja dari luar?",
  "How often do you push through difficulties until you're alone before letting them show?":
    "Seberapa sering Anda memaksakan diri melewati kesulitan sampai sendirian baru menunjukkannya?",
  "How often do you feel excessive or hard-to-control worry?":
    "Seberapa sering Anda merasa khawatir berlebihan atau sulit dikendalikan?",
  "How often do you notice physical tension (muscle tension, racing heart, restlessness) tied to worry?":
    "Seberapa sering Anda merasakan ketegangan fisik (otot tegang, jantung berdebar, gelisah) yang terkait kekhawatiran?",
  "How often do you avoid situations because of anxiety?":
    "Seberapa sering Anda menghindari situasi karena kecemasan?",
  "How often have you felt down, low, or hopeless?":
    "Seberapa sering Anda merasa sedih, murung, atau putus asa?",
  "How often have you lost interest or pleasure in things you'd normally enjoy?":
    "Seberapa sering Anda kehilangan minat atau kesenangan pada hal-hal yang biasanya Anda nikmati?",
  "How often have you felt low on energy or fatigued, beyond what's explained by sleep or activity?":
    "Seberapa sering Anda merasa berenergi rendah atau lelah, di luar yang bisa dijelaskan oleh tidur atau aktivitas?",
  "How often do you end up using alcohol, cannabis, or other substances more than you intended?":
    "Seberapa sering Anda akhirnya menggunakan alkohol, ganja, atau zat lain lebih dari yang Anda niatkan?",
  "How often has someone close to you expressed concern about your substance use?":
    "Seberapa sering orang dekat Anda menyampaikan kekhawatiran tentang penggunaan zat Anda?",
  "How often do you use a substance specifically to help with sleep, focus, or mood?":
    "Seberapa sering Anda menggunakan suatu zat khusus untuk membantu tidur, fokus, atau suasana hati?",

  /* ---------------- adult autism items ---------------- */
  "Strong preference for routine or sameness, with distress when plans change unexpectedly":
    "Preferensi kuat terhadap rutinitas atau keseragaman, dengan tertekan saat rencana berubah tiba-tiba",
  "Intense, narrowly-focused interests that take up a lot of time or attention":
    "Minat yang intens dan terfokus sempit yang menyita banyak waktu atau perhatian",
  "Difficulty picking up on unwritten social rules or norms":
    "Kesulitan menangkap aturan atau norma sosial yang tak tertulis",
  "Sensory sensitivities (sound, light, texture, smell) that others don't seem to share":
    "Sensitivitas sensorik (suara, cahaya, tekstur, bau) yang tampaknya tidak dialami orang lain",
  "Tendency to interpret language literally, missing sarcasm or implied meaning":
    "Kecenderungan menafsirkan bahasa secara harfiah, melewatkan sarkasme atau makna tersirat",
  "Discomfort with eye contact during conversation":
    "Ketidaknyamanan dengan kontak mata saat percakapan",
  "Strong need to finish tasks or patterns exactly, and distress if interrupted":
    "Kebutuhan kuat menyelesaikan tugas atau pola secara persis, dan tertekan jika diganggu",
  "Feeling drained or needing significant recovery time after socializing":
    "Merasa terkuras atau butuh waktu pemulihan yang cukup setelah bersosialisasi",

  /* ---------------- child items ---------------- */
  "Fails to give close attention to details or makes careless mistakes in schoolwork/tasks":
    "Gagal memperhatikan detail atau membuat kesalahan ceroboh dalam tugas sekolah/tugas",
  "Has difficulty sustaining attention in tasks or play activities":
    "Kesulitan mempertahankan perhatian dalam tugas atau aktivitas bermain",
  "Does not seem to listen when spoken to directly":
    "Tampak tidak mendengarkan saat diajak bicara langsung",
  "Does not follow through on instructions and fails to finish schoolwork or chores":
    "Tidak menindaklanjuti instruksi dan gagal menyelesaikan tugas sekolah atau pekerjaan rumah",
  "Has difficulty organizing tasks and activities":
    "Kesulitan mengorganisasi tugas dan aktivitas",
  "Avoids or dislikes tasks that require sustained mental effort (homework, etc.)":
    "Menghindari atau tidak menyukai tugas yang membutuhkan usaha mental berkelanjutan (PR, dll.)",
  "Loses things necessary for tasks or activities (school supplies, toys, assignments)":
    "Kehilangan barang yang diperlukan untuk tugas atau aktivitas (alat sekolah, mainan, tugas)",
  "Is easily distracted by outside sights or sounds":
    "Mudah teralihkan oleh pemandangan atau suara dari luar",
  "Is forgetful in daily activities":
    "Pelupa dalam aktivitas sehari-hari",
  "Fidgets with hands or feet, or squirms in seat":
    "Gelisah dengan tangan atau kaki, atau menggeliat di kursi",
  "Leaves seat when remaining seated is expected":
    "Meninggalkan tempat duduk saat seharusnya tetap duduk",
  "Runs or climbs excessively in situations where it's inappropriate (or reports feeling restless, for older adolescents)":
    "Berlari atau memanjat berlebihan di situasi yang tidak sesuai (atau melaporkan rasa gelisah, untuk remaja lebih besar)",
  "Has difficulty playing or engaging in leisure activities quietly":
    "Kesulitan bermain atau melakukan aktivitas santai dengan tenang",
  "Is 'on the go,' or acts as if 'driven by a motor'":
    "Selalu 'bergerak', atau bertindak seolah 'digerakkan oleh mesin'",
  "Talks excessively":
    "Berbicara berlebihan",
  "Blurts out answers before a question has been completed":
    "Melontarkan jawaban sebelum pertanyaan selesai",
  "Has difficulty waiting their turn":
    "Kesulitan menunggu giliran",
  "Interrupts or intrudes on others' conversations or games":
    "Menyela atau mengganggu percakapan atau permainan orang lain",
  "Gets frustrated quickly over small things":
    "Cepat frustrasi atas hal-hal kecil",
  "Has intense temper outbursts":
    "Memiliki ledakan amarah yang intens",
  "Mood swings quickly between happy and upset":
    "Suasana hati berubah cepat antara senang dan kesal",
  "Takes a long time to calm down after being upset":
    "Butuh waktu lama untuk tenang setelah kesal",
  "Seems overly hurt by teasing or mild criticism":
    "Tampak terlalu terluka oleh ejekan atau kritik ringan",
  "Reacts strongly (crying, anger, shutting down) to being told 'no'":
    "Bereaksi kuat (menangis, marah, menutup diri) saat dilarang/dikatakan 'tidak'",
  "Resists or struggles at bedtime":
    "Menolak atau kesulitan saat waktu tidur",
  "Takes a long time to fall asleep once in bed":
    "Butuh waktu lama untuk tertidur setelah di tempat tidur",
  "Naturally seems most alert/awake later in the evening, and struggles with early mornings":
    "Secara alami paling segar/terjaga lebih larut malam, dan kesulitan bangun pagi",
  "Has an uncomfortable urge to move their legs at night, or reports 'growing pains' in the evening":
    "Merasakan dorongan tidak nyaman untuk menggerakkan kaki di malam hari, atau melaporkan 'nyeri tumbuh' di malam hari",
  "Daydreams excessively, even during instruction":
    "Melamun berlebihan, bahkan saat pelajaran",
  "Seems to 'zone out' or stare into space":
    "Tampak 'melamun' atau menatap kosong",
  "Is mentally slow to respond, needing extra time to process":
    "Lambat merespons secara mental, butuh waktu tambahan untuk memproses",
  "Seems underactive or low-energy rather than restless":
    "Tampak kurang aktif atau berenergi rendah alih-alih gelisah",
  "Loses their train of thought easily":
    "Mudah kehilangan alur pikiran",
  "Is described by teachers/parents as being 'in a fog'":
    "Digambarkan oleh guru/orang tua sebagai 'berkabut'",
  "Seems to 'hold it together' at school or other structured settings, but has meltdowns, exhaustion, or dysregulation once home or unstructured":
    "Tampak 'bertahan' di sekolah atau lingkungan terstruktur lain, tetapi mengalami ledakan emosi, kelelahan, atau disregulasi begitu di rumah atau tanpa struktur",
  "Puts in noticeably more visible effort than peers to appear organized or attentive":
    "Menunjukkan usaha yang jauh lebih terlihat daripada teman sebaya untuk tampak teratur atau penuh perhatian",
  "Seems to 'run out of steam' or becomes unusually exhausted after a full day at school":
    "Tampak 'kehabisan tenaga' atau menjadi sangat lelah setelah seharian penuh di sekolah",
  "Behaves very differently across settings — e.g., few concerns reported at school but significant struggles seen at home, or vice versa":
    "Berperilaku sangat berbeda di berbagai lingkungan — mis. sedikit keluhan di sekolah tetapi kesulitan besar di rumah, atau sebaliknya",
  "Argues with adults":
    "Berdebat dengan orang dewasa",
  "Deliberately does things to annoy others":
    "Sengaja melakukan hal untuk mengganggu orang lain",
  "Blames others for their own mistakes or misbehavior":
    "Menyalahkan orang lain atas kesalahan atau perilaku buruknya sendiri",
  "Loses temper with adults or peers":
    "Kehilangan kendali amarah terhadap orang dewasa atau teman sebaya",
  "Seems excessively worried or fearful":
    "Tampak khawatir atau takut berlebihan",
  "Shows physical signs of anxiety (stomachaches, tension, restlessness tied to worry)":
    "Menunjukkan tanda fisik kecemasan (sakit perut, ketegangan, gelisah terkait kekhawatiran)",
  "Avoids situations because of worry or fear":
    "Menghindari situasi karena khawatir atau takut",
  "Seems sad, down, or irritable most days":
    "Tampak sedih, murung, atau mudah tersinggung hampir setiap hari",
  "Has lost interest in activities they used to enjoy":
    "Kehilangan minat pada aktivitas yang dulu dinikmati",
  "Seems low on energy or unusually tired":
    "Tampak berenergi rendah atau luar biasa lelah",

  /* ---------------- child autism items ---------------- */
  "Strong need for sameness or routine, with distress when plans change":
    "Kebutuhan kuat akan keseragaman atau rutinitas, dengan tertekan saat rencana berubah",
  "Intense, narrowly-focused interests":
    "Minat yang intens dan terfokus sempit",
  "Difficulty understanding unwritten social rules with peers":
    "Kesulitan memahami aturan sosial tak tertulis dengan teman sebaya",
  "Sensory sensitivities (sound, light, texture, smell)":
    "Sensitivitas sensorik (suara, cahaya, tekstur, bau)",
  "Unusual or limited eye contact":
    "Kontak mata yang tidak biasa atau terbatas",
  "Repetitive movements, sounds, or speech patterns":
    "Gerakan, suara, atau pola bicara yang berulang",
  "Very literal understanding of language or jokes":
    "Pemahaman bahasa atau lelucon yang sangat harfiah",
  "Difficulty with back-and-forth conversation or reciprocal play":
    "Kesulitan dalam percakapan timbal balik atau bermain resiprokal",

  /* ---------------- WFIRS items ---------------- */
  "Underperforms relative to ability at work": "Berkinerja di bawah kemampuannya di tempat kerja",
  "Has difficulty meeting deadlines or completing tasks on time": "Kesulitan memenuhi tenggat atau menyelesaikan tugas tepat waktu",
  "Underperforms relative to ability in school/coursework": "Berkinerja di bawah kemampuannya di sekolah/perkuliahan",
  "Has difficulty completing assignments or studying effectively": "Kesulitan menyelesaikan tugas atau belajar secara efektif",
  "Has difficulty managing money, bills, or household tasks": "Kesulitan mengelola uang, tagihan, atau tugas rumah tangga",
  "Has difficulty keeping a consistent daily routine": "Kesulitan menjaga rutinitas harian yang konsisten",
  "Feels bad about themselves because of these difficulties": "Merasa buruk tentang dirinya karena kesulitan ini",
  "Feels like they're not living up to their potential": "Merasa tidak mencapai potensinya",
  "Has friction or conflict in friendships/relationships tied to these difficulties": "Ada gesekan atau konflik dalam pertemanan/hubungan terkait kesulitan ini",
  "Avoids social situations because of these difficulties": "Menghindari situasi sosial karena kesulitan ini",
  "Creates tension or conflict at home": "Menimbulkan ketegangan atau konflik di rumah",
  "Struggles to keep up with family responsibilities": "Kesulitan memenuhi tanggung jawab keluarga",
  "Engages in risky behavior (e.g., unsafe driving, impulsive spending)": "Terlibat perilaku berisiko (mis. mengemudi tidak aman, belanja impulsif)",
  "Has had accidents or near-misses tied to inattention/impulsivity": "Pernah mengalami kecelakaan atau nyaris celaka terkait inatensi/impulsivitas",
  "Parents/caregivers must supervise more closely than expected for age": "Orang tua/pengasuh harus mengawasi lebih ketat daripada yang diharapkan untuk usianya",
  "Underperforms relative to ability at school": "Berkinerja di bawah kemampuannya di sekolah",
  "Has difficulty completing or turning in schoolwork": "Kesulitan menyelesaikan atau mengumpulkan tugas sekolah",
  "Has difficulty with routines (getting ready, chores, bedtime)": "Kesulitan dengan rutinitas (bersiap, pekerjaan rumah, waktu tidur)",
  "Needs more reminders than peers to complete daily tasks": "Butuh lebih banyak pengingat daripada teman sebaya untuk menyelesaikan tugas harian",
  "Seems to feel bad about themselves because of these difficulties": "Tampak merasa buruk tentang dirinya karena kesulitan ini",
  "Compares themselves unfavorably to peers": "Membandingkan dirinya secara negatif dengan teman sebaya",
  "Has friction or conflict with peers": "Ada gesekan atau konflik dengan teman sebaya",
  "Struggles to keep friends or is often left out": "Kesulitan mempertahankan teman atau sering dikucilkan",
  "Acts without thinking of consequences in ways that create safety concerns": "Bertindak tanpa memikirkan konsekuensi dengan cara yang menimbulkan kekhawatiran keselamatan",
  "Has had accidents or injuries tied to inattention/impulsivity": "Pernah mengalami kecelakaan atau cedera terkait inatensi/impulsivitas",

  /* ---------------- brief: safety & flags ---------------- */
  "Clinician Safety Alert": "Peringatan Keselamatan untuk Klinisi",
  "The respondent indicated thoughts of self-harm or not wanting to be alive. This flag is prioritized above and separate from ADHD scoring. Please follow your setting's immediate safety protocol before proceeding with routine ADHD interpretation.":
    "Responden mengindikasikan pikiran menyakiti diri atau tidak ingin hidup. Penanda ini diprioritaskan di atas dan terpisah dari penilaian ADHD. Harap ikuti protokol keselamatan segera di lingkungan Anda sebelum melanjutkan interpretasi ADHD rutin.",
  "Symptom counts:": "Jumlah gejala:",
  "endorsed (threshold": "di-endorse (ambang",
  "Onset/pervasiveness corroboration:": "Bukti sejak kecil & di banyak tempat:",
  "Corroborated (childhood onset + ≥2 settings)": "Terkonfirmasi (muncul sejak masa kanak + di ≥2 lingkungan)",
  "Not clearly corroborated — recommend further developmental/collateral history": "Belum terkonfirmasi jelas — disarankan riwayat perkembangan/kolateral lebih lanjut",
  "Functional domains": "Domain fungsi",
  "not answered": "belum dijawab",
  "Clinical flags": "Penanda klinis",
  "Emotional dysregulation:": "Disregulasi emosi:",
  "Elevated — pattern consistent with deficient emotional self-regulation (DESR), tightly coupled to executive dysfunction per Barkley's framework.":
    "Meningkat — pola konsisten dengan regulasi emosi diri yang kurang (DESR), erat terkait disfungsi eksekutif menurut kerangka Barkley.",
  "Not elevated on this screen.": "Tidak meningkat pada skrining ini.",
  "Rejection Sensitive Dysphoria:": "Rejection Sensitive Dysphoria (RSD):",
  "Pattern consistent with RSD (fast, intense reaction to perceived rejection/criticism). Descriptive flag only — no DSM-5 status or validated cutoff.":
    "Pola konsisten dengan RSD (reaksi cepat dan intens terhadap penolakan/kritik yang dirasakan). Hanya penanda deskriptif — tanpa status DSM-5 atau ambang tervalidasi.",
  "No strong RSD pattern reported.": "Tidak ada pola RSD yang kuat dilaporkan.",
  "Sleep / circadian:": "Tidur / sirkadian:",
  "Positive screen, including possible restless legs symptoms.": "Skrining positif, termasuk kemungkinan gejala kaki gelisah.",
  "Positive screen for sleep/circadian disruption.": "Skrining positif untuk gangguan tidur/sirkadian.",
  "No significant sleep/circadian disruption flagged.": "Tidak ada gangguan tidur/sirkadian signifikan yang ditandai.",
  "Autism co-occurrence:": "Ko-okurensi autisme:",
  "Positive trait flag": "Penanda sifat positif",
  "consider referral for full ASD evaluation. Not a diagnostic module.": "pertimbangkan rujukan untuk evaluasi ASD lengkap. Bukan modul diagnostik.",
  "Below flag threshold": "Di bawah ambang penanda",
  "Cognitive Disengagement Syndrome (CDS):": "Cognitive Disengagement Syndrome (CDS):",
  "Positive descriptive flag for excessive daydreaming/mental fog, empirically distinct from DSM inattention.":
    "Penanda deskriptif positif untuk lamunan berlebihan/kabut mental, secara empiris berbeda dari inatensi DSM.",
  "No significant CDS pattern flagged.": "Tidak ada pola CDS signifikan yang ditandai.",
  "(No validated adult scoring cutoff yet — reported descriptively.)": "(Belum ada ambang penilaian dewasa yang tervalidasi — dilaporkan secara deskriptif.)",
  "Masking / camouflaging pattern:": "Pola masking / kamuflase:",
  "Positive descriptive flag — respondent reports substantial effort to suppress or hide symptoms in front of others, consistent with commonly described ADHD masking/camouflaging.":
    "Penanda deskriptif positif — responden melaporkan usaha besar untuk menekan atau menyembunyikan gejala di depan orang lain, konsisten dengan masking/kamuflase ADHD yang umum digambarkan.",
  "No significant masking pattern flagged.": "Tidak ada pola masking signifikan yang ditandai.",
  "Borrowed from autism camouflaging research; a 2026 construct-validity critique questions whether this framework transfers coherently to ADHD, so it is reported here as a clinical observation only, never a scored subscale.":
    "Dipinjam dari riset kamuflase autisme; kritik validitas konstruk 2026 mempertanyakan apakah kerangka ini berpindah secara koheren ke ADHD, sehingga di sini dilaporkan hanya sebagai observasi klinis, bukan subskala berskor.",
  "Anxiety:": "Kecemasan:",
  "Depression:": "Depresi:",
  "Positive screen — flag for integrated evaluation.": "Skrining positif — tandai untuk evaluasi terpadu.",
  "Not elevated.": "Tidak meningkat.",
  "Burnout-vs-depression differential:": "Diferensial burnout vs. depresi:",
  "Both a masking pattern and a positive depression screen are present. Consider whether the presentation better fits ADHD burnout (cyclical hyperfocus/output followed by functional collapse, improving substantially with rest and reduced demands) versus clinical depression (persistent low mood/anhedonia regardless of rest) — this screening tool cannot distinguish the two, but the distinction changes treatment.":
    "Pola masking dan skrining depresi positif sama-sama muncul. Pertimbangkan apakah presentasi lebih cocok dengan burnout ADHD (hiperfokus/produktivitas siklikal diikuti keruntuhan fungsi, membaik nyata dengan istirahat dan pengurangan beban) versus depresi klinis (suasana hati rendah/anhedonia menetap terlepas dari istirahat) — alat skrining ini tidak dapat membedakan keduanya, tetapi perbedaannya mengubah penanganan.",
  "Substance use:": "Penggunaan zat:",
  "Positive screen — flag for integrated treatment planning.": "Skrining positif — tandai untuk perencanaan penanganan terpadu.",
  "Oppositional/conduct pattern:": "Pola oposisi/perilaku:",
  "Positive screen — recommend parent training in behavior management (PTBM) regardless of medication decision.":
    "Skrining positif — sarankan pelatihan orang tua dalam manajemen perilaku (PTBM) terlepas dari keputusan pengobatan.",
  "Learning concerns:": "Kekhawatiran belajar:",
  "Flagged — consider learning disorder evaluation and school-based support planning.":
    "Ditandai — pertimbangkan evaluasi gangguan belajar dan perencanaan dukungan berbasis sekolah.",
  "None flagged.": "Tidak ada yang ditandai.",
  "Reproductive-stage context:": "Konteks tahap reproduksi:",
  " — respondent reports symptom changes tied to hormonal stage; consider coordination with OB/GYN or endocrinology if perimenopausal/menopausal.":
    " — responden melaporkan perubahan gejala terkait tahap hormonal; pertimbangkan koordinasi dengan dokter kandungan atau endokrinologi bila perimenopause/menopause.",
  "Gender-based interpretive note:": "Catatan interpretasi berbasis gender:",
  "Equity reminder:": "Pengingat kesetaraan:",
  "Documented US data show White children are ~26% more likely to receive an ADHD diagnosis than Black children, Hispanic children ~50% less likely than White children, with Black patients diagnosed on average 8+ years earlier in childhood while White patients are disproportionately diagnosed in adulthood, and Asian-American children underdiagnosed relative to other groups. This tool applies an identical symptom threshold regardless of race or ethnicity, which is not collected as a scoring input.":
    "Data terdokumentasi di AS menunjukkan anak kulit putih ~26% lebih mungkin menerima diagnosis ADHD daripada anak kulit hitam, anak Hispanik ~50% lebih kecil kemungkinannya daripada anak kulit putih, dengan pasien kulit hitam rata-rata didiagnosis 8+ tahun lebih awal di masa kanak sementara pasien kulit putih tidak proporsional didiagnosis saat dewasa, dan anak Asia-Amerika kurang terdiagnosis dibanding kelompok lain. Alat ini menerapkan ambang gejala yang identik tanpa memandang ras atau etnis, yang tidak dikumpulkan sebagai input penilaian.",
  "This tool is a structured aid for clinicians and does not diagnose ADHD or prescribe treatment on its own. Diagnosis and treatment selection require clinical interview, developmental/collateral history, multi-informant corroboration where applicable, and the treating clinician's judgment, per NICE NG87, the AAP Clinical Practice Guideline, and DSM-5-TR.":
    "Alat ini adalah bantuan terstruktur untuk klinisi dan tidak mendiagnosis ADHD atau meresepkan pengobatan dengan sendirinya. Diagnosis dan pemilihan penanganan memerlukan wawancara klinis, riwayat perkembangan/kolateral, korroborasi multi-informan bila berlaku, dan pertimbangan klinisi yang menangani, sesuai NICE NG87, Pedoman Praktik Klinis AAP, dan DSM-5-TR.",

  /* ---------------- gender notes ---------------- */
  "Female respondents with predominantly inattentive or internalizing presentations are well documented to be underdiagnosed and diagnosed later than males. Consider a lower threshold of clinical suspicion and a full diagnostic interview rather than relying on symptom-count cutoffs alone.":
    "Responden perempuan dengan presentasi dominan inatentif atau internalisasi terdokumentasi baik lebih kurang terdiagnosis dan didiagnosis lebih lambat daripada laki-laki. Pertimbangkan ambang kecurigaan klinis yang lebih rendah dan wawancara diagnostik lengkap alih-alih hanya mengandalkan ambang jumlah gejala.",
  "This respondent's raw symptom count did not clearly meet the screening threshold, and/or an internalizing (anxiety/depression) pattern was flagged. Females with ADHD are well documented to be underdiagnosed and diagnosed later than males, often because inattentive and internalizing presentations are less visible than hyperactivity-impulsivity. A full diagnostic interview may still be warranted rather than ruling out ADHD from this screen alone.":
    "Jumlah gejala mentah responden ini tidak jelas mencapai ambang skrining, dan/atau pola internalisasi (kecemasan/depresi) ditandai. Perempuan dengan ADHD terdokumentasi baik lebih kurang terdiagnosis dan didiagnosis lebih lambat daripada laki-laki, sering karena presentasi inatentif dan internalisasi kurang terlihat dibanding hiperaktivitas-impulsivitas. Wawancara diagnostik lengkap mungkin tetap diperlukan alih-alih menyingkirkan ADHD hanya dari skrining ini.",
  "Documented literature shows ADHD in females is more often underdiagnosed and diagnosed later than in males, particularly for inattentive and internalizing presentations. This respondent's current profile does not show that pattern, but it remains worth confirming with collateral/developmental history.":
    "Literatur terdokumentasi menunjukkan ADHD pada perempuan lebih sering kurang terdiagnosis dan didiagnosis lebih lambat daripada pada laki-laki, terutama untuk presentasi inatentif dan internalisasi. Profil responden ini saat ini tidak menunjukkan pola tersebut, tetapi tetap layak dikonfirmasi dengan riwayat kolateral/perkembangan.",

  /* ---------------- recommendations (findings) ---------------- */
  "Combined / hyperactive-impulsive presentation, moderate-severe impairment": "Presentasi kombinasi / hiperaktif-impulsif, gangguan sedang-berat",
  "Predominantly inattentive presentation": "Presentasi dominan inatentif",
  "Significant functional impairment": "Gangguan fungsi yang signifikan",
  "Impairment concentrated in organization/daily functioning": "Gangguan terpusat pada pengorganisasian/fungsi sehari-hari",
  "Elevated emotional lability / RSD pattern": "Labilitas emosi meningkat / pola RSD",
  "Positive sleep/circadian screen": "Skrining tidur/sirkadian positif",
  "Positive autism co-occurrence flag": "Penanda ko-okurensi autisme positif",
  "Positive CDS flag with inattentive-predominant presentation": "Penanda CDS positif dengan presentasi dominan inatentif",
  "Positive masking/camouflaging pattern": "Pola masking/kamuflase positif",
  "Masking + positive depression screen together": "Masking + skrining depresi positif bersamaan",
  "Positive anxiety/depression/substance-use screen": "Skrining kecemasan/depresi/penggunaan zat positif",
  "Female respondent, inattentive/internalizing pattern": "Responden perempuan, pola inatentif/internalisasi",
  "Perimenopausal/menopausal respondent with worsening symptoms": "Responden perimenopause/menopause dengan gejala memburuk",
  "General": "Umum",
  "Age 6-12": "Usia 6-12",
  "Age 13-15": "Usia 13-15",
  "Positive oppositional/conduct screen": "Skrining oposisi/perilaku positif",
  "Positive CDS flag": "Penanda CDS positif",
  "Positive anxiety/depression screen, or female with inattentive/internalizing pattern": "Skrining kecemasan/depresi positif, atau perempuan dengan pola inatentif/internalisasi",
  "Academic impairment flagged": "Gangguan akademik ditandai",

  /* ---------------- recommendations (text) ---------------- */
  "Stimulant medication (methylphenidate- or amphetamine-based) as a first-line pharmacologic option to discuss, alongside CBT.":
    "Obat stimulan (berbasis metilfenidat atau amfetamin) sebagai opsi farmakologis lini pertama untuk didiskusikan, bersama CBT.",
  "Non-stimulant options (e.g., atomoxetine, bupropion, viloxazine) may be considered, especially if stimulants are contraindicated or not tolerated.":
    "Opsi non-stimulan (mis. atomoxetine, bupropion, viloxazine) dapat dipertimbangkan, terutama jika stimulan kontraindikasi atau tidak ditoleransi.",
  "CBT targeting executive-function skills — several guidelines place CBT alongside medication as first-line, not second-line.":
    "CBT yang menargetkan keterampilan fungsi eksekutif — beberapa panduan menempatkan CBT sejajar dengan obat sebagai lini pertama, bukan lini kedua.",
  "ADHD coaching as an adjunct.": "Pendampingan (coaching) ADHD sebagai pelengkap.",
  "Flag for emotion-regulation-focused therapy (e.g., DBT-informed skills training) as an adjunct, not a replacement, to standard ADHD treatment.":
    "Tandai untuk terapi berfokus regulasi emosi (mis. pelatihan keterampilan berbasis DBT) sebagai pelengkap, bukan pengganti, penanganan ADHD standar.",
  "Sleep hygiene counseling first; consider chronotherapy (timed morning bright-light exposure) for delayed sleep phase, and referral for RLS work-up if positive, before assuming symptoms are purely comorbid insomnia.":
    "Konseling higiene tidur terlebih dahulu; pertimbangkan kronoterapi (paparan cahaya terang pagi terjadwal) untuk fase tidur tertunda, dan rujukan pemeriksaan RLS bila positif, sebelum menganggap gejala murni insomnia komorbid.",
  "Refer for formal ASD evaluation; treatment approaches (e.g., CBT format, sensory considerations) may need autism-informed adaptation.":
    "Rujuk untuk evaluasi ASD formal; pendekatan penanganan (mis. format CBT, pertimbangan sensorik) mungkin perlu adaptasi yang mempertimbangkan autisme.",
  "Note as a distinct target for executive-function-focused intervention; do not assume stimulant response will address CDS symptoms the way it addresses core inattention.":
    "Catat sebagai target tersendiri untuk intervensi berfokus fungsi eksekutif; jangan menganggap respons stimulan akan mengatasi gejala CDS seperti mengatasi inatensi inti.",
  "Validate the effort involved in appearing to cope; a diagnosis based on visible impairment alone may underestimate severity in respondents who mask well. If the respondent wants to reduce masking, note that unmasking carries its own adjustment risks and is generally best approached gradually rather than all at once.":
    "Hargai usaha yang terlibat dalam tampak mampu mengatasi; diagnosis berdasarkan gangguan yang terlihat saja dapat meremehkan keparahan pada responden yang pandai masking. Jika responden ingin mengurangi masking, catat bahwa melepas masking membawa risiko penyesuaian tersendiri dan umumnya paling baik dilakukan bertahap alih-alih sekaligus.",
  "Consider the burnout-vs-depression differential explicitly before treatment planning: burnout (cyclical hyperfocus/output followed by collapse, responsive to rest and reduced load) is managed differently than clinical depression (persistent, rest-resistant). A trial of load reduction/rest alongside standard depression evaluation may help clarify which is driving the presentation.":
    "Pertimbangkan diferensial burnout vs. depresi secara eksplisit sebelum perencanaan penanganan: burnout (hiperfokus/produktivitas siklikal diikuti keruntuhan, responsif terhadap istirahat dan pengurangan beban) ditangani berbeda dari depresi klinis (menetap, resisten terhadap istirahat). Uji coba pengurangan beban/istirahat bersama evaluasi depresi standar dapat membantu memperjelas mana yang mendorong presentasi.",
  "Flag for integrated treatment planning; do not treat ADHD in isolation.": "Tandai untuk perencanaan penanganan terpadu; jangan menangani ADHD secara terisolasi.",
  "Flag as consistent with the commonly underdiagnosed female phenotype; recommend a full diagnostic interview over symptom-count cutoffs alone.":
    "Tandai sebagai konsisten dengan fenotipe perempuan yang umum kurang terdiagnosis; sarankan wawancara diagnostik lengkap alih-alih hanya ambang jumlah gejala.",
  "Flag possible hormonal contribution to symptom severity/treatment response; recommend considering coordination with the respondent's OB/GYN or endocrinology care.":
    "Tandai kemungkinan kontribusi hormonal terhadap keparahan gejala/respons penanganan; sarankan mempertimbangkan koordinasi dengan dokter kandungan atau layanan endokrinologi responden.",
  "Psychoeducation on sleep, exercise, structure, and workplace/academic accommodations.": "Psikoedukasi tentang tidur, olahraga, struktur, dan akomodasi kerja/akademik.",
  "FDA-approved ADHD medication (stimulant, strongest evidence) together with parent training in behavior management (PTBM) and/or behavioral classroom interventions — combined, not medication alone.":
    "Obat ADHD yang disetujui FDA (stimulan, bukti terkuat) bersama pelatihan orang tua dalam manajemen perilaku (PTBM) dan/atau intervensi perilaku di kelas — kombinasi, bukan obat saja.",
  "ADHD medication, prescribed with the adolescent's assent, together with evidence-based behavioral interventions (including CBT-based executive-function coaching).":
    "Obat ADHD, diresepkan dengan persetujuan remaja, bersama intervensi perilaku berbasis bukti (termasuk pendampingan fungsi eksekutif berbasis CBT).",
  "PTBM as foundational regardless of medication decision — strongest evidence base for behavioral comorbidity.":
    "PTBM sebagai fondasi terlepas dari keputusan pengobatan — dasar bukti terkuat untuk komorbiditas perilaku.",
  "Flag for parent-mediated emotion-coaching approaches and/or emotion-regulation-focused CBT for older children/adolescents, as an adjunct to standard treatment.":
    "Tandai untuk pendekatan emotion-coaching yang dimediasi orang tua dan/atau CBT berfokus regulasi emosi untuk anak lebih besar/remaja, sebagai pelengkap penanganan standar.",
  "Behavioral sleep intervention and consistent sleep hygiene first; refer for RLS work-up if positive rather than assuming symptoms are purely comorbid.":
    "Intervensi tidur perilaku dan higiene tidur yang konsisten terlebih dahulu; rujuk pemeriksaan RLS bila positif alih-alih menganggap gejala murni komorbid.",
  "Refer for formal ASD evaluation; behavioral interventions and classroom accommodations may need autism-informed adaptation.":
    "Rujuk untuk evaluasi ASD formal; intervensi perilaku dan akomodasi kelas mungkin perlu adaptasi yang mempertimbangkan autisme.",
  "Note as a distinct target from core inattention; stimulant response may not fully address CDS symptoms — monitor academic functioning separately.":
    "Catat sebagai target tersendiri dari inatensi inti; respons stimulan mungkin tidak sepenuhnya mengatasi gejala CDS — pantau fungsi akademik secara terpisah.",
  "Do not let apparent coping at school rule out significant difficulty — ask caregivers directly about post-school exhaustion or dysregulation ('restraint collapse'). Low visible impairment in one setting does not mean low impairment overall.":
    "Jangan biarkan tampak mampu mengatasi di sekolah menyingkirkan kesulitan yang signifikan — tanyakan langsung kepada pengasuh tentang kelelahan pascasekolah atau disregulasi ('restraint collapse'). Gangguan yang terlihat rendah di satu lingkungan tidak berarti gangguan keseluruhan rendah.",
  "Flag for integrated evaluation; note the well-documented underdiagnosis pattern in girls.":
    "Tandai untuk evaluasi terpadu; catat pola kurang terdiagnosis yang terdokumentasi baik pada anak perempuan.",
  "Recommend school-based support planning (classroom accommodations or a formal plan such as an IEP, 504 plan, or EHCP depending on jurisdiction).":
    "Sarankan perencanaan dukungan berbasis sekolah (akomodasi kelas atau rencana formal seperti IEP, 504 plan, atau EHCP tergantung yurisdiksi).",
  "Psychoeducation for parents/caregivers on structure, routines, sleep, and consistent behavioral reinforcement.":
    "Psikoedukasi untuk orang tua/pengasuh tentang struktur, rutinitas, tidur, dan penguatan perilaku yang konsisten.",

  /* ---------------- landing (NeuroCheck) ---------------- */
  "Understand your attention with NeuroCheck": "Pahami atensi Anda bersama NeuroCheck",
  "A structured ADHD screening for adults and children — patterns of attention, hyperactivity, and impulsivity. See your result in about 10 minutes; create an account only if you want to save and track it.":
    "Skrining ADHD terstruktur untuk dewasa dan anak — pola atensi, hiperaktivitas, dan impulsivitas. Lihat hasil Anda dalam sekitar 10 menit; buat akun hanya jika ingin menyimpan dan memantaunya.",
  "Answer a short set of evidence-based questions (about 5–10 minutes).":
    "Jawab beberapa pertanyaan singkat berbasis bukti (sekitar 5–10 menit).",
  "Get an instant summary of your attention, hyperactivity, and impulsivity scores.":
    "Dapatkan ringkasan instan skor atensi, hiperaktivitas, dan impulsivitas Anda.",
  "Optionally create a free account to save your result and compare future assessments.":
    "Bila mau, buat akun gratis untuk menyimpan hasil dan membandingkannya dengan asesmen berikutnya.",
  "If you are in a mental health crisis or thinking about harming yourself or others, contact your local emergency services or a crisis hotline right away. NeuroCheck cannot help in an emergency.":
    "Jika Anda sedang dalam krisis kesehatan jiwa atau berpikir untuk menyakiti diri sendiri maupun orang lain, segera hubungi layanan darurat setempat atau hotline krisis. NeuroCheck tidak dapat membantu dalam keadaan darurat.",
  "Understand Your Attention.": "Pahami Atensi Anda.",
  "Start with NeuroCheck.": "Mulai dengan NeuroCheck.",
  "NeuroCheck is a structured ADHD screening questionnaire designed to help identify patterns of attention, hyperactivity, and impulsivity in adults and children. Complete the assessment in about 10 minutes and receive your results instantly.":
    "NeuroCheck adalah kuesioner skrining ADHD terstruktur yang dirancang untuk membantu mengenali pola atensi, hiperaktivitas, dan impulsivitas pada dewasa maupun anak. Selesaikan asesmen dalam sekitar 10 menit dan dapatkan hasilnya seketika.",
  "Start Assessment": "Mulai Asesmen",
  "10 minutes": "10 menit",
  "Instant results": "Hasil instan",
  "Private by default": "Privat secara bawaan",
  "NeuroCheck is a screening tool and does not provide a medical diagnosis.":
    "NeuroCheck adalah alat skrining dan tidak memberikan diagnosis medis.",
  "Your Screening Result": "Hasil Skrining Anda",
  "Moderate Likelihood of ADHD": "Kemungkinan ADHD Sedang",
  "Attention Score": "Skor Atensi",
  "Hyperactivity & Impulsivity": "Hiperaktivitas & Impulsivitas",
  "How It Works": "Cara Kerja",
  "Complete the Questionnaire": "Isi Kuesioner",
  "Answer a series of evidence-based questions about your daily experiences. It usually takes 5 to 10 minutes.":
    "Jawab serangkaian pertanyaan berbasis bukti tentang pengalaman sehari-hari Anda. Biasanya butuh 5 sampai 10 menit.",
  "Review Your Results": "Tinjau Hasil Anda",
  "Receive an instant summary showing your attention, hyperactivity, and impulsivity screening scores.":
    "Terima ringkasan instan yang menampilkan skor skrining atensi, hiperaktivitas, dan impulsivitas Anda.",
  "Save Your Progress (Optional)": "Simpan Progres Anda (Opsional)",
  "Create a free account if you'd like to keep your results and compare future assessments.":
    "Buat akun gratis jika Anda ingin menyimpan hasil dan membandingkannya dengan asesmen berikutnya.",
  "Example Question": "Contoh Pertanyaan",
  "How often do you have difficulty staying focused during tasks that require sustained attention?":
    "Seberapa sering Anda kesulitan tetap fokus saat mengerjakan tugas yang membutuhkan perhatian berkelanjutan?",
  "Your Privacy Matters": "Privasi Anda Penting",
  "Your responses remain on your device unless you choose to save them to your account. If you save your assessment, your data is securely stored and can be viewed or deleted at any time.":
    "Jawaban Anda tetap berada di perangkat Anda kecuali Anda memilih menyimpannya ke akun. Jika Anda menyimpan asesmen, data Anda tersimpan dengan aman dan dapat dilihat atau dihapus kapan saja.",
  "Need Immediate Help?": "Butuh Bantuan Segera?",
  "If you are experiencing a mental health crisis or thinking about harming yourself or others, contact your local emergency services or a mental health crisis hotline immediately. NeuroCheck is not designed for emergency situations.":
    "Jika Anda sedang mengalami krisis kesehatan jiwa atau berpikir untuk menyakiti diri sendiri maupun orang lain, segera hubungi layanan darurat setempat atau hotline krisis kesehatan jiwa. NeuroCheck tidak dirancang untuk situasi darurat.",
  "Before You Begin": "Sebelum Anda Mulai",
  "NeuroCheck is intended for educational and self-screening purposes only. It cannot diagnose ADHD and should not replace evaluation by a psychologist, psychiatrist, or other qualified healthcare professional. If your screening indicates significant symptoms, consider seeking a professional assessment.":
    "NeuroCheck hanya ditujukan untuk tujuan edukasi dan skrining mandiri. Alat ini tidak dapat mendiagnosis ADHD dan tidak boleh menggantikan evaluasi oleh psikolog, psikiater, atau tenaga kesehatan lain yang berkualifikasi. Jika hasil skrining menunjukkan gejala yang signifikan, pertimbangkan untuk mencari asesmen profesional.",
  "Curious About Your Attention?": "Penasaran dengan Atensi Anda?",
  "Take the assessment to better understand your attention and behavior patterns.":
    "Ikuti asesmen untuk lebih memahami pola atensi dan perilaku Anda.",
  "Results are available immediately. No account is required unless you want to save your progress.":
    "Hasil tersedia seketika. Tidak perlu akun kecuali Anda ingin menyimpan progres Anda.",

  /* ---------------- landing + anonymous flow (legacy) ---------------- */
  "Understand your attention & focus": "Pahami atensi & fokus Anda",
  "A structured ADHD screening for adults and children. See your result instantly — create an account only if you want to save and track it over time.":
    "Skrining ADHD terstruktur untuk dewasa dan anak. Lihat hasil Anda seketika — buat akun hanya jika ingin menyimpan dan memantaunya dari waktu ke waktu.",
  "This is a screening tool, not a diagnosis.": "Ini alat skrining, bukan diagnosis.",
  "How it works": "Cara kerja",
  "Answer the questions (about 5–10 minutes).": "Jawab pertanyaannya (sekitar 5–10 menit).",
  "Get a structured result across attention, hyperactivity, and related areas.":
    "Dapatkan hasil terstruktur mencakup atensi, hiperaktivitas, dan area terkait.",
  "Optionally create a free account to save it and track changes over time.":
    "Bila mau, buat akun gratis untuk menyimpannya dan memantau perubahan dari waktu ke waktu.",
  "Your safety & privacy": "Keamanan & privasi Anda",
  "Your answers stay in your browser until you choose to save them to an account. Saved data is private to you and can be deleted anytime.":
    "Jawaban Anda tetap di browser sampai Anda memilih menyimpannya ke akun. Data yang disimpan bersifat pribadi milik Anda dan bisa dihapus kapan saja.",
  "In a crisis? If you are thinking about harming yourself, contact emergency services (112) or a mental health helpline right away. This tool cannot help in an emergency.":
    "Sedang krisis? Jika Anda berpikir untuk menyakiti diri sendiri, segera hubungi layanan darurat (112) atau hotline kesehatan jiwa. Alat ini tidak dapat membantu dalam keadaan darurat.",
  "Save & track progress": "Simpan & pantau perkembangan",
  "Create a free account to save this result and track changes over time.":
    "Buat akun gratis untuk menyimpan hasil ini dan memantau perubahan dari waktu ke waktu.",
  "Create account & save": "Buat akun & simpan",
  "Go to Dashboard": "Ke Dashboard",
  "For adults": "Untuk Dewasa",
  "For children": "Untuk Anak",
  "Based on DSM-5 / ASRS": "Berbasis DSM-5 / ASRS",
  "Focus isn't about trying harder — it's how your brain works.": "Fokus bukan soal berusaha lebih keras — tapi cara kerja otakmu.",
  "10 minutes · instant result · your data stays private": "10 menit · hasil instan · data Anda tetap privat",
  "Start the test": "Mulai Tes",
  "Ready to understand your focus?": "Siap memahami fokus Anda?",
  "Toggle dark mode": "Ganti mode gelap",
  "min": "mnt",
  "instant, private result": "hasil instan & privat",
  "Result · example": "Hasil · contoh",
  "screening": "skrining",
  "Structured screening": "Skrining terstruktur",
  "Sample question": "Contoh pertanyaan",
  "How often does your mind wander during boring tasks?": "Seberapa sering pikiran Anda melayang saat tugas membosankan?",
  "Need support now?": "Butuh dukungan sekarang?",
  "This is a screening tool, not a diagnosis. Not a substitute for professional evaluation.": "Ini alat skrining, bukan diagnosis. Bukan pengganti evaluasi profesional.",
  "Appearance": "Tampilan",
  "Choose light or dark mode. Your choice is saved on this device.": "Pilih mode terang atau gelap. Pilihan Anda disimpan di perangkat ini.",
  "Light": "Terang",
  "Dark": "Gelap",
  "Source": "Sumber"
};

window.T = function (en) {
  if (en == null) return en;
  if (window.I18N.lang === "id") {
    return Object.prototype.hasOwnProperty.call(ID, en) ? ID[en] : en;
  }
  return en;
};

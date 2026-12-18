const subjects = [
  { id: 'mtk', name: 'Matematika', short: 'MTK', icon: '📐', tint: '#e8edff', topics: ['Bilangan bulat dan pecahan', 'Aljabar dan persamaan linear', 'Perbandingan dan aritmetika sosial', 'Bangun datar dan pengukuran', 'Peluang dan statistika'] },
  { id: 'bin', name: 'Bahasa Indonesia', short: 'BIN', icon: '📖', tint: '#fff0e4', topics: ['Teks deskripsi dan narasi', 'Teks prosedur dan laporan', 'Puisi dan unsur pembangun', 'Teks eksplanasi dan persuasi', 'Kaidah kebahasaan'] },
  { id: 'ipa', name: 'Ilmu Pengetahuan Alam', short: 'IPA', icon: '🧪', tint: '#e4f7ed', topics: ['Klasifikasi makhluk hidup', 'Zat dan perubahannya', 'Sistem organ manusia', 'Energi dan perubahannya', 'Bumi, tata surya, dan lingkungan'] },
  { id: 'ips', name: 'Ilmu Pengetahuan Sosial', short: 'IPS', icon: '🌍', tint: '#e1f4f8', topics: ['Interaksi sosial dan lembaga', 'Kondisi geografis Indonesia', 'Kegiatan ekonomi', 'Sejarah Indonesia', 'Perubahan sosial dan globalisasi'] },
  { id: 'eng', name: 'Bahasa Inggris', short: 'ENG', icon: '🔤', tint: '#f0eaff', topics: ['Introducing yourself', 'Descriptive and procedure texts', 'Recount and narrative texts', 'Expressions and conversations', 'Story English — reading corner'] },
  { id: 'jawa', name: 'Bahasa Jawa', short: 'JAWA', icon: '🎭', tint: '#fff4d8', topics: ['Unggah-ungguh basa', 'Teks deskripsi basa Jawa', 'Paribasan, bebasan, lan saloka', 'Crita rakyat lan wayang', 'Aksara Jawa'] },
  { id: 'seni', name: 'Seni Rupa / Budaya', short: 'SENI', icon: '🎨', tint: '#ffe9f0', topics: ['Unsur dan prinsip seni rupa', 'Menggambar dan ilustrasi', 'Ragam hias Nusantara', 'Musik dan pola irama', 'Apresiasi karya seni'] },
  { id: 'pai', name: 'Pendidikan Agama Islam', short: 'PAI', icon: '🌙', tint: '#e4f7ed', topics: ['Al-Qur’an dan hadis pilihan', 'Akidah dan akhlak terpuji', 'Bersuci dan ibadah', 'Sejarah peradaban Islam', 'Toleransi dan kehidupan bersama'] },
  { id: 'pjok', name: 'PJOK', short: 'PJOK', icon: '⚽', tint: '#e6f1ff', topics: ['Permainan bola besar', 'Atletik dan kebugaran', 'Senam lantai dan irama', 'Gizi seimbang dan kesehatan', 'Keselamatan diri dan P3K'] },
  { id: 'info', name: 'Informatika', short: 'INFO', icon: '💻', tint: '#e9eaff', topics: ['Berpikir komputasional', 'Sistem komputer dan data', 'Jaringan dan keamanan digital', 'Algoritma dan pemrograman', 'Etika dan dampak teknologi'] },
  { id: 'pancasila', name: 'Pendidikan Pancasila', short: 'PP', icon: '🇮🇩', tint: '#ffe9e6', topics: ['Sejarah dan makna Pancasila', 'Norma dan konstitusi', 'Hak dan kewajiban warga', 'Keberagaman dan persatuan', 'Demokrasi dan musyawarah'] },
];

const quizBank = [
  { question: 'Hasil dari 3/4 + 1/2 adalah …', choices: ['4/6', '5/4', '1/4', '3/8'], answer: 1, explanation: 'Samakan penyebut menjadi 4: 3/4 + 2/4 = 5/4 atau 1¼.' },
  { question: 'Organ yang berfungsi memompa darah ke seluruh tubuh adalah …', choices: ['Paru-paru', 'Hati', 'Jantung', 'Ginjal'], answer: 2, explanation: 'Jantung berkontraksi untuk mengalirkan darah melalui pembuluh darah ke seluruh tubuh.' },
  { question: 'Gagasan utama yang menjadi dasar pengembangan paragraf disebut …', choices: ['Kalimat penjelas', 'Ide pokok', 'Kata penghubung', 'Kesimpulan'], answer: 1, explanation: 'Ide pokok adalah inti pembahasan sebuah paragraf; kalimat lain berfungsi menjelaskannya.' },
  { question: 'Perbandingan yang senilai memiliki nilai …', choices: ['Hasil bagi tetap', 'Jumlah selalu nol', 'Selisih selalu sama', 'Pangkat yang sama'], answer: 0, explanation: 'Pada perbandingan senilai, rasio dua besaran sejenis tetap sama.' },
];

const navItems = [
  ['home', '⌂', 'Perjalanan'], ['library', '▦', 'Perpustakaan'], ['tutor', '✦', 'WITCH AI'], ['exam', '✎', 'Ujian Bulanan'], ['shop', '♧', 'Toko Poin'], ['profile', '●', 'Profil'],
];
const app = document.querySelector('#app');
const modalRoot = document.querySelector('#modal-root');
const today = () => new Date().toISOString().slice(0, 10);
const storageKey = (name) => `witch-user:${name.trim().toLowerCase()}`;
let user = null;
let page = 'home';
let selectedSubject = null;
let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = false;
let quizOrigin = 'home';
let modalCleanup = () => {};

function readUser(name) {
  try { return JSON.parse(localStorage.getItem(storageKey(name))); }
  catch { return null; }
}
function saveUser() {
  if (user) localStorage.setItem(storageKey(user.username), JSON.stringify(user));
}
function daysBetween(a, b) {
  return Math.floor((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
}
function currentStreak() {
  if (!user?.lastStudy) return 0;
  return daysBetween(user.lastStudy, today()) > 3 ? 0 : user.streak;
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function loginView() {
  app.innerHTML = `<main class="login-screen">
    <section class="login-art"><div><div class="login-cat" aria-hidden="true">🐈‍⬛🪄</div><h1>WITCH</h1><p>Petualangan belajar seru, satu langkah kecil setiap hari. Ayo temukan sihir di setiap pelajaran!</p></div></section>
    <section class="login-card-wrap"><form class="login-card" id="login-form"><div class="eyebrow">Ruang belajar ajaibmu</div><h2>Mulai petualangan ✨</h2><p>Masuk dengan nama panggilanmu. Progres tersimpan di perangkat ini.</p>
      <label class="form-label" for="username">Nama panggilan</label><input class="input" id="username" name="username" maxlength="24" autocomplete="nickname" placeholder="Contoh: Naya" required />
      <label class="form-label" for="grade">Kelas</label><select class="select" id="grade" name="grade"><option value="7">Kelas 7</option><option value="8">Kelas 8</option><option value="9">Kelas 9</option></select>
      <label class="form-label" for="target">Target belajar harian</label><select class="select" id="target" name="target"><option value="5">5 menit</option><option value="10" selected>10 menit</option><option value="15">15 menit</option><option value="30">30 menit</option></select>
      <button class="btn full" style="margin-top:20px">Masuk ke WITCH <span>→</span></button>
      <div class="login-footnote">Demo ini menyimpan data pada browser/perangkat ini saja. Gunakan nama panggilan, bukan data pribadi sensitif.</div></form></section>
  </main>`;
  document.querySelector('#login-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('username')).trim().slice(0, 24);
    if (!name) return;
    const existing = readUser(name);
    user = existing || { username: name, grade: Number(form.get('grade')), target: Number(form.get('target')), points: 0, streak: 0, lastStudy: null, completedDates: [], storyPages: 0, avatar: '', purchased: [], examDone: [] };
    user.grade = Number(form.get('grade'));
    user.target = Number(form.get('target'));
    saveUser();
    render();
  });
}
function navHtml(mobile = false) {
  return `<nav class="${mobile ? 'mobile-nav' : 'nav-list'}" aria-label="${mobile ? 'Navigasi seluler' : 'Navigasi utama'}">${navItems.map(([id, icon, label]) => `<button class="nav-item ${page === id ? 'active' : ''}" data-page="${id}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`).join('')}</nav>`;
}
function shell(content) {
  const firstName = esc(user.username);
  app.innerHTML = `<div class="app-shell">
    <aside class="sidebar"><div class="brand"><span class="brand-mark">🐈‍⬛</span> WITCH</div><div><div class="nav-label">Menu utama</div>${navHtml()}</div>
      <div class="sidebar-bottom"><div class="sidebar-card"><div style="font-size:23px">🪄</div><strong>Setiap hari, sedikit demi sedikit!</strong><p>Belajar ${user.target} menit hari ini untuk menjaga semangatmu.</p></div></div></aside>
    <main class="main-area"><header class="topbar"><div class="greeting"><small>SEMANGAT BELAJAR, KELAS ${user.grade}!</small><h1>Hai, ${firstName} 👋</h1></div><div class="top-actions"><span class="pill">🔥 ${currentStreak()} hari</span><span class="pill">⭐ ${user.points} poin</span><button class="avatar" data-page="profile" aria-label="Buka profil">${user.avatar ? `<img src="${user.avatar}" alt="Foto profil" />` : firstName.charAt(0).toUpperCase()}</button></div></header>${content}</main>
    ${navHtml(true)}</div>`;
  document.querySelectorAll('[data-page]').forEach((el) => el.addEventListener('click', () => { page = el.dataset.page; selectedSubject = null; render(); }));
}
function homePage() {
  const done = user.completedDates.includes(today());
  const activeStreak = currentStreak();
  const tiles = [['📚', 'Pos 1 · Materi', 'Baca satu materi pilihan'], ['🧠', 'Pos 2 · Tantangan', 'Jawab kuis pilihan ganda'], ['🎁', 'Pos 3 · Hadiah', done ? 'Hadiahmu sudah terbuka!' : 'Selesaikan kuis untuk membuka']];
  return `<div class="grid dashboard-grid"><section class="hero"><div class="hero-copy"><div class="eyebrow">Peta perjalanan · kelas ${user.grade}</div><h2>Siap menjelajah ilmu hari ini?</h2><p>Setiap soal adalah langkah menuju bintang baru. Pilih pelajaran dan mulai petualanganmu!</p><button class="btn" data-action="start-quiz">${done ? 'Main lagi' : 'Mulai misi harian'} <span>→</span></button></div></section>
    <section class="panel streak-panel"><div><div class="panel-head"><h3>Streak belajarmu</h3><span style="font-size:25px">🔥</span></div><div class="streak-number">${activeStreak}</div><div class="streak-copy">${activeStreak ? 'Hari berturut-turut kamu belajar. Terus nyalakan apinya!' : 'Selesaikan game pilihan ganda untuk menyalakan streak.'}</div><div class="streak-days">${['S','S','R','K','J','S','M'].map((d, i) => `<span class="day-dot ${i === (new Date().getDay()) % 7 && done ? 'on' : ''}">${d}</span>`).join('')}</div></div><div class="small-text muted">${user.lastStudy && daysBetween(user.lastStudy, today()) > 0 && daysBetween(user.lastStudy, today()) <= 3 ? `Jangan lupa belajar — streak menunggu!` : 'Streak mati setelah 3 hari tanpa belajar.'}</div></section></div>
    <div class="section-row"><h2>Pos petualangan hari ini</h2><span class="muted small-text">${done ? 'Misi selesai ✓' : `${user.target} menit · Kelas ${user.grade}`}</span></div>
    <div class="journey">${tiles.map(([icon, title, text], i) => `<div class="journey-stop ${i === 0 || done ? 'done' : i === 1 ? 'current' : ''}"><div class="stop-icon">${icon}</div><div><strong>${title}</strong><p>${text}</p></div></div>`).join('')}</div>
    <div class="section-row"><h2>Ringkasan belajarmu</h2><button class="btn light small" data-page="profile">Lihat profil</button></div>
    <div class="grid stat-grid"><div class="stat-card"><span class="stat-icon">⭐</span><div><strong>${user.points}</strong><small>Total poin</small></div></div><div class="stat-card"><span class="stat-icon">🔥</span><div><strong>${activeStreak}</strong><small>Streak aktif</small></div></div><div class="stat-card"><span class="stat-icon">📚</span><div><strong>${user.storyPages}</strong><small>Halaman Story English</small></div></div></div>`;
}
function libraryPage() {
  if (selectedSubject) {
    const subject = subjects.find((item) => item.id === selectedSubject);
    return `<button class="back-link" data-action="back-library">← Kembali ke semua pelajaran</button><h1 class="page-title">${subject.icon} ${subject.name}</h1><p class="page-subtitle">Pilih topik untuk mulai membaca · Materi kelas ${user.grade}</p>
      <div class="lesson-list">${subject.topics.map((topic, index) => `<article class="lesson-card"><span class="lesson-icon">${index % 2 ? '✏️' : '📘'}</span><div class="lesson-content"><strong>${esc(topic)}</strong><p>Ringkasan konsep, contoh, dan latihan singkat</p></div><button class="btn light small" data-topic="${esc(topic)}" data-subject="${subject.id}">Baca</button></article>`).join('')}</div>`;
  }
  return `<h1 class="page-title">Perpustakaan Materi 📚</h1><p class="page-subtitle">11 mata pelajaran untuk kelas ${user.grade}. Pilih pelajaran untuk melihat daftar topik.</p>
    <div class="grid subject-grid">${subjects.map((s) => `<button class="subject-card" data-subject="${s.id}" style="--tint:${s.tint}"><span class="subject-emoji">${s.icon}</span><strong>${s.name}</strong><small>${s.topics.length} topik belajar</small></button>`).join('')}</div>`;
}
function tutorPage() {
  return `<h1 class="page-title">WITCH AI Tutor ✨</h1><p class="page-subtitle">Teman diskusi untuk memahami materi — fitur AI sungguhan memerlukan sambungan API/backend.</p>
    <div class="grid two-col"><section class="panel"><div class="panel-head"><h3>Tanya tutor</h3><span>🪄</span></div><div class="chat-box" id="chat-box"><div class="chat-message">Hai, ${esc(user.username)}! Aku bisa bantu menjelaskan konsep belajar. Coba tanyakan sesuatu 😊<br><small class="muted">Mode demo — jawaban contoh, bukan AI online.</small></div></div><form class="chat-form" id="chat-form"><input class="input" id="chat-input" placeholder="Tulis pertanyaanmu…" required /><button class="btn">Kirim</button></form></section>
    <section class="panel"><div class="panel-head"><h3>Rangkuman pintar</h3><span>📝</span></div><label class="form-label">Tempel teks materi</label><textarea class="textarea" id="summary-input" placeholder="Tempel paragraf atau catatan yang ingin kamu ringkas…"></textarea><label class="form-label">Atau pilih dokumen teks</label><div class="upload-box">📄 Pilih file .txt untuk diringkas<input type="file" id="summary-file" accept=".txt,text/plain" /></div><label class="form-label">Link YouTube (opsional)</label><input class="input" id="youtube-link" type="url" placeholder="https://youtube.com/…" /><p class="small-text muted">Demo browser ini tidak mengunggah berkas atau mengambil transkrip YouTube.</p><button class="btn full" data-action="summarize" style="margin-top:12px">Buat rangkuman</button><div id="summary-output"></div></section></div>
    <div class="callout" style="margin-top:18px">💡 Untuk bantuan tugas, minta penjelasan langkah demi langkah agar memahami konsepnya. Jangan gunakan jawaban untuk sekadar menyalin tugas.</div>`;
}
function examPage() {
  const month = new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  const done = user.examDone.includes(today().slice(0, 7));
  return `<h1 class="page-title">Ujian Akhir Bulan ✎</h1><p class="page-subtitle">Evaluasi singkat untuk mengulas kembali materi yang sudah kamu pelajari.</p><div class="panel" style="max-width:650px"><div class="panel-head"><h3>Ujian ${month}</h3><span style="font-size:25px">📝</span></div><p class="muted small-text">Kuis ini berisi 4 soal pilihan ganda dari beberapa pelajaran. Setiap jawaban benar mendapat 5 poin, hingga 20 poin.</p><div class="progress-track" style="margin:15px 0"><div class="progress-fill" style="width:${done ? '100' : '0'}%"></div></div><div class="callout">${done ? 'Kamu sudah menyelesaikan ujian bulan ini. Hebat!' : 'Siap menguji pemahamanmu? Setiap soal disertai pembahasan.'}</div><button class="btn" data-action="start-exam" style="margin-top:17px">${done ? 'Ulangi ujian' : 'Mulai ujian'} →</button></div>`;
}
function shopPage() {
  const snakeBought = user.purchased.includes('snake');
  const chessBought = user.purchased.includes('chess');
  return `<h1 class="page-title">Toko Poin 🎮</h1><p class="page-subtitle">Poinmu: <strong>⭐ ${user.points}</strong> · Tukarkan untuk membuka zona hiburan belajar.</p><div class="grid shop-grid">
    <article class="shop-card"><div class="game-art">🐍</div><h3>Ular Kata</h3><p>Game ular mini untuk latihan fokus. Kumpulkan buah dan nikmati permainan singkat.</p><span class="price">⭐ 30 poin</span><button class="btn full" data-action="${snakeBought ? 'play-snake' : 'buy-snake'}">${snakeBought ? 'Mainkan game' : 'Buka game'}</button></article>
    <article class="shop-card"><div class="game-art">♟️</div><h3>Akademi Catur</h3><p>Kenali papan dan gerak dasar bidak melalui panduan interaktif pemula.</p><span class="price">⭐ 50 poin</span><button class="btn full" data-action="${chessBought ? 'play-chess' : 'buy-chess'}">${chessBought ? 'Mulai panduan' : 'Buka panduan'}</button></article></div>
    <div class="callout" style="margin-top:17px">Poin didapat dari kuis dan membaca Story English. Main game tidak menambah poin pada demo ini.</div>`;
}
function profilePage() {
  return `<h1 class="page-title">Profil Belajar 👤</h1><p class="page-subtitle">Atur identitas dan target belajarmu. Data hanya ada di browser ini.</p>
    <div class="grid profile-grid"><section class="panel center"><div class="profile-avatar">${user.avatar ? `<img src="${user.avatar}" alt="Foto profil" />` : '🐈‍⬛'}</div><h3>${esc(user.username)}</h3><p class="muted small-text">Kelas ${user.grade} · ${user.target} menit per hari</p><label class="btn light small" for="avatar-file">Unggah foto profil</label><input id="avatar-file" type="file" accept="image/*" hidden /><div style="margin-top:12px"><button class="btn secondary small" data-action="share-qr">Tampilkan QR website</button></div></section>
    <section class="panel"><h3>Identitas & progres</h3><label class="form-label" for="profile-name">Nama panggilan</label><input id="profile-name" class="input" maxlength="24" value="${esc(user.username)}" /><label class="form-label" for="profile-grade">Kelas saat ini</label><select id="profile-grade" class="select">${[7,8,9].map((n) => `<option value="${n}" ${user.grade === n ? 'selected' : ''}>Kelas ${n}</option>`).join('')}</select><label class="form-label" for="profile-target">Target belajar harian</label><select id="profile-target" class="select">${[5,10,15,30].map((n) => `<option value="${n}" ${user.target === n ? 'selected' : ''}>${n} menit</option>`).join('')}</select><div class="stat-grid" style="margin-top:16px"><div><strong>⭐ ${user.points}</strong><small class="muted"> Poin</small></div><div><strong>🔥 ${currentStreak()}</strong><small class="muted"> Streak</small></div><div><strong>📖 ${user.storyPages}</strong><small class="muted"> Cerita</small></div></div><button class="btn" data-action="save-profile" style="margin-top:17px">Simpan perubahan</button><button class="btn secondary" data-action="logout" style="margin:17px 0 0 8px">Keluar</button></section></div>`;
}
function render() {
  if (!user) return loginView();
  const content = page === 'home' ? homePage() : page === 'library' ? libraryPage() : page === 'tutor' ? tutorPage() : page === 'exam' ? examPage() : page === 'shop' ? shopPage() : profilePage();
  shell(content);
  bindActions();
}
function toast(text) {
  document.querySelector('.toast')?.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 2800);
}
function openModal(html) {
  modalCleanup();
  modalCleanup = () => {};
  modalRoot.innerHTML = `<div class="modal-backdrop" id="modal-backdrop"><section class="modal" role="dialog" aria-modal="true">${html}</section></div>`;
  document.querySelector('#modal-backdrop').addEventListener('click', (event) => { if (event.target.id === 'modal-backdrop') closeModal(); });
  document.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));
}
function closeModal() {
  modalCleanup();
  modalCleanup = () => {};
  modalRoot.innerHTML = '';
}
function beginQuiz(isExam = false) {
  quizIndex = 0;
  quizCorrect = 0;
  quizAnswered = false;
  quizOrigin = isExam ? 'exam' : 'home';
  showQuestion(isExam);
}
function showQuestion(isExam = quizOrigin === 'exam') {
  const question = quizBank[(quizIndex + (isExam ? 1 : 0)) % quizBank.length];
  openModal(`<div class="eyebrow">${isExam ? 'Ujian bulanan' : 'Misi harian'} · Soal ${quizIndex + 1} dari 3</div><h2>${esc(question.question)}</h2><div class="answers">${question.choices.map((choice, i) => `<button class="answer-btn" data-answer="${i}">${esc(choice)}</button>`).join('')}</div><div id="explanation-slot"></div>`);
  document.querySelectorAll('[data-answer]').forEach((btn) => btn.addEventListener('click', () => {
    if (quizAnswered) return;
    quizAnswered = true;
    const selected = Number(btn.dataset.answer);
    if (selected === question.answer) quizCorrect++;
    document.querySelectorAll('[data-answer]').forEach((answerBtn) => {
      answerBtn.disabled = true;
      if (Number(answerBtn.dataset.answer) === question.answer) answerBtn.classList.add('correct');
      else if (Number(answerBtn.dataset.answer) === selected) answerBtn.classList.add('incorrect');
    });
    document.querySelector('#explanation-slot').innerHTML = `<div class="explanation"><strong>${selected === question.answer ? 'Benar! 🎉' : 'Belum tepat, tetap semangat! 💜'}</strong><br>${esc(question.explanation)}</div><div class="modal-actions"><button class="btn" id="next-question">${quizIndex === 2 ? 'Lihat hasil' : 'Lanjutkan'} →</button></div>`;
    document.querySelector('#next-question').addEventListener('click', () => {
      quizIndex++;
      quizAnswered = false;
      if (quizIndex < 3) showQuestion(isExam);
      else finishQuiz(isExam);
    });
  }));
}
function finishQuiz(isExam) {
  const monthKey = today().slice(0, 7);
  const alreadyRewarded = isExam ? user.examDone.includes(monthKey) : user.completedDates.includes(today());
  const reward = alreadyRewarded ? 0 : isExam ? quizCorrect * 5 : 10 + quizCorrect * 5;
  user.points += reward;
  if (isExam) {
    if (!user.examDone.includes(monthKey)) user.examDone.push(monthKey);
  } else if (!user.completedDates.includes(today())) {
    const gap = user.lastStudy ? daysBetween(user.lastStudy, today()) : 99;
    user.streak = gap === 1 ? user.streak + 1 : gap === 0 ? Math.max(1, user.streak) : 1;
    user.lastStudy = today();
    user.completedDates.push(today());
  }
  saveUser();
  openModal(`<div class="center"><div style="font-size:54px;margin-bottom:8px">${isExam ? '🏆' : '🎉'}</div><div class="eyebrow">Misi berhasil</div><h2>${isExam ? 'Ujian selesai!' : 'Kamu hebat!'}</h2><p>Kamu menjawab <strong>${quizCorrect} dari 3</strong> soal dengan benar.${reward ? ` Kamu mendapat <strong>⭐ ${reward} poin</strong>.` : ' Poin untuk aktivitas ini sudah diberikan sebelumnya.'}</p>${isExam ? '' : `<div class="reward-card"><div class="reward-friends">🐰 🐻 🐱</div><strong>Teman-teman WITCH ikut merayakan!</strong><p>Satu langkah kecil hari ini, hebat sekali.</p></div>`}<div class="modal-actions"><button class="btn" id="finish-modal">Lanjutkan</button></div></div>`);
  document.querySelector('#finish-modal').addEventListener('click', () => { closeModal(); render(); });
}
function topicModal(subjectId, topic) {
  const subject = subjects.find((item) => item.id === subjectId);
  const info = topicSummary(topic, subject);
  const story = subjectId === 'eng' && topic.startsWith('Story English');
  openModal(`<div class="eyebrow">${esc(subject.name)} · Kelas ${user.grade}</div><h2>${esc(topic)}</h2><p>${esc(info)}</p><div class="explanation"><strong>Ingat:</strong> Pahami konsep utama, cari contoh di sekitarmu, lalu ceritakan kembali dengan kata-katamu sendiri.</div>${story ? `<div class="callout" style="margin-top:12px">Story English · Chapter ${user.storyPages + 1}<br><br><em>“Mira found a tiny blue door under the old banyan tree. She took a deep breath and knocked three times. A warm light appeared behind the door.”</em><br><br><strong>Vocabulary:</strong> tiny = sangat kecil · banyan tree = pohon beringin · took a deep breath = menarik napas dalam</div>` : ''}<div class="modal-actions">${story ? '<button class="btn secondary" id="story-read">Selesai membaca · +20 ⭐</button>' : ''}<button class="btn" data-close>Tutup</button></div>`);
  document.querySelector('#story-read')?.addEventListener('click', () => {
    user.storyPages++;
    user.points += 20;
    saveUser();
    closeModal();
    render();
    toast('Halaman cerita selesai! +20 poin ⭐');
  });
}
function topicSummary(topic, subject) {
  return `${topic} dipelajari dalam ${subject.name} kelas ${user.grade}. Mulailah dari pengertian dan ciri-cirinya, kemudian amati contoh sederhana. Catat hal penting, bandingkan beberapa contoh, dan coba jelaskan kembali dengan bahasamu sendiri.`;
}
function bindActions() {
  document.querySelectorAll('[data-subject]').forEach((el) => el.addEventListener('click', () => {
    if (el.dataset.topic) topicModal(el.dataset.subject, el.dataset.topic);
    else { selectedSubject = el.dataset.subject; render(); }
  }));
  document.querySelector('[data-action="back-library"]')?.addEventListener('click', () => { selectedSubject = null; render(); });
  document.querySelector('[data-action="start-quiz"]')?.addEventListener('click', () => beginQuiz(false));
  document.querySelector('[data-action="start-exam"]')?.addEventListener('click', () => beginQuiz(true));
  document.querySelector('[data-action="buy-snake"]')?.addEventListener('click', () => buyItem('snake', 30));
  document.querySelector('[data-action="buy-chess"]')?.addEventListener('click', () => buyItem('chess', 50));
  document.querySelector('[data-action="play-snake"]')?.addEventListener('click', showSnake);
  document.querySelector('[data-action="play-chess"]')?.addEventListener('click', showChess);
  document.querySelector('[data-action="share-qr"]')?.addEventListener('click', showQr);
  document.querySelector('[data-action="logout"]')?.addEventListener('click', () => { user = null; page = 'home'; loginView(); });
  document.querySelector('[data-action="save-profile"]')?.addEventListener('click', saveProfile);
  document.querySelector('#avatar-file')?.addEventListener('change', uploadAvatar);
  document.querySelector('#chat-form')?.addEventListener('submit', sendChat);
  document.querySelector('#summary-file')?.addEventListener('change', loadTextFile);
  document.querySelector('[data-action="summarize"]')?.addEventListener('click', summarize);
}
function buyItem(item, cost) {
  if (user.points < cost) { toast(`Poin belum cukup. Kamu perlu ${cost - user.points} poin lagi.`); return; }
  user.points -= cost;
  user.purchased.push(item);
  saveUser();
  render();
  toast(item === 'snake' ? 'Ular Kata berhasil dibuka!' : 'Akademi Catur berhasil dibuka!');
}
function saveProfile() {
  const oldKey = storageKey(user.username);
  const nextName = document.querySelector('#profile-name').value.trim().slice(0, 24);
  if (!nextName) { toast('Nama panggilan tidak boleh kosong.'); return; }
  const collision = readUser(nextName);
  if (collision && nextName.toLowerCase() !== user.username.toLowerCase()) { toast('Nama ini sudah memiliki profil di perangkat ini.'); return; }
  user.username = nextName;
  user.grade = Number(document.querySelector('#profile-grade').value);
  user.target = Number(document.querySelector('#profile-target').value);
  localStorage.removeItem(oldKey);
  saveUser();
  render();
  toast('Profil berhasil disimpan.');
}
function uploadAvatar(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast('Pilih berkas gambar yang valid.'); return; }
  if (file.size > 2 * 1024 * 1024) { toast('Ukuran foto maksimal 2 MB.'); return; }
  const reader = new FileReader();
  reader.onload = () => { user.avatar = reader.result; saveUser(); render(); toast('Foto profil diperbarui.'); };
  reader.onerror = () => toast('Foto gagal dibaca. Coba pilih gambar lain.');
  reader.readAsDataURL(file);
}
function sendChat(event) {
  event.preventDefault();
  const input = document.querySelector('#chat-input');
  const question = input.value.trim();
  if (!question) return;
  const box = document.querySelector('#chat-box');
  const mine = document.createElement('div');
  mine.className = 'chat-message mine';
  mine.textContent = question;
  box.append(mine);
  const reply = document.createElement('div');
  reply.className = 'chat-message';
  reply.textContent = `Pertanyaan bagus! Coba kita pecah “${question.slice(0, 70)}${question.length > 70 ? '…' : ''}” menjadi bagian kecil. Temukan dulu kata kunci dan konsep yang sudah kamu pahami, lalu hubungkan dengan contoh di buku. Ini masih mode demo—sambungkan backend AI untuk jawaban khusus yang akurat.`;
  box.append(reply);
  input.value = '';
  box.scrollTop = box.scrollHeight;
}
function loadTextFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.size > 1024 * 1024) { toast('Ukuran file maksimal 1 MB.'); event.target.value = ''; return; }
  const reader = new FileReader();
  reader.onload = () => { document.querySelector('#summary-input').value = String(reader.result || ''); };
  reader.onerror = () => toast('File tidak bisa dibaca.');
  reader.readAsText(file);
}
function summarize() {
  const text = document.querySelector('#summary-input').value.trim();
  const link = document.querySelector('#youtube-link').value.trim();
  if (!text && !link) { toast('Tempel teks materi atau masukkan link YouTube.'); return; }
  const output = document.querySelector('#summary-output');
  if (link && !text) {
    output.innerHTML = `<div class="callout" style="margin-top:13px">Link YouTube sudah dicatat untuk demo, tetapi transkrip tidak diambil dari browser. Tempel transkrip videonya pada kolom teks untuk membuat rangkuman.</div>`;
    return;
  }
  const sentences = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  const keySentences = sentences.slice(0, Math.min(4, sentences.length));
  output.innerHTML = `<div class="explanation" style="margin-top:13px"><strong>Rangkuman cepat (demo lokal)</strong><ul>${keySentences.map((sentence) => `<li>${esc(sentence.slice(0, 260))}</li>`).join('')}</ul><strong>Kata kunci:</strong> ${[...new Set(text.toLowerCase().match(/[a-zÀ-ÿ]{5,}/g) || [])].slice(0, 5).map(esc).join(' · ') || 'Belum ditemukan'}</div>`;
}
function showQr() {
  const url = window.location.href.split('#')[0];
  const img = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=0&data=${encodeURIComponent(url)}`;
  openModal(`<div class="center"><div class="eyebrow">Bagikan WITCH</div><h2>Scan untuk membuka website</h2><p>QR ini mengarah ke alamat website yang sedang dibuka.</p><img class="qr-image" src="${img}" alt="QR code menuju ${esc(url)}" /><p class="small-text">${esc(url)}</p><div class="modal-actions"><button class="btn secondary" id="copy-url">Salin alamat</button><button class="btn" data-close>Tutup</button></div><p class="small-text muted">QR dibuat melalui layanan QR pihak ketiga dan tidak memuat data akun.</p></div>`);
  document.querySelector('#copy-url').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(url); toast('Alamat website disalin.'); }
    catch { toast(url); }
  });
}
function showChess() {
  const pieces = ['♜','♞','♝','♛','♚','♝','♞','♜', ...Array(8).fill('♟'), ...Array(32).fill(''), ...Array(8).fill('♙'), '♖','♘','♗','♕','♔','♗','♘','♖'];
  openModal(`<div class="eyebrow">Akademi Catur · Panduan pemula</div><h2>Kenali papan catur ♟️</h2><p>Papan punya 64 kotak. Putih mulai lebih dulu. Tiap bidak punya gerak berbeda — raja satu kotak, benteng lurus, gajah diagonal, dan kuda bergerak membentuk huruf L.</p><div class="chess-board">${pieces.map((p) => `<span class="chess-cell">${p}</span>`).join('')}</div><div class="explanation"><strong>Tujuan permainan:</strong> skakmat raja lawan. Lindungi rajamu dan rencanakan gerakan sebelum memindahkan bidak.</div><div class="modal-actions"><button class="btn" data-close>Saya mengerti!</button></div>`);
}
function showSnake() {
  openModal(`<div class="center"><div class="eyebrow">Zona game</div><h2>Ular Kata 🐍</h2><p>Gunakan tombol panah untuk bergerak dan kumpulkan titik. Tekan Enter untuk mulai atau main lagi.</p><canvas class="snake-canvas" id="snake-canvas" width="320" height="320" aria-label="Permainan ular"></canvas><div class="small-text muted" id="snake-score">Skor: 0</div><div class="modal-actions"><button class="btn" id="snake-start">Mulai / Ulangi</button><button class="btn secondary" data-close>Tutup</button></div></div>`);
  const canvas = document.querySelector('#snake-canvas');
  const ctx = canvas.getContext('2d');
  let snake = [{ x: 8, y: 8 }];
  let food = { x: 12, y: 7 };
  let direction = { x: 1, y: 0 };
  let score = 0;
  let timer = null;
  const draw = () => {
    ctx.fillStyle = '#182044'; ctx.fillRect(0, 0, 320, 320);
    ctx.fillStyle = '#ffcb75'; ctx.fillRect(food.x * 20 + 4, food.y * 20 + 4, 12, 12);
    ctx.fillStyle = '#a8e7c7'; snake.forEach((part) => ctx.fillRect(part.x * 20 + 2, part.y * 20 + 2, 16, 16));
  };
  const stop = () => { clearInterval(timer); timer = null; };
  const step = () => {
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    if (head.x < 0 || head.x > 15 || head.y < 0 || head.y > 15 || snake.some((part) => part.x === head.x && part.y === head.y)) {
      stop(); document.querySelector('#snake-score').textContent = `Game selesai · skor ${score}`; return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score++; document.querySelector('#snake-score').textContent = `Skor: ${score}`;
      food = { x: Math.floor(Math.random() * 16), y: Math.floor(Math.random() * 16) };
    } else snake.pop();
    draw();
  };
  const keyHandler = (event) => {
    const next = { ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 } }[event.key];
    if (next && direction.x + next.x !== 0 && direction.y + next.y !== 0) { direction = next; event.preventDefault(); }
  };
  document.addEventListener('keydown', keyHandler);
  modalCleanup = () => { stop(); document.removeEventListener('keydown', keyHandler); };
  document.querySelector('#snake-start').addEventListener('click', () => { stop(); snake = [{ x: 8, y: 8 }]; food = { x: 12, y: 7 }; direction = { x: 1, y: 0 }; score = 0; document.querySelector('#snake-score').textContent = 'Skor: 0'; draw(); timer = setInterval(step, 160); });
  draw();
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modalRoot.innerHTML) closeModal();
  if (event.key === 'Enter' && document.querySelector('#snake-canvas')) document.querySelector('#snake-start')?.click();
});
render();

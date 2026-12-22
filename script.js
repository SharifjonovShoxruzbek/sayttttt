// =========================================================================
// 1. LOYIHA TAFSILOTLARI MA'LUMOTLARI
// =========================================================================
const projectData = {
  nexus: {
    category: 'Veb-sayt',
    title: 'Nexus OS',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    desc: 'Yangi avlod bulutli operatsion tizimi uchun yaratilgan futuristik veb-platforma. Loyihada WebGL animatsiyalar, yorqin glassmorphism interfeys va ultra-tezkor navigatsiya qo‘llanilgan.',
    result: '+340% konversiya',
    year: '2026'
  },
  nova: {
    category: 'Brending',
    title: 'Nova Pay',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80',
    desc: 'Zamonaviy fintex kompaniyasi uchun to‘liq vizual identika, logotip, ranglar palitrasi va mobil ilova dizayn tizimi ishlab chiqildi.',
    result: '1.2M+ foydalanuvchi',
    year: '2026'
  },
  lumina: {
    category: '3D Dizayn',
    title: 'Lumina VR',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80',
    desc: 'Virtual reallik ko‘zoynaklari taqdimoti uchun fotorealistik 3D modellar, yorug‘lik effektlari va interaktiv skroll tajribasi yaratildi.',
    result: 'Awwwards g‘olibi',
    year: '2025'
  },
  solis: {
    category: 'Veb-sayt',
    title: 'Solis AI',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
    desc: 'Sun’iy intellekt yordamida ma’lumotlarni tahlil qiluvchi platforma uchun toza, minimalistik va yuqori unumdorlikka ega veb-ilova.',
    result: '99/100 tezlik',
    year: '2026'
  }
};

// =========================================================================
// 2. 12:00 O'ZBEKCHA OVOZLI VIDEO TAQDIMOT (6 TA BOB x 2 DAQIQA)
// =========================================================================
const TOTAL_DURATION = 720; // 12:00

const presentationChapters = [
  {
    id: 'intro',
    start: 0,
    end: 120,
    title: 'Kirish — Auralis Raqamli Studiyasi va falsafamiz',
    badge: '00:00 – 02:00 • Kirish',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    highlights: ['120+ xalqaro mukofotlar', '240M+ global foydalanuvchi qamrovi', '14+ yillik tajriba va innovatsiya'],
    transcript: [
      'Assalomu alaykum! Auralis Raqamli Studiyasining o‘n ikki daqiqalik maxsus taqdimotiga xush kelibsiz.',
      'Biz — dizayn, uch o‘lchamli grafika va zamonaviy dasturlashni birlashtiruvchi ijodiy muhandislar jamoasimiz.',
      'Falsafamiz oddiy: har bir raqamli mahsulot nafaqat chiroyli ko‘rinishi, balki foydalanuvchida unutilmas hissiyot uyg‘otishi va biznesga real foyda keltirishi kerak.',
      'O‘n to‘rt yildan ortiq tajriba davomida biz bir yuz yigirmadan ziyod raqamli mukofotlarga sazovor bo‘ldik va loyihalarimiz ikki yuz qirq milliondan ortiq odamga yetib bordi.',
      'Ushbu taqdimotda biz eng yirik ishlarimiz — Nexus OS, Nova Pay, Lumina VR, Solis AI hamda ish jarayonimiz haqida batafsil hikoya qilib beramiz.',
      'Siz istalgan vaqtda pastdagi vaqt chizig‘i orqali kerakli bobga o‘tishingiz, nutq va fon musiqasi balandligini alohida boshqarishingiz mumkin.'
    ]
  },
  {
    id: 'nexus',
    start: 120,
    end: 240,
    title: 'Nexus OS — Kelajak operatsion tizimi interfeysi',
    badge: '02:00 – 04:00 • Nexus OS',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    highlights: ['+340% foydalanuvchi konversiyasi', 'Glassmorphism & WebGL UI tizimi', 'Ultra-tezkor bulutli navigatsiya'],
    transcript: [
      'Ikkinchi bobimiz eng mashhur loyihalarimizdan biri — Nexus OS bulutli operatsion tizimiga bag‘ishlanadi.',
      'Mijozimiz oldida murakkab texnik imkoniyatlarni oddiy, yengil va kelajakka xos interfeysda ko‘rsatish vazifasi turgan edi.',
      'Biz shishasimon qatlamlar, yumshoq aurora yoritishlari va uch o‘lchamli mikro-animatsiyalardan iborat yagona dizayn tizimini ishlab chiqdik.',
      'Har bir oyna, tugma va o‘tish effekti oltmish kadr sekund tezlikda silliq ishlashi uchun WebGL texnologiyasi optimallashtirildi.',
      'Natijada sayt va tizim taqdimotidan so‘ng foydalanuvchilar konversiyasi uch yuz qirq foizga oshdi.',
      'Nexus OS bugungi kunda zamonaviy dasturiy mahsulotlar uchun estetik va funksional namuna sifatida e’tirof etilmoqda.'
    ]
  },
  {
    id: 'nova',
    start: 240,
    end: 360,
    title: 'Nova Pay — Fintech va xavfsiz to‘lov ekotizimi',
    badge: '04:00 – 06:00 • Nova Pay',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1400&q=80',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    highlights: ['1.2M+ faol foydalanuvchi', 'To‘liq brend ekotizimi va identika', 'Bir necha soniyalik xavfsiz to‘lov'],
    transcript: [
      'Uchinchi bobda sizni Nova Pay fintex ekotizimi bilan tanishtiramiz.',
      'Moliyaviy ilovalarda eng muhim narsa — bu ishonch, shaffoflik va tezlikdir. Biz har bir ekranni aynan shu tamoyil asosida qurdik.',
      'Loyiha doirasida brend logotipidan tortib, mobil ilova UI/UX dizayni, virtual kartalar va xavfsiz tranzaksiya oqimlarigacha to‘liq yaratildi.',
      'Foydalanuvchi o‘z mablag‘larini real vaqtda kuzatishi, tezkor o‘tkazmalar qilishi va analitik diagrammalarni tushunishi juda osonlashtirildi.',
      'Qorong‘u rejim va yorqin binafsha-moviy urg‘ular tungi vaqtda ham ko‘zni charchatmaydigan premium muhitni yaratadi.',
      'Ishga tushirilgandan ko‘p o‘tmay, Nova Pay bir million ikki yuz mingdan ortiq faol foydalanuvchini birlashtirdi.'
    ]
  },
  {
    id: 'lumina',
    start: 360,
    end: 480,
    title: 'Lumina VR — 3D muhitlar va virtual reallik',
    badge: '06:00 – 08:00 • Lumina VR',
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1400&q=80',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    highlights: ['Awwwards g‘olibi', 'Fotorealistik 3D sahnalar', 'Interaktiv skroll va fazoviy effekt'],
    transcript: [
      'To‘rtinchi bobimiz virtual reallik va uch o‘lchamli san’at olamiga — Lumina VR loyihasiga bag‘ishlanadi.',
      'Virtual reallik ko‘zoynaklarini brauzer orqali tanishtirish uchun oddiy rasmlar yetarli emas edi. Biz tomoshabinni mahsulot ichiga olib kirishimiz kerak edi.',
      'Auralis jamoasi Blender va Three.js yordamida fotorealistik yorug‘lik, shisha refraksiyasi va interaktiv 3D muhitlarni yaratdi.',
      'Foydalanuvchi sahifani skroll qilganda, virtual qurilma har tomondan ochilib, uning ichki arxitekturasi va optik qatlamlari jonli namoyon bo‘ladi.',
      'Har bir kadr kinematografik rang tuzatish va silliq kamera harakatlari bilan boyitilgan.',
      'Ushbu ijodiy yondashuv Lumina VR loyihasiga nufuzli Awwwards mukofotini olib keldi.'
    ]
  },
  {
    id: 'solis',
    start: 480,
    end: 600,
    title: 'Solis AI — Sun’iy intellekt va avtomatlashtirish',
    badge: '08:00 – 10:00 • Solis AI',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1400&q=80',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    highlights: ['99/100 tezlik ko‘rsatkichi', 'Aqlli ma’lumotlar tahlili paneli', 'Minimalistik AI interfeys'],
    transcript: [
      'Beshinchi bobda sun’iy intellekt asosida ishlovchi Solis AI platformasi haqida so‘z yuritamiz.',
      'Katta hajmdagi ma’lumotlarni qayta ishlash ko‘pincha murakkab jadvallar bilan bog‘liq bo‘ladi. Biz esa uni sodda va aqlli qildik.',
      'Solis AI interfeysi foydalanuvchiga bir necha soniyada asosiy xulosalarni, prognozlarni va tavsiyalarni aniq grafiklarda taqdim etadi.',
      'Arxitektura to‘liq optimallashtirilgani sababli, ilova Google PageSpeed sinovida yuzdan to‘qson to‘qqiz ball tezlik ko‘rsatkichiga erishdi.',
      'Avtomatlashtirilgan ish oqimlari mijozlarimizga haftasiga o‘nlab soat vaqtni tejash imkonini berdi.',
      'Bu loyiha sun’iy intellekt va nafis dizayn qanday qilib bir-birini mukammal to‘ldirishining yaqqol isbotidir.'
    ]
  },
  {
    id: 'process',
    start: 600,
    end: 720,
    title: 'Bizning ish jarayonimiz va hamkorlik',
    badge: '10:00 – 12:00 • Hamkorlik',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=80',
    video: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    highlights: ['Tahlil → Dizayn → 3D/Kod → Launch', 'Shaffof muloqot va aniq muddat', '24 soat ichida javob'],
    transcript: [
      'Yakuniy oltinchi bobda Auralis Raqamli Studiyasi bilan hamkorlik qanday kechishini tushuntirib beramiz.',
      'Birinchi bosqich — chuqur tahlil va strategiya. Biz sizning biznes maqsadlaringiz, auditoriyangiz va raqobatchilaringizni o‘rganamiz.',
      'Ikkinchi bosqich — konsept, brending va UI/UX dizayn. Har bir sahifa va interaktiv detal siz bilan birgalikda tasdiqlanadi.',
      'Uchinchi bosqich — uch o‘lchamli grafika, zamonaviy dasturlash va tezlik optimizatsiyasi. Mahsulot barcha qurilmalarda mukammal ishlashi sinovdan o‘tkaziladi.',
      'To‘rtinchi bosqich — global ishga tushirish va texnik qo‘llab-quvvatlash. Biz sizni loyiha topshirilgandan keyin ham yolg‘iz qoldirmaymiz.',
      'Taqdimotimizni tomosha qilganingiz uchun rahmat! Agar keyingi katta loyihangizni boshlashga tayyor bo‘lsangiz, saytdagi "Loyihani boshlash" tugmasini bosing. Biz bilan bog‘laning!'
    ]
  }
];

const presState = {
  isPlaying: false,
  currentTime: 0,
  playbackRate: 1,
  voiceVolume: 0.85,
  musicVolume: 0.45,
  isMuted: false,
  selectedVoiceURI: '',
  lastChapterIdx: -1,
  lastLineIdx: -1,
  tickTimer: null,
  activeMountId: 'inlinePlayerMount'
};

function formatTime(sec) {
  const s = Math.max(0, Math.min(TOTAL_DURATION, Math.floor(sec)));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function getChapterAndLine(timeSec) {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION - 0.01, timeSec));
  const chIdx = presentationChapters.findIndex((c) => clamped >= c.start && clamped < c.end);
  const safeChIdx = chIdx >= 0 ? chIdx : presentationChapters.length - 1;
  const ch = presentationChapters[safeChIdx];
  const rel = clamped - ch.start;
  const lineDur = (ch.end - ch.start) / ch.transcript.length;
  const lineIdx = Math.min(ch.transcript.length - 1, Math.floor(rel / lineDur));
  return { chIdx: safeChIdx, lineIdx, chapter: ch, line: ch.transcript[lineIdx] };
}

function buildPlayerHTML(mountId) {
  const isModal = mountId === 'modalPlayerMount';
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch" data-mount="${mountId}">
      <div class="lg:col-span-8 flex flex-col gap-4">
        <div class="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-950 border border-white/10 shadow-2xl group">
          <video class="pres-bg-video absolute inset-0 w-full h-full object-cover opacity-65 transition-transform duration-700" muted loop playsinline preload="metadata" poster="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80">
            <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4" />
          </video>
          <img class="pres-slide-img absolute inset-0 w-full h-full object-cover opacity-35 mix-blend-screen transition-opacity duration-700 pointer-events-none" src="" alt="" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#05050b] via-[#05050b]/40 to-violet-950/30"></div>

          <div class="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
            <span class="pres-badge px-3 py-1 rounded-full text-[11px] font-semibold bg-black/60 border border-cyan-400/35 text-cyan-200 backdrop-blur-md"></span>
            <span class="pres-voice-status px-3 py-1 rounded-full text-[11px] font-medium bg-black/60 border border-white/15 text-slate-200 backdrop-blur-md">🔇 Nutq kutmoqda</span>
          </div>

          <button onclick="togglePresentationPlay()" class="pres-center-play absolute inset-0 flex items-center justify-center bg-transparent cursor-pointer focus:outline-none" aria-label="Ijro etish">
            <span class="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-cyan-400/90 to-violet-600/90 text-white flex items-center justify-center text-2xl shadow-[0_0_40px_rgba(6,182,212,0.5)] transition-transform duration-300 group-hover:scale-110">▶</span>
          </button>

          <div class="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 pointer-events-none">
            <h4 class="pres-chapter-title font-display text-lg sm:text-2xl font-bold text-white drop-shadow mb-2"></h4>
            <div class="pres-highlights hidden sm:flex flex-wrap gap-2 mb-3"></div>
            <div class="rounded-xl bg-black/75 border border-white/15 backdrop-blur-md px-3.5 py-2.5 sm:px-4 sm:py-3">
              <p class="pres-subtitle text-xs sm:text-sm md:text-[15px] text-cyan-50 leading-snug font-medium"></p>
            </div>
          </div>
        </div>

        <div class="glass-card rounded-2xl p-4 space-y-3">
          <div class="flex items-center justify-between text-xs font-mono text-slate-300">
            <span class="pres-elapsed text-cyan-300 font-semibold">00:00</span>
            <span class="pres-chapter-mini text-slate-400 truncate mx-2"></span>
            <span>12:00</span>
          </div>
          <input type="range" min="0" max="720" step="1" value="0" oninput="seekPresentation(this.value)" class="pres-seek w-full accent-cyan-400 cursor-pointer" aria-label="Taqdimot vaqt chizig‘i" />

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex items-center gap-2">
              <button onclick="togglePresentationPlay()" class="pres-play-btn btn-glow px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer">
                <span class="pres-play-icon">▶</span>
                <span class="pres-play-text">Boshlash</span>
              </button>
              <button onclick="seekRelative(-15)" class="px-3 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer" title="15 soniya orqaga">↺ 15s</button>
              <button onclick="seekRelative(15)" class="px-3 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-slate-200 cursor-pointer" title="15 soniya oldinga">15s ↻</button>
              <button onclick="togglePresentationMute()" class="pres-mute-btn px-3 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-cyan-400/30 text-xs text-cyan-200 cursor-pointer">🔊 Ovoz</button>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-[11px] text-slate-400 mr-1">Tezlik:</span>
              ${[0.85, 1, 1.15, 1.3].map((r) => `
                <button onclick="setPlaybackRate(${r})" data-rate="${r}" class="pres-rate-btn px-2.5 py-1 rounded-full text-[11px] font-semibold border border-white/10 text-slate-300 hover:bg-white/10 cursor-pointer">${r}x</button>
              `).join('')}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-white/10">
            <label class="flex items-center gap-2 text-xs text-slate-300 flex-1 min-w-0">
              <span class="whitespace-nowrap">🗣 Diktor ovozi:</span>
              <select onchange="selectNarrationVoice(this.value)" class="pres-voice-select flex-1 min-w-0 bg-[#0e0f1c] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer" aria-label="Diktor ovozini tanlash">
                <option value="">O‘zbekcha (uz-UZ) avtomatik</option>
              </select>
            </label>
            <span class="pres-voice-hint text-[11px] text-cyan-200/90 sm:text-right leading-tight"></span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/10">
            <label class="flex items-center gap-2 text-xs text-slate-300">
              <span class="whitespace-nowrap w-20">🎙 Nutq:</span>
              <input type="range" min="0" max="1" step="0.05" value="${presState.voiceVolume}" oninput="setVoiceVolume(this.value)" class="pres-voice-slider flex-1 accent-cyan-400 cursor-pointer" aria-label="Nutq ovozi balandligi" />
              <span class="pres-voice-pct w-9 text-right font-mono text-[11px] text-cyan-300">85%</span>
            </label>
            <label class="flex items-center gap-2 text-xs text-slate-300">
              <span class="whitespace-nowrap w-20">🎵 Musiqa:</span>
              <input type="range" min="0" max="1" step="0.05" value="${presState.musicVolume}" oninput="setMusicVolume(this.value)" class="pres-music-slider flex-1 accent-violet-400 cursor-pointer" aria-label="Fon musiqasi balandligi" />
              <span class="pres-music-pct w-9 text-right font-mono text-[11px] text-violet-300">45%</span>
            </label>
          </div>
        </div>
      </div>

      <div class="lg:col-span-4 flex flex-col gap-4 ${isModal ? 'max-h-[75vh] overflow-y-auto pr-1' : ''}">
        <div class="glass-card rounded-2xl p-4">
          <h5 class="font-display text-sm font-bold text-white mb-2.5 flex items-center justify-between">
            <span>Boblar (12:00)</span>
            <span class="text-[11px] font-normal text-slate-400">6 ta qism</span>
          </h5>
          <div class="space-y-1.5">
            ${presentationChapters.map((ch, idx) => `
              <button onclick="jumpToChapter(${idx})" data-ch="${idx}" class="pres-ch-btn w-full text-left px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-400/40 transition-all cursor-pointer flex items-center justify-between gap-2">
                <span class="text-xs text-slate-200 font-medium truncate">${idx + 1}. ${ch.title.split('—')[0].trim()}</span>
                <span class="font-mono text-[10px] text-cyan-300 whitespace-nowrap">${formatTime(ch.start)}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="glass-card rounded-2xl p-4 flex-1 flex flex-col min-h-[220px]">
          <h5 class="font-display text-sm font-bold text-white mb-2.5">Jonli transkript</h5>
          <div class="pres-transcript space-y-1.5 overflow-y-auto max-h-60 pr-1"></div>
        </div>
      </div>
    </div>
  `;
}

function getAllMounts() {
  return Array.from(document.querySelectorAll('[data-mount]'));
}

function mountPresentationPlayer(mountId) {
  const container = document.getElementById(mountId);
  if (!container) return;
  presState.activeMountId = mountId;
  if (!container.querySelector('[data-mount]')) {
    container.innerHTML = buildPlayerHTML(mountId);
  }
  populateVoiceSelectors();
  updatePresentationUI(false);
}

// --- Web Speech API (uz-UZ ustuvor diktor ovozi) ---
let availableVoices = [];
let preferredVoice = null;

function isUzbekVoice(v) {
  if (!v) return false;
  const lang = (v.lang || '').toLowerCase();
  const name = (v.name || '').toLowerCase();
  return lang === 'uz-uz' || lang.startsWith('uz') || name.includes('uzbek');
}

function pickBestUzbekVoice(voices) {
  if (!voices || !voices.length) return null;
  return (
    voices.find((v) => (v.lang || '').toLowerCase() === 'uz-uz') ||
    voices.find((v) => isUzbekVoice(v)) ||
    voices.find((v) => (v.lang || '').toLowerCase().startsWith('tr')) ||
    voices.find((v) => (v.lang || '').toLowerCase().startsWith('ru')) ||
    voices[0] ||
    null
  );
}

function populateVoiceSelectors() {
  getAllMounts().forEach((m) => {
    const select = m.querySelector('.pres-voice-select');
    if (select) {
      const prev = presState.selectedVoiceURI || (preferredVoice ? preferredVoice.voiceURI : '');
      select.innerHTML = !availableVoices.length
        ? `<option value="">O‘zbekcha (uz-UZ) — tizim ovozi</option>`
        : availableVoices.map((v) => {
            const tag = isUzbekVoice(v) ? ' • uz-UZ' : '';
            return `<option value="${v.voiceURI}" ${v.voiceURI === prev ? 'selected' : ''}>${v.name} (${v.lang}${tag})</option>`;
          }).join('');
    }
    const hint = m.querySelector('.pres-voice-hint');
    if (hint) {
      if (preferredVoice && isUzbekVoice(preferredVoice)) {
        hint.className = 'pres-voice-hint text-[11px] text-emerald-300 sm:text-right leading-tight';
        hint.textContent = `Faol: ${preferredVoice.name} (uz-UZ)`;
      } else if (preferredVoice) {
        hint.className = 'pres-voice-hint text-[11px] text-amber-300/95 sm:text-right leading-tight';
        hint.textContent = `uz-UZ ovozi topilmadi (hozir: ${preferredVoice.name}, ${preferredVoice.lang}).`;
      } else {
        hint.className = 'pres-voice-hint text-[11px] text-cyan-200/80 sm:text-right leading-tight';
        hint.textContent = 'Til: uz-UZ (brauzer ovozlari yuklanmoqda)';
      }
    }
  });
}

function loadSpeechVoices() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices() || [];
  availableVoices = [...voices].sort((a, b) => (isUzbekVoice(a) ? 0 : 1) - (isUzbekVoice(b) ? 0 : 1));
  preferredVoice = presState.selectedVoiceURI
    ? availableVoices.find((v) => v.voiceURI === presState.selectedVoiceURI) || pickBestUzbekVoice(availableVoices)
    : pickBestUzbekVoice(availableVoices);
  populateVoiceSelectors();
}

function selectNarrationVoice(voiceURI) {
  presState.selectedVoiceURI = voiceURI;
  preferredVoice = availableVoices.find((v) => v.voiceURI === voiceURI) || pickBestUzbekVoice(availableVoices);
  populateVoiceSelectors();
  if (presState.isPlaying) speakLine(getChapterAndLine(presState.currentTime).line);
}

if ('speechSynthesis' in window) {
  loadSpeechVoices();
  window.speechSynthesis.onvoiceschanged = loadSpeechVoices;
}

function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function speakLine(text) {
  if (!('speechSynthesis' in window)) return;
  stopSpeech();
  if (!presState.isPlaying || presState.isMuted || presState.voiceVolume <= 0) return;
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = Math.min(1.5, Math.max(0.75, presState.playbackRate));
  utter.volume = presState.voiceVolume;
  utter.lang = 'uz-UZ';
  if (preferredVoice) utter.voice = preferredVoice;
  window.speechSynthesis.speak(utter);
}

// --- Web Audio API Ambient Synth ---
let audioCtx = null, masterGain = null, synthPlaying = false, chordTimer = null, chordIndex = 0;
const ambientChords = [
  [130.81, 196.00, 246.94, 293.66],
  [110.00, 164.81, 220.00, 261.63],
  [146.83, 220.00, 261.63, 329.63],
  [98.00, 146.83, 196.00, 246.94]
];

function initAudioEngine() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = presState.isMuted ? 0 : presState.musicVolume * 0.25;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return true;
}

function playPadChord() {
  if (!audioCtx || !masterGain || !synthPlaying) return;
  const now = audioCtx.currentTime;
  const freqs = ambientChords[chordIndex % ambientChords.length];
  chordIndex++;
  freqs.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();
    osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(1100, now + 2.2);
    filter.frequency.exponentialRampToValueAtTime(420, now + 4.4);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.16, now + 1.2);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);
    osc.connect(filter);
    filter.connect(env);
    env.connect(masterGain);
    osc.start(now);
    osc.stop(now + 4.6);
  });
}

function startAmbientSynth() {
  if (!initAudioEngine() || synthPlaying) return;
  synthPlaying = true;
  updateMusicGain();
  playPadChord();
  chordTimer = setInterval(playPadChord, 4200);
}

function stopAmbientSynth() {
  synthPlaying = false;
  clearInterval(chordTimer);
  chordTimer = null;
}

function updateMusicGain() {
  if (masterGain && audioCtx) {
    masterGain.gain.setTargetAtTime(presState.isMuted ? 0 : presState.musicVolume * 0.25, audioCtx.currentTime, 0.06);
  }
}

// --- Pleyer boshqaruv funksiyalari ---
function togglePresentationPlay() {
  presState.isPlaying = !presState.isPlaying;
  if (presState.isPlaying) {
    if (presState.currentTime >= TOTAL_DURATION) presState.currentTime = 0;
    startAmbientSynth();
    const { chIdx, lineIdx, line } = getChapterAndLine(presState.currentTime);
    presState.lastChapterIdx = chIdx;
    presState.lastLineIdx = lineIdx;
    speakLine(line);
    clearInterval(presState.tickTimer);
    presState.tickTimer = setInterval(() => {
      presState.currentTime += 0.25 * presState.playbackRate;
      if (presState.currentTime >= TOTAL_DURATION) {
        presState.currentTime = TOTAL_DURATION;
        togglePresentationPlay();
        return;
      }
      updatePresentationUI(true);
    }, 250);
  } else {
    clearInterval(presState.tickTimer);
    presState.tickTimer = null;
    stopSpeech();
    stopAmbientSynth();
  }
  updatePresentationUI(false);
}

function seekPresentation(val) {
  presState.currentTime = Math.max(0, Math.min(TOTAL_DURATION, parseFloat(val) || 0));
  presState.lastLineIdx = -1;
  updatePresentationUI(presState.isPlaying);
}

function seekRelative(delta) {
  seekPresentation(presState.currentTime + delta);
}

function jumpToChapter(chIdx) {
  const ch = presentationChapters[chIdx];
  if (!ch) return;
  seekPresentation(ch.start);
  if (!presState.isPlaying) togglePresentationPlay();
}

function setPlaybackRate(rate) {
  presState.playbackRate = rate;
  if (presState.isPlaying) speakLine(getChapterAndLine(presState.currentTime).line);
  updatePresentationUI(false);
}

function togglePresentationMute() {
  presState.isMuted = !presState.isMuted;
  if (presState.isMuted) stopSpeech();
  else if (presState.isPlaying) speakLine(getChapterAndLine(presState.currentTime).line);
  updateMusicGain();
  updatePresentationUI(false);
}

function setVoiceVolume(val) {
  presState.voiceVolume = parseFloat(val);
  if (presState.voiceVolume > 0) presState.isMuted = false;
  if (presState.isPlaying && presState.voiceVolume > 0) speakLine(getChapterAndLine(presState.currentTime).line);
  else if (presState.voiceVolume === 0) stopSpeech();
  updatePresentationUI(false);
}

function setMusicVolume(val) {
  presState.musicVolume = parseFloat(val);
  if (presState.musicVolume > 0) presState.isMuted = false;
  initAudioEngine();
  updateMusicGain();
  updatePresentationUI(false);
}

function updatePresentationUI(allowSpeak = false) {
  const { chIdx, lineIdx, chapter, line } = getChapterAndLine(presState.currentTime);
  const lineChanged = chIdx !== presState.lastChapterIdx || lineIdx !== presState.lastLineIdx;
  if (allowSpeak && lineChanged && presState.isPlaying) speakLine(line);
  presState.lastChapterIdx = chIdx;
  presState.lastLineIdx = lineIdx;

  getAllMounts().forEach((m) => {
    const bgVideo = m.querySelector('.pres-bg-video');
    if (bgVideo) {
      if (bgVideo.dataset.src !== chapter.video) {
        bgVideo.dataset.src = chapter.video;
        bgVideo.src = chapter.video;
        bgVideo.load();
      }
      bgVideo.playbackRate = presState.playbackRate;
      if (presState.isPlaying && bgVideo.paused) bgVideo.play().catch(() => {});
      if (!presState.isPlaying && !bgVideo.paused) bgVideo.pause();
    }
    const slideImg = m.querySelector('.pres-slide-img');
    if (slideImg && slideImg.dataset.src !== chapter.image) {
      slideImg.dataset.src = chapter.image;
      slideImg.src = chapter.image;
    }
    m.querySelector('.pres-badge').textContent = chapter.badge;
    m.querySelector('.pres-chapter-title').textContent = chapter.title;
    m.querySelector('.pres-chapter-mini').textContent = chapter.title;
    m.querySelector('.pres-subtitle').textContent = line;
    m.querySelector('.pres-elapsed').textContent = formatTime(presState.currentTime);
    m.querySelector('.pres-seek').value = Math.floor(presState.currentTime);
    m.querySelector('.pres-highlights').innerHTML = chapter.highlights
      .map((h) => `<span class="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/10 border border-white/15 text-slate-100 backdrop-blur-sm">${h}</span>`).join('');
    m.querySelector('.pres-play-icon').textContent = presState.isPlaying ? '⏸' : '▶';
    m.querySelector('.pres-play-text').textContent = presState.isPlaying ? 'Pauza' : (presState.currentTime > 0 ? 'Davom ettirish' : 'Boshlash');
    m.querySelector('.pres-center-play').style.opacity = presState.isPlaying ? '0' : '1';
    m.querySelector('.pres-mute-btn').textContent = presState.isMuted ? '🔇 Ovoz o‘chiq' : '🔊 Ovoz yoqiq';
    m.querySelector('.pres-voice-slider').value = presState.isMuted ? 0 : presState.voiceVolume;
    m.querySelector('.pres-voice-pct').textContent = `${Math.round((presState.isMuted ? 0 : presState.voiceVolume) * 100)}%`;
    m.querySelector('.pres-music-slider').value = presState.isMuted ? 0 : presState.musicVolume;
    m.querySelector('.pres-music-pct').textContent = `${Math.round((presState.isMuted ? 0 : presState.musicVolume) * 100)}%`;
    m.querySelector('.pres-voice-status').textContent = !presState.isPlaying ? '⏸ Pauza' : (presState.isMuted ? '🔇 Nutq o‘chirilgan' : '🎙 O‘zbekcha (uz-UZ)');

    m.querySelectorAll('.pres-rate-btn').forEach((btn) => {
      btn.className = parseFloat(btn.dataset.rate) === presState.playbackRate
        ? 'pres-rate-btn px-2.5 py-1 rounded-full text-[11px] font-semibold bg-cyan-500/25 border border-cyan-400/60 text-white cursor-pointer'
        : 'pres-rate-btn px-2.5 py-1 rounded-full text-[11px] font-semibold border border-white/10 text-slate-300 hover:bg-white/10 cursor-pointer';
    });

    m.querySelectorAll('.pres-ch-btn').forEach((btn) => {
      btn.className = parseInt(btn.dataset.ch, 10) === chIdx
        ? 'pres-ch-btn w-full text-left px-3 py-2 rounded-xl border border-cyan-400/60 bg-cyan-500/15 transition-all cursor-pointer flex items-center justify-between gap-2'
        : 'pres-ch-btn w-full text-left px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:border-cyan-400/40 transition-all cursor-pointer flex items-center justify-between gap-2';
    });

    m.querySelector('.pres-transcript').innerHTML = chapter.transcript.map((tLine, i) => {
      const isCurr = i === lineIdx;
      const lineStart = Math.round(chapter.start + i * ((chapter.end - chapter.start) / chapter.transcript.length));
      return `<button onclick="seekPresentation(${lineStart})" class="w-full text-left p-2.5 rounded-xl text-xs leading-relaxed transition-all cursor-pointer ${
        isCurr ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/45 text-white font-medium' : 'bg-white/[0.03] border border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5'
      }"><span class="font-mono text-[10px] text-cyan-300 mr-1.5">${formatTime(lineStart)}</span>${tLine}</button>`;
    }).join('');
  });
}

// =========================================================================
// 3. MODALLAR, FILTR, HISOBLAGICH VA HERO 3D CANVAS
// =========================================================================
function openProjectModal() {
  document.getElementById('projectModal').classList.remove('hidden');
}

function openReelModal() {
  document.getElementById('reelModal').classList.remove('hidden');
  mountPresentationPlayer('modalPlayerMount');
  if (!presState.isPlaying) togglePresentationPlay();
}

function openProjectDetail(key) {
  const p = projectData[key];
  if (!p) return;
  document.getElementById('detailImage').src = p.image;
  document.getElementById('detailImage').alt = p.title;
  document.getElementById('detailCategory').textContent = p.category;
  document.getElementById('detailTitle').textContent = p.title;
  document.getElementById('detailDesc').textContent = p.desc;
  document.getElementById('detailResult').textContent = p.result;
  document.getElementById('detailYear').textContent = p.year;
  document.getElementById('detailModal').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  if (id === 'reelModal' && presState.isPlaying) togglePresentationPlay();
}

['projectModal', 'reelModal', 'detailModal'].forEach((id) => {
  document.getElementById(id).addEventListener('click', (e) => {
    if (e.target.id === id) closeModal(id);
  });
});

document.getElementById('inquiryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  closeModal('projectModal');
  const toast = document.getElementById('toast');
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3500);
});

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('hidden');
});

document.querySelectorAll('.mobile-link').forEach((link) => {
  link.addEventListener('click', () => document.getElementById('mobileMenu').classList.add('hidden'));
});

function filterProjects(category, btn) {
  document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach((card) => {
    card.style.display = (category === 'all' || card.dataset.category === category) ? 'block' : 'none';
  });
}

// Statistika hisoblagichi
const counters = document.querySelectorAll('.counter');
let countersStarted = false;
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      counters.forEach((counter) => {
        const target = parseInt(counter.dataset.target, 10);
        let current = 0;
        const step = target / 80;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = Math.floor(current);
          }
        }, 20);
      });
    }
  });
}, { threshold: 0.2 });
counters.forEach((c) => observer.observe(c));

// Hero 3D Canvas haykalcha
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');
let width, height, t = 0, mouseX = 0, mouseY = 0;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  width = rect.width;
  height = rect.height;
}

window.addEventListener('resize', resizeCanvas);
window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 28;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 28;
});

function drawSculpture() {
  ctx.clearRect(0, 0, width, height);
  const cx = width / 2 + mouseX * 0.5;
  const cy = height / 2 + mouseY * 0.5;
  const baseR = Math.min(width, height) * 0.31;

  const glow = ctx.createRadialGradient(cx, cy, baseR * 0.1, cx, cy, baseR * 1.4);
  glow.addColorStop(0, 'rgba(124, 58, 237, 0.35)');
  glow.addColorStop(0.5, 'rgba(6, 182, 212, 0.14)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, baseR * 1.4, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.beginPath();
    for (let j = 0; j <= 120; j++) {
      const angle = (j / 120) * Math.PI * 2;
      const wave = Math.sin(angle * 3 + t + i * 2.1) * (baseR * 0.22);
      const rx = Math.cos(angle) * (baseR + wave);
      const ry = Math.sin(angle + t * 0.25 + i) * (baseR * 0.65 + wave * 0.6);
      const x = cx + rx * Math.cos(i * 1.1 + t * 0.2) - ry * Math.sin(i * 1.1 + t * 0.2);
      const y = cy + rx * Math.sin(i * 1.1 + t * 0.2) + ry * Math.cos(i * 1.1 + t * 0.2);
      if (j === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    const grad = ctx.createLinearGradient(cx - baseR, cy - baseR, cx + baseR, cy + baseR);
    grad.addColorStop(0, i === 0 ? 'rgba(6, 182, 212, 0.9)' : 'rgba(192, 132, 252, 0.8)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.7)');
    grad.addColorStop(1, 'rgba(124, 58, 237, 0.85)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = i === 0 ? 10 : 5;
    ctx.shadowColor = i === 0 ? '#06b6d4' : '#7c3aed';
    ctx.shadowBlur = 24;
    ctx.stroke();
    ctx.restore();
  }

  for (let k = 0; k < 6; k++) {
    const a = t * 0.6 + k * 1.05;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * (baseR * 1.15), cy + Math.sin(a * 1.3) * (baseR * 0.8), k % 2 === 0 ? 4 : 2.5, 0, Math.PI * 2);
    ctx.fillStyle = k % 2 === 0 ? 'rgba(34, 211, 238, 0.9)' : 'rgba(192, 132, 252, 0.85)';
    ctx.fill();
  }

  t += 0.014;
  requestAnimationFrame(drawSculpture);
}

// Dastlabki ishga tushirish
mountPresentationPlayer('inlinePlayerMount');
window.addEventListener('load', () => {
  resizeCanvas();
  drawSculpture();
});
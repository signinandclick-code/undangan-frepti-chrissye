(function () {
  const data = window.undanganFreptiChrissye;
  if (!data) return;

  const $ = (id) => document.getElementById(id);

  // 1. Guest name from ?to=
  const params = new URLSearchParams(window.location.search);
  const rawGuest = params.get("to");
  const guestName =
    rawGuest && rawGuest.trim() ? rawGuest.trim() : "Bapak/Ibu/Saudara/i";

  document.querySelectorAll("[data-guest-name]").forEach((el) => {
    el.textContent = guestName;
  });

  // 2. Background photos & hero images
  const leftBg = $("primary-pane-bg");
  if (leftBg) leftBg.style.backgroundImage = `url('${data.photos.leftPane}')`;

  const mobileBg = $("mobile-cover-bg");
  if (mobileBg)
    mobileBg.style.backgroundImage = `url('${data.photos.mobileCover}')`;

  if ($("hero-mini-img")) $("hero-mini-img").src = data.photos.heroMini;
  if ($("hero-oval-img")) $("hero-oval-img").src = data.photos.heroOval;
  if ($("bride-img")) $("bride-img").src = data.bride.photo;
  if ($("groom-img")) $("groom-img").src = data.groom.photo;
  if ($("closing-img")) $("closing-img").src = data.photos.closing;

  // 3. Text bindings
  const setText = (id, val) => {
    const el = $(id);
    if (el && val != null) el.textContent = val;
  };

  setText("opening-blessing", data.openingBlessing);
  setText("verse-text", data.quote.text);
  setText("verse-source", data.quote.source);

  setText("bride-nick", data.bride.nick);
  setText("bride-fullname", data.bride.fullName);
  setText(
    "bride-parents",
    `${data.bride.parentsLine1}\n${data.bride.parentsLine2}`
  );

  setText("groom-nick", data.groom.nick);
  setText("groom-fullname", data.groom.fullName);
  setText(
    "groom-parents",
    `${data.groom.parentsLine1}\n${data.groom.parentsLine2}`
  );

  setText("gallery-intro", data.galleryIntro);
  setText("events-intro", data.eventsIntro);
  setText("closing-text", data.closingText);

  // Families
  const famEl = $("families-list");
  if (famEl && Array.isArray(data.families)) {
    famEl.innerHTML = data.families
      .map((f) => `<div>${escapeHtml(f)}</div>`)
      .join("");
  }

  // 4. Gallery + Lightbox
  const galleryGrid = $("gallery-grid");
  const lightbox = $("lightbox");
  const lightboxImg = $("lightbox-img");
  const lightboxClose = $("lightbox-close");

  if (galleryGrid && Array.isArray(data.photos.gallery)) {
    galleryGrid.innerHTML = data.photos.gallery
      .map((item, idx) => {
        const wideClass = idx === 3 ? " gallery-item--wide" : "";
        const delay = (idx % 4) * 120;
        return `
          <button type="button" class="gallery-item${wideClass}" data-src="${item.src}" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="${delay}" aria-label="${escapeHtml(item.alt)}">
            <img src="${item.src}" alt="${escapeHtml(item.alt)}" loading="lazy" />
          </button>
        `;
      })
      .join("");

    galleryGrid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!lightbox || !lightboxImg) return;
        lightboxImg.src = btn.dataset.src;
        lightbox.classList.add("is-open");
      });
    });
  }

  if (lightbox && lightboxClose) {
    const closeLb = () => lightbox.classList.remove("is-open");
    lightboxClose.addEventListener("click", closeLb);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLb();
    });
  }

  // 5. Agenda cards
  const agendaList = $("agenda-list");
  if (agendaList && Array.isArray(data.events)) {
    agendaList.innerHTML = data.events
      .map(
        (ev, idx) => `
        <article class="agenda-card" data-aos="${idx % 2 === 0 ? "fade-up-right" : "fade-up-left"}" data-aos-duration="1100" data-aos-delay="${idx * 120}">
          <h3 class="agenda-card__title" data-aos="zoom-out" data-aos-duration="1000" data-aos-delay="100">${escapeHtml(ev.title)}</h3>
          <div class="agenda-card__date" data-aos="fade-up" data-aos-duration="900" data-aos-delay="180">${escapeHtml(ev.date)}</div>
          <div class="agenda-card__time" data-aos="fade-up" data-aos-duration="900" data-aos-delay="240">${escapeHtml(ev.time)}</div>
          <div class="divider-line"></div>
          <div class="agenda-card__venue" data-aos="fade-up" data-aos-duration="900" data-aos-delay="300">${escapeHtml(ev.venueTitle)}</div>
          <p class="agenda-card__addr" data-aos="fade-up" data-aos-duration="900" data-aos-delay="360">${escapeHtml(ev.venueAddress)}</p>
          <div class="agenda-card__actions" data-aos="fade-up" data-aos-duration="900" data-aos-delay="420">
            <a class="btn-pill" href="${ev.mapsUrl}" target="_blank" rel="noopener noreferrer">
              Lihat Peta
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 6. Countdown & Google Calendar link
  const targetMs = new Date(data.weddingStartISO).getTime();
  function updateCountdown() {
    const now = Date.now();
    const diff = Math.max(0, targetMs - now);
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    setText("cd-days", String(days));
    setText("cd-hours", String(hours).padStart(2, "0"));
    setText("cd-mins", String(mins).padStart(2, "0"));
    setText("cd-secs", String(secs).padStart(2, "0"));
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  const calBtn = $("add-calendar-btn");
  if (calBtn) {
    const toGcal = (iso) =>
      new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const dates = `${toGcal(data.weddingStartISO)}/${toGcal(data.weddingEndISO)}`;
    const url = new URL("https://calendar.google.com/calendar/render");
    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", data.calendarTitle);
    url.searchParams.set("dates", dates);
    url.searchParams.set("details", data.calendarDetails);
    url.searchParams.set("location", data.calendarLocation);
    calBtn.href = url.toString();
  }

  // 7. Mobile Top Cover & Music
  const topCover = $("top-cover");
  const openBtn = $("open-invitation-btn");
  const audio = $("bg-music");
  const musicBtn = $("music-btn");
  let userPaused = false;

  if (audio && data.audio && data.audio.src) {
    const currentAttr = audio.getAttribute("src");
    if (currentAttr !== data.audio.src) {
      audio.src = data.audio.src;
    }
    audio.volume = 0.85;
  }

  function syncMusicBtn() {
    if (!audio || !musicBtn) return;
    musicBtn.classList.toggle("is-playing", !audio.paused);
  }

  if (audio) {
    audio.addEventListener("play", syncMusicBtn);
    audio.addEventListener("pause", syncMusicBtn);
    audio.addEventListener("ended", syncMusicBtn);
  }

  function removeUnlockListeners() {
    ["pointerdown", "touchstart", "click", "keydown", "wheel"].forEach((evt) => {
      window.removeEventListener(evt, unlockAudioOnFirstGesture, true);
    });
  }

  function playMusic() {
    if (!audio) return;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        userPaused = false;
        syncMusicBtn();
        removeUnlockListeners();
      }).catch(() => {
        syncMusicBtn();
      });
    } else {
      syncMusicBtn();
    }
  }

  function unlockAudioOnFirstGesture(e) {
    if (userPaused || !audio || !audio.paused) {
      removeUnlockListeners();
      return;
    }
    if (musicBtn && e && musicBtn.contains(e.target)) return;
    playMusic();
  }

  function toggleMusic() {
    if (!audio) return;
    if (audio.paused) {
      userPaused = false;
      playMusic();
    } else {
      userPaused = true;
      audio.pause();
      syncMusicBtn();
    }
  }

  if (musicBtn) {
    musicBtn.addEventListener("click", toggleMusic);
  }

  // Try immediate autoplay, and fall back to first user interaction if browser blocks it
  if (audio) {
    ["pointerdown", "touchstart", "click", "keydown", "wheel"].forEach((evt) => {
      window.addEventListener(evt, unlockAudioOnFirstGesture, {
        capture: true,
        passive: true,
      });
    });
    playMusic();
  }

  if (window.innerWidth < 960 && topCover) {
    document.body.classList.add("locked");
  }

  if (openBtn && topCover) {
    openBtn.addEventListener("click", () => {
      topCover.classList.add("is-opened");
      document.body.classList.remove("locked");
      userPaused = false;
      playMusic();
      // Replay hero AOS entrance right as the cover lifts away
      const heroSec = $("hero-section");
      if (heroSec) {
        const heroAos = heroSec.querySelectorAll("[data-aos]");
        heroAos.forEach((el) => el.classList.remove("aos-animate"));
        requestAnimationFrame(() => {
          setTimeout(() => {
            heroAos.forEach((el) => el.classList.add("aos-animate"));
          }, 180);
        });
      }
    });
  }

  // 8. Wishes / Ucapan (localStorage)
  const STORAGE_KEY = "ucapan_frepti_chrissye_v2";
  const wishForm = $("wish-form");
  const wishList = $("wish-list");
  const wishNameInput = $("wish-name");
  const wishStatusInput = $("wish-status");
  const wishMsgInput = $("wish-msg");

  if (wishNameInput && rawGuest && rawGuest.trim()) {
    wishNameInput.value = guestName;
  }

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {}
    return [...(data.seedWishes || [])];
  }

  function renderWishes() {
    if (!wishList) return;
    const list = loadWishes();
    wishList.innerHTML = list
      .map(
        (w) => `
        <div class="wish-item">
          <div class="wish-item__head">
            <span class="wish-item__name">${escapeHtml(w.name)}</span>
            <span class="wish-item__badge">${escapeHtml(w.status)}</span>
          </div>
          <p class="wish-item__msg">${escapeHtml(w.message)}</p>
        </div>
      `
      )
      .join("");
  }

  renderWishes();

  if (wishForm) {
    wishForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = (wishNameInput.value || "").trim();
      const status = wishStatusInput.value || "Hadir";
      const message = (wishMsgInput.value || "").trim();
      if (!name || !message) return;
      const list = loadWishes();
      list.unshift({ name, status, message, time: "Baru saja" });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      } catch {}
      wishMsgInput.value = "";
      renderWishes();
    });
  }

  // 9. Falling petals on desktop primary pane AND mobile cover
  function spawnPetals(container, count) {
    if (!container) return;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = `${(i * 7.3 + (i % 3) * 4) % 94}%`;
      p.style.animationDuration = `${10 + (i % 5) * 2.6}s`;
      p.style.animationDelay = `${-(i * 1.45)}s`;
      p.style.width = `${10 + (i % 4) * 2.5}px`;
      p.style.height = `${7 + (i % 3) * 2}px`;
      container.appendChild(p);
    }
  }
  spawnPetals($("petals-layer"), 14);
  spawnPetals($("mobile-petals-layer"), 12);

  // 10. Katsudoto-style AOS scroll animation engine (once: false)
  const aosEls = document.querySelectorAll("[data-aos]");
  aosEls.forEach((el) => {
    const dur = el.getAttribute("data-aos-duration");
    const delay = el.getAttribute("data-aos-delay");
    if (dur) el.style.setProperty("--aos-dur", `${dur}ms`);
    if (delay) el.style.setProperty("--aos-delay", `${delay}ms`);
  });

  // Static elements (top-cover & sticky primary-pane) animate in right on load
  requestAnimationFrame(() => {
    document.querySelectorAll('[data-aos-static="true"]').forEach((el) => {
      el.classList.add("aos-animate");
    });
  });

  const scrollAosEls = [...aosEls].filter(
    (el) => el.getAttribute("data-aos-static") !== "true"
  );

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aos-animate");
          } else {
            // Re-animate smoothly when scrolling back up/down (like Katsudoto once: false)
            entry.target.classList.remove("aos-animate");
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -3% 0px" }
    );
    scrollAosEls.forEach((el) => io.observe(el));
  } else {
    scrollAosEls.forEach((el) => el.classList.add("aos-animate"));
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();

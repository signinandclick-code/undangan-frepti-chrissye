"use strict";

(() => {
  const data = window.undanganFreptiChrissye;
  if (!data) return;

  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function getPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : ""), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* 1. BIND DATA TO DOM */
  qsa("[data-bind]").forEach((el) => {
    const val = getPath(data, el.dataset.bind);
    if (val) el.textContent = val;
  });

  if (data.photos) {
    if (data.photos.cover) qs("#cover-photo").src = data.photos.cover;
    if (data.photos.quote) qs("#quote-photo").src = data.photos.quote;
    if (data.photos.countdown) qs("#countdown-photo").src = data.photos.countdown;
    if (data.photos.closing) qs("#closing-photo").src = data.photos.closing;
  }
  if (data.bride?.photo) qs("#bride-photo").src = data.bride.photo;
  if (data.groom?.photo) qs("#groom-photo").src = data.groom.photo;

  if (data.bride?.instagram) {
    const a = qs("#bride-ig");
    a.href = data.bride.instagram;
    a.hidden = false;
  }
  if (data.groom?.instagram) {
    const a = qs("#groom-ig");
    a.href = data.groom.instagram;
    a.hidden = false;
  }

  /* 2. GUEST NAME FROM ?to= */
  const params = new URLSearchParams(window.location.search);
  const rawGuest = (params.get("to") || params.get("kepada") || "").trim();
  const guestName = rawGuest ? rawGuest.slice(0, 80) : "Nama Tamu";
  qs("#guest-name").textContent = guestName;
  if (rawGuest) {
    qs("#rsvp-name").value = guestName;
  }

  /* 3. GOOGLE CALENDAR LINK */
  function toGoogleDate(iso) {
    return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }
  const calUrl =
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(data.calendarTitle)}` +
    `&dates=${toGoogleDate(data.weddingStartISO)}/${toGoogleDate(data.weddingEndISO)}` +
    `&details=${encodeURIComponent(data.calendarDetails)}` +
    `&location=${encodeURIComponent(data.calendarLocation)}`;
  qs("#save-calendar-link").href = calUrl;

  /* 4. RENDER CLASSICAL ROMAN ARCH EVENT CARDS WITH EXACT VINTAGE-06 REVEALS */
  const eventsContainer = qs("#events-container");
  const pinSvg =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';

  eventsContainer.innerHTML = (data.events || [])
    .map(
      (ev, idx) => `
      <article class="arch-card" id="acara-${idx + 1}">
        <div class="arch-orn arch-orn--leaf-l idb-reveal idb-ef zoom-bottom-left" data-reveal-duration="2000" aria-hidden="true">
          <div class="fla1"><img src="assets/ornamen/bunga-a2.webp" alt="" /></div>
        </div>
        <div class="arch-orn arch-orn--leaf-r idb-reveal idb-ef zoom-bottom-right" data-reveal-duration="2000" aria-hidden="true">
          <div class="orn-flip"><div class="fla1"><img src="assets/ornamen/bunga-a2.webp" alt="" /></div></div>
        </div>
        <div class="arch-orn arch-orn--rose-l idb-reveal idb-ef zoom-bottom-left" data-reveal-duration="2000" aria-hidden="true">
          <div class="flb1"><img src="assets/ornamen/bunga-a3.webp" alt="" /></div>
        </div>
        <div class="arch-orn arch-orn--rose-r idb-reveal idb-ef zoom-bottom-right" data-reveal-duration="2000" aria-hidden="true">
          <div class="orn-flip"><div class="flb1"><img src="assets/ornamen/bunga-a3.webp" alt="" /></div></div>
        </div>

        <div class="arch-card__content">
          <h2 class="arch-card__title idb-reveal idb-ef zoom-down" data-reveal-duration="2000">${escapeHtml(ev.title)}</h2>
          <p class="arch-card__date idb-reveal idb-ef zoom-down" data-reveal-duration="2000">${escapeHtml(ev.date)}</p>
          <p class="arch-card__time idb-reveal idb-ef zoom-down" data-reveal-duration="2000">${escapeHtml(ev.time)}</p>

          <div class="arch-pin-divider idb-reveal idb-ef zoom-down" data-reveal-duration="2000">
            <span></span>${pinSvg}<span></span>
          </div>

          <p class="arch-card__venue-label idb-reveal idb-ef zoom-down" data-reveal-duration="2000">
            Tempat :
            <strong class="arch-card__venue-name">${escapeHtml(ev.venueTitle)}</strong>
            ${ev.venueNote ? `<span>${escapeHtml(ev.venueNote)}</span>` : ""}
          </p>

          <div class="idb-reveal idb-ef zoom-down" data-reveal-duration="2000">
            <a
              class="btn-pill-emerald"
              href="${escapeHtml(ev.mapsUrl)}"
              target="_blank"
              rel="noopener"
            >
              ${pinSvg.replace("viewBox", 'width="14" height="14" fill="currentColor" viewBox')}
              Lihat Lokasi
            </a>
          </div>
        </div>

        <img class="arch-card__base" src="assets/ornamen/frame4-divider.webp" alt="" aria-hidden="true" />
        <div class="arch-orn arch-orn--garland idb-reveal idb-ef zoom-out" data-reveal-duration="2000" aria-hidden="true">
          <div class="pluse1"><img src="assets/ornamen/bunga6.webp" alt="" /></div>
        </div>
      </article>
    `
    )
    .join("");

  /* 5. RENDER LOVE STORY (zoom-up 2500ms, 0/180/360ms exact!) & GALLERY */
  if (data.loveStory?.enabled) {
    if (data.loveStory.photo) qs("#story-photo-img").src = data.loveStory.photo;
    qs("#story-list").innerHTML = (data.loveStory.chapters || [])
      .map(
        (ch, idx) => `
        <div class="story-item idb-reveal idb-ef zoom-up" data-reveal-duration="2500" data-reveal-delay="${idx * 180}">
          <h3 class="story-item__title">${escapeHtml(ch.title)}</h3>
          <p class="story-item__body">${escapeHtml(ch.body)}</p>
        </div>
      `
      )
      .join("");
  } else {
    qs("#story-wrap").hidden = true;
  }

  const galleryGrid = qs("#gallery-grid");
  galleryGrid.innerHTML = (data.photos?.gallery || [])
    .map(
      (item, idx) => `
      <button
        type="button"
        class="gallery-card idb-reveal idb-ef zoom-down"
        data-reveal-duration="2000"
        data-reveal-delay="${(idx % 2) * 160}"
        data-lightbox-src="${escapeHtml(item.src)}"
        data-lightbox-alt="${escapeHtml(item.alt)}"
        aria-label="Lihat ${escapeHtml(item.alt)}"
      >
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" />
      </button>
    `
    )
    .join("");

  /* 6. RENDER AMPLOP DIGITAL */
  const giftPanelInner = qs("#gift-panel-inner");
  const giftParts = [];
  (data.gift?.accounts || []).forEach((acc) => {
    giftParts.push(`
      <div class="atm-card">
        <div class="atm-card__top">
          <img class="atm-card__chip" src="assets/ornamen/chip-atm.png" alt="Chip" />
          <span class="atm-card__bank">${escapeHtml(acc.bank)}</span>
        </div>
        <p class="atm-card__number">${escapeHtml(acc.number)}</p>
        <p class="atm-card__holder">${escapeHtml(acc.holder)}</p>
        <div class="atm-card__footer">
          ${acc.isPlaceholder ? '<span class="badge-sample">Data contoh</span>' : "<span></span>"}
          <button type="button" class="btn-copy" data-copy="${escapeHtml(acc.number.replace(/\s+/g, ""))}">
            Salin No. Rek
          </button>
        </div>
      </div>
    `);
  });

  if (data.gift?.shipping?.enabled) {
    const sh = data.gift.shipping;
    giftParts.push(`
      <div class="shipping-card">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#234A3C" aria-hidden="true">
          <path d="M20 7h-2.2A3 3 0 0 0 15 3a3.2 3.2 0 0 0-3 1.9A3.2 3.2 0 0 0 9 3a3 3 0 0 0-2.8 4H4a2 2 0 0 0-2 2v3h9V9h2v3h9V9a2 2 0 0 0-2-2zM9 5a1 1 0 0 1 1 1v1H8a1 1 0 0 1 1-2zm6 0a1 1 0 0 1 1 2h-2V6a1 1 0 0 1 1-1zM3 14v5a2 2 0 0 0 2 2h6v-7H3zm10 0v7h6a2 2 0 0 0 2-2v-5h-8z"/>
        </svg>
        <p class="shipping-card__title">Kirim Hadiah</p>
        <p><strong>Nama Penerima :</strong> ${escapeHtml(sh.receiver)}</p>
        <p><strong>No. HP :</strong> ${escapeHtml(sh.phone)}</p>
        <p><strong>Alamat :</strong> ${escapeHtml(sh.address)}</p>
      </div>
    `);
  }
  giftPanelInner.innerHTML = giftParts.join("");

  const toggleGiftBtn = qs("#toggle-gift");
  const giftPanel = qs("#gift-panel");
  toggleGiftBtn.addEventListener("click", () => {
    const open = giftPanel.classList.toggle("is-open");
    toggleGiftBtn.setAttribute("aria-expanded", String(open));
    giftPanel.setAttribute("aria-hidden", String(!open));
    toggleGiftBtn.textContent = open ? "Tutup" : "Klik Disini";
  });

  /* 7. TOAST & COPY HELPER */
  const toastEl = qs("#toast");
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2400);
  }

  document.addEventListener("click", async (ev) => {
    const btn = ev.target.closest("[data-copy]");
    if (!btn) return;
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Nomor rekening disalin");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Nomor rekening disalin");
    }
  });

  /* 8. LIGHTBOX */
  const lightbox = qs("#lightbox");
  const lightboxImg = qs("#lightbox-img");
  galleryGrid.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-lightbox-src]");
    if (!btn) return;
    lightboxImg.src = btn.dataset.lightboxSrc;
    lightboxImg.alt = btn.dataset.lightboxAlt || "";
    lightbox.classList.add("is-open");
  });
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxImg.removeAttribute("src");
  }
  qs("#lightbox-close").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (ev) => {
    if (ev.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
  });

  /* 9. LIVE COUNTDOWN */
  const targetTs = new Date(data.weddingStartISO).getTime();
  function updateCountdown() {
    const diff = Math.max(0, targetTs - Date.now());
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    qs("#cd-days").textContent = String(days).padStart(2, "0");
    qs("#cd-hours").textContent = String(hours).padStart(2, "0");
    qs("#cd-minutes").textContent = String(minutes).padStart(2, "0");
    qs("#cd-seconds").textContent = String(seconds).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* 10. RSVP & WISHES */
  const STORAGE_KEY = "undangan_frepti_chrissye_wishes_v1";
  let selectedStatus = "Hadir";

  qsa(".rsvp-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedStatus = btn.dataset.status;
      qsa(".rsvp-choice").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  function loadWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved) && saved.length) return saved;
    } catch {}
    return data.seedWishes || [];
  }

  function renderWishes(items) {
    qs("#wishes-list").innerHTML = items
      .map((item) => {
        const isYes = item.status === "Hadir";
        return `
          <div class="wish-item">
            <div class="wish-item__head">
              <span class="wish-item__name">${escapeHtml(item.name)}</span>
              <span class="wish-item__badge ${isYes ? "wish-item__badge--yes" : "wish-item__badge--no"}">
                ${escapeHtml(item.status)}
              </span>
            </div>
            <p class="wish-item__msg">${escapeHtml(item.message)}</p>
            <p class="wish-item__time">${escapeHtml(item.time || "Baru saja")}</p>
          </div>
        `;
      })
      .join("");
  }

  renderWishes(loadWishes());

  qs("#rsvp-form").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const nameEl = qs("#rsvp-name");
    const msgEl = qs("#rsvp-message");
    const fb = qs("#rsvp-feedback");
    const name = nameEl.value.trim();
    const message = msgEl.value.trim();

    if (!name || !message) {
      fb.textContent = "Mohon isi nama dan ucapan terlebih dahulu.";
      return;
    }

    const nowLabel = new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date());

    const current = loadWishes();
    const next = [{ name, status: selectedStatus, message, time: nowLabel }, ...current].slice(0, 60);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    renderWishes(next);
    msgEl.value = "";
    fb.textContent = "Terima kasih, ucapan & konfirmasi kehadiran Anda tercatat.";
    showToast("Ucapan berhasil dikirim");
  });

  /* 11. EXACT VINTAGE-06 REVEAL-PRO ENGINE (DIRECTIONAL + 2000ms BLOOM + RE-PLAY) */
  function applyRevealTiming(el) {
    const dur = parseInt(el.getAttribute("data-reveal-duration") || "2000", 10);
    const del = parseInt(el.getAttribute("data-reveal-delay") || "0", 10);
    el.style.setProperty("--reveal-dur", dur + "ms");
    el.style.setProperty("--reveal-delay", del + "ms");
  }

  // Trigger cover + desktop split entrance immediately on first paint (elements have 200..1000ms CSS delays)
  qsa(".idb-cover-el").forEach(applyRevealTiming);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      qsa(".idb-cover-el").forEach((el) => el.classList.add("active"));
    });
  });

  const revealEls = qsa(".idb-reveal.idb-ef");
  revealEls.forEach(applyRevealTiming);

  let lastScrollY = window.scrollY || 0;
  let scrollDir = "down";
  let rafPending = false;
  let revealsArmed = false;

  function getLayoutBounds(el, scrollY) {
    let top = 0;
    let node = el;
    while (node) {
      top += node.offsetTop || 0;
      node = node.offsetParent;
    }
    const h = el.offsetHeight || 1;
    const relTop = top - scrollY;
    return { top: relTop, bottom: relTop + h };
  }

  function updateScrollReveals() {
    rafPending = false;
    if (!revealsArmed) return;

    const vh = window.innerHeight || 0;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const offset = 10;

    revealEls.forEach((el) => {
      const box = getLayoutBounds(el, scrollY);
      const inView = box.top < vh - offset && box.bottom > 0;

      if (inView) {
        if (!el.classList.contains("active")) {
          if (scrollDir === "up") {
            el.classList.add("idb-reveal-static", "active");
          } else {
            el.classList.remove("idb-reveal-static");
            el.classList.add("idb-reveal-animating", "active");
            const dur = parseInt(el.getAttribute("data-reveal-duration") || "2000", 10);
            const del = parseInt(el.getAttribute("data-reveal-delay") || "0", 10);
            clearTimeout(el.__revTimer);
            el.__revTimer = setTimeout(() => el.classList.remove("idb-reveal-animating"), dur + del + 150);
          }
        }
      } else if (box.top >= vh) {
        // Reset elements below viewport so scrolling down replays the full 2000ms bloom
        clearTimeout(el.__revTimer);
        el.classList.remove("active", "idb-reveal-static", "idb-reveal-animating");
      }
    });
  }

  function onScroll() {
    const y = window.scrollY || 0;
    if (y - lastScrollY > 3) {
      scrollDir = "down";
      lastScrollY = y;
    } else if (lastScrollY - y > 3) {
      scrollDir = "up";
      lastScrollY = y;
    }
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateScrollReveals);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => {
    if (revealsArmed && !rafPending) {
      rafPending = true;
      requestAnimationFrame(updateScrollReveals);
    }
  }, { passive: true });

  /* 12. AUDIO + COVER OPENING + HERO VIDEO (PLAY ONCE) + 11s ZOOM-OUT HERO REVEAL */
  const audio = qs("#bg-music");
  const musicBtn = qs("#music-toggle");
  const iconPause = qs("#music-icon-pause");
  const iconPlay = qs("#music-icon-play");
  const coverEl = qs("#sec");
  const heroVideo = qs("#hero-video");
  const heroText = qs("#hero-text");
  const heroTint = qs("#hero-tint");
  let wasPlayingBeforeHide = false;
  let heroRevealed = false;

  applyRevealTiming(heroText);

  function revealHeroText() {
    if (heroRevealed) return;
    heroRevealed = true;
    heroTint.classList.add("is-visible");
    heroText.classList.add("idb-reveal-animating", "active", "is-visible");
    setTimeout(() => heroText.classList.remove("idb-reveal-animating"), 2200);
  }

  function syncMusicUi() {
    const playing = !audio.paused;
    musicBtn.classList.toggle("is-playing", playing);
    iconPause.hidden = !playing;
    iconPlay.hidden = playing;
  }

  async function tryPlayMusic() {
    try {
      audio.volume = 0.72;
      await audio.play();
    } catch {}
    syncMusicUi();
  }

  musicBtn.addEventListener("click", async () => {
    if (audio.paused) {
      await tryPlayMusic();
    } else {
      audio.pause();
      syncMusicUi();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      wasPlayingBeforeHide = !audio.paused;
      if (wasPlayingBeforeHide) audio.pause();
      syncMusicUi();
    } else if (wasPlayingBeforeHide) {
      tryPlayMusic();
    }
  });

  /* Viewport-scoped botanical & Lottie animation controller (keeps mobile at 60fps!) */
  let birdsLoaded = false;
  let birdsAnim = null;
  let coupleInView = false;

  function loadBirdsLazy() {
    if (birdsLoaded || !qs("#lottie-birds")) return;
    birdsLoaded = true;
    const initBirds = () => {
      if (!window.lottie) return;
      try {
        birdsAnim = window.lottie.loadAnimation({
          container: qs("#lottie-birds"),
          renderer: "svg",
          loop: true,
          autoplay: coupleInView,
          path: "assets/media/bird-hitam.json",
        });
      } catch {}
    };
    if (window.lottie) {
      initBirds();
      return;
    }
    const sc = document.createElement("script");
    sc.src = "assets/media/lottie.min.js";
    sc.async = true;
    sc.onload = initBirds;
    document.body.appendChild(sc);
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-inview", entry.isIntersecting);
          if (entry.target.id === "mempelai") {
            coupleInView = entry.isIntersecting;
            if (birdsAnim) {
              if (entry.isIntersecting) birdsAnim.play();
              else birdsAnim.pause();
            }
          }
        });
      },
      { rootMargin: "120px 0px 120px 0px", threshold: 0.01 }
    );
    qsa("section, .arch-card").forEach((sec) => sectionObserver.observe(sec));
  } else {
    qsa("section, .arch-card").forEach((sec) => sec.classList.add("is-inview"));
  }

  // Start gentle background prebuffering of hero video AFTER page CSS/JS is ready
  setTimeout(() => {
    if (heroVideo && !opened) {
      heroVideo.preload = "auto";
    }
  }, 500);

  let opened = false;
  let heroVideoEnded = false;

  function startHeroVideo() {
    if (!heroVideo || heroVideoEnded) return;
    heroVideo.muted = true;
    heroVideo.defaultMuted = true;
    heroVideo.playsInline = true;
    heroVideo.setAttribute("muted", "");
    heroVideo.setAttribute("playsinline", "");
    heroVideo.setAttribute("webkit-playsinline", "");

    // Safe isolated seek ONLY if already loaded and not near 0
    if (heroVideo.readyState >= 1 && heroVideo.currentTime > 0.4) {
      try {
        heroVideo.currentTime = 0;
      } catch {}
    }

    const attemptPlay = () => {
      if (heroVideoEnded || !heroVideo.paused) return;
      try {
        const p = heroVideo.play();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } catch {}
    };

    heroVideo.preload = "auto";
    attemptPlay();
    heroVideo.addEventListener("loadeddata", attemptPlay, { once: true });
    heroVideo.addEventListener("canplay", attemptPlay, { once: true });
  }

  function openInvitation() {
    if (opened) return;
    opened = true;

    coverEl.classList.add("is-open");
    document.body.classList.remove("cover-locked");
    musicBtn.classList.add("is-visible");
    window.scrollTo(0, 0);

    setTimeout(() => {
      coverEl.style.visibility = "hidden";
      coverEl.style.display = "none";
    }, 1550);

    // Play In My Imagination immediately on click gesture
    tryPlayMusic();
    loadBirdsLazy();

    // Play vintage-06-garden-motion.mp4 ONCE reliably even on slow mobile networks
    if (heroVideo) {
      heroVideo.addEventListener("timeupdate", function onTime() {
        if (heroVideo.currentTime >= 11.2) {
          heroVideo.removeEventListener("timeupdate", onTime);
          revealHeroText();
        }
      });
      heroVideo.addEventListener(
        "ended",
        () => {
          heroVideoEnded = true;
          revealHeroText();
        },
        { once: true }
      );
      startHeroVideo();
    }

    // Fallback 12000ms timer (exact sync with medallion frame opening at ~11.2-12s)
    setTimeout(revealHeroText, 12000);

    revealsArmed = true;
    scrollDir = "down";
    setTimeout(updateScrollReveals, 120);

    // If URL explicitly targeted a section hash like #date, scroll after opening
    if (window.location.hash && window.location.hash !== "#hero") {
      const target = qs(window.location.hash);
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 1800);
      }
    }
  }

  qs("#open-invitation").addEventListener("click", openInvitation);
})();

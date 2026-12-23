(() => {
  const MAP_URL = "https://maps.app.goo.gl/FkLD4LPti3uFMh2SA";
  const EVENT_START_ISO = "2026-12-27T17:00:00+05:30";

  const i18n = {
    hi: {
      title: "शाहिद & रुखसार — सगाई समारोह निमंत्रण | 27 दिसंबर 2026",
      overlayKicker: "सगाई समारोह का सादर निमंत्रण",
      coupleDisplay: 'शाहिद <span class="amp-heart">&amp;</span> रुखसार',
      coupleFooter: 'शाहिद <span class="amp-heart">&amp;</span> रुखसार',
      overlayDate: "रविवार • 27 दिसंबर 2026 • शाम 5:00 बजे",
      monogram: "शा • रु",
      openBtn: "निमंत्रण खोलें",
      printShort: "प्रिंट",
      bismillahSub: "अल्लाह के नाम से जो बड़ा मेहरबान, निहायत रहम वाला है",
      openingVerse:
        "अल्लाह तआला के फ़ज़्ल व करम से,<br />हमें आपको हमारे सगाई समारोह में शामिल होने के लिए<br />सादर आमंत्रित करते हुए अपार ख़ुशी हो रही है।",
      ceremonyBadge: "रस्म-ए-सगाई • सादर निमंत्रण",
      month: "दिसंबर",
      weekday: "रविवार",
      dayNum: "27",
      time: "शाम 5:00 बजे",
      year: "2026",
      closingVerse:
        "कृपया इस ख़ास तारीख़ को सहेज कर रखें और ख़ुशियों,<br />दुआओं और अपनेपन से भरी इस यादगार शाम में<br />शामिल होकर हमें अपनी दुआओं से नवाज़ें।",
      venueShort: "गोल्डन मिस्ट, सांगली",
      venueHint: "मैप के लिए क्लिक करें",
      scanLabel: "स्कैन करें",
      viewMapBtn: "गूगल मैप व दिशा देखें",
      saveDateBtn: "तारीख़ सेव करें",
      countdownTitle: "शुभ घड़ी में शेष समय",
      countdownSub: "रविवार, 27 दिसंबर 2026 • शाम 5:00 बजे",
      days: "दिन",
      hours: "घंटे",
      minutes: "मिनट",
      seconds: "सेकंड",
      countdownDone: "✨ आज वह ख़ूबसूरत दिन आ गया है! आपका हार्दिक स्वागत है। ✨",
      scheduleTitle: "समारोह की रूपरेखा",
      slot1Time: "शाम 5:00 बजे",
      slot1Title: "इस्तक़बाल और स्वागत",
      slot1Desc: "मेहमानों का प्यार भरा स्वागत व मुलाक़ात",
      slot2Time: "शाम 6:00 बजे",
      slot2Title: "रस्म-ए-सगाई व दुआ",
      slot2Desc: "बड़ों की दुआओं के साथ मंगनी की रस्म",
      slot3Time: "शाम 7:30 बजे",
      slot3Title: "दावत-ए-आम",
      slot3Desc: "परिवार व दोस्तों के साथ ख़ुशियों भरी दावत",
      venueEyebrow: "कार्यक्रम स्थल",
      venueTitle: "गोल्डन मिस्ट, सांगली",
      venueAddress: "आकाशवाणी केंद्र के पीछे, साई मंदिर रोड, राम नगर, सांगली, महाराष्ट्र 416416",
      qrTitle: "सीधा रास्ता पाएं",
      qrDesc: "अपने मोबाइल कैमरे से यह QR कोड स्कैन करें और तुरंत गूगल मैप खोलें।",
      landmarkLabel: "प्रमुख पहचान (Landmark)",
      landmarkText: "आकाशवाणी केंद्र (All India Radio) के पीछे, साई मंदिर रोड, राम नगर, सांगली",
      openMapBtn: "गूगल मैप पर दिशा खोलें",
      copyAddrBtn: "पता कॉपी करें",
      addCalBtn: "कैलेंडर में जोड़ें",
      shareBtn: "WhatsApp पर शेयर करें",
      contactEyebrow: "निमंत्रक व संपर्क सूत्र",
      contactTitle: "किसी भी जानकारी हेतु संपर्क करें",
      host1Name: "लालचंद नदाफ़",
      host2Name: "चाँदसो नदाफ़",
      host3Name: "रफ़ीक नदाफ़",
      host4Name: "सोहेल नदाफ़",
      callBtn: "कॉल करें",
      footerNote: "आपकी दुआओं और उपस्थिति की स्नेहपूर्ण प्रतीक्षा में",
      footerMeta: "27 दिसंबर 2026 • गोल्डन मिस्ट, सांगली",
      printFullBtn: "🖨️ निमंत्रण कार्ड प्रिंट / PDF सेव करें",
      toastCopiedAddr: "पता कॉपी हो गया!",
      toastCalDownloaded: "कैलेंडर फ़ाइल (.ics) डाउनलोड हो गई!",
    },
    en: {
      title: "Shahid & Rukhasar — Engagement Invitation | 27 December 2026",
      overlayKicker: "Engagement Ceremony Invitation",
      coupleDisplay: 'Shahid <span class="amp-heart">&amp;</span> Rukhasar',
      coupleFooter: 'Shahid <span class="amp-heart">&amp;</span> Rukhasar',
      overlayDate: "Sunday • 27 December 2026 • 05:00 PM",
      monogram: "S • R",
      openBtn: "Open Invitation",
      printShort: "Print",
      bismillahSub: "In the name of Allah, the Most Gracious, the Most Merciful",
      openingVerse:
        "With the blessings of Allah,<br />we are delighted to invite you to celebrate<br />our engagement ceremony with us.",
      ceremonyBadge: "Engagement Ceremony",
      month: "December",
      weekday: "Sunday",
      dayNum: "27",
      time: "At 05:00 PM",
      year: "2026",
      closingVerse:
        "Please save the date and join us for a<br />memorable gathering filled with joy, prayers,<br />and togetherness.",
      venueShort: "Golden Mist, Sangli",
      venueHint: "Click for Google Map",
      scanLabel: "Scan Map",
      viewMapBtn: "View Google Map & Directions",
      saveDateBtn: "Save the Date",
      countdownTitle: "Counting Down to Our Celebration",
      countdownSub: "Sunday, 27 December 2026 • 05:00 PM IST",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      countdownDone: "✨ Today is the joyous day! We warmly welcome you. ✨",
      scheduleTitle: "Evening Schedule",
      slot1Time: "05:00 PM",
      slot1Title: "Welcome & Arrivals",
      slot1Desc: "Warm greetings and family gathering",
      slot2Time: "06:00 PM",
      slot2Title: "Engagement Ceremony & Dua",
      slot2Desc: "Ring exchange with elders’ prayers and blessings",
      slot3Time: "07:30 PM",
      slot3Title: "Dinner & Celebration",
      slot3Desc: "Festive meal filled with joy and togetherness",
      venueEyebrow: "Venue",
      venueTitle: "Golden Mist, Sangli",
      venueAddress: "Behind Akashvani Kendra, Sai Mandir Road, Ram Nagar, Sangli, Maharashtra 416416",
      qrTitle: "Scan for Directions",
      qrDesc: "Scan this QR code with your phone camera to open the exact pin on Google Maps.",
      landmarkLabel: "Landmark",
      landmarkText: "Behind Akashvani Kendra (All India Radio), Sai Mandir Road, Ram Nagar, Sangli",
      openMapBtn: "Open in Google Maps",
      copyAddrBtn: "Copy Address",
      addCalBtn: "Add to Calendar",
      shareBtn: "Share on WhatsApp",
      contactEyebrow: "Hosts & Contact",
      contactTitle: "For Any Assistance, Please Contact",
      host1Name: "Lalchand Nadaf",
      host2Name: "Chandso Nadaf",
      host3Name: "Rafik Nadaf",
      host4Name: "Sohel Nadaf",
      callBtn: "Call Now",
      footerNote: "Awaiting your prayers and gracious presence",
      footerMeta: "27 December 2026 • Golden Mist, Sangli",
      printFullBtn: "🖨️ Print Invitation / Save as PDF",
      toastCopiedAddr: "Address copied to clipboard!",
      toastCalDownloaded: "Calendar file (.ics) downloaded!",
    },
  };

  let currentLang = "hi";

  const overlay = document.getElementById("openingOverlay");
  const openCardBtn = document.getElementById("openCardBtn");
  const openCardTextBtn = document.getElementById("openCardTextBtn");
  const langToggle = document.getElementById("langToggle");
  const toastEl = document.getElementById("toast");

  /* ---------- Toast helper ---------- */
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- Soft Harp Chime via Web Audio API (no external file) ---------- */
  function playSoftChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.11);
        gain.gain.setValueAtTime(0.0001, ctx.currentTime + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + i * 0.11 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + i * 0.11 + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.11);
        osc.stop(ctx.currentTime + i * 0.11 + 1.2);
      });
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  /* ---------- Envelope / Wax Seal Reveal ---------- */
  function openInvitation() {
    if (overlay.classList.contains("is-open")) return;
    playSoftChime();
    overlay.classList.add("is-open");
    document.body.classList.remove("envelope-locked");
    triggerPetalBurst();
  }

  openCardBtn.addEventListener("click", openInvitation);
  openCardTextBtn.addEventListener("click", openInvitation);

  /* ---------- Language Toggle ---------- */
  function applyLanguage(lang) {
    currentLang = lang;
    const dict = i18n[lang];
    document.documentElement.lang = lang;
    document.body.classList.toggle("lang-hi", lang === "hi");
    document.body.classList.toggle("lang-en", lang === "en");
    document.title = dict.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-lang-label") === lang);
    });
  }

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "hi" ? "en" : "hi");
  });

  /* ---------- Live Countdown Timer ---------- */
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  const countdownGrid = document.getElementById("countdownGrid");
  const countdownDone = document.getElementById("countdownDone");

  const targetTime = new Date(EVENT_START_ISO).getTime();

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      countdownGrid.classList.add("hidden");
      countdownDone.classList.remove("hidden");
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    cdDays.textContent = pad(days);
    cdHours.textContent = pad(hours);
    cdMinutes.textContent = pad(mins);
    cdSeconds.textContent = pad(secs);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- Copy Address ---------- */
  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  document.getElementById("copyAddressBtn").addEventListener("click", () => {
    const addr =
      currentLang === "hi"
        ? `गोल्डन मिस्ट, आकाशवाणी केंद्र के पीछे, साई मंदिर रोड, राम नगर, सांगली, महाराष्ट्र 416416\nGoogle Map: ${MAP_URL}`
        : `Golden Mist, Behind Akashvani Kendra, Sai Mandir Road, Ram Nagar, Sangli, Maharashtra 416416\nGoogle Map: ${MAP_URL}`;
    copyText(addr, i18n[currentLang].toastCopiedAddr);
  });

  /* ---------- Add to Calendar (.ics download) ---------- */
  function downloadICS() {
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Shahid-Rukhasar Engagement//HI",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:shahid-rukhasar-engagement-20261227@invitation",
      "DTSTAMP:20261223T070000Z",
      "DTSTART:20261227T113000Z",
      "DTEND:20261227T163000Z",
      "SUMMARY:शाहिद & रुखसार — सगाई समारोह (Shahid & Rukhasar Engagement)",
      `DESCRIPTION:अल्लाह के फ़ज़्ल व करम से शाहिद और रुखसार के सगाई समारोह में आपका सादर स्वागत है।\\nGoogle Map: ${MAP_URL}`,
      "LOCATION:Golden Mist, Behind Akashvani Kendra, Sai Mandir Road, Ram Nagar, Sangli, Maharashtra 416416",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Shahid-Rukhasar-Engagement-27-Dec-2026.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(i18n[currentLang].toastCalDownloaded);
  }

  document.getElementById("saveCalendarBtn").addEventListener("click", downloadICS);
  document.getElementById("saveCalendarBtnTop").addEventListener("click", downloadICS);

  /* ---------- WhatsApp Share ---------- */
  document.getElementById("shareWhatsappBtn").addEventListener("click", () => {
    const shareText =
      currentLang === "hi"
        ? `बिमिल्लाहिर्रहमानिर्रहीम 🤍\n\nअल्लाह तआला के फ़ज़्ल व करम से,\nहमें आपको *शाहिद & रुखसार* के सगाई समारोह में सादर आमंत्रित करते हुए अपार ख़ुशी हो रही है।\n\n📅 रविवार, 27 दिसंबर 2026\n🕔 शाम 5:00 बजे से\n📍 गोल्डन मिस्ट, राम नगर, सांगली\n\n🗺️ Google Map लोकेशन:\n${MAP_URL}\n\n📞 संपर्क सूत्र:\nलालचंद नदाफ़: 9881875827\nचाँदसो नदाफ़: 9970760160\nरफ़ीक नदाफ़: 9421108620\nसोहेल नदाफ़: 9359652240\n\nकृपया अपनी दुआओं के साथ ज़रूर पधारें! ✨`
        : `Bismillah-ir-Rahman-ir-Rahim 🤍\n\nWith the blessings of Allah, we are delighted to invite you to celebrate the engagement ceremony of *Shahid & Rukhasar*.\n\n📅 Sunday, 27 December 2026\n🕔 05:00 PM onwards\n📍 Golden Mist, Ram Nagar, Sangli\n\n🗺️ Google Map Location:\n${MAP_URL}\n\n📞 Contact:\nLalchand Nadaf: 9881875827\nChandso Nadaf: 9970760160\nRafik Nadaf: 9421108620\nSohel Nadaf: 9359652240\n\nPlease join us with your prayers and blessings! ✨`;

    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
  });

  /* ---------- Print Handlers ---------- */
  function printCard() {
    overlay.classList.add("is-open");
    document.body.classList.remove("envelope-locked");
    window.print();
  }

  document.getElementById("printTopBtn").addEventListener("click", printCard);
  document.getElementById("printFooterBtn").addEventListener("click", printCard);

  /* ---------- Scroll Reveal Observer ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- Subtle Drifting Watercolor Rose Petals ---------- */
  const canvas = document.getElementById("petalsCanvas");
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let petals = [];
  let cw = 0;
  let ch = 0;

  function resizeCanvas() {
    cw = canvas.width = window.innerWidth;
    ch = canvas.height = window.innerHeight;
  }

  function createPetal(startRandomY = true) {
    const palette = [
      "rgba(232, 165, 173, 0.55)",
      "rgba(214, 128, 138, 0.45)",
      "rgba(244, 204, 208, 0.6)",
      "rgba(201, 157, 99, 0.35)",
    ];
    return {
      x: Math.random() * cw,
      y: startRandomY ? Math.random() * ch : -20 - Math.random() * 80,
      r: 4 + Math.random() * 5.5,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.45 + Math.random() * 0.8,
      rot: Math.random() * Math.PI * 2,
      vrot: -0.02 + Math.random() * 0.04,
      sway: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  function triggerPetalBurst() {
    if (prefersReduced) return;
    for (let i = 0; i < 20; i++) {
      const p = createPetal(false);
      p.y = ch * 0.1 + Math.random() * ch * 0.25;
      p.vy = 1 + Math.random() * 1.4;
      petals.push(p);
    }
    if (petals.length > 48) petals = petals.slice(-48);
  }

  if (!prefersReduced) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    const count = window.innerWidth < 600 ? 16 : 26;
    petals = Array.from({ length: count }, () => createPetal(true));

    function animate() {
      ctx.clearRect(0, 0, cw, ch);
      petals.forEach((p) => {
        p.sway += 0.015;
        p.x += p.vx + Math.sin(p.sway) * 0.32;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > ch + 20) {
          p.y = -20;
          p.x = Math.random() * cw;
        }
        if (p.x > cw + 20) p.x = -20;
        if (p.x < -20) p.x = cw + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r * 1.35, p.r * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }
})();

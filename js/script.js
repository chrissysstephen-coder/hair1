/* ============================================================
   KALYN WHITNEY HAIR SALON — Main JavaScript
   Preloader, nav, scroll reveal, counters, testimonials,
   gallery lightbox, FAQ accordion, booking system.
   ============================================================ */

const SALON_PHONE = "4042594335";               // Booking phone (SMS / calls)
const SALON_EMAIL = "salon6052@gmail.com";      // Booking email

/* ---------- Preloader ---------- */
window.addEventListener("load", () => {
  const pre = document.getElementById("preloader");
  if (pre) setTimeout(() => pre.classList.add("hidden"), 500);
});

/* ---------- Sticky navbar + back-to-top ---------- */
const navbar = document.querySelector(".navbar");
const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (navbar) navbar.classList.toggle("scrolled", y > 60);
  if (backTop) backTop.classList.toggle("show", y > 500);
});

if (backTop) backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Mobile menu ---------- */
const burger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
if (burger && navLinks) {
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      navLinks.classList.remove("open");
    })
  );
}

/* ---------- Scroll reveal (IntersectionObserver) ---------- */
const revealObs = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

/* ---------- Animated counters ---------- */
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    const dur = 1800, start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    })(start);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach(el => counterObs.observe(el));

/* ---------- Testimonial slider ---------- */
(() => {
  const slides = document.querySelectorAll(".testi-slide");
  const dotsWrap = document.querySelector(".testi-dots");
  if (!slides.length || !dotsWrap) return;
  let idx = 0, timer;

  slides.forEach((_, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Testimonial " + (i + 1));
    b.addEventListener("click", () => { show(i); restart(); });
    dotsWrap.appendChild(b);
  });
  const dots = dotsWrap.querySelectorAll("button");

  function show(i) {
    idx = i;
    slides.forEach((s, n) => s.classList.toggle("active", n === i));
    dots.forEach((d, n) => d.classList.toggle("active", n === i));
  }
  function restart() { clearInterval(timer); timer = setInterval(() => show((idx + 1) % slides.length), 6000); }
  show(0); restart();
})();

/* ---------- Gallery lightbox ---------- */
(() => {
  const items = document.querySelectorAll(".g-item");
  const box = document.getElementById("lightbox");
  if (!items.length || !box) return;
  const img = box.querySelector("img");
  let cur = 0;
  const srcs = [...items].map(i => i.querySelector("img").src);

  const open = i => { cur = i; img.src = srcs[i]; box.classList.add("open"); document.body.style.overflow = "hidden"; };
  const close = () => { box.classList.remove("open"); document.body.style.overflow = ""; };
  const step = d => { cur = (cur + d + srcs.length) % srcs.length; img.src = srcs[cur]; };

  items.forEach((it, i) => it.addEventListener("click", () => open(i)));
  box.querySelector(".lightbox-close").addEventListener("click", close);
  box.querySelector(".lightbox-prev").addEventListener("click", e => { e.stopPropagation(); step(-1); });
  box.querySelector(".lightbox-next").addEventListener("click", e => { e.stopPropagation(); step(1); });
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => {
    if (!box.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();

/* ---------- FAQ accordion ---------- */
document.querySelectorAll(".faq-item").forEach(item => {
  const q = item.querySelector(".faq-q");
  const a = item.querySelector(".faq-a");
  q.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach(o => {
      o.classList.remove("open");
      o.querySelector(".faq-a").style.maxHeight = null;
    });
    if (!isOpen) { item.classList.add("open"); a.style.maxHeight = a.scrollHeight + "px"; }
  });
});

/* ============================================================
   BOOKING SYSTEM
   Validates the form, shows a confirmation summary, then lets
   the client send the request via SMS, WhatsApp, or Email —
   all pre-filled, no server needed.
   ============================================================ */
(() => {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  /* Full service menu with prices (from the salon's official price list) */
  const SERVICES = {
    "Knotless": [["Small Knotless", 230], ["Small/Medium Knotless", 180], ["Medium Knotless", 150], ["Large Knotless", 100]],
    "Braids": [["Fulani Braids", 80], ["Lemonade Braids", 120], ["Box Braids", 90], ["Feed-in Braids", 70], ["Micro Braids", 300], ["Miracle Braids", 170], ["Senegalese Twist", 160]],
    "Wigs & Sew-ins": [["Wig Install", 70], ["Ponytail", 60], ["Sew-in", 80], ["Bob", 200]],
    "Kids Braids": [["Kids Regular Braids", 50], ["Kids Medium Knotless", 90], ["Kids Mohawk Braid", 60], ["Kids Soft Locs", 60], ["Kids Retwist", 50]],
    "Men Braids": [["Straight Backs", 50], ["Two Strand Twist", 80], ["Stitch Braids", 60]],
    "Locs": [["Butterfly Locs", 150], ["Retwist", 60], ["Invisible Locs", 130], ["Soft Locs", 160], ["Dreads", 80], ["Wicks", 150]]
  };

  /* Populate the service <select> with grouped options */
  const serviceSel = document.getElementById("bkService");
  Object.entries(SERVICES).forEach(([group, list]) => {
    const og = document.createElement("optgroup");
    og.label = group;
    list.forEach(([name, price]) => {
      const o = document.createElement("option");
      o.value = `${name}|$${price}`;
      o.textContent = `${name} — $${price}`;
      og.appendChild(o);
    });
    serviceSel.appendChild(og);
  });

  /* Populate time slots: 8:00 AM – 9:00 PM (salon hours) */
  const timeSel = document.getElementById("bkTime");
  for (let h = 8; h <= 20; h++) {
    ["00", "30"].forEach(m => {
      const hr12 = ((h + 11) % 12) + 1;
      const label = `${hr12}:${m} ${h < 12 ? "AM" : "PM"}`;
      const o = document.createElement("option");
      o.value = label; o.textContent = label;
      timeSel.appendChild(o);
    });
  }

  /* Prevent past dates */
  const dateInput = document.getElementById("bkDate");
  dateInput.min = new Date().toISOString().split("T")[0];

  /* If arriving from a pricing/service CTA (?service=Box%20Braids), preselect it */
  const pre = new URLSearchParams(location.search).get("service");
  if (pre) {
    [...serviceSel.options].forEach(o => { if (o.value.toLowerCase().startsWith(pre.toLowerCase() + "|")) o.selected = true; });
  }

  /* Validation helpers */
  const setInvalid = (id, bad) => document.getElementById(id).closest(".form-group").classList.toggle("invalid", bad);

  form.addEventListener("submit", e => {
    e.preventDefault();

    const name = document.getElementById("bkName").value.trim();
    const phone = document.getElementById("bkPhone").value.trim();
    const service = serviceSel.value;
    const date = dateInput.value;
    const time = timeSel.value;
    const place = form.querySelector("input[name='place']:checked").value;
    const notes = document.getElementById("bkNotes").value.trim();

    let ok = true;
    setInvalid("bkName", name.length < 2); if (name.length < 2) ok = false;
    const phoneOk = /^[\d\s()+-]{10,}$/.test(phone);
    setInvalid("bkPhone", !phoneOk); if (!phoneOk) ok = false;
    setInvalid("bkService", !service); if (!service) ok = false;
    setInvalid("bkDate", !date); if (!date) ok = false;
    setInvalid("bkTime", !time); if (!time) ok = false;
    if (!ok) return;

    const [svcName, svcPrice] = service.split("|");
    const niceDate = new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

    /* Fill the confirmation summary */
    document.getElementById("sumName").textContent = name;
    document.getElementById("sumPhone").textContent = phone;
    document.getElementById("sumService").textContent = `${svcName} (${svcPrice})`;
    document.getElementById("sumWhen").textContent = `${niceDate} · ${time}`;
    document.getElementById("sumPlace").textContent = place;

    /* Build the pre-filled message */
    const msg =
`Hi Kalyn! I'd like to book an appointment. 💇🏽‍♀️
— Name: ${name}
— Phone: ${phone}
— Service: ${svcName} (${svcPrice})
— Date: ${niceDate}
— Time: ${time}
— Location: ${place}${notes ? `
— Notes: ${notes}` : ""}
Sent from the Kalyn Whitney Hair Salon website.`;

    const enc = encodeURIComponent(msg);
    document.getElementById("sendSMS").href = `sms:${SALON_PHONE}?&body=${enc}`;
    document.getElementById("sendWA").href = `https://wa.me/1${SALON_PHONE}?text=${enc}`;
    document.getElementById("sendMail").href =
      `mailto:${SALON_EMAIL}?subject=${encodeURIComponent("New Booking Request — " + name)}&body=${enc}`;

    /* Show modal */
    document.getElementById("bookingModal").classList.add("open");
    document.body.style.overflow = "hidden";
  });

  /* Modal close */
  const modal = document.getElementById("bookingModal");
  const closeModal = () => { modal.classList.remove("open"); document.body.style.overflow = ""; };
  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
})();

/* ---------- Contact form (mailto fallback) ---------- */
(() => {
  const cf = document.getElementById("contactForm");
  if (!cf) return;
  cf.addEventListener("submit", e => {
    e.preventDefault();
    const n = document.getElementById("cfName").value.trim();
    const em = document.getElementById("cfEmail").value.trim();
    const m = document.getElementById("cfMsg").value.trim();
    if (!n || !em || !m) { alert("Please fill in all fields."); return; }
    location.href = `mailto:${SALON_EMAIL}?subject=${encodeURIComponent("Website message from " + n)}&body=${encodeURIComponent(m + "\n\nReply to: " + em)}`;
  });
})();

/* ---------- Footer year ---------- */
document.querySelectorAll(".year").forEach(y => (y.textContent = new Date().getFullYear()));

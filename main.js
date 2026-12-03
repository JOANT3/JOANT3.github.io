(() => {
  const d = window.PORTFOLIO || PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = {
    github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.4-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/>',
    linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/>',
    dribbble: '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm7.9 5.5a10.2 10.2 0 0 1 2.3 6.4c-.3 0-3.7-.8-7.1-.3l-.9-2c3.8-1.6 5.5-3.8 5.7-4.1ZM12 1.8c2.6 0 5 1 6.8 2.6-.2.3-1.7 2.3-5.3 3.7a52 52 0 0 0-3.8-5.9c.8-.3 1.5-.4 2.3-.4ZM7.7 2.7c.3.4 2 2.7 3.7 5.8-4.7 1.2-8.8 1.2-9.3 1.2a10.3 10.3 0 0 1 5.6-7Zm-5.9 9.3v-.3c.4 0 5.3.1 10.4-1.4l.8 1.7-.4.1c-5.2 1.7-8 6.3-8.2 6.7A10.1 10.1 0 0 1 1.8 12Zm10.2 10.2c-2.3 0-4.5-.8-6.2-2.1.2-.4 2.2-4.3 7.9-6.3 1.4 3.7 2 6.8 2.2 7.7-1.2.5-2.5.7-3.9.7Zm5.6-1.7c-.1-.6-.6-3.6-2-7.4 3.3-.5 6.2.3 6.6.5a10.2 10.2 0 0 1-4.6 6.9Z"/>',
    instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9Z"/>',
    email: '<path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm10 8.2L2.4 6v.3L12 13.8l9.6-7.5V6L12 12.2Z"/>',
    link: '<path d="M14 3h7v7h-2V6.4l-9.3 9.3-1.4-1.4L17.6 5H14V3ZM5 5h6v2H5v12h12v-6h2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"/>',
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

  // Gradients used when no image is provided
  const GRADS = [
    "linear-gradient(135deg,#7c5cff,#22d3ee)",
    "linear-gradient(135deg,#f472b6,#7c5cff)",
    "linear-gradient(135deg,#22d3ee,#34d399)",
    "linear-gradient(135deg,#f59e0b,#ef4444)",
    "linear-gradient(135deg,#6366f1,#ec4899)",
    "linear-gradient(135deg,#0ea5e9,#6366f1)",
  ];
  const bg = (img, i) => (img ? `url('${encodeURI(img)}')` : GRADS[i % GRADS.length]);

  /* ---------- BASIC INFO ---------- */
  document.title = `${d.name} — Portfolio`;
  $("logo").textContent = d.initials;
  $("heroName").textContent = d.name;
  $("footerName").textContent = d.name;
  $("tagline").textContent = d.tagline;
  $("year").textContent = new Date().getFullYear();
  if (d.resume) $("resumeBtn").href = d.resume;
  else $("resumeBtn").remove();
  if (d.resumeCore) $("resumeCoreBtn").href = d.resumeCore;
  else $("resumeCoreBtn").remove();

  const photo = $("photo");
  if (d.photo) photo.style.backgroundImage = `url('${encodeURI(d.photo)}')`;
  else photo.textContent = d.initials;

  /* ---------- SOCIALS ---------- */
  const socialHtml = Object.entries(d.socials || {})
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${k}">${svg(ICONS[k] ? k : "link")}</a>`)
    .concat(d.email ? [`<a href="mailto:${esc(d.email)}" aria-label="Email">${svg("email")}</a>`] : [])
    .join("");
  $("heroSocials").innerHTML = socialHtml;
  $("footerSocials").innerHTML = socialHtml;

  /* ---------- ABOUT ---------- */
  $("aboutText").innerHTML = d.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("stats").innerHTML = (d.stats || [])
    .map((s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join("");

  /* ---------- SKILLS ---------- */
  $("skillsGrid").innerHTML = d.skills
    .map(
      (g) => `<div class="skill-card reveal"><h4>${esc(g.group)}</h4>
      <div class="chips">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`
    )
    .join("");

  /* ---------- PROJECTS ---------- */
  $("projectsGrid").innerHTML = d.projects
    .map(
      (p, i) => `<article class="project reveal">
      <div class="project-thumb" style="background-image:${bg(p.image, i)}">${p.image ? "" : esc(p.title)}</div>
      <div class="project-body">
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.description)}</p>
        <div class="chips">${p.tags.map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <div class="project-links">
          ${p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener">${svg("github")} Code</a>` : ""}
          ${p.live ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">${svg("link")} Live demo</a>` : ""}
        </div>
      </div></article>`
    )
    .join("");

  /* ---------- DESIGNS + FILTER ---------- */
  const cats = ["All", ...new Set(d.designs.map((x) => x.category))];
  $("filters").innerHTML = cats
    .map((c, i) => `<button class="filter${i === 0 ? " active" : ""}" data-cat="${esc(c)}" role="tab">${esc(c)}</button>`)
    .join("");
  if (d.hardwareTitle) $("hardwareTitle").textContent = d.hardwareTitle;
  $("gallery").innerHTML = d.designs
    .map((x, i) => {
      if (x.description) {
        return `<article class="project design-card reveal" data-cat="${esc(x.category)}">
          <div class="project-thumb" style="background-image:${bg(x.image, i + 2)}">${x.image ? "" : esc(x.category)}</div>
          <div class="project-body">
            <h4>${esc(x.title)}</h4>
            <p>${esc(x.description)}</p>
            <div class="chips">${(x.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
            ${x.link ? `<div class="project-links"><a href="${esc(x.link)}" target="_blank" rel="noopener">${svg("link")} View</a></div>` : ""}
          </div></article>`;
      }
      const tag = x.link ? "a" : "div";
      const attrs = x.link ? ` href="${esc(x.link)}" target="_blank" rel="noopener"` : ' tabindex="0"';
      return `<${tag} class="design reveal" data-cat="${esc(x.category)}"${attrs} style="background-image:${bg(x.image, i + 2)}">
        ${x.image ? "" : `<span class="placeholder-mark">${esc(x.title.charAt(0))}</span>`}
        <div class="design-info"><h4>${esc(x.title)}</h4><span>${esc(x.category)}</span></div></${tag}>`;
    })
    .join("");
  $("filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    document.querySelectorAll("#filters .filter").forEach((b) => b.classList.toggle("active", b === btn));
    const cat = btn.dataset.cat;
    document.querySelectorAll("#gallery [data-cat]").forEach((el) => {
      el.classList.toggle("hide", cat !== "All" && el.dataset.cat !== cat);
    });
  });

  /* ---------- TIMELINE ---------- */
  $("timeline").innerHTML = d.timeline
    .map(
      (t) => `<li class="reveal"><span class="when">${esc(t.when)}</span><h4>${esc(t.title)}</h4>
      <div class="place">${esc(t.place)}</div><p>${esc(t.detail)}</p></li>`
    )
    .join("");

  if (d.certifications && d.certifications.length) {
    $("certs").innerHTML = d.certifications
      .map((c) => {
        const body = `${c.logo ? `<span class="cert-logo"><img src="${esc(c.logo)}" alt="" /></span>` : ""}<span class="cert-info"><small>${esc(c.issuer)}</small><strong>${esc(c.title)}</strong>${c.date ? `<span class="cert-date">${esc(c.date)}</span>` : ""}</span>`;
        return `<li class="reveal">${
          c.image
            ? `<button type="button" class="cert cert-open" data-src="${esc(c.image)}" data-title="${esc(c.issuer + " — " + c.title)}">${body}</button>`
            : `<div class="cert">${body}</div>`
        }</li>`;
      })
      .join("");
    const box = $("lightbox");
    $("certs").addEventListener("click", (e) => {
      const b = e.target.closest(".cert-open");
      if (!b) return;
      $("lightboxImg").src = b.dataset.src;
      $("lightboxImg").alt = `Certificate: ${b.dataset.title}`;
      box.showModal();
    });
    $("lightboxClose").addEventListener("click", () => box.close());
    box.addEventListener("click", (e) => e.target === box && box.close());
  } else {
    $("certificates").remove();
    document.querySelector('a[href="#certificates"]').parentElement.remove();
  }

  /* ---------- TYPING EFFECT ---------- */
  const typedEl = $("typed");
  const roles = d.roles && d.roles.length ? d.roles : [""];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) typedEl.textContent = roles.join(" · ");
  else {
    let r = 0, c = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      typedEl.textContent = word.slice(0, c);
      if (!deleting && c < word.length) c++;
      else if (deleting && c > 0) c--;
      else if (!deleting) { deleting = true; return setTimeout(tick, 1600); }
      else { deleting = false; r = (r + 1) % roles.length; }
      setTimeout(tick, deleting ? 45 : 85);
    };
    tick();
  }

  /* ---------- NAV ---------- */
  const nav = $("nav"), menuBtn = $("menuBtn"), links = $("navLinks");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const closeMenu = () => { links.classList.remove("open"); menuBtn.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => e.target.closest("a") && closeMenu());

  // Highlight current section in nav
  const navAnchors = [...links.querySelectorAll("a")];
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- REVEAL ON SCROLL ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  /* ---------- CONTACT FORM (mailto) ---------- */
  $("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const subject = encodeURIComponent(`Portfolio message from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${d.email}?subject=${subject}&body=${body}`;
  });
})();

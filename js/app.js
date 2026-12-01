/* =========================================================
   LOOP · app
   Single-page app with "#" routes:
   #/  #/scan  #/p/LP-001  #/transform  #/gallery
   #/my-loop  #/d/DN-1234  #/how-we-calculate  #/qr
   ========================================================= */
(() => {
  const $view = document.getElementById("view");
  const $toast = document.getElementById("toast");

  /* ---------------- helpers ---------------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => Math.round(n).toLocaleString("en-GB");
  const byId = (id) => PIECES.find((p) => p.id.toUpperCase() === String(id).toUpperCase());
  const today = () => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("loop.en." + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem("loop.en." + k, JSON.stringify(v)); },
  };

  function toast(msg) {
    $toast.textContent = msg;
    $toast.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => $toast.classList.remove("show"), 2200);
  }

  const ICON = {
    back: `<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    scan: `<svg viewBox="0 0 24 24"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/></svg>`,
    camera: `<svg viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    shield: `<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>`,
    info: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
    share: `<svg viewBox="0 0 24 24"><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>`,
    plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
    heart: `<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg>`,
    print: `<svg viewBox="0 0 24 24"><path d="M7 9V3h10v6M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/></svg>`,
    star: `<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>`,
  };

  const stars = (n) => `<span class="stars" aria-label="${n} out of 5 stars">${[1, 2, 3, 4, 5].map((i) => ICON.star.replace("<svg", `<svg class="${i <= n ? "" : "off"}"`)).join("")}</span>`;
  const impactOf = (type) => IMPACT[type] || IMPACT.tshirt;

  /* ---------------- photos (with illustration fallback) ---------------- */
  const beforePhoto = (p) => p.photos?.before || impactOf(p.original.type).photo || "";
  const afterPhoto = (p) => p.photos?.after || PRODUCT_PHOTOS[p.product] || "";
  const img = (src, alt, cls = "photo") => `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" />`;
  const visual = (photo, shape, fabric, alt) => (photo ? img(photo, alt) : Art.draw(shape, fabric, { label: alt }));

  const backLink = `<a class="back" href="javascript:history.length>1?history.back():location.hash='#/'" aria-label="Back">${ICON.back}</a>`;
  const topbar = (title, back = true) => `<header class="topbar">${back ? backLink : ""}<h1>${title}</h1></header>`;
  const demoNote = (txt) => `<p class="demo-note">${ICON.info}<span>${txt}</span></p>`;

  const impactTiles = (water, co2) => `
    <div class="impact-row">
      <div class="impact"><span class="tag">Water</span><span class="num">${num(water)} <small>L</small></span><span class="lbl">of water saved</span></div>
      <div class="impact"><span class="tag">CO₂</span><span class="num">${num(co2)} <small>kg</small></span><span class="lbl">of CO₂ avoided</span></div>
    </div>`;

  /* Before → after artwork for a piece: real photos when available */
  function pieceArt(p, cls = "piece-art") {
    const after = afterPhoto(p), before = beforePhoto(p);
    if (after) {
      return `
        <div class="${cls} has-photo">
          ${img(after, p.name)}
          <figure class="before-thumb">
            ${before ? img(before, p.original.description) : Art.draw(p.original.type, p.fabric)}
            <figcaption>Before</figcaption>
          </figure>
        </div>`;
    }
    return `
      <div class="${cls}">
        <span class="lbl l">Before</span><span class="lbl r">Now</span>
        <div class="before">${Art.draw(p.original.type, p.fabric)}</div>
        <span class="arrow">${ICON.arrow}</span>
        <div>${Art.draw(p.product, p.fabric, { label: p.name })}</div>
      </div>`;
  }

  function pieceCard(p) {
    const imp = impactOf(p.original.type);
    return `
      <a class="piece" href="#/p/${p.id}">
        ${pieceArt(p)}
        <div class="piece-body">
          <h3>${esc(p.name)}</h3>
          <p class="from">Was: ${esc(p.original.description)}</p>
          <div class="pills">
            <span class="pill lima">${num(imp.water)} L</span>
            <span class="pill lima">${num(imp.co2)} kg CO₂</span>
            ${p.inProgress ? `<span class="pill">In progress</span>` : ""}
          </div>
        </div>
      </a>`;
  }

  /* =======================================================
     HOME
     ======================================================= */
  function viewHome() {
    const done = PIECES.filter((p) => !p.inProgress);
    const water = done.reduce((s, p) => s + impactOf(p.original.type).water, 0);
    const co2 = done.reduce((s, p) => s + impactOf(p.original.type).co2, 0);
    const stories = PIECES.reduce((s, p) => s + p.owners.length, 0);

    return `
      <section class="hero">
        <img class="hero-logo" src="assets/logo-blanco.png" alt="LOOP · Fashion has no final form." />
        <h1>Give your clothes another life</h1>
        <p>Every garment has a story. We write its next chapter.</p>
        <div class="hero-actions">
          <a class="btn btn-accent" href="#/transform">${ICON.camera} What can my garment become?</a>
          <a class="btn btn-ghost" href="#/scan">${ICON.scan} Scan a Memory Passport</a>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Pieces with a story</h2><a href="#/gallery">See all</a></div>
        <div class="carousel">${PIECES.slice(0, 5).map(pieceCard).join("")}</div>
      </section>

      <section class="section pad">
        <p class="eyebrow">LOOP community impact</p>
        <h2 style="margin:6px 0 14px;font-size:22px">${done.length} pieces · ${stories} stories</h2>
        ${impactTiles(water, co2)}
        <p class="small muted" style="margin-top:10px">Estimate compared with producing new garments. <a href="#/how-we-calculate">How do we calculate this?</a></p>
      </section>

      <section class="section">
        <div class="section-head"><h2>How it works</h2></div>
        <div class="steps">
          <div class="step"><span class="step-n">1</span><div><h3>You give us your garment</h3><p>Any brand, any condition. And if you like, you tell us its story.</p></div></div>
          <div class="step"><span class="step-n">2</span><div><h3>We transform it</h3><p>We clean it, check it and turn it into a new piece. You can follow every stage in the app.</p></div></div>
          <div class="step"><span class="step-n">3</span><div><h3>You scan its story</h3><p>Every piece carries a QR code with its Memory Passport: who owned it, what it was and how much you saved.</p></div></div>
        </div>
      </section>

      <section class="section pad">
        <div class="card card-pad" style="background:var(--salvia-claro);box-shadow:none">
          <p class="eyebrow" style="color:var(--bosque)">LOOP Point</p>
          <h3 style="margin:4px 0 4px">${esc(POINTS[0].name)}</h3>
          <p class="small muted">${esc(POINTS[0].text)}. We accept damaged or stained clothes.</p>
          <a class="btn btn-primary btn-block" style="margin-top:14px" href="#/my-loop?donate=1">${ICON.plus} Donate a garment</a>
        </div>
      </section>

      <footer class="footer-note">
        <img src="assets/logo-verde.png" alt="" style="margin:-30px auto -36px" />
        <p>Fashion has no final form.</p>
      </footer>`;
  }

  /* =======================================================
     MEMORY PASSPORT
     ======================================================= */
  function passportHTML(p, { draft = false } = {}) {
    const imp = impactOf(p.original.type);
    const current = p.stage ?? (p.inProgress ? p.dates.filter(Boolean).length - 1 : STAGES.length - 1);
    const inWardrobe = store.get("myPieces", []).includes(p.id);
    const showers = imp.water / 65;
    const drinkDays = imp.water / 2;
    const km = imp.co2 / 0.12;
    const after = afterPhoto(p), before = beforePhoto(p);

    const art = after
      ? `<div class="passport-photo">${img(after, p.name)}
           <figure class="before-thumb">${before ? img(before, p.original.description) : Art.draw(p.original.type, p.fabric)}<figcaption>Before</figcaption></figure>
         </div>`
      : `<div class="passport-art">
           <figure>${visual(before, p.original.type, p.fabric, p.original.description)}<figcaption>Before</figcaption></figure>
           <span class="arrow">${ICON.arrow}</span>
           <figure>${Art.draw(p.product, p.fabric)}<figcaption>Now</figcaption></figure>
         </div>`;

    return `
      <section class="passport-hero">
        <div class="topbar">${backLink}<img src="assets/symbol-blanco.png" alt="" style="width:54px;margin-left:auto;opacity:.9" /></div>
        <p class="eyebrow">Memory Passport${draft ? " · preview" : ""}</p>
        <h1>${esc(p.name)}</h1>
        <p class="code">${esc(p.id)}</p>
        ${art}
      </section>

      <div class="pad stack" style="margin-top:22px">
        <div class="impact-big">
          <h2>What you saved</h2>
          <p>By giving a garment that already existed (${esc(p.original.description)}) another life instead of producing a new one.</p>
          ${impactTiles(imp.water, imp.co2)}
          <div class="equiv">
            <div><i></i>≈ ${num(showers)} eight-minute showers</div>
            <div><i></i>≈ ${drinkDays >= 365 ? num(drinkDays / 365) + " years" : num(drinkDays) + " days"} of drinking water for one person</div>
            <div><i></i>≈ ${num(km)} km not driven by car</div>
          </div>
          <p class="small" style="margin-top:14px;opacity:.7"><a href="#/how-we-calculate" style="color:var(--lima)">How do we calculate this?</a></p>
        </div>

        <div class="verified">
          ${ICON.shield}
          <div><b>Verified condition</b><p>Deep-cleaned, checked and repaired by the LOOP team before its new life.</p></div>
        </div>
      </div>

      <section class="section pad">
        <p class="eyebrow">Its story</p>
        <h2 style="margin:4px 0 4px;font-size:22px">${p.owners.length === 1 ? "Its previous owner" : `Its ${p.owners.length} previous owners`}</h2>
        <p class="small muted" style="margin-bottom:14px">It was: ${esc(p.original.description)}</p>
        ${p.owners.map((o) => `
          <article class="story">
            <div class="who">
              <span class="avatar">${esc(o.name[0] || "?")}</span>
              <div><b>${esc(o.name)}</b><span>${esc(o.place)}${o.years ? " · " + esc(o.years) : ""}</span></div>
            </div>
            <blockquote>${esc(o.story)}</blockquote>
          </article>`).join("")}
      </section>

      <section class="section pad">
        <p class="eyebrow">Its journey</p>
        <h2 style="margin:4px 0 16px;font-size:22px">From their wardrobe to yours</h2>
        <ol class="journey">
          ${STAGES.map((s, i) => {
            const cls = i < current ? "" : i === current ? (i === STAGES.length - 1 ? "" : "current") : "pending";
            const date = p.dates?.[i];
            return `<li class="${cls}"><b>${s.name}</b><span>${date ? esc(date) + " · " : ""}${s.text}${cls === "current" ? " · <strong>in progress</strong>" : ""}</span></li>`;
          }).join("")}
        </ol>
      </section>

      <section class="section pad stack">
        ${draft ? "" : `
        <button class="btn ${inWardrobe ? "btn-outline" : "btn-primary"} btn-block" data-action="wardrobe" data-id="${p.id}">
          ${ICON.heart} ${inWardrobe ? "In your LOOP wardrobe" : "Add to my LOOP wardrobe"}
        </button>`}
        <button class="btn btn-outline btn-block" data-action="share" data-title="${esc(p.name)}">${ICON.share} Share its story</button>
        ${draft ? demoNote("This is how your garment's Memory Passport will look when it's ready. Stories are only published with the donor's permission.") : demoNote(`Demo piece: example story and Unsplash photos for the LOOP prototype. <a href="#/how-we-calculate">Photo credits</a>`)}
      </section>`;
  }

  function viewPassport(id) {
    const p = byId(id);
    if (!p) return `${topbar("Piece not found")}<div class="pad stack"><p>We couldn't find piece <b>${esc(id)}</b>. Check the code and try again.</p><a class="btn btn-primary" href="#/scan">Scan again</a></div>`;
    return passportHTML(p);
  }

  function donationAsPiece(d) {
    const ideas = IDEAS[d.type] || [];
    const idea = ideas.find((i) => i.name === d.idea) || ideas[0] || { product: "tote", name: "LOOP piece" };
    return {
      id: d.code,
      name: d.idea || idea.name,
      product: idea.product,
      fabric: d.fabric || Art.TYPICAL_FABRIC[d.type] || "cotton",
      original: { type: d.type, description: d.description || impactOf(d.type).name },
      photos: { before: d.photo || "", after: "" },
      owners: [{ name: d.name || "Anonymous", place: d.place || "", years: "", story: d.story || "No story yet." }],
      dates: d.dates || [d.date],
      stage: d.stage,
    };
  }

  function viewDonation(code) {
    const d = store.get("donations", []).find((x) => x.code === code);
    if (!d) return `${topbar("Donation not found")}<div class="pad"><a class="btn btn-primary" href="#/my-loop">Go to My Loop</a></div>`;
    return passportHTML(donationAsPiece(d), { draft: true });
  }

  /* =======================================================
     SCAN
     ======================================================= */
  let stream = null, scanRAF = null;
  function stopCamera() {
    cancelAnimationFrame(scanRAF);
    if (stream) stream.getTracks().forEach((t) => t.stop());
    stream = null;
  }

  function viewScan() {
    return `
      ${topbar("Scan", false)}
      <p class="page-intro" style="margin-bottom:16px">Point at the QR code on your LOOP piece's label to open its Memory Passport.</p>
      <div class="scanner" id="scanner">
        <div class="scanner-placeholder" id="scan-ph">
          <div class="inner">
            <img src="assets/symbol-blanco.png" alt="" />
            <p>We need permission to use your camera.</p>
            <button class="btn btn-light" id="scan-start">${ICON.camera} Turn on camera</button>
          </div>
        </div>
      </div>
      <p class="small muted pad" style="margin-top:10px;text-align:center">You can also scan the QR with the iPhone's regular camera.</p>

      <section class="section pad stack">
        <div class="field">
          <label for="code-in">Can't scan? Type the code</label>
          <form class="code-form" id="code-form">
            <input class="input" id="code-in" placeholder="LP-001" autocomplete="off" autocapitalize="characters" />
            <button class="btn btn-primary" type="submit">Open</button>
          </form>
        </div>
        <div>
          <p class="eyebrow" style="margin-bottom:8px">Try a sample piece</p>
          <div class="pills">${PIECES.map((p) => `<a class="pill" style="text-decoration:none;padding:7px 12px" href="#/p/${p.id}">${p.id}</a>`).join("")}</div>
        </div>
      </section>`;
  }

  function loadScript(src) {
    return new Promise((res, rej) => {
      if (document.querySelector(`script[src="${src}"]`)) return res();
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }

  function handleScanned(text) {
    const m = String(text).match(/LP-\d{3}/i) || String(text).match(/DN-\d{4}/i);
    if (m) {
      stopCamera();
      if (navigator.vibrate) navigator.vibrate(60);
      const code = m[0].toUpperCase();
      location.hash = code.startsWith("DN") ? `#/d/${code}` : `#/p/${code}`;
      return true;
    }
    toast("This QR isn't from a LOOP piece");
    return false;
  }

  async function startCamera() {
    const ph = document.getElementById("scan-ph");
    try {
      await loadScript("https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js");
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
    } catch (e) {
      ph.querySelector("p").textContent = "We couldn't open the camera. Check permissions or type the code below.";
      return;
    }
    const box = document.getElementById("scanner");
    if (!box) return stopCamera();
    ph.remove();
    box.insertAdjacentHTML("afterbegin", `<video playsinline muted autoplay></video><div class="frame"></div><div class="laser"></div>`);
    const video = box.querySelector("video");
    video.srcObject = stream;
    await video.play().catch(() => {});
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    let last = "";
    const tick = () => {
      if (!stream) return;
      if (video.readyState === video.HAVE_ENOUGH_DATA) {
        const w = 480, h = Math.round((video.videoHeight / video.videoWidth) * w) || 640;
        canvas.width = w; canvas.height = h;
        ctx.drawImage(video, 0, 0, w, h);
        const code = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
        if (code && code.data && code.data !== last) {
          last = code.data;
          if (handleScanned(code.data)) return;
        }
      }
      scanRAF = requestAnimationFrame(tick);
    };
    tick();
  }

  function bindScan() {
    document.getElementById("scan-start").onclick = startCamera;
    document.getElementById("code-form").onsubmit = (e) => {
      e.preventDefault();
      const v = document.getElementById("code-in").value.trim().toUpperCase();
      if (!v) return;
      const norm = /^\d+$/.test(v) ? "LP-" + v.padStart(3, "0") : v;
      if (!handleScanned(norm)) document.getElementById("code-in").focus();
    };
  }

  /* =======================================================
     TRANSFORM (simulated)
     ======================================================= */
  const T = { photo: null, type: null, fabric: null, phase: "pick", chosen: null };

  function viewTransform() {
    if (T.phase === "thinking") {
      return `${topbar("Transform", false)}
        <div class="thinking"><img src="assets/symbol-verde.png" alt="" /><p id="think-msg">Looking at your garment…</p></div>`;
    }
    if (T.phase === "result") return viewIdeas();

    return `
      ${topbar("Transform", false)}
      <p class="page-intro" style="margin-bottom:18px">Take a photo of a garment you no longer wear and discover everything it could become.</p>

      <div class="step-label"><span class="n">1</span><h2>Photo of your garment</h2></div>
      <label class="photo-drop">
        ${T.photo ? `<img class="preview" src="${T.photo}" alt="Your garment" /><button type="button" class="retake" id="retake">Change photo</button>` : `
        <div>
          ${ICON.camera.replace("<svg", '<svg class="cam"')}
          <h3>Take or upload a photo</h3>
          <p>Lay the garment flat in good light</p>
        </div>`}
        <input type="file" accept="image/*" capture="environment" id="photo-in" aria-label="Take a photo of the garment" ${T.photo ? "hidden" : ""} />
      </label>

      <section class="section">
        <div class="step-label"><span class="n">2</span><h2>What garment is it?</h2></div>
        <div class="options">
          ${Object.keys(IMPACT).map((t) => `
            <button class="option" data-type="${t}" aria-pressed="${T.type === t}">
              <span class="option-visual">${visual(IMPACT[t].photo, t, Art.TYPICAL_FABRIC[t], IMPACT[t].name)}</span>${esc(IMPACT[t].name)}
            </button>`).join("")}
        </div>
      </section>

      <section class="section">
        <div class="step-label"><span class="n">3</span><h2>What fabric?</h2></div>
        <div class="options">
          ${Object.keys(FABRICS).map((f) => `
            <button class="option" data-fabric="${f}" aria-pressed="${T.fabric === f}">
              <span class="fabric-dot">${Art.swatch(f)}</span>${esc(FABRICS[f].name)}
            </button>`).join("")}
        </div>
      </section>

      <div class="pad" style="margin-top:26px">
        <button class="btn btn-accent btn-block" id="see-ideas" ${T.type ? "" : "disabled"}>See possibilities ${ICON.arrow}</button>
        <p class="small muted" style="text-align:center;margin-top:8px">${T.type ? "" : "Choose at least the garment type"}</p>
      </div>`;
  }

  function viewIdeas() {
    const ideas = IDEAS[T.type] || [];
    const fabric = T.fabric || Art.TYPICAL_FABRIC[T.type];
    const imp = impactOf(T.type);
    const diff = ["", "Easy", "Medium", "Advanced"];
    return `
      ${topbar("Your possibilities")}
      <div class="pad stack">
        <div class="card" style="display:grid;grid-template-columns:96px 1fr;gap:14px;align-items:center;padding:12px">
          <div class="thumb">
            ${T.photo ? `<img src="${T.photo}" alt="Your garment" />` : visual(imp.photo, T.type, fabric, imp.name)}
          </div>
          <div>
            <p class="eyebrow">Your garment</p>
            <h3 style="font-size:19px">${esc(FABRICS[fabric]?.name || "")} ${esc(imp.name.toLowerCase())}</h3>
            <p class="small muted">${ideas.length} possible new lives</p>
          </div>
        </div>
        ${impactTiles(imp.water, imp.co2)}
        <p class="small muted">That's what is saved by not producing a new garment. Pick the one you like most:</p>
      </div>

      <div class="pad stack" style="margin-top:16px">
        ${ideas.map((i, n) => `
          <article class="card idea ${T.chosen === n ? "chosen" : ""}">
            <div class="art">${visual(PRODUCT_PHOTOS[i.product], i.product, fabric, i.name)}</div>
            <div>
              ${i.featured ? `<span class="top-pick">Top pick</span>` : ""}
              <h3>${esc(i.name)}</h3>
              <p>${esc(i.text)}</p>
              <div class="meta"><span class="pill">${diff[i.difficulty]}</span><span class="pill">${esc(i.time)}</span></div>
            </div>
            <div class="actions">
              <button class="btn ${T.chosen === n ? "btn-accent" : "btn-primary"}" data-choose="${n}">${T.chosen === n ? "Chosen!" : "I want this"}</button>
            </div>
          </article>`).join("")}
      </div>

      <div class="pad stack" style="margin-top:22px">
        <button class="btn btn-accent btn-block" id="donate-this" ${T.chosen == null ? "disabled" : ""}>${ICON.plus} Donate this garment to LOOP</button>
        <button class="btn btn-outline btn-block" id="another">Try another garment</button>
        ${demoNote("Prototype: ideas are shown based on the garment type and fabric you choose.")}
      </div>`;
  }

  function bindTransform() {
    if (T.phase === "thinking") {
      const msgs = ["Looking at your garment…", "Measuring the fabric…", "Finding new forms…"];
      let i = 0;
      const iv = setInterval(() => {
        const el = document.getElementById("think-msg");
        if (!el) return clearInterval(iv);
        el.textContent = msgs[++i % msgs.length];
      }, 650);
      setTimeout(() => { clearInterval(iv); T.phase = "result"; T.chosen = null; render(); }, 2100);
      return;
    }
    if (T.phase === "result") {
      $view.querySelectorAll("[data-choose]").forEach((b) => b.onclick = () => { T.chosen = +b.dataset.choose; render(true); });
      $view.querySelector(".topbar .back").onclick = (e) => { e.preventDefault(); T.phase = "pick"; render(); };
      document.getElementById("another").onclick = () => { Object.assign(T, { photo: null, type: null, fabric: null, phase: "pick", chosen: null }); render(); };
      document.getElementById("donate-this").onclick = () => {
        const idea = IDEAS[T.type][T.chosen];
        openDonate({ type: T.type, fabric: T.fabric || Art.TYPICAL_FABRIC[T.type], idea: idea.name, photo: T.photo });
      };
      return;
    }
    const input = document.getElementById("photo-in");
    input.onchange = () => {
      const f = input.files?.[0];
      if (!f) return;
      const im = new Image();
      im.onload = () => {
        const max = 900, s = Math.min(1, max / Math.max(im.width, im.height));
        const c = document.createElement("canvas");
        c.width = im.width * s; c.height = im.height * s;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        T.photo = c.toDataURL("image/jpeg", 0.8);
        URL.revokeObjectURL(im.src);
        render(true);
      };
      im.src = URL.createObjectURL(f);
    };
    const retake = document.getElementById("retake");
    if (retake) retake.onclick = (e) => { e.preventDefault(); T.photo = null; render(true); };
    $view.querySelectorAll("[data-type]").forEach((b) => b.onclick = () => {
      T.type = b.dataset.type;
      if (!T.fabric) T.fabric = Art.TYPICAL_FABRIC[T.type];
      render(true);
    });
    $view.querySelectorAll("[data-fabric]").forEach((b) => b.onclick = () => { T.fabric = b.dataset.fabric; render(true); });
    document.getElementById("see-ideas").onclick = () => { T.phase = "thinking"; render(); };
  }

  /* =======================================================
     GALLERY + REVIEWS
     ======================================================= */
  const G = { filter: "all", tab: "pieces" };
  const allReviews = () => [...store.get("reviews", []), ...REVIEWS];

  function viewGallery() {
    const filters = [["all", "All"], ["bags", "Bags"], ["clothing", "Clothing"], ["accessories", "Accessories"]];
    const pieces = PIECES.filter((p) => G.filter === "all" || p.category === G.filter);
    const rs = allReviews();
    const avg = rs.reduce((s, r) => s + r.stars, 0) / rs.length;

    return `
      ${topbar("Gallery", false)}
      <div class="chips" style="margin-bottom:18px">
        <button class="chip" data-tab="pieces" aria-pressed="${G.tab === "pieces"}">Finished pieces</button>
        <button class="chip" data-tab="reviews" aria-pressed="${G.tab === "reviews"}">Reviews · ${avg.toFixed(1)} ★</button>
      </div>

      ${G.tab === "pieces" ? `
        <p class="page-intro" style="margin:0 0 14px">Garments that already have a second life. Tap one to read its Memory Passport.</p>
        <div class="chips" style="margin-bottom:16px">
          ${filters.map(([k, l]) => `<button class="chip" data-filter="${k}" aria-pressed="${G.filter === k}">${l}</button>`).join("")}
        </div>
        <div class="grid-2">${pieces.map(pieceCard).join("")}</div>
      ` : `
        <div class="pad stack">
          <div class="card card-pad rating-summary">
            <span class="big">${avg.toFixed(1)}</span>
            <div>${stars(Math.round(avg))}<p class="small muted" style="margin-top:4px">${rs.length} reviews</p></div>
            <button class="btn btn-accent" style="margin-left:auto;min-height:44px;padding:0 16px;font-size:14px" id="write">Write</button>
          </div>
          <div class="card">
            ${rs.map((r) => {
              const p = r.piece && byId(r.piece);
              return `
              <article class="review">
                <div class="head">
                  <span class="avatar">${esc(r.name[0] || "?")}</span>
                  <div><b>${esc(r.name)}</b><span>${esc(r.date)}${r.own ? " · your review" : ""}</span></div>
                  <span style="margin-left:auto">${stars(r.stars)}</span>
                </div>
                <p>${esc(r.text)}</p>
                ${p ? `<a class="about" href="#/p/${p.id}" style="display:inline-block;text-decoration:none">About: ${esc(p.name)} →</a>` : ""}
              </article>`;
            }).join("")}
          </div>
          ${demoNote("Reviews without the “your review” label are examples for the prototype. They will be replaced with real reviews from the pilot.")}
        </div>
      `}`;
  }

  function bindGallery() {
    $view.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => { G.tab = b.dataset.tab; render(true); });
    $view.querySelectorAll("[data-filter]").forEach((b) => b.onclick = () => { G.filter = b.dataset.filter; render(true); });
    const w = document.getElementById("write");
    if (w) w.onclick = openReview;
  }

  function openReview() {
    let n = 5;
    const sheet = openSheet(`
      <h2>Your review</h2>
      <p class="small muted" style="margin-bottom:16px">Tell the community about your LOOP experience.</p>
      <form class="stack" id="rf">
        <div class="star-input" role="radiogroup" aria-label="Rating">
          ${[1, 2, 3, 4, 5].map((i) => `<button type="button" data-s="${i}" aria-pressed="true" aria-label="${i} stars">${ICON.star}</button>`).join("")}
        </div>
        <div class="field"><label for="rn">Your name</label><input class="input" id="rn" required maxlength="30" /></div>
        <div class="field"><label for="rp">Which piece? (optional)</label>
          <select class="select" id="rp"><option value="">General experience</option>${PIECES.map((p) => `<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select>
        </div>
        <div class="field"><label for="rt">Your review</label><textarea class="textarea" id="rt" required maxlength="400" style="font-family:var(--f-texto);font-size:16px"></textarea></div>
        <button class="btn btn-primary btn-block" type="submit">Post review</button>
      </form>`);
    const btns = sheet.querySelectorAll("[data-s]");
    btns.forEach((b) => b.onclick = () => { n = +b.dataset.s; btns.forEach((x) => x.setAttribute("aria-pressed", +x.dataset.s <= n)); });
    sheet.querySelector("#rf").onsubmit = (e) => {
      e.preventDefault();
      const r = {
        name: sheet.querySelector("#rn").value.trim(), stars: n, text: sheet.querySelector("#rt").value.trim(),
        piece: sheet.querySelector("#rp").value || null, own: true,
        date: new Date().toLocaleDateString("en-GB", { month: "short", year: "numeric" }),
      };
      store.set("reviews", [r, ...store.get("reviews", [])]);
      closeSheet(); toast("Thanks for your review!"); render(true);
    };
  }

  /* =======================================================
     MY LOOP
     ======================================================= */
  function viewMyLoop() {
    const dons = store.get("donations", []);
    const mine = store.get("myPieces", []).map(byId).filter(Boolean);
    const water = dons.reduce((s, d) => s + impactOf(d.type).water, 0) + mine.reduce((s, p) => s + impactOf(p.original.type).water, 0);
    const co2 = dons.reduce((s, d) => s + impactOf(d.type).co2, 0) + mine.reduce((s, p) => s + impactOf(p.original.type).co2, 0);
    const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

    return `
      ${topbar("My Loop", false)}
      <div class="pad stack">
        <div class="impact-big">
          <h2>Your impact</h2>
          <p>${plural(dons.length, "garment donated", "garments donated")} · ${plural(mine.length, "piece", "pieces")} in your wardrobe</p>
          ${impactTiles(water, co2)}
        </div>
        <button class="btn btn-accent btn-block" id="donate">${ICON.plus} Donate a garment</button>
      </div>

      <section class="section">
        <div class="section-head"><h2>My donations</h2></div>
        <div class="pad stack">
          ${dons.length ? dons.map((d) => `
            <article class="card donation">
              <div class="top">
                ${d.photo ? `<img class="don-photo" src="${d.photo}" alt="" />` : ""}
                <div style="flex:1"><h3>${esc(d.description || impactOf(d.type).name)}</h3><p class="small muted">${d.idea ? "Will become: " + esc(d.idea) : "Our team will choose its new form"}</p></div>
                <span class="code">${esc(d.code)}</span>
              </div>
              <div class="progress">${STAGES.map((_, i) => `<i class="${i < d.stage ? "on" : i === d.stage ? (i === STAGES.length - 1 ? "on" : "now") : ""}"></i>`).join("")}</div>
              <p class="small"><b style="font-family:var(--f-titulo);color:var(--bosque)">${STAGES[d.stage].name}</b> · <span class="muted">${STAGES[d.stage].text}</span></p>
              <div style="display:flex;gap:8px;margin-top:12px">
                <a class="btn btn-outline" style="flex:1;min-height:42px;font-size:14px" href="#/d/${d.code}">See its passport</a>
                ${d.stage < STAGES.length - 1 ? `<button class="btn btn-light" style="min-height:42px;font-size:13px;background:var(--crema-2)" data-advance="${d.code}" title="Demo only">Simulate progress</button>` : ""}
              </div>
            </article>`).join("") : `
            <div class="card empty">
              <img src="assets/symbol-verde.png" alt="" />
              <h3>You haven't donated anything yet</h3>
              <p class="small muted" style="margin-top:4px">That garment you keep “just in case” could have another life.</p>
            </div>`}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>My LOOP wardrobe</h2></div>
        <div class="pad stack">
          ${mine.length ? `<div class="grid-2" style="padding:0">${mine.map(pieceCard).join("")}</div>` : `
            <div class="card empty">
              <p class="small muted">Scan the QR on your LOOP pieces and add them here to count their impact.</p>
              <a class="btn btn-primary" style="margin-top:12px" href="#/scan">${ICON.scan} Scan</a>
            </div>`}
        </div>
      </section>

      <section class="section pad stack">
        <a class="btn btn-outline btn-block" href="#/how-we-calculate">${ICON.info} How do we calculate impact?</a>
        <a class="btn btn-outline btn-block" href="#/qr">${ICON.print} Printable QR codes</a>
        <p class="small muted" style="text-align:center">To install LOOP on your iPhone: in Safari tap Share → “Add to Home Screen”.</p>
      </section>`;
  }

  function bindMyLoop() {
    document.getElementById("donate").onclick = () => openDonate({});
    $view.querySelectorAll("[data-advance]").forEach((b) => b.onclick = () => {
      const dons = store.get("donations", []);
      const d = dons.find((x) => x.code === b.dataset.advance);
      if (!d) return;
      d.stage = Math.min(d.stage + 1, STAGES.length - 1);
      d.dates[d.stage] = today();
      store.set("donations", dons);
      toast(STAGES[d.stage].name + " ✓");
      render(true);
    });
    if (new URLSearchParams(location.hash.split("?")[1]).get("donate")) {
      history.replaceState(null, "", "#/my-loop");
      openDonate({});
    }
  }

  function openDonate(pre) {
    const sheet = openSheet(`
      <h2>Donate a garment</h2>
      <p class="small muted" style="margin-bottom:16px">We accept any brand and any condition, even damaged or stained.</p>
      <form class="stack" id="df">
        <div class="field"><label for="dt">Garment type</label>
          <select class="select" id="dt">${Object.keys(IMPACT).map((t) => `<option value="${t}" ${pre.type === t ? "selected" : ""}>${IMPACT[t].name}</option>`).join("")}</select>
        </div>
        <div class="field"><label for="dd">Describe it in a few words</label><input class="input" id="dd" maxlength="60" placeholder="E.g. My sister's Levi's jeans" /></div>
        ${pre.idea ? `<p class="pill" style="justify-self:start">Will become: ${esc(pre.idea)}</p>` : ""}
        <div class="field"><label for="dn">Your first name</label><input class="input" id="dn" maxlength="24" required /></div>
        <div class="field"><label for="dl">City</label><input class="input" id="dl" maxlength="30" /></div>
        <div class="field"><label for="dh">Its story</label>
          <textarea class="textarea" id="dh" maxlength="400" placeholder="Where did you wear it? What memory does it hold?"></textarea>
          <span class="small muted">This is what its next owner will read in the Memory Passport.</span>
        </div>
        <label style="display:flex;gap:10px;align-items:flex-start;font-size:14px">
          <input type="checkbox" id="dc" required style="margin-top:3px;width:18px;height:18px;accent-color:var(--bosque)" />
          <span>I agree that my first name, city and story appear in the new piece's Memory Passport.</span>
        </label>
        <button class="btn btn-primary btn-block" type="submit">Register donation</button>
        <p class="small muted" style="text-align:center">Then drop it off at: ${esc(POINTS[0].name)}</p>
      </form>`);
    sheet.querySelector("#df").onsubmit = (e) => {
      e.preventDefault();
      const d = {
        code: "DN-" + String(Math.floor(1000 + Math.random() * 9000)),
        type: sheet.querySelector("#dt").value,
        fabric: pre.fabric || null,
        photo: pre.photo || null,
        description: sheet.querySelector("#dd").value.trim(),
        idea: pre.idea || null,
        name: sheet.querySelector("#dn").value.trim(),
        place: sheet.querySelector("#dl").value.trim(),
        story: sheet.querySelector("#dh").value.trim(),
        stage: 0, date: today(), dates: [today(), "", "", "", ""],
      };
      try {
        store.set("donations", [d, ...store.get("donations", [])]);
      } catch {
        d.photo = null; // storage full: keep the donation without its photo
        store.set("donations", [d, ...store.get("donations", [])]);
      }
      closeSheet();
      toast("Thank you! Your garment starts its new life");
      if (location.hash.startsWith("#/my-loop")) render(true); else location.hash = "#/my-loop";
    };
  }

  /* =======================================================
     HOW WE CALCULATE
     ======================================================= */
  function viewHow() {
    return `
      ${topbar("How do we calculate this?")}
      <div class="pad stack">
        <p>When a garment is used again, producing a new one is avoided. We show the water and CO₂ it takes to produce an equivalent new garment.</p>
        <div class="card">
          <table class="table">
            <thead><tr><th>Original garment</th><th style="text-align:right">Water</th><th style="text-align:right">CO₂</th></tr></thead>
            <tbody>${Object.values(IMPACT).map((i) => `<tr><td>${esc(i.name)}</td><td class="n">${num(i.water)} L</td><td class="n">${num(i.co2)} kg</td></tr>`).join("")}</tbody>
          </table>
        </div>
        <p class="small muted">Equivalents: an 8-minute shower ≈ 65 L · a person drinks ≈ 2 L a day · a car emits ≈ 0.12 kg of CO₂ per km.</p>
        <div>
          <p class="eyebrow" style="margin-bottom:6px">Sources</p>
          <ul class="small muted" style="margin:0;padding-left:18px">${SOURCES.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        </div>
        ${demoNote("These are approximate values for the prototype. Real impact depends on the fabric, the brand and how the garment was made.")}
        <div>
          <p class="eyebrow" style="margin-bottom:6px">Photo credits</p>
          <p class="small muted">Example photos from <a href="https://unsplash.com/?utm_source=loop&utm_medium=referral">Unsplash</a> by ${PHOTO_CREDITS.map((u) => `<a href="https://unsplash.com/@${esc(u)}?utm_source=loop&utm_medium=referral">@${esc(u)}</a>`).join(", ")}.</p>
        </div>
      </div>`;
  }

  /* =======================================================
     PRINTABLE QR CODES
     ======================================================= */
  function viewQR() {
    const base = location.href.split("#")[0];
    return `
      ${topbar("QR codes")}
      <div class="pad stack no-print" style="margin-bottom:18px">
        <p class="small muted">Print these labels and attach them to the sample pieces. Scanning them with the iPhone camera opens their Memory Passport.</p>
        ${/localhost|127\.0\.0\.1|^file:/.test(base) ? demoNote("You're on a local address: print the QR codes from the published link so they work on any phone.") : ""}
        <button class="btn btn-primary btn-block" onclick="window.print()">${ICON.print} Print</button>
      </div>
      <div class="qr-grid" id="qr-grid">
        ${PIECES.map((p) => `
          <div class="qr-card">
            <div class="qr" data-url="${esc(base + "#/p/" + p.id)}"></div>
            <img class="mark" src="assets/logo-verde.png" alt="LOOP" style="margin:-14px auto -16px" />
            <b>${esc(p.name)}</b>
            <span>${p.id} · Scan me</span>
          </div>`).join("")}
      </div>`;
  }

  async function bindQR() {
    try {
      await loadScript("https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js");
    } catch {
      document.getElementById("qr-grid").insertAdjacentHTML("beforebegin", `<p class="pad">You need an internet connection to generate the QR codes.</p>`);
      return;
    }
    $view.querySelectorAll(".qr[data-url]").forEach((el) => {
      const qr = window.qrcode(0, "M");
      qr.addData(el.dataset.url);
      qr.make();
      el.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true }).replace(/fill="black"|fill="#000000"/g, 'fill="#16211A"');
    });
  }

  /* =======================================================
     BOTTOM SHEET
     ======================================================= */
  function openSheet(html) {
    closeSheet();
    document.body.insertAdjacentHTML("beforeend", `<div class="sheet-backdrop" id="sb"></div><div class="sheet" id="sh" role="dialog" aria-modal="true"><div class="grabber"></div>${html}</div>`);
    document.getElementById("sb").onclick = closeSheet;
    return document.getElementById("sh");
  }
  function closeSheet() {
    document.getElementById("sb")?.remove();
    document.getElementById("sh")?.remove();
  }

  /* =======================================================
     ROUTER
     ======================================================= */
  $view.addEventListener("click", (e) => {
    const b = e.target.closest("[data-action]");
    if (!b) return;
    if (b.dataset.action === "wardrobe") {
      const list = store.get("myPieces", []);
      const id = b.dataset.id;
      store.set("myPieces", list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
      toast(list.includes(id) ? "Removed from your wardrobe" : "Added to your LOOP wardrobe");
      render(true);
    }
    if (b.dataset.action === "share") {
      const data = { title: "LOOP · " + b.dataset.title, text: "See this garment's story on LOOP", url: location.href };
      if (navigator.share) navigator.share(data).catch(() => {});
      else navigator.clipboard?.writeText(location.href).then(() => toast("Link copied"));
    }
  });

  /* Old Spanish routes keep working (e.g. QR codes already printed) */
  const ALIASES = { escanear: "scan", transformar: "transform", galeria: "gallery", "mi-loop": "my-loop", "como-calculamos": "how-we-calculate" };

  function render(keepScroll = false) {
    const y = window.scrollY;
    stopCamera();
    closeSheet();
    const hash = location.hash.replace(/^#/, "") || "/";
    const [path] = hash.split("?");
    const parts = path.split("/").filter(Boolean);
    const route = ALIASES[parts[0]] || parts[0];
    let tab = "home", html, bind;

    switch (route) {
      case undefined: html = viewHome(); break;
      case "scan": tab = "scan"; html = viewScan(); bind = bindScan; break;
      case "p": tab = "scan"; html = viewPassport(decodeURIComponent(parts[1] || "")); break;
      case "d": tab = "my-loop"; html = viewDonation(decodeURIComponent(parts[1] || "")); break;
      case "transform": tab = "transform"; html = viewTransform(); bind = bindTransform; break;
      case "gallery": tab = "gallery"; html = viewGallery(); bind = bindGallery; break;
      case "my-loop": tab = "my-loop"; html = viewMyLoop(); bind = bindMyLoop; break;
      case "how-we-calculate": tab = ""; html = viewHow(); break;
      case "qr": tab = "my-loop"; html = viewQR(); bind = bindQR; break;
      default: html = viewHome();
    }

    $view.style.animation = keepScroll ? "none" : "";
    $view.innerHTML = html;
    document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === tab));
    window.scrollTo(0, keepScroll ? y : 0);
    bind && bind();
  }

  window.addEventListener("hashchange", () => {
    if (!location.hash.startsWith("#/transform") && (T.phase === "result" || T.phase === "thinking")) T.phase = "pick";
    render();
  });
  render();

  /* ---------------- PWA: work offline ---------------- */
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();

(() => {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const wide = matchMedia("(min-width: 1000px) and (min-height: 560px)");
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  const T = {
    es: {
      skip: "Saltar al contenido", role: "Estudio de software", menu: "Menú", nav: "Principal",
      nWork: "Trabajo", nServices: "Servicios", nStudio: "Estudio", nTalk: "Hablemos",
      eyebrow: "Estudio de software · Argentina",
      h1: "Construimos software para hacer crecer negocios.",
      lead: "Diseñamos y desarrollamos productos digitales, plataformas web y soluciones tecnológicas para empresas.",
      cta: "Hablemos de tu proyecto", cta2: "Conocé nuestro trabajo",
      workT: "Nuestro trabajo.", status: "Producto propio · En producción", marfen: "Marfen.",
      mDesc: "Ventas, stock, caja y reportes reunidos en un sistema para el trabajo diario de un comercio.",
      stepsL: "Capturas de Marfen",
      s0: "Venta", s0c: "Armá la venta y avanzá al cobro.",
      s1: "Inventario", s1c: "Existencias actuales y movimientos de stock.",
      s2: "Reportes", s2c: "Ventas, costos y resultados del período.",
      case: "Ver caso de estudio", visit: "Visitar marfen.com.ar",
      demo: "Capturas del entorno de demostración con datos sintéticos. Las cifras no son resultados de clientes.",
      a0: "Marfen, punto de venta con productos de demostración",
      a1: "Marfen, inventario con datos de demostración",
      a2: "Marfen, reporte de resultados con datos de demostración",
      a3: "Marfen en móvil, punto de venta con datos de demostración",
      lensTag: "Detalle · datos de demostración",
      svcT: "Soluciones para lo que sigue.",
      svcP: "Cuatro formas de abordar los desafíos digitales de tu empresa, con una mirada puesta en el negocio.",
      v0: "Desarrollo web", v1: "Software a medida", v2: "Automatización e integraciones", v3: "Inteligencia artificial aplicada",
      d0: "Sitios, landing pages y plataformas que presentan tu empresa y facilitan el contacto con tus clientes.",
      d1: "Sistemas y herramientas adaptados a tus procesos para organizar información y acompañar tu operación.",
      d2: "Conectamos herramientas y automatizamos tareas para reducir el trabajo manual repetitivo.",
      d3: "Diseñamos e implementamos soluciones de inteligencia artificial para resolver necesidades concretas de tu negocio.",
      consult: "Consultar",
      cont: "Las soluciones también necesitan continuidad.",
      cont2: "Mantenimiento, infraestructura y evolución con alcance y condiciones acordados.",
      principle: "No recomendamos IA cuando una solución convencional es más adecuada.",
      apprT: "Primero entendemos. Después construimos.",
      apprP: "Partimos del problema, evaluamos las opciones y construimos con un alcance acordado.",
      p0: "Entender", p0c: "Conocemos tu contexto, tus procesos y tus objetivos.",
      p1: "Definir", p1c: "Evaluamos alternativas y acordamos alcance y entregables.",
      p2: "Construir", p2c: "Desarrollamos con revisiones acordadas.",
      p3: "Evolucionar", p3c: "Entregamos y acordamos el acompañamiento necesario.",
      behind: "Detrás del estudio", whoT: "Ingeniería con mirada de producto.",
      whoP: "Detrás de mgalvan.dev hay una persona con nombre y apellido. Marco Galván dirige el estudio y combina ingeniería de software, arquitectura y desarrollo de producto para que cada solución tenga sentido para el negocio que la usa.",
      contactT: "Construyamos algo juntos.",
      contactP: "Contanos sobre tu negocio y tu proyecto. Evaluaremos qué solución tiene sentido para vos.",
      email: "Enviar un correo", wa: "Escribir por WhatsApp",
      proto: "Vista de prototipo: este formulario no envía datos.",
      fName: "Nombre", fEmail: "Correo electrónico", fCompany: "Empresa", opt: "(opcional)", fService: "Servicio de interés",
      o_: "Sin especificar", o_m: "Mantenimiento y evolución", o_u: "Otro / todavía no lo sé",
      fMsg: "¿Qué necesitás resolver?",
      priv: "Usamos tus datos para responder tu consulta. El mensaje se envía mediante Resend.",
      send: "Enviar consulta", fStudio: "Estudio", fConnect: "Conectemos", rights: "Todos los derechos reservados."
    },
    en: {
      skip: "Skip to content", role: "Software Studio", menu: "Menu", nav: "Main",
      nWork: "Work", nServices: "Services", nStudio: "Studio", nTalk: "Let's talk",
      eyebrow: "Software Studio · Argentina",
      h1: "We build software that moves businesses forward.",
      lead: "We design and develop digital products, web platforms, and technology solutions for businesses.",
      cta: "Let's talk about your project", cta2: "Explore our work",
      workT: "Our work.", status: "Our product · Live", marfen: "Marfen.",
      mDesc: "Sales, inventory, cash management and reports together in a system for everyday retail operations.",
      stepsL: "Marfen screenshots",
      s0: "Sales", s0c: "Build a sale and move on to payment.",
      s1: "Inventory", s1c: "Current stock and stock movements.",
      s2: "Reports", s2c: "Sales, costs and results for the period.",
      case: "View case study", visit: "Visit marfen.com.ar",
      demo: "Screenshots from a demonstration environment with synthetic data. Figures are not customer results.",
      a0: "Marfen point of sale with demonstration products",
      a1: "Marfen inventory with demonstration data",
      a2: "Marfen results report with demonstration data",
      a3: "Marfen on mobile, point of sale with demonstration data",
      lensTag: "Detail · demonstration data",
      svcT: "Solutions for what's next.",
      svcP: "Four ways to address your company's digital challenges, with a focus on the business.",
      v0: "Web development", v1: "Custom software", v2: "Automation and integrations", v3: "Applied artificial intelligence",
      d0: "Websites, landing pages and platforms that present your business and make it easier for customers to get in touch.",
      d1: "Systems and tools designed around your processes to organize information and support your operations.",
      d2: "We connect tools and automate tasks to reduce repetitive manual work.",
      d3: "We design and implement AI solutions to address specific business needs.",
      consult: "Discuss",
      cont: "Solutions need continuity too.",
      cont2: "Maintenance, infrastructure and ongoing improvements under agreed terms.",
      principle: "We do not recommend AI when a conventional solution is more suitable.",
      apprT: "Understand first. Build with purpose.",
      apprP: "We start with the problem, assess the options and build within an agreed scope.",
      p0: "Understand", p0c: "We learn about your context, processes and goals.",
      p1: "Define", p1c: "We assess alternatives and agree on scope and deliverables.",
      p2: "Build", p2c: "We develop with agreed review points.",
      p3: "Evolve", p3c: "We deliver and agree on the support you need.",
      behind: "Behind the studio", whoT: "Engineering with a product perspective.",
      whoP: "Behind mgalvan.dev there is a person with a name. Marco Galván leads the studio, bringing together software engineering, architecture and product development so every solution makes sense for the business that uses it.",
      contactT: "Let's build something together.",
      contactP: "Tell us about your business and your project. We'll explore what kind of solution makes sense for you.",
      email: "Send an email", wa: "Message us on WhatsApp",
      proto: "Prototype view: this form does not send data.",
      fName: "Name", fEmail: "Email", fCompany: "Company", opt: "(optional)", fService: "Service of interest",
      o_: "Not specified", o_m: "Maintenance and evolution", o_u: "Something else / not sure yet",
      fMsg: "What do you need to solve?",
      priv: "We use your information to respond to your inquiry. Your message is sent through Resend.",
      send: "Send inquiry", fStudio: "Studio", fConnect: "Connect", rights: "All rights reserved."
    }
  };

  const lang = new URLSearchParams(location.search).get("lang") === "en" ? "en" : "es";
  const dict = T[lang];
  root.lang = lang;
  $$("[data-t]").forEach((el) => { if (dict[el.dataset.t] !== undefined) el.textContent = dict[el.dataset.t]; });
  $$("[data-ta]").forEach((el) => {
    const [attr, key] = el.dataset.ta.split(":");
    if (dict[key] !== undefined) el.setAttribute(attr, dict[key]);
  });
  const langLink = $("#lang");
  langLink.textContent = lang === "es" ? "EN" : "ES";
  langLink.href = lang === "es" ? "?lang=en" : "?lang=es";
  langLink.hreflang = lang === "es" ? "en" : "es";
  $("[data-t-lang-href]").href = lang === "es" ? "https://dev.mgalvan.dev/es/trabajos/marfen/" : "https://dev.mgalvan.dev/work/marfen/";
  document.title = "mgalvan.dev — " + (lang === "es" ? "Pulido creativo (prototipo)" : "Creative polish (prototype)");

  $$("[data-split]").forEach((el) => {
    const text = el.textContent.trim();
    const words = text.split(/\s+/);
    el.textContent = "";
    words.forEach((word, i) => {
      const outer = document.createElement("span");
      outer.className = "w";
      const inner = document.createElement("span");
      inner.style.setProperty("--i", i);
      const m = word.match(/^(.*?)(\.)?$/);
      inner.append(document.createTextNode(m[1]));
      if (m[2] && i === words.length - 1) {
        const d = document.createElement("span");
        d.className = "dotc";
        d.textContent = ".";
        inner.append(d);
      } else if (m[2]) inner.append(document.createTextNode("."));
      outer.append(inner);
      el.append(outer, document.createTextNode(" "));
    });
  });

  const menu = $(".menu");
  const mobileMenu = matchMedia("(max-width: 760px)");
  const syncMenu = () => { menu.open = !mobileMenu.matches; };
  syncMenu();
  mobileMenu.addEventListener("change", syncMenu);
  menu.addEventListener("click", (e) => { if (mobileMenu.matches && e.target.closest(".menu__links a")) menu.open = false; });
  menu.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileMenu.matches && menu.open) { menu.open = false; $("summary", menu).focus(); } });

  const crops = $$("[data-crop]");
  const natural = { report: 2880 };
  const layoutCrops = () => crops.forEach((el) => {
    const [x, y, w] = el.dataset.region.split(",").map(Number);
    const box = el.parentElement.getBoundingClientRect();
    const k = box.width / w;
    el.style.backgroundImage = "url(" + $(".shot:nth-of-type(3) img").currentSrc + ")";
    el.style.backgroundSize = natural.report * k + "px auto";
    el.style.backgroundPosition = -x * k + "px " + -y * k + "px";
  });

  const lens = $(".lens");
  const lensLayers = $$(".lens__i");
  const shots = $$(".shot");
  const layoutLens = () => {
    const box = lensLayers[0].getBoundingClientRect();
    if (!box.width) return;
    shots.forEach((shot, i) => {
      const [x, y, w] = shot.dataset.lens.split(",").map(Number);
      const img = $("img", shot);
      const k = box.width / w;
      const L = lensLayers[i];
      L.style.backgroundImage = "url(" + img.currentSrc + ")";
      L.style.backgroundSize = img.naturalWidth * k + "px auto";
      L.style.backgroundPosition = -x * k + "px " + -y * k + "px";
    });
  };

  const track = $("#track");
  const work = $(".work");
  const stepBtns = $$(".step");
  let stepIndex = 0;
  const setStep = (i) => {
    stepIndex = i;
    $("#shots").dataset.step = String(i);
    shots.forEach((s, k) => s.classList.toggle("is-on", k <= i));
    lensLayers.forEach((l, k) => l.classList.toggle("is-on", k === i));
    stepBtns.forEach((b, k) => (k === i ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current")));
  };
  setStep(0);
  stepBtns.forEach((b) => b.addEventListener("click", () => {
    const i = Number(b.dataset.i);
    const top = scrollY + track.getBoundingClientRect().top;
    const total = track.offsetHeight - innerHeight;
    scrollTo({ top: top + total * ((i + 0.5) / 3), behavior: reduce.matches ? "auto" : "smooth" });
  }));

  let trackTop = 0, trackH = 0;
  const measureTrack = () => { trackTop = scrollY + track.getBoundingClientRect().top; trackH = track.offsetHeight; };
  const syncStage = () => {
    measureTrack();
    const on = wide.matches && !reduce.matches;
    work.classList.toggle("stage-on", on);
    if (on) { setStep(stepIndex); requestAnimationFrame(layoutLens); }
    frame();
  };
  wide.addEventListener("change", syncStage);
  reduce.addEventListener("change", syncStage);

  const rows = $$(".svc__row");
  const activate = (row) => {
    rows.forEach((r) => {
      const on = r === row;
      r.classList.toggle("is-active", on);
      $(".svc__btn", r).setAttribute("aria-expanded", String(on));
    });
  };
  rows.forEach((row) => {
    const btn = $(".svc__btn", row);
    btn.addEventListener("click", () => activate(row));
    btn.addEventListener("focus", () => activate(row));
    row.addEventListener("pointerenter", () => { if (fine.matches && wide.matches && !row.classList.contains("is-active")) activate(row); });
  });
  $$("[data-service]").forEach((a) => a.addEventListener("click", () => { $("#service").value = a.dataset.service; }));

  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }), { threshold: 0.14, rootMargin: "0px 0px -6% 0px" })
    : null;
  const targets = $$("[data-reveal],[data-reveal-group],[data-reveal-self],[data-split]");
  const hero = $(".hero");
  const heroTargets = targets.filter((el) => hero.contains(el));
  targets.filter((el) => !hero.contains(el)).forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
  const startHero = () => heroTargets.forEach((el) => el.classList.add("is-in"));
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => requestAnimationFrame(startHero));

  const progress = $(".progress");
  let ticking = false;
  const frame = () => {
    ticking = false;
    const y = scrollY;
    const vh = innerHeight;
    const max = Math.max(1, root.scrollHeight - vh);
    root.style.setProperty("--sp", clamp(y / max, 0, 1).toFixed(4));
    if (reduce.matches) return;
    hero.style.setProperty("--hp", clamp(y / vh, 0, 1.2).toFixed(4));
    if (work.classList.contains("stage-on")) {
      const total = Math.max(1, trackH - vh);
      const p = clamp((y - trackTop) / total, 0, 1);
      work.style.setProperty("--wp", p.toFixed(4));
      const i = Math.min(2, Math.floor(p * 3));
      if (i !== stepIndex) setStep(i);
    }
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", () => { layoutCrops(); layoutLens(); measureTrack(); request(); });

  let pointerTick = false;
  addEventListener("pointermove", (e) => {
    if (!fine.matches || reduce.matches || pointerTick || scrollY > innerHeight) return;
    pointerTick = true;
    requestAnimationFrame(() => {
      pointerTick = false;
      hero.style.setProperty("--mx", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3));
      hero.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * 2).toFixed(3));
    });
  });

  const heroImg = $(".shot:nth-of-type(3) img");
  const ready = () => { layoutCrops(); layoutLens(); syncStage(); };
  heroImg.loading = "eager";
  $$(".shot img").forEach((img) => { img.loading = "eager"; });
  Promise.all($$(".shot img").map((img) => (img.complete ? Promise.resolve() : new Promise((r) => { img.onload = img.onerror = r; })))).then(ready);
  ready();
})();

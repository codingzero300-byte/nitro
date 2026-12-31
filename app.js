(() => {
"use strict";

/* =====================================================================
   SUPABASE SETTINGS
   Paste your project URL and anon (public) key from:
   Supabase → Project Settings → API
   Until you do, the site shows sample content and the dashboard stays locked.
   ===================================================================== */
const SUPABASE_URL = "https://mjprezvzcwtlreabppvx.supabase.co";     
const SUPABASE_ANON_KEY = "sb_publishable_i5eQfbYeJEIUQOgG1vEEKQ_kye7ppDO";    
const isConfigured = !SUPABASE_URL.startsWith("PASTE_") && !SUPABASE_ANON_KEY.startsWith("PASTE_");

/* ---------- Text (Arabic and English) ---------- */
const T = {
  ar: {
    navAbout: "عني", navServices: "الخدمات", navSkills: "الأدوات", navWorks: "الأعمال", navReviews: "آراء العملاء", navContact: "تواصل",
    hello: "مرحباً، أنا", heroName: "هيثم", heroLead: "أصمم وأطوّر تجارب رقمية واضحة وسريعة، وأهتم بالتفاصيل من الفكرة حتى التسليم.",
    myServices: "خدماتي", contactBtn: "تواصل معي",
    yearsLabel: "سنوات خبرة", ontimeLabel: "تسليم بالموعد", worksLabel: "عمل", reviewsLabel: "آراء عملاء",
    aboutTitle: "عني", aboutText: "عندي خبرة سنتين في التصميم والتطوير، ونفذت أعمالاً متنوعة لعملاء من مجالات مختلفة. أؤمن بالبساطة والوضوح، وبأن العمل الجيد يخدم هدف صاحبه.",
    servicesTitle: "خدماتي", skillsTitle: "الأدوات التي أستخدمها", worksTitle: "أعمالي", reviewsTitle: "آراء العملاء", contactTitle: "تواصل معي",
    contactText: "لأي مشروع أو استفسار، اتصل بي مباشرة أو راسلني على واتساب.",
    whatsapp: "واتساب", adminTitle: "لوحة التحكم", adminLink: "لوحة التحكم",
    sample: "نموذج", open: "عرض العمل", dark: "الوضع الليلي", light: "الوضع النهاري",
    needSetup: "الموقع ما هو مربوط بقاعدة البيانات بعد. أضف إعدادات Supabase في أول app.js.",
    loginTitle: "تسجيل الدخول", email: "البريد الإلكتروني", password: "كلمة المرور", login: "دخول", logout: "تسجيل الخروج",
    wrongPass: "البريد أو كلمة المرور غير صحيحة", shortPass: "كلمة المرور لازم تكون 6 أحرف على الأقل",
    profileTitle: "بياناتي", phone: "رقم التواصل", roleAr: "المسمى (عربي)", roleEn: "المسمى (English)", years: "سنوات الخبرة",
    ontimeField: "نسبة التسليم بالموعد (%)",
    save: "حفظ", saved: "تم الحفظ", errSave: "صار خطأ أثناء الحفظ", cancel: "إلغاء", edit: "تعديل", add: "إضافة", delete: "حذف",
    addService: "إضافة خدمة", editService: "تعديل خدمة", svcAr: "اسم الخدمة (عربي)", svcEn: "اسم الخدمة (English)",
    svcDescAr: "وصف قصير (عربي)", svcDescEn: "وصف قصير (English)", servicesList: "الخدمات",
    addSkill: "إضافة أداة", editSkill: "تعديل أداة", skillName: "اسم الأداة", skillPercent: "النسبة (من 0 إلى 100)", skillsList: "الأدوات",
    addWork: "إضافة عمل", editWork: "تعديل عمل", titleAr: "العنوان (عربي)", titleEn: "العنوان (English)",
    descAr: "الوصف (عربي)", descEn: "الوصف (English)", tags: "الوسوم (افصل بفاصلة)",
    image: "رابط الصورة (https)", link: "رابط (https)",
    addReview: "إضافة رأي عميل", editReview: "تعديل رأي عميل", clientName: "اسم العميل",
    textAr: "الرأي (عربي)", textEn: "الرأي (English)", ratingField: "التقييم (من 1 إلى 5)",
    passwordTitle: "تغيير كلمة المرور", currentPass: "كلمة المرور الحالية", newPass: "كلمة المرور الجديدة", confirmPass: "تأكيد كلمة المرور الجديدة",
    changePass: "تغيير كلمة المرور", mismatch: "كلمتا المرور غير متطابقتين",
    leaveReview: "أضف رأيك", reqName: "اسمك", reqText: "رأيك", reqSend: "إرسال الرأي", reqNeed: "اكتب اسمك ورأيك (5 أحرف على الأقل)",
    reqTitle: "طلبات الآراء", approve: "موافقة", reject: "رفض",
    needTitle: "اكتب عنواناً واحداً على الأقل", needFields: "اكتب الاسم ورأياً واحداً على الأقل",
    badUrl: "الرابط لازم يبدأ بـ https://",
    backSite: "الرجوع للموقع", prev: "السابق", next: "التالي"
  },
  en: {
    navAbout: "About", navServices: "Services", navSkills: "Tools", navWorks: "Work", navReviews: "Reviews", navContact: "Contact",
    hello: "Hi, I'm", heroName: "Haitham", heroLead: "I design and build clean, fast digital experiences, and I care about every detail from idea to delivery.",
    myServices: "My services", contactBtn: "Contact me",
    yearsLabel: "years of experience", ontimeLabel: "on-time delivery", worksLabel: "projects", reviewsLabel: "client reviews",
    aboutTitle: "About", aboutText: "I have two years of experience in design and development, and I have delivered varied projects for clients across different fields. I believe in simplicity, clarity, and work that serves its owner's goal.",
    servicesTitle: "My services", skillsTitle: "Tools I use", worksTitle: "My work", reviewsTitle: "What clients say", contactTitle: "Get in touch",
    contactText: "For any project or question, call me directly or message me on WhatsApp.",
    whatsapp: "WhatsApp", adminTitle: "Dashboard", adminLink: "Dashboard",
    sample: "Sample", open: "View project", dark: "Dark mode", light: "Light mode",
    needSetup: "The site is not connected to a database yet. Add the Supabase settings at the top of app.js.",
    loginTitle: "Sign in", email: "Email", password: "Password", login: "Sign in", logout: "Sign out",
    wrongPass: "Wrong email or password", shortPass: "Password must be at least 6 characters",
    profileTitle: "My details", phone: "Contact number", roleAr: "Role (Arabic)", roleEn: "Role (English)", years: "Years of experience",
    ontimeField: "On-time delivery (%)",
    save: "Save", saved: "Saved", errSave: "Something went wrong while saving", cancel: "Cancel", edit: "Edit", add: "Add", delete: "Delete",
    addService: "Add a service", editService: "Edit service", svcAr: "Service name (Arabic)", svcEn: "Service name (English)",
    svcDescAr: "Short description (Arabic)", svcDescEn: "Short description (English)", servicesList: "Services",
    addSkill: "Add a tool", editSkill: "Edit tool", skillName: "Tool name", skillPercent: "Level (0 to 100)", skillsList: "Tools",
    addWork: "Add a project", editWork: "Edit project", titleAr: "Title (Arabic)", titleEn: "Title (English)",
    descAr: "Description (Arabic)", descEn: "Description (English)", tags: "Tags (comma-separated)",
    image: "Image URL (https)", link: "Link (https)",
    addReview: "Add a client review", editReview: "Edit client review", clientName: "Client name",
    textAr: "Review (Arabic)", textEn: "Review (English)", ratingField: "Rating (1 to 5)",
    passwordTitle: "Change password", currentPass: "Current password", newPass: "New password", confirmPass: "Confirm new password",
    changePass: "Change password", mismatch: "The passwords do not match",
    leaveReview: "Leave a review", reqName: "Your name", reqText: "Your review", reqSend: "Send review", reqNeed: "Enter your name and a review (at least 5 characters)",
    reqTitle: "Review requests", approve: "Approve", reject: "Reject",
    needTitle: "Enter at least one title", needFields: "Enter a name and at least one review",
    badUrl: "Links must start with https://",
    backSite: "Back to site", prev: "Previous", next: "Next"
  }
};

/* ---------- Sample content (shown until the owner saves real data) ---------- */
const DEFAULTS = {
  profile: { phone: "+961 70 000 000", role_ar: "مطوّر ومصمم واجهات", role_en: "Developer & UI designer", years: 2, ontime: 97 },
  services: [
    { id: "v1", order: 1, sample: true, name_ar: "تطوير مواقع ويب", name_en: "Web development",
      desc_ar: "مواقع سريعة ومتجاوبة مع الجوال.", desc_en: "Fast, mobile-friendly websites.", link: "" },
    { id: "v2", order: 2, sample: true, name_ar: "تصميم واجهات", name_en: "UI design",
      desc_ar: "شاشات وتجارب استخدام واضحة.", desc_en: "Clear screens and user flows.", link: "" },
    { id: "v3", order: 3, sample: true, name_ar: "مونتاج فيديو", name_en: "Video editing",
      desc_ar: "مونتاج ومؤثرات لمحتوى قصير وطويل.", desc_en: "Editing and effects for short and long content.", link: "" }
  ],
  skills: [
    { id: "k1", order: 1, sample: true, name: "HTML & CSS", percent: 90 },
    { id: "k2", order: 2, sample: true, name: "JavaScript", percent: 80 },
    { id: "k3", order: 3, sample: true, name: "Figma", percent: 75 },
    { id: "k4", order: 4, sample: true, name: "React", percent: 60 }
  ],
  works: [
    { id: "s1", order: 3, sample: true, title_ar: "موقع تعريفي لمطعم", title_en: "Restaurant website",
      desc_ar: "صفحة تعريفية مع قائمة طعام وحجز طاولات.", desc_en: "Landing site with a menu and table booking.",
      tags: "Web, UI", image: "", link: "" },
    { id: "s2", order: 2, sample: true, title_ar: "تطبيق متجر صغير", title_en: "Small store app",
      desc_ar: "واجهة متجر إلكتروني مع سلة شراء ولوحة طلبات.", desc_en: "E-commerce interface with a cart and an orders panel.",
      tags: "App, E-commerce", image: "", link: "" },
    { id: "s3", order: 1, sample: true, title_ar: "هوية بصرية لعلامة", title_en: "Brand identity",
      desc_ar: "شعار وألوان وخطوط لعلامة تجارية ناشئة.", desc_en: "Logo, palette and type system for a startup brand.",
      tags: "Branding", image: "", link: "" }
  ],
  reviews: [
    { id: "r1", order: 2, sample: true, name: "عميل نموذجي", rating: 5,
      text_ar: "عمل احترافي وتسليم في الوقت المحدد.", text_en: "Professional work, delivered on time." },
    { id: "r2", order: 1, sample: true, name: "عميلة نموذجية", rating: 5,
      text_ar: "تواصل ممتاز وتفاصيل دقيقة جداً.", text_en: "Excellent communication and very precise details." }
  ]
};

/* ---------- State ---------- */
const $ = id => document.getElementById(id);
const state = { lang: "ar", theme: "dark" };
let sb = null, user = null;
let dbProfile = null, dbWorks = null, dbReviews = null, dbServices = null, dbSkills = null;
const editors = {}; // collection name -> function that loads a row into its form

const tr = k => (T[state.lang] && T[state.lang][k]) || T.ar[k] || k;
const pick = (o, base) => o[base + "_" + state.lang] || o[base + "_ar"] || "";
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, Number(n) || 0));
const profile = () => ({ ...DEFAULTS.profile, ...(dbProfile || {}) });
const works = () => (dbWorks && (dbProfile || dbWorks.length)) ? dbWorks : DEFAULTS.works;
const reviews = () => (dbReviews && (dbProfile || dbReviews.length)) ? dbReviews : DEFAULTS.reviews;
const services = () => (dbServices && dbServices.length) ? dbServices : DEFAULTS.services;
const skills = () => (dbSkills && dbSkills.length) ? dbSkills : DEFAULTS.skills;
const isAdmin = () => location.hash === "#admin";
const safeUrl = u => (/^https:\/\//.test(u) ? u : "");
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
const note = text => el("p", "muted", text);
function savePrefs() {
  try { localStorage.setItem("nitro-prefs", JSON.stringify({ lang: state.lang, theme: state.theme })); } catch (e) {}
}

/* ---------- Database helpers (one table, "docs", keyed by collection + id) ---------- */
async function dbGet(col, id) {
  const { data, error } = await sb.from("docs").select("data").eq("collection", col).eq("id", id).maybeSingle();
  if (error) throw error;
  return data ? data.data : null;
}
async function dbList(col) {
  const { data, error } = await sb.from("docs").select("id,data").eq("collection", col);
  if (error) throw error;
  return data.map(r => ({ ...r.data, id: r.id }));
}
async function dbSet(col, id, value) {
  const { error } = await sb.from("docs").upsert({ collection: col, id, data: value });
  if (error) throw error;
}
async function dbDelete(col, id) {
  const { error } = await sb.from("docs").delete().eq("collection", col).eq("id", id);
  if (error) throw error;
}

/* ---------- Public site ---------- */
function serviceButton(s, i) {
  const link = safeUrl(s.link);
  const a = el("a", i === 0 ? "svc primary" : "svc");
  a.href = link || "#contact";
  if (link) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  a.append(el("strong", "", pick(s, "name")), el("span", "", pick(s, "desc")));
  return a;
}

function skillRow(k) {
  const pct = clamp(k.percent, 0, 100);
  const row = el("div", "skill");
  const head = el("div", "skill-head");
  head.append(el("span", "", k.name || ""), el("span", "", pct + "%"));
  const bar = el("div", "bar");
  const fill = el("i");
  fill.style.width = pct + "%";
  bar.append(fill);
  row.append(head, bar);
  return row;
}

function workCard(w) {
  const c = el("article", "card");
  const img = safeUrl(w.image);
  if (img) {
    const i = el("img");
    i.src = img; i.alt = pick(w, "title"); i.loading = "lazy";
    c.append(i);
  } else {
    c.append(el("div", "ph", "nitro"));
  }
  const b = el("div", "body");
  if (w.sample) b.append(el("span", "badge", tr("sample")));
  b.append(el("h3", "", pick(w, "title")), el("p", "", pick(w, "desc")));
  const tags = el("div", "tags");
  String(w.tags || "").split(",").map(s => s.trim()).filter(Boolean)
    .forEach(t => tags.append(el("span", "tag", t)));
  b.append(tags);
  const link = safeUrl(w.link);
  if (link) {
    const a = el("a", "link", tr("open"));
    a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer";
    b.append(a);
  }
  c.append(b);
  return c;
}

function reviewCard(r) {
  const c = el("figure", "quote");
  if (r.sample) c.append(el("span", "badge", tr("sample")));
  const n = clamp(r.rating || 5, 1, 5);
  c.append(el("div", "stars", "★".repeat(n) + "☆".repeat(5 - n)));
  c.append(el("blockquote", "", pick(r, "text")), el("figcaption", "", "— " + (r.name || "")));
  return c;
}

function render() {
  const p = profile();
  $("role").textContent = pick(p, "role");
  $("yearsNum").textContent = p.years;
  $("ontimeNum").textContent = clamp(p.ontime, 0, 100);
  const ws = works(), rs = reviews(), ss = services(), ks = skills();
  $("worksCount").textContent = ws.length;
  $("clientsCount").textContent = rs.length;
  $("phoneText").textContent = p.phone;
  const digits = String(p.phone || "").replace(/\D/g, "");
  $("phoneLink").href = digits ? "tel:+" + digits : "#contact";
  $("waLink").href = digits ? "https://wa.me/" + digits : "#contact";
  $("servicesGrid").replaceChildren(...ss.map(serviceButton));
  $("skillsList").replaceChildren(...ks.map(skillRow));
  $("worksGrid").replaceChildren(...ws.map(workCard));
  $("reviewsGrid").replaceChildren(...rs.map(reviewCard));
}

/* ---------- Form helpers ---------- */
function field(d) {
  const inp = el(d.multi ? "textarea" : "input");
  if (!d.multi) inp.type = d.type || "text";
  const start = d.value != null ? d.value : d.default;
  if (start != null) inp.value = start;
  if (d.placeholder) inp.placeholder = d.placeholder;
  if (d.min != null) inp.min = d.min;
  if (d.max != null) inp.max = d.max;
  const lab = el("label", d.full ? "full" : "", d.label);
  lab.append(inp);
  return { lab, inp };
}

/* Simple form that is not tied to a collection (login, profile, password) */
function formBox(title, fields, submitText, onSubmit, opts = {}) {
  const panel = el("div", "panel");
  panel.append(el("h3", "", title));
  const f = el("form");
  const refs = {};
  for (const d of fields) {
    const { lab, inp } = field(d);
    refs[d.key] = inp;
    f.append(lab);
  }
  const btn = el("button", "btn primary", submitText);
  btn.type = "submit";
  const msg = el("p", "err");
  f.append(btn, msg);
  f.addEventListener("submit", async e => {
    e.preventDefault();
    msg.className = "err"; msg.textContent = "";
    try {
      const res = await onSubmit(refs);
      if (res === true) {
        msg.className = "ok"; msg.textContent = tr("saved");
        if (opts.reset !== false) f.reset();
      } else if (typeof res === "string") {
        msg.textContent = tr(res);
      }
    } catch (err) {
      msg.textContent = tr("errSave");
    }
  });
  panel.append(f);
  return panel;
}

/* Add-or-edit form for one collection. The list below it calls editors[collection] to load a row. */
function crudForm(o) {
  const panel = el("div", "panel");
  const heading = el("h3", "", tr(o.addTitle));
  panel.append(heading);
  const f = el("form");
  const refs = {};
  for (const d of o.fields) {
    const { lab, inp } = field(d);
    refs[d.key] = inp;
    f.append(lab);
  }
  const btn = el("button", "btn primary", tr("add")); btn.type = "submit";
  const cancel = el("button", "btn ghost", tr("cancel")); cancel.type = "button";
  const msg = el("p", "err");
  f.append(btn, cancel, msg);

  let editing = null;
  const reset = () => {
    f.reset();
    for (const d of o.fields) if (d.default != null) refs[d.key].value = d.default;
    editing = null;
    heading.textContent = tr(o.addTitle);
    btn.textContent = tr("add");
  };
  cancel.addEventListener("click", reset);

  editors[o.collection] = doc => {
    editing = doc;
    for (const d of o.fields) {
      refs[d.key].value = doc[d.key] != null ? doc[d.key] : (d.default != null ? d.default : "");
    }
    heading.textContent = tr(o.editTitle);
    btn.textContent = tr("save");
    panel.scrollIntoView({ block: "center", behavior: "smooth" });
  };

  f.addEventListener("submit", async e => {
    e.preventDefault();
    msg.className = "err"; msg.textContent = "";
    const vals = {};
    for (const d of o.fields) vals[d.key] = refs[d.key].value.trim();
    const bad = o.validate ? o.validate(vals) : "";
    if (bad) { msg.textContent = tr(bad); return; }
    if (btn.disabled) return;
    btn.disabled = true; // يمنع الحفظ المكرر
    try {
      const prev = editing || { order: Date.now() };
      const id = editing ? editing.id : o.prefix + Date.now();
      const data = await o.build(vals, prev);
      await dbSet(o.collection, id, { ...data, id, order: prev.order || Date.now(), sample: false });
      reset();
      msg.className = "ok"; msg.textContent = tr("saved");
      await refresh();
    } catch (err) {
      msg.textContent = tr("errSave");
    } finally {
      btn.disabled = false;
    }
  });

  panel.append(f);
  return panel;
}

function serviceForm() {
  return crudForm({
    collection: "services", prefix: "v", addTitle: "addService", editTitle: "editService",
    fields: [
      { key: "name_ar", label: tr("svcAr") },
      { key: "name_en", label: tr("svcEn") },
      { key: "desc_ar", label: tr("svcDescAr"), multi: true, full: true },
      { key: "desc_en", label: tr("svcDescEn"), multi: true, full: true },
      { key: "link", label: tr("link"), placeholder: "https://" }
    ],
    validate: v => (!v.name_ar && !v.name_en) ? "needTitle" : (v.link && !safeUrl(v.link)) ? "badUrl" : "",
    build: async v => ({ name_ar: v.name_ar, name_en: v.name_en, desc_ar: v.desc_ar, desc_en: v.desc_en, link: v.link })
  });
}

function skillForm() {
  return crudForm({
    collection: "skills", prefix: "k", addTitle: "addSkill", editTitle: "editSkill",
    fields: [
      { key: "name", label: tr("skillName") },
      { key: "percent", label: tr("skillPercent"), type: "number", min: 0, max: 100, default: "80" }
    ],
    validate: v => !v.name ? "needTitle" : "",
    build: async v => ({ name: v.name, percent: clamp(v.percent, 0, 100) })
  });
}

function workForm() {
  return crudForm({
    collection: "works", prefix: "w", addTitle: "addWork", editTitle: "editWork",
    fields: [
      { key: "title_ar", label: tr("titleAr") },
      { key: "title_en", label: tr("titleEn") },
      { key: "desc_ar", label: tr("descAr"), multi: true, full: true },
      { key: "desc_en", label: tr("descEn"), multi: true, full: true },
      { key: "tags", label: tr("tags") },
      { key: "image", label: tr("image"), placeholder: "https://" },
      { key: "link", label: tr("link"), placeholder: "https://" }
    ],
    validate: v => (!v.title_ar && !v.title_en) ? "needTitle"
      : ((v.image && !safeUrl(v.image)) || (v.link && !safeUrl(v.link))) ? "badUrl" : "",
    build: async v => ({ title_ar: v.title_ar, title_en: v.title_en, desc_ar: v.desc_ar, desc_en: v.desc_en,
                         tags: v.tags, image: v.image, link: v.link })
  });
}

function reviewForm() {
  return crudForm({
    collection: "reviews", prefix: "r", addTitle: "addReview", editTitle: "editReview",
    fields: [
      { key: "name", label: tr("clientName") },
      { key: "rating", label: tr("ratingField"), type: "number", min: 1, max: 5, default: "5" },
      { key: "text_ar", label: tr("textAr"), multi: true, full: true },
      { key: "text_en", label: tr("textEn"), multi: true, full: true }
    ],
    validate: v => (!v.name || (!v.text_ar && !v.text_en)) ? "needFields" : "",
    build: async v => ({ name: v.name, rating: clamp(v.rating, 1, 5), text_ar: v.text_ar, text_en: v.text_en })
  });
}

/* ---------- Client review requests: visitors send, the owner approves or rejects ---------- */
function reviewRequestForm() {
  return formBox(tr("leaveReview"), [
    { key: "name", label: tr("reqName") },
    { key: "text", label: tr("reqText"), multi: true, full: true }
  ], tr("reqSend"), async r => {
    if (!sb) return "needSetup";
    const name = r.name.value.trim(), body = r.text.value.trim();
    if (name.length < 2 || name.length > 60 || body.length < 5 || body.length > 500) return "reqNeed";
    const { error } = await sb.from("review_requests").insert({ name, body });
    if (error) throw error;
    return true;
  });
}

async function drawRequests() {
  const box = $("aRequests");
  if (!box || !sb) return;
  const { data, error } = await sb.from("review_requests").select("id,name,body,created_at").order("created_at", { ascending: false });
  if (error) { box.replaceChildren(note(tr("errSave"))); return; }
  box.replaceChildren(...data.map(req => {
    const row = el("div", "row");
    const actions = el("div", "row-actions");
    const ok = el("button", "edit", tr("approve")); ok.type = "button";
    const no = el("button", "danger", tr("reject")); no.type = "button";
    ok.addEventListener("click", async () => {
      try {
        await dbSet("reviews", "r" + Date.now(), { name: req.name, rating: 5, text_ar: req.body, text_en: "", order: Date.now(), sample: false });
        const { error: delErr } = await sb.from("review_requests").delete().eq("id", req.id);
        if (delErr) throw delErr;
        await refresh();
        drawRequests();
      } catch (e) { ok.textContent = tr("errSave"); }
    });
    no.addEventListener("click", async () => {
      try {
        const { error: delErr } = await sb.from("review_requests").delete().eq("id", req.id);
        if (delErr) throw delErr;
        drawRequests();
      } catch (e) { no.textContent = tr("errSave"); }
    });
    actions.append(ok, no);
    row.append(el("span", "", req.name + " · " + req.body), actions);
    return row;
  }));
}

/* ---------- Dashboard ---------- */
function route() {
  const on = isAdmin();
  document.body.classList.toggle("admin-mode", on);
  $("admin").hidden = !on;
  if (on) renderAdmin();
}

function renderAdmin() {
  if (user) return buildDash();
  const box = $("adminBody");
  if (!sb) { box.replaceChildren(note(tr("needSetup"))); return; }
  box.replaceChildren(loginForm());
}

function loginForm() {
  return formBox(tr("loginTitle"), [
    { key: "email", label: tr("email"), type: "email" },
    { key: "pw", label: tr("password"), type: "password" }
  ], tr("login"), async r => {
    if (r.pw.value.length < 6) return "shortPass";
    const { error } = await sb.auth.signInWithPassword({ email: r.email.value.trim(), password: r.pw.value });
    if (error) return "wrongPass";
    return true;
  }, { reset: false });
}

async function seed() {
  await dbSet("profile", "main", { ...DEFAULTS.profile });
  for (const s of DEFAULTS.services) await dbSet("services", s.id, { ...s });
  for (const k of DEFAULTS.skills) await dbSet("skills", k.id, { ...k });
  for (const w of DEFAULTS.works) await dbSet("works", w.id, { ...w });
  for (const r of DEFAULTS.reviews) await dbSet("reviews", r.id, { ...r });
}

function listRow(label, onDelete, onEdit) {
  const row = el("div", "row");
  const actions = el("div", "row-actions");
  if (onEdit) {
    const e = el("button", "edit", tr("edit")); e.type = "button";
    e.addEventListener("click", () => onEdit());
    actions.append(e);
  }
  const b = el("button", "danger", tr("delete")); b.type = "button";
  b.addEventListener("click", async () => {
    b.disabled = true;
    try { await onDelete(); await refresh(); } catch (e) { b.textContent = tr("errSave"); b.disabled = false; }
  });
  actions.append(b);
  row.append(el("span", "", label), actions);
  return row;
}

const LISTS = [
  { id: "aServices", col: "services", items: services, label: s => pick(s, "name") },
  { id: "aSkills", col: "skills", items: skills, label: k => (k.name || "") + " · " + clamp(k.percent, 0, 100) + "%" },
  { id: "aWorks", col: "works", items: works, label: w => pick(w, "title") },
  { id: "aReviews", col: "reviews", items: reviews, label: r => (r.name || "") + " · " + pick(r, "text") }
];

function drawLists() {
  for (const L of LISTS) {
    const box = $(L.id);
    if (!box) continue;
    box.replaceChildren(...L.items().map(it => listRow(
      L.label(it) + (it.sample ? " · " + tr("sample") : ""),
      () => dbDelete(L.col, it.id),
      editors[L.col] ? () => editors[L.col](it) : null
    )));
  }
}

function listPanel(title, id) {
  const p = el("div", "panel");
  p.append(el("h3", "", title));
  const box = el("div"); box.id = id;
  p.append(box);
  return p;
}

function buildDash() {
  const p = profile();
  const wrap = el("div", "dash");

  const bar = el("div", "panel row");
  const acts = el("div", "row-actions");
  const back = el("a", "edit", tr("backSite"));
  back.href = "#top";
  const out = el("button", "danger", tr("logout"));
  out.type = "button";
  out.addEventListener("click", async () => {
    await sb.auth.signOut();
    location.hash = "#top";
  });
  acts.append(back, out);
  bar.append(el("span", "", tr("adminTitle")), acts);
  wrap.append(bar);

  wrap.append(formBox(tr("profileTitle"), [
    { key: "phone", label: tr("phone"), value: p.phone },
    { key: "role_ar", label: tr("roleAr"), value: p.role_ar || "" },
    { key: "role_en", label: tr("roleEn"), value: p.role_en || "" },
    { key: "years", label: tr("years"), type: "number", value: p.years },
    { key: "ontime", label: tr("ontimeField"), type: "number", min: 0, max: 100, value: p.ontime }
  ], tr("save"), async r => {
    await dbSet("profile", "main", {
      phone: r.phone.value.trim(),
      role_ar: r.role_ar.value.trim(),
      role_en: r.role_en.value.trim(),
      years: Number(r.years.value) || 0,
      ontime: clamp(r.ontime.value, 0, 100)
    });
    await refresh();
    return true;
  }, { reset: false }));

  wrap.append(serviceForm(), listPanel(tr("servicesList"), "aServices"));
  wrap.append(skillForm(), listPanel(tr("skillsList"), "aSkills"));
  wrap.append(workForm(), listPanel(tr("worksTitle"), "aWorks"));
  wrap.append(reviewForm(), listPanel(tr("reviewsTitle"), "aReviews"));
  wrap.append(listPanel(tr("reqTitle"), "aRequests"));

  wrap.append(formBox(tr("passwordTitle"), [
    { key: "cur", label: tr("currentPass"), type: "password" },
    { key: "np", label: tr("newPass"), type: "password" },
    { key: "nc", label: tr("confirmPass"), type: "password" }
  ], tr("changePass"), async r => {
    if (r.np.value.length < 6) return "shortPass";
    if (r.np.value !== r.nc.value) return "mismatch";
    const check = await sb.auth.signInWithPassword({ email: user.email, password: r.cur.value });
    if (check.error) return "wrongPass";
    const { error } = await sb.auth.updateUser({ password: r.np.value });
    if (error) throw error;
    return true;
  }));

  $("adminBody").replaceChildren(wrap);
  drawLists();
  drawRequests();
}

/* ---------- Live data from Supabase ---------- */
const byOrder = (a, b) => (b.order || 0) - (a.order || 0);
const byOrderAsc = (a, b) => (a.order || 0) - (b.order || 0);

async function refresh() {
  try {
    const [p, ws, rs, ss, ks] = await Promise.all([
      dbGet("profile", "main"),
      dbList("works"), dbList("reviews"), dbList("services"), dbList("skills")
    ]);
    dbProfile = p;
    dbWorks = ws.sort(byOrder);
    dbReviews = rs.sort(byOrder);
    dbServices = ss.sort(byOrderAsc);
    dbSkills = ks.sort(byOrderAsc);
    render();
    if (user) drawLists();
  } catch (e) {
    // keep whatever is on screen; the next change will try again
  }
}

async function connect() {
  if (!isConfigured || !window.supabase) { render(); route(); return; }
  sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { data } = await sb.auth.getSession();
  user = data.session ? data.session.user : null;

  sb.auth.onAuthStateChange(async (event, session) => {
    user = session ? session.user : null;
    if (event === "SIGNED_IN") {
      try {
        const existing = await dbGet("profile", "main");
        if (!existing) await seed();
      } catch (e) {}
    }
    if (isAdmin()) renderAdmin();
  });

  sb.channel("docs-changes")
    .on("postgres_changes", { event: "*", schema: "public", table: "docs" }, refresh)
    .on("postgres_changes", { event: "*", schema: "public", table: "review_requests" }, () => { if (user && isAdmin()) drawRequests(); })
    .subscribe();

  await refresh();
  render();
  route();
}

/* ---------- Review carousel: moves one card at a time, works in both directions ---------- */
function moveTrack(dir) {
  const track = $("reviewsGrid");
  const kids = [...track.children];
  if (!kids.length) return;
  const box = track.getBoundingClientRect();
  const mid = (box.left + box.right) / 2;
  let best = 0, bestDist = Infinity;
  kids.forEach((k, i) => {
    const r = k.getBoundingClientRect();
    const d = Math.abs((r.left + r.right) / 2 - mid);
    if (d < bestDist) { bestDist = d; best = i; }
  });
  const target = kids[Math.min(kids.length - 1, Math.max(0, best + dir))];
  target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

/* ---------- Language and theme ---------- */
function applyLang() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = state.lang === "ar" ? "rtl" : "ltr";
  html.dataset.theme = state.theme;
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = tr(e.dataset.t); });
  $("langBtn").textContent = state.lang === "ar" ? "English" : "العربية";
  $("themeBtn").textContent = state.theme === "dark" ? tr("light") : tr("dark");
  const rtl = state.lang === "ar";
  $("prevR").textContent = rtl ? "›" : "‹";
  $("nextR").textContent = rtl ? "‹" : "›";
  $("prevR").setAttribute("aria-label", tr("prev"));
   $("nextR").setAttribute("aria-label", tr("next"));
  document.title = "Haitham · nitro — " + (rtl ? "معرض أعمال" : "Portfolio");
  render();
  $("reviewRequest").replaceChildren(reviewRequestForm());
  if (user && isAdmin()) buildDash();
}

function setupReveal() {
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll("section.block:not(.admin)").forEach(s => {
    s.classList.add("reveal");
    io.observe(s);
  });
}

function init() {
  try {
    const p = JSON.parse(localStorage.getItem("nitro-prefs") || "{}");
    if (p.lang === "en" || p.lang === "ar") state.lang = p.lang;
    if (p.theme === "light" || p.theme === "dark") state.theme = p.theme;
  } catch (e) {}
  $("langBtn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar"; savePrefs(); applyLang();
  });
  $("themeBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark"; savePrefs(); applyLang();
  });
  $("menuBtn").addEventListener("click", () => {
    const open = $("mainNav").classList.toggle("open");
    $("menuBtn").setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll("#mainNav a").forEach(a => {
    a.addEventListener("click", () => {
      $("mainNav").classList.remove("open");
      $("menuBtn").setAttribute("aria-expanded", "false");
    });
  });
  $("prevR").addEventListener("click", () => moveTrack(-1));
  $("nextR").addEventListener("click", () => moveTrack(1));
  const toTop = $("toTop");
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 600), { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("hashchange", route);
  applyLang();
  setupReveal();
  connect().catch(() => { render(); route(); });
}

init();
})();

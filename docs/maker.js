// The page: choose a sefer, mefarshim, translations and fonts; the file is put together here in the browser (no server).
const $ = i => document.getElementById(i), esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const WORDS = {
  en: {
    title: "Make a sefer for your phone", sub: "Choose a sefer, its mefarshim and a translation. You get one file that opens on any phone, works with no internet, keeps your place, and lets you search and add bookmarks and notes.",
    s1: "Choose the sefer", s2: "Mefarshim", s3: "Translation", s4: "Look", other: "Choose another", find: "Search by name", findC: "Search the mefarshim", chosen: n => n ? `${n} chosen` : "none chosen",
    ct: "Add the English of the mefarshim that have one", font: "Font of the text", cfont: "Font of the mefarshim", place: "Where the mefarshim stand", foot: "At the bottom of the screen", under: "Under each piece of text",
    later: "All of this can also be changed later, inside the file.", get: "Download the file", read: "Open it online", order: "Order this book in print", copy: "Copy its link", copied: "Link copied.", opening: "Opening…", how: "Online, the sefer has a link of its own and always shows our latest text; once opened it also works with no internet. The file is for sending or keeping: send it by WhatsApp or email like any document, and it stays as it is. On an iPhone, open it in Safari for all the buttons.",
    free: "Free to use and share, under CC BY-SA 4.0; each text's edition is listed at the end of the file. Not every text has been checked by a person, so there may be mistakes.", print: "Want it as a printed book? soferbooks.com",
    size: m => `About ${m} MB`, big: " – large; choosing fewer mefarshim opens faster on a phone", making: "Putting it together…", ready: "Done. The file is in your downloads.", failed: "That did not work. Check the internet connection and try again.", none: "No translation of this sefer yet.", noneFound: "Nothing found by that name.", part: p => `, ${p}% of the sefer`, withEn: "with English", lang: "עברית",
    r: { file: "This sefer", dl: "Download to keep or send", copy: "Copy its link", copied: "Copied", newest: "Open the newest version online", contents: "Contents", choices: "Choices", where: "Where the mefarshim stand", mef: "Mefarshim", trans: "Translation", text: "Text", noTrans: "None", ofText: "Of the text", ofMef: "Of mefarshim", he: "Hebrew only", both: "Hebrew and English", en: "English where there is", font: "Text font", cfont: "Mefarshim font", nikud: "Nikud", taamim: "Ta'amim", smaller: "Smaller", larger: "Larger", all: "Together", none: "Nothing here on the lines on the screen.", drag: "Drag up or down: more or less room for the mefarshim", made: "Made with Sofer (soferbooks.com). Free to share under CC BY-SA 4.0." }
  },
  he: {
    title: "ספר לטלפון", sub: "בוחרים ספר, מפרשים ותרגום, ומקבלים קובץ אחד שנפתח בכל טלפון, עובד בלי אינטרנט, זוכר היכן עצרתם ומאפשר לחפש ולהוסיף סימניות והערות.",
    s1: "בחירת הספר", s2: "מפרשים", s3: "תרגום", s4: "מראה", other: "ספר אחר", find: "חיפוש לפי שם", findC: "חיפוש במפרשים", chosen: n => n ? `נבחרו ${n}` : "לא נבחרו",
    ct: "להוסיף תרגום אנגלי למפרשים שיש להם", font: "גופן הספר", cfont: "גופן המפרשים", place: "מקום המפרשים", foot: "בתחתית המסך", under: "מתחת לכל קטע",
    later: "את כל אלה אפשר לשנות גם אחר כך, בתוך הקובץ.", get: "הורדת הקובץ", read: "פתיחה ברשת", order: "הזמנת הספר בדפוס", copy: "העתקת הקישור", copied: "הקישור הועתק.", opening: "נפתח…", how: "ברשת יש לספר קישור משלו, והוא מציג תמיד את הטקסט המעודכן; אחרי פתיחה אחת הוא עובד גם בלי אינטרנט. הקובץ נועד לשליחה ולשמירה: שולחים אותו בוואטסאפ או בדוא״ל ככל מסמך, והוא נשאר כמות שהוא. באייפון יש לפתוח אותו בספארי כדי שכל הכפתורים יעבדו.",
    free: "חופשי לשימוש ולהפצה לפי CC BY-SA 4.0; מהדורת כל טקסט רשומה בסוף הקובץ. לא כל הטקסטים נבדקו בידי אדם, ולכן ייתכנו טעויות.", print: "רוצים אותו כספר מודפס? soferbooks.com",
    size: m => `כ־${m} מ״ב`, big: " – גדול; פחות מפרשים ייפתחו מהר יותר בטלפון", making: "הקובץ בהכנה…", ready: "מוכן. הקובץ נמצא בהורדות.", failed: "הפעולה לא הצליחה. בדקו את החיבור לאינטרנט ונסו שוב.", none: "אין עדיין תרגום לספר זה.", noneFound: "לא נמצא ספר בשם זה.", part: p => `, ${p}% מהספר`, withEn: "עם אנגלית", lang: "English",
    r: { file: "הספר הזה", dl: "הורדה לשמירה ולשליחה", copy: "העתקת הקישור", copied: "הועתק", newest: "פתיחת הגרסה המעודכנת ברשת", contents: "תוכן", choices: "אפשרויות", where: "מקום המפרשים", mef: "מפרשים", trans: "תרגום", text: "הטקסט", noTrans: "בלי תרגום", ofText: "של הספר", ofMef: "של המפרשים", he: "עברית בלבד", both: "עברית ואנגלית", en: "אנגלית היכן שיש", font: "גופן הספר", cfont: "גופן המפרשים", nikud: "ניקוד", taamim: "טעמים", smaller: "להקטין", larger: "להגדיל", all: "ביחד", none: "אין כאן פירוש על השורות שעל המסך.", drag: "גררו למעלה או למטה: יותר או פחות מקום למפרשים", made: "נעשה בעזרת Sofer (soferbooks.com). חופשי להפצה לפי CC BY-SA 4.0." }
  }
};
let ui = "en", W = WORDS.en, all = null, fonts = null, shelf = "", book = null, meta = null, chosen = new Set(), trans = new Set(), made = null;
try { ui = new URLSearchParams(location.search).get("ui") || localStorage.getItem("sofer:make:ui") || (navigator.language.startsWith("he") ? "he" : "en"); } catch { }
const loaded = ["./", "maker.js"];
const load = async p => { loaded.push(p); const r = await fetch(p, { cache: "no-cache" }); if (!r.ok) throw Error(p); return r; };
const unzip = async p => JSON.parse(await new Response((await load(p)).body.pipeThrough(new DecompressionStream("gzip"))).text());
const bare = t => t.toLowerCase().replace(/[\u0591-\u05c7'"׳״`’.,]/g, "").replace(/ch|kh/g, "h").replace(/th|s/g, "t").replace(/k|q/g, "c").replace(/tz|z/g, "z").replace(/v|w/g, "b").replace(/(.)\1/g, "$1");
const bones = t => t.replace(/[aeiouyיו ]/g, "").replace(/(.)\1+/g, "$1");
const name = b => ui === "he" ? b[1] : b[2];

function words() {
  W = WORDS[ui]; document.documentElement.lang = ui; document.documentElement.dir = ui === "he" ? "rtl" : "ltr"; document.title = W.title + " – Sofer";
  for (const e of document.querySelectorAll("[data-s]")) e.textContent = W[e.dataset.s];
  $("lang").textContent = W.lang; $("q").placeholder = W.find; $("q").setAttribute("aria-label", W.find); $("cq").placeholder = W.findC; $("cq").setAttribute("aria-label", W.findC);
  $("place").options[0].text = W.foot; $("place").options[1].text = W.under;
  if (fonts) for (const s of ["font", "cfont"]) [...$(s).options].forEach((o, i) => o.text = fonts[i][ui === "he" ? 1 : 0]);
  $("shelves").innerHTML = all ? all.shelves.map(([e, h]) => `<button type="button" data-shelf="${esc(e)}" aria-pressed="${e === shelf}">${esc(ui === "he" ? h : e)}</button>`).join("") : "";
  books(); if (meta) { $("name").textContent = name(book); comms(); translations(); say(); }
}
function books() {
  if (!all) return;
  const q = bare($("q").value.trim());
  let got = q ? all.books.filter(b => bare(b[1] + " " + b[2] + " " + b[4]).includes(q)) : all.books.filter(b => b[3] === shelf);
  const k = bones(q);                         // (nothing by the letters: by the consonants - brochos, Bereishis)
  if (q && !got.length && k.length > 1) got = all.books.filter(b => [b[1], b[2], ...b[4].split(" ")].some(x => bones(bare(x)).startsWith(k)) || bones(bare(b[2])).includes(k));
  const same = b => k.length > 1 && [b[1], b[2], ...b[4].split(" ")].some(x => bones(bare(x)) === k);     // (Bereishis: the Chumash, not only the Midrash)
  if (q) got = got.concat(all.books.filter(b => same(b) && !got.includes(b)));
  if (q) got.sort((a, b) => (bare(b[1]) === q || same(b) || bare(b[4]).startsWith(q)) - (bare(a[1]) === q || same(a) || bare(a[4]).startsWith(q)));
  $("books").hidden = !q && !shelf;
  $("books").innerHTML = got.slice(0, 120).map(b => `<button type="button" data-b="${b[0]}"><span dir="ltr">${esc(b[2])}</span><span class="he" lang="he" dir="rtl">${esc(b[1])}</span></button>`).join("") || `<p class="hint" style="padding:0 12px 12px">${W.noneFound}</p>`;
}
function comms() {
  $("comms").hidden = !meta.comms.length;
  const q = bare($("cq").value.trim());
  $("cq").hidden = meta.comms.length < 9;
  $("clist").innerHTML = meta.comms.map((c, i) => [c, i]).filter(([c]) => !q || bare(c.he + " " + c.en).includes(q)).map(([c, i]) => `<label><input type="checkbox" value="${i}"${chosen.has(i) ? " checked" : ""}><span dir="ltr">${esc(c.en)}${c.tr ? ` <small>${W.withEn}</small>` : ""}</span><span class="he" lang="he" dir="rtl">${esc(c.he)}</span></label>`).join("");
  $("count").textContent = W.chosen(chosen.size);
}
function translations() {
  $("tlist").innerHTML = meta.trans.map((t, i) => `<label><input type="checkbox" value="${i}"${trans.has(i) ? " checked" : ""}><span dir="ltr">${esc(t.name)} <small>${esc(t.language)}${t.part < 98 ? esc(W.part(t.part)) : ""}</small></span></label>`).join("") || `<p class="hint" style="padding:0 12px 12px">${W.none}</p>`;
  $("ctbox").hidden = ![...chosen].some(i => meta.comms[i].tr);
}
function say(t) {
  if (t) { $("say").textContent = t; return; }
  let n = meta.size + 9e5;
  for (const i of chosen) n += meta.comms[i].size * 1.1 + ($("ct").checked && meta.comms[i].tr ? meta.comms[i].tr.size * 1.1 : 0);
  for (const i of trans) n += meta.trans[i].size * 1.1;
  const m = n / 1e6; $("say").textContent = W.size(m < 10 ? m.toFixed(1) : Math.round(m)) + (m > 12 ? W.big : "");
}
async function open(slug) {
  book = all.books.find(b => b[0] === slug); if (!book) return;
  try { meta = await (await load(`d/${slug}/meta.json`)).json(); } catch { $("books").hidden = false; $("books").innerHTML = `<p class="hint" style="padding:0 12px 12px">${W.failed}</p>`; return; }
  chosen = new Set(meta.comms.map((c, i) => c.en === "Rashi" || c.own ? i : -1).filter(i => i >= 0));
  if (!chosen.size && meta.comms.length) chosen.add(Math.max(0, meta.comms.findIndex(c => /Bartenura|Mishnah Berurah|Kessef|Penei Moshe/i.test(c.en))));
  trans = new Set(); $("cq").value = ""; $("pick").hidden = true; $("picked").hidden = $("rest").hidden = false; made = null;
  history.replaceState(null, "", "#" + slug); words();
}
const tag = x => ((x.en || x.name).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)) || "x";
// (a sefer's own link: the names, not their numbers, so that it holds when the texts are prepared anew)
function link() {
  const p = new URLSearchParams({ s: book[0] }), v = i => $(i).value;
  if (chosen.size) p.set("m", [...chosen].sort((a, b) => a - b).map(i => tag(meta.comms[i])).join("."));
  else if (meta.comms.some(c => c.own)) p.set("m", "");              // (the author's own notes show unless they were taken off)
  if (trans.size) p.set("t", [...trans].sort((a, b) => a - b).map(i => tag(meta.trans[i])).join("."));
  if ($("ct").checked) p.set("en", 1);
  if (v("place") !== "foot") p.set("p", v("place"));
  if (v("font") !== fonts[0][0]) p.set("f", v("font"));
  if (v("cfont") !== fonts[0][0]) p.set("cf", v("cfont"));
  if (ui === "he") p.set("ui", "he");
  return location.origin + location.pathname + "?" + p;
}
// (the same sefer on our site, ready to order: its mefarshim and translation chosen - Editor.tsx, startBook)
function order() {
  const p = new URLSearchParams({ tab: "new", book: meta.t }), t = [...trans].sort((a, b) => a - b)[0];
  if (chosen.size) p.set("with", [...chosen].sort((a, b) => a - b).map(i => tag(meta.comms[i])).join("."));
  if (t !== undefined) p.set("tr", tag(meta.trans[t]));
  if ($("ct").checked) p.set("en", 1);
  return "https://soferbooks.com/?" + p;
}
const fileName = () => { const who = [...chosen].sort((x, y) => x - y).map(i => meta.comms[i].en); return (book[2] + (who.length ? " - " + (who.length < 4 ? who.join(", ") : who.length + " mefarshim") : "") + ".html").replace(/[\\/:*?"<>|]/g, ""); };
// a sefer's link opened: put together from the texts as they are now, and read here
async function live(p) {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => { });
  if (p.get("ui") === "he" || p.get("ui") === "en") ui = p.get("ui"); else ui = "en";
  W = WORDS[ui]; $("wait").textContent = W.opening;
  book = all.books.find(b => b[0] === p.get("s")); if (!book) throw Error("no such sefer");
  meta = await (await load(`d/${book[0]}/meta.json`)).json();
  const pick = (k, list) => new Set((p.get(k) || "").split(".").filter(Boolean).map(x => list.findIndex(c => tag(c) === x)).filter(i => i >= 0));
  chosen = p.has("m") ? pick("m", meta.comms) : new Set(meta.comms.map((c, i) => c.own ? i : -1).filter(i => i >= 0)); trans = pick("t", meta.trans); $("ct").checked = p.get("en") === "1";
  for (const [k, i] of [["p", "place"], ["f", "font"], ["cf", "cfont"]]) if ([...$(i).options].some(o => o.value === p.get(k))) $(i).value = p.get(k);
  const t = await make();
  window.SEFER = { blob: new Blob([t], { type: "text/html;charset=utf-8" }), name: fileName() };
  // (what came before the worker was there: kept too, so that the first opening is enough to read without internet)
  if (window.caches) caches.open("sefer-app").then(c => Promise.all([...new Set(loaded)].map(async p => { const u = new URL(p, location.origin + location.pathname).href; if (!await c.match(u)) await c.add(u); }))).catch(() => { });
  document.open(); document.write(t); document.close();
}
async function make() {
  const dir = `d/${book[0]}/`, cs = [...chosen].sort((a, b) => a - b), ts = [...trans].sort((a, b) => a - b), ct = $("ct").checked, L = W.r;
  const [text, intro, css, mcss, mjs, fcss, fjs, js, ...rest] = await Promise.all([unzip(dir + "text.gz"), meta.intro ? unzip(dir + "intro.gz") : [], load("reader.css").then(r => r.text()), load("marks.css").then(r => r.text()), load("marks.js").then(r => r.text()), load("find.css").then(r => r.text()), load("find.js").then(r => r.text()), load("reader.js").then(r => r.text()),
    ...cs.map(i => unzip(`${dir}c${i}.gz`)), ...cs.map(i => ct && meta.comms[i].tr ? unzip(`${dir}e${i}.gz`) : null), ...ts.map(i => unzip(dir + meta.trans[i].f))]);
  const C = rest.slice(0, cs.length), E = rest.slice(cs.length, 2 * cs.length), T = rest.slice(2 * cs.length), names = cs.map(i => meta.comms[i].he), out = [], toc = [];
  let part = "", pn = 0, open = false;
  // (the numbers of the author's own notes: only with the notes)
  const own = cs.findIndex(i => meta.comms[i].own), nums = t => t.replace(/<sup class="fn">(\d+)<\/sup>/g, own < 0 ? "" : `<sup class="fn f${own}">$1</sup>`);
  const paras = x => x.map(p => `<p>${p}</p>`).join("");
  text.forEach(([label, t, sec, big, low, short], k) => {
    if (big || low) { out.push((open ? "</article>" : "") + "<article>"); open = true; }
    if (big) { part = big; out.push(`<h2 id="s${k}">${esc(big)}</h2>`); toc.push(low ? `<h4>${esc(big)}</h4>` : `<h4><a href="#s${k}">${esc(big)}</a></h4>`); }
    if (low) { pn++; out.push(`<h3 id="p${pn}">${esc(low)}</h3>`); toc.push(`<a href="#p${pn}"${(short || low).length > 6 ? ' class="long"' : ""}>${esc(short || low)}</a>`); }
    const id = "v" + k, at = sec + (label ? (sec ? ", " : "") + label : "");
    out.push(`<p class="v" id="${id}" data-c="${pn}" data-n="${esc(label)}" data-at="${esc(at)}"><span class="n">${esc(label)}</span> <span>${nums(t)}</span></p>`);
    T.forEach((x, n) => { if (x[k]) { const m = meta.trans[ts[n]]; out.push(`<div class="tr tr${n}" lang="${m.lang}" dir="${m.rtl ? "rtl" : "ltr"}">${x[k]}</div>`); } });
    C.forEach((x, n) => {
      const h = x[k], e = E[n] && E[n][k]; if (!h && !e) return;
      const ltr = meta.comms[cs[n]].ltr;
      out.push(`<div class="c c${n}" id="c${n}-${id}"><span class="who">${esc(names[n])}</span><div class="t${e ? " he" : ""}">${h ? `<div class="${ltr ? "e2" : "h"}"${ltr ? ' dir="ltr"' : ""}>${paras(h)}</div>` : ""}${e ? `<div class="e" lang="en" dir="ltr">${paras(e)}</div>` : ""}</div></div>`);
    });
  });
  const allNames = meta.comms.map(c => c.he), intros = intro.filter(([h]) => { const who = allNames.find(n => h.startsWith(n + ":")); return !who || names.includes(who); });
  const main = out.join("\n") + (open ? "</article>" : ""), has = cs.some((_, n) => E[n]), opt = (l, v) => `<option value="${esc(v)}">${esc(l)}</option>`, fi = ui === "he" ? 1 : 0;
  const faces = fonts.map(([en, , a, b]) => `@font-face{font-family:"${en}";font-weight:400;src:url(data:font/woff2;base64,${a}) format("woff2")}@font-face{font-family:"${en}";font-weight:700;src:url(data:font/woff2;base64,${b}) format("woff2")}`).join("");
  const off = cs.map((_, n) => `.no${n} .c${n},.no${n} .f${n}{display:none}`).join("") + `.tr{display:none}` + ts.map((_, n) => `.t${n} .tr${n}{display:block}`).join("");
  const nikud = /[\u05b0-\u05bb]/.test(main.slice(0, 2e5)), taamim = /[\u0591-\u05ae]/.test(main.slice(0, 2e5));
  const sources = [meta.source, ...cs.flatMap((i, n) => [`${meta.comms[i].en}: ${meta.comms[i].source}`, ...(E[n] ? [`${meta.comms[i].en}, English: ${meta.comms[i].tr.source}`] : [])]), ...ts.map(i => meta.trans[i].source)];
  const id = [book[0], ...cs.map(i => tag(meta.comms[i])), "t", ...ts.map(i => tag(meta.trans[i]))].join("-"), hd = ui === "he" ? "rtl" : "ltr", sub = meta.ltr ? (names.length ? `with ${names.join(", ").toLowerCase()}` : "") : names.length ? "עם " + (names.length < 5 ? names.join(", ").replace(/, ([^,]*)$/, " ו$1") : `${names.length} מפרשים`) : "";
  const BOOK = { id, book: book[0], ui, link: link(), words: [L.text], comms: names, tr: ts.map(i => meta.trans[i].name), font: $("font").value, cfont: $("cfont").value, place: $("place").value, ct: has ? 1 : 0 };
  return `<!DOCTYPE html>
<html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(book[2])}</title><style>${faces}${css}${mcss}${fcss}${off}</style></head><body class="under ct${has ? 1 : 0}${ts.length ? " t0" : ""}">
<div id="bar"><span><button id="go" type="button" aria-label="${L.contents}">☰</button><button id="fb" type="button"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 21 21" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></span><p><small>${esc(book[meta.ltr ? 2 : 1])}</small><b id="at"></b></p><span><button id="mk" type="button"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><button id="opt" type="button" aria-label="${L.choices}">⚙</button></span></div>
<header><h1${meta.ltr ? ' dir="ltr"' : ""}>${esc(book[meta.ltr ? 2 : 1])}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}</header>
${intros.map(([h, ps]) => `<section class="intro"><h2>${esc(h)}</h2>${paras(ps)}</section>`).join("")}<main${meta.ltr ? ' lang="en" dir="ltr"' : ""}>${main}</main>
<footer dir="ltr"><p dir="${hd}" class="buy"><a target="_blank" rel="noopener" href="${esc(order())}">${W.order}</a></p><p>${sources.map(esc).join("<br>")}</p><p dir="${hd}">${L.made}</p></footer>
<div id="foot" hidden><div id="grip" role="separator" aria-orientation="horizontal" aria-label="${L.drag}" tabindex="0"><div id="tabs" role="tablist">${names.length > 1 ? `<button type="button" role="tab" data-t="-1">${L.all}</button>` : ""}${names.map((x, n) => `<button type="button" role="tab" data-t="${n}">${esc(x)}</button>`).join("")}</div></div><div id="layer" data-none="${L.none}"></div></div>
<div id="panel" class="sheet" hidden><div>${toc.join("")}</div></div>
<div id="set" class="sheet" hidden><div dir="${hd}"><h5>${L.file}</h5><button type="button" id="dl" data-live="1" hidden>${L.dl}</button><button type="button" id="cp" data-live="1" data-done="${L.copied}" hidden>${L.copy}</button><a class="long" data-live="0" href="${esc(link())}">${L.newest}</a><p class="buy"><a target="_blank" rel="noopener" href="${esc(order())}">${W.order}</a></p>${names.length ? `<h5>${L.where}</h5><button type="button" data-place="foot">${W.foot}</button><button type="button" data-place="under">${W.under}</button><h5>${L.mef}</h5>${names.map((x, n) => `<label><input type="checkbox" data-on="${n}"><span lang="he">${esc(x)}</span></label>`).join("")}` : ""}
${ts.length || has ? `<h5>${L.trans}</h5>` : ""}${ts.length ? `<label><span>${L.ofText}</span><select data-k="tr">${opt(L.noTrans, -1)}${ts.map((i, n) => opt(meta.trans[i].name, n)).join("")}</select></label>` : ""}${has ? `<label><span>${L.ofMef}</span><select data-k="ct">${opt(L.he, 0)}${opt(L.both, 1)}${opt(L.en, 2)}</select></label>` : ""}
<h5>${L.text}</h5><button type="button" data-size="-0.1" aria-label="${L.smaller}">A−</button><button type="button" data-size="0.1" aria-label="${L.larger}">A+</button><label><span>${L.font}</span><select data-k="font">${fonts.map(f => opt(f[fi], f[0])).join("")}</select></label>${names.length ? `<label><span>${L.cfont}</span><select data-k="cfont">${fonts.map(f => opt(f[fi], f[0])).join("")}</select></label>` : ""}${nikud ? `<label><input type="checkbox" data-k="nikud"> ${L.nikud}</label>` : ""}${taamim ? `<label><input type="checkbox" data-k="taamim"> ${L.taamim}</label>` : ""}</div></div>
<script>var BOOK=${JSON.stringify(BOOK).replace(/</g, "\\u003c")};${mjs}${fjs}${js}</script></body></html>
`;
}
async function give() {
  $("get").disabled = true; say(W.making);
  try {
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([await make()], { type: "text/html;charset=utf-8" })); a.download = fileName(); document.body.append(a); a.click(); a.remove(); say(W.ready);
  } catch (e) { console.error(e); say(W.failed); }
  $("get").disabled = false;
}
function sample() { const [a, b] = $("try").children; a.style.fontFamily = `"${$("font").value}"`; b.style.fontFamily = `"${$("cfont").value}"`; }
$("lang").onclick = () => { ui = ui === "en" ? "he" : "en"; try { localStorage.setItem("sofer:make:ui", ui); } catch { } words(); };
$("q").oninput = books; $("cq").oninput = comms;
$("shelves").onclick = e => { const b = e.target.closest("button"); if (!b) return; shelf = shelf === b.dataset.shelf ? "" : b.dataset.shelf; $("q").value = ""; words(); };
$("books").onclick = e => { const b = e.target.closest("[data-b]"); if (b) open(b.dataset.b); };
$("other").onclick = () => { meta = book = null; $("pick").hidden = false; $("picked").hidden = $("rest").hidden = true; history.replaceState(null, "", location.pathname); $("q").focus(); };
$("clist").onchange = e => { const i = +e.target.value; e.target.checked ? chosen.add(i) : chosen.delete(i); $("count").textContent = W.chosen(chosen.size); translations(); say(); };
$("tlist").onchange = e => { const i = +e.target.value; e.target.checked ? trans.add(i) : trans.delete(i); if (e.target.checked && !$("ctbox").hidden && meta.trans[i].lang === "en") $("ct").checked = true; say(); };
$("ct").onchange = () => say(); $("font").onchange = $("cfont").onchange = sample; $("get").onclick = give; $("read").onclick = () => window.open(link(), "_blank"); $("order").onclick = () => window.open(order(), "_blank", "noopener");
$("copy").onclick = () => navigator.clipboard.writeText(link()).then(() => say(W.copied)).catch(() => prompt("", link()));
words();
(async () => {
  try {
    [all, fonts] = await Promise.all([load("books.json").then(r => r.json()), load("fonts.json").then(r => r.json())]);
    for (const [en, , a, b] of fonts) for (const [w, x] of [[400, a], [700, b]]) { const f = new FontFace(en, `url(data:font/woff2;base64,${x}) format("woff2")`, { weight: String(w) }); document.fonts.add(f); f.load(); }
    for (const s of ["font", "cfont"]) $(s).innerHTML = fonts.map(f => `<option value="${f[0]}"></option>`).join("");
    const p = new URLSearchParams(location.search); if (p.get("s")) return await live(p);
    words(); sample(); if (location.hash.length > 1) open(decodeURIComponent(location.hash.slice(1)));
  } catch (e) { console.error(e); document.documentElement.classList.remove("live"); $("books").hidden = false; $("books").innerHTML = `<p class="hint" style="padding:0 12px 12px">${W.failed}</p>`; }
})();

'use strict';
const T = {
  de: { ask:'Fragen stellen', askKids:'Kinder fragen', questions:'Fragen', forYou:'Für euch', books:'Bücher',
    ourBooks:'Unsere Bücher', childrenBooks:'Die Bücher der Kinder', who:'Wer fragt?', whom:'An wen?',
    whichKids:'Wen möchtet ihr fragen?', allKids:'Alle Kinder', other:'Jemand anderes', name:'Name',
    nono:'Nono', nana:'Nana', beide:'Beide', followUp:'💬 Nachfragen', addMore:'➕ Noch etwas erzählen',
    cancel:'Abbrechen', followAsk:'fragt nach', waitingList:'Wartet noch auf Antwort', about:'Es geht um:',
    record:'🎙 Aufnehmen', recordQ:'🎙 Frage aufnehmen', stop:'✓ Fertig', pause:'❚❚ Pause', resume:'● Weiter',
    again:'Nochmal aufnehmen', discard:'Diese Aufnahme löschen?', send:'Abschicken', type:'Lieber tippen',
    question:'Deine Frage', yourText:'Deine Worte', idea:'🎲 Eine Idee, bitte', asks:'fragt', tells:'erzählt',
    together:'Wir antworten gemeinsam', bothTell:'Nono & Nana erzählen', read:'🔊 Vorlesen', everyone:'Alle', giveHeart:'Gern gehört', whoseHeart:'Von wem ist das Herz?', heartSent:'❤️ Dein Herz ist unterwegs.',
    likedYourAnswer:'{who} gefällt deine Antwort', likedYourGreeting:'{who} gefällt dein Gruss',
    likedAnswer:'{who} gefällt die Antwort von {of}', likedGreeting:'{who} gefällt der Gruss von {of}',
    greetingFor:'Für', broke:'Hier ist etwas schiefgelaufen. Deine Aufnahmen sind sicher.', reload:'Neu laden', openAnswer:'🎙 Antworten', allOpen:'‹ Alle offenen Fragen', unfinished:'● Antwort noch nicht abgeschickt', left:'Offene Fragen:',
    nothingOpen:'Alles beantwortet. Schön!', search:'Suchen', all:'Alle', loading:'Lädt …', isNew:'NEU',
    spoken:'Eine Sprachnachricht', listen:'▶ Anhören', listenAll:'▶ Alles anhören', shelf:'Alle Bücher',
    contents:'Inhalt', prev:'‹ Zurück', next:'Weiter ›', page:'Seite', emptyBook:'Noch keine Seiten. Stellt die erste Frage!',
    story:'Geschichte', storiesN:'Geschichten', photos:'Fotos', choosePhoto:'Foto wählen',
    savingPhoto:'Foto wird gespeichert …', photoSaved:'Foto gespeichert.', photoHelp:'Tippe auf eine Person, um ihr Foto zu wählen.',
    you:'Du bist gefragt!', design:'Einband gestalten', draw:'Zeichnen', upload:'Bild hochladen', askMode:'❓ Frage', greetMode:'💌 Gruss',
    greetHelp:'Eine Nachricht einfach so. Es braucht keine Antwort.', recordG:'🎙 Gruss aufnehmen', sendG:'Gruss schicken',
    greetSent:'💌 Dein Gruss ist unterwegs!', anotherG:'Noch einen Gruss', greetings:'💌 Grüsse für euch', olderG:'Ältere Grüsse',
    greetsFor:'An wen?', whoG:'Von wem ist der Gruss?', saveCover:'Einband speichern',
    paper:'Hintergrund', startOver:'Neu anfangen? Die Zeichnung wird gelöscht.', undo:'Zurücknehmen',
     discardDrawing:'Zeichnung verwerfen?', coverSaved:'Dein Einband ist gespeichert.', done:'🎉 Deine Frage ist unterwegs!', another:'Noch eine Frage', thanks:'❤️ Angekommen. Danke!',
    queued:'Gespeichert auf diesem Handy. Wird automatisch gesendet, sobald es geht.',
    needQ:'Sprich oder tippe zuerst etwas.', needName:'Wer fragt? Bitte wähle einen Namen.', needWhom:'Wen möchtet ihr fragen?',
    mic:'Das Mikrofon geht nicht. Bitte erlaube den Zugriff und versuche es nochmal.',
    failed:'Das hat nicht geklappt. Bitte versuche es nochmal.',
    link:'Bitte öffne die App über deinen persönlichen Link.',
    syncing:'Wird abgeglichen …', synced:'✓ Aktuell', offline:'Kein Netz. Stand', never:'noch nie',
    pending:'Noch nicht gesendet:', stuck:'Nicht gesendet. Bitte Technik-Check öffnen:', refresh:'Aktualisieren',
    books:'Bücher', ourBooks:'Unsere Bücher', shelf:'Alle Bücher', contents:'Inhalt',
    prev:'‹ Zurück', next:'Weiter ›', page:'Seite', asked:'fragt', tells:'erzählt', spoken:'Eine Frage zum Anhören',
    listenQuestion:'▶ Frage anhören', listenAnswer:'▶ Antwort anhören', listenAll:'▶ Alles anhören',
    emptyBook:'Noch keine Seiten. Stell die erste Frage!', story:'Geschichte', storiesN:'Geschichten',
    photos:'Fotos', choosePhoto:'Foto wählen', savingPhoto:'Foto wird gespeichert …', photoSaved:'Foto gespeichert.',
    photoHelp:'Tippe auf eine Person, um ihr Foto zu wählen.', you:'Du bist gefragt!', design:'Einband gestalten', saveCover:'Einband speichern',
    paper:'Hintergrund', startOver:'Neu anfangen? Die Zeichnung wird gelöscht.', undo:'Zurücknehmen',
     discardDrawing:'Zeichnung verwerfen?', discardDrawing:'Zeichnung verwerfen?', coverSaved:'Dein Einband ist gespeichert.',
    removeCover:'Einband entfernen', removeSure:'Die Zeichnung entfernen und nur den Ledereinband zeigen?',
    coverRemoved:'Der Einband ist entfernt.', c_version:'Version des Skripts',
    install:'App installieren', installApple:'Unten auf „Teilen“ tippen, dann „Zum Home-Bildschirm“.',
    installOther:'Im Browser-Menü (⋮) „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.',
    pasteLink:'Füge hier deinen persönlichen Link ein:', open:'Öffnen',
    check:'Technik-Check', run:'Test starten (3 Sekunden sprechen)', copy:'Bericht kopieren', back:'Zurück',
    save:'Aufnahme sichern', c_record:'Aufnahme möglich', c_mic:'Mikrofon', c_local:'Speicher auf dem Handy',
    c_server:'Verbindung zu Google', c_sheet:'Tabelle', c_drive:'Speichern und zurücklesen in Drive',
    c_mail:'E-Mail', c_queue:'Nichts wartet auf das Senden' },
  en: { ask:'Ask', askKids:'Ask the kids', questions:'Questions', forYou:'For you', books:'Books',
    ourBooks:'Our books', childrenBooks:"The children's books", who:'Who is asking?', whom:'For whom?',
    whichKids:'Whom would you like to ask?', allKids:'All children', other:'Someone else', name:'Name',
    nono:'Nono', nana:'Nana', beide:'Both', followUp:'💬 Follow-up question', addMore:'➕ Tell more',
    cancel:'Cancel', followAsk:'asks a follow-up', waitingList:'Still waiting for an answer', about:'It is about:',
    record:'🎙 Record', recordQ:'🎙 Record question', stop:'✓ Done', pause:'❚❚ Pause', resume:'● Continue',
    again:'Record again', discard:'Delete this recording?', send:'Send', type:'Type instead',
    question:'Your question', yourText:'Your words', idea:'🎲 Give me an idea', asks:'asks', tells:'tells',
    together:'We are answering together', bothTell:'Nono & Nana tell', read:'🔊 Read aloud', everyone:'Everyone', giveHeart:'Liked it', whoseHeart:'Whose heart is it?', heartSent:'❤️ Your heart is on its way.',
    likedYourAnswer:'{who} liked your answer', likedYourGreeting:'{who} liked your greeting',
    likedAnswer:"{who} liked {of}'s answer", likedGreeting:"{who} liked {of}'s greeting",
    greetingFor:'For', broke:'Something went wrong here. Your recordings are safe.', reload:'Reload', openAnswer:'🎙 Answer', allOpen:'‹ All open questions', unfinished:'● Answer not sent yet', left:'Open questions:',
    nothingOpen:'All answered. Lovely!', search:'Search', all:'All', loading:'Loading …', isNew:'NEW',
    spoken:'A voice message', listen:'▶ Listen', listenAll:'▶ Play everything', shelf:'All books',
    contents:'Contents', prev:'‹ Back', next:'Next ›', page:'Page', emptyBook:'No pages yet. Ask the first question!',
    story:'story', storiesN:'stories', photos:'Photos', choosePhoto:'Choose photo',
    savingPhoto:'Saving photo …', photoSaved:'Photo saved.', photoHelp:'Tap a person to choose their photo.',
    you:'A question for you!', design:'Design your cover', draw:'Draw', upload:'Upload a picture', askMode:'❓ Question', greetMode:'💌 Greeting',
    greetHelp:'A message just because. No answer needed.', recordG:'🎙 Record greeting', sendG:'Send greeting',
    greetSent:'💌 Your greeting is on its way!', anotherG:'Another greeting', greetings:'💌 Greetings for you', olderG:'Older greetings',
    greetsFor:'For whom?', whoG:'Who is it from?', saveCover:'Save cover',
    paper:'Background', startOver:'Start again? The drawing will be erased.', undo:'Undo',
     discardDrawing:'Throw this drawing away?', coverSaved:'Your cover is saved.', done:'🎉 Your question is on its way!', another:'Ask another', thanks:'❤️ It arrived. Thank you!',
    queued:'Saved on this phone. It will be sent automatically as soon as possible.',
    needQ:'Record or type something first.', needName:'Who is asking? Please pick a name.', needWhom:'Whom would you like to ask?',
    mic:'The microphone is not working. Please allow access and try again.',
    failed:'That did not work. Please try again.', link:'Please open the app with your personal link.',
    syncing:'Syncing …', synced:'✓ Up to date', offline:'No connection. As of', never:'never',
    pending:'Not sent yet:', stuck:'Not sent. Please open the technical check:', refresh:'Refresh',
    books:'Books', ourBooks:'Our books', shelf:'All books', contents:'Contents',
    prev:'‹ Back', next:'Next ›', page:'Page', asked:'asks', tells:'tells', spoken:'A question to listen to',
    listenQuestion:'▶ Play question', listenAnswer:'▶ Play answer', listenAll:'▶ Play everything',
    emptyBook:'No pages yet. Ask the first question!', story:'story', storiesN:'stories',
    photos:'Photos', choosePhoto:'Choose photo', savingPhoto:'Saving photo …', photoSaved:'Photo saved.',
    photoHelp:'Tap a person to choose their photo.', you:'A question for you!', design:'Design your cover', saveCover:'Save cover',
    paper:'Background', startOver:'Start again? The drawing will be erased.', undo:'Undo',
     discardDrawing:'Throw this drawing away?', coverSaved:'Your cover is saved.',
    install:'Install app', installApple:'Tap “Share” at the bottom, then “Add to Home Screen”.',
    installOther:'In the browser menu (⋮) choose “Install app” or “Add to Home screen”.',
    pasteLink:'Paste your personal link here:', open:'Open',
    check:'Technical check', run:'Start test (speak for 3 seconds)', copy:'Copy report', back:'Back',
    save:'Save recording', c_record:'Recording supported', c_mic:'Microphone', c_local:'Storage on this phone',
    c_server:'Connection to Google', c_sheet:'Sheet', c_drive:'Save to Drive and read back', c_mail:'Email',
    c_queue:'Nothing waiting to be sent', c_version:'Script version',
    removeCover:'Remove cover', removeSure:'Remove the drawing and show just the leather binding?',
    coverRemoved:'The cover has been removed.' }
};
const IDEAS = {
  de: ['Was war dein Lieblingsspiel als Kind?', 'Hattest du ein Haustier?', 'Was war dein Lieblingsessen?',
    'Wie sah dein Schulweg aus?', 'Was hast du angestellt, als du klein warst?', 'Welche Reise vergisst du nie?',
    'Wie war meine Mama oder mein Papa als Kind?', 'Was wolltest du werden, als du klein warst?'],
  en: ['What was your favourite game as a child?', 'Did you have a pet?', 'What was your favourite food?',
    'What was your way to school like?', 'What mischief did you get up to?', 'Which trip will you never forget?',
    'What was my mum or dad like as a child?', 'What did you want to be when you grew up?']
};
const MAX_SECONDS = 15 * 60, REFRESH_MS = 60000, TIMEOUT_MS = 90000;
// Errors that a retry cannot fix.
const PERMANENT = ['page', 'to', 'from', 'mime', 'size', 'empty', 'id', 'target'];

let lang = localStorage.getItem('lang') || 'de';
const hashKey = new URLSearchParams(location.hash.slice(1)).get('k');
if (hashKey) localStorage.setItem('key', hashKey);
const key = hashKey || localStorage.getItem('key');
/* iPhones must keep the full personal link when added to the home screen, so they get no
   manifest (its start address would drop the key). Android needs it to offer "Install". */
const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
if (!apple) document.head.append(Object.assign(document.createElement('link'),
  { rel:'manifest', href:'manifest.webmanifest' }));
const installed = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;
let installer = null;
const json = (name, fallback) => {
  try { return JSON.parse(localStorage.getItem(name)) || fallback; } catch (e) { return fallback; }
};
const cacheName = 'cache:' + key;
let cache = json(cacheName, null);
let data = cache && cache.data && cache.data.messages ? cache.data : null, syncedAt = cache && cache.at;
let tab = null, view = null, recording = false, unsent = false, online = true, syncingNow = false;
let shown = '', askTo = 'beide';
let book = null, pageId = null, turn = '', replying = null, greeting = false;
let openKey = null;                 // the open question picked from the list
let openFor = '';                   // family: show only this child's questions ('' = everyone)
const typed = new Map();            // half-typed answers, kept while looking at other questions
const askKids = new Set();
const pictures = new Map();         // photo file id -> data URL
let pending = [], filter = '', query = '', asker = localStorage.getItem('from') || '';
const heard = new Set(json('heard', []));
const sounds = new Map();           // audio already downloaded: file id -> object URL

const $ = id => document.getElementById(id);
const t = k => T[lang][k];
function el(tag, props, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
const button = (label, onclick, cls) =>
  el('button', { type:'button', textContent:label, onclick, className:cls || '' });
function chips(options, selected, pick) {
  const box = el('div', { className:'chips' });
  for (const [value, label, picture] of options) {
    const b = button(label, () => {
      for (const other of box.children) other.setAttribute('aria-pressed', other === b);
      pick(value);
    });
    b.setAttribute('aria-pressed', value === selected);
    if (picture) { b.prepend(picture); b.classList.add('person'); }
    box.append(b);
  }
  return box;
}
function status(k) { $('status').textContent = k ? t(k) : ''; }
const newId = () => crypto.randomUUID();
const isFamily = () => data && data.me.role === 'family';

async function api(body) {
  // text/plain keeps this a "simple" request, which Apps Script requires.
  const res = await fetch(window.API_URL, { method:'POST', signal:AbortSignal.timeout(TIMEOUT_MS),
    headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body:JSON.stringify({ ...body, key }) });
  const out = await res.json();
  if (!out.ok) throw Object.assign(new Error(out.error), { server:true });
  return out;
}

/* ---- storage on the phone: unsent items (outbox) and unfinished recordings (drafts) ---- */
function store(name, mode, fn) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('nono-nana', 2);
    open.onupgradeneeded = () => {
      for (const n of ['outbox', 'drafts', 'photos'])
        if (!open.result.objectStoreNames.contains(n)) open.result.createObjectStore(n, { keyPath:'uploadId' });
    };
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction(name, mode);
      const req = fn(tx.objectStore(name));
      tx.oncomplete = () => { open.result.close(); resolve(req.result); };
      tx.onerror = tx.onabort = () => { open.result.close(); reject(tx.error); };
    };
  });
}
const memory = new Map();           // used only if the phone refuses to store
async function queue(item) {
  try { await store('outbox', 'readwrite', s => s.put(item)); }
  catch (e) { memory.set(item.uploadId, item); }
}
async function outbox() {
  const stored = await store('outbox', 'readonly', s => s.getAll()).catch(() => []);
  return [...stored, ...memory.values()];
}
async function unqueue(id) {
  memory.delete(id);
  await store('outbox', 'readwrite', s => s.delete(id)).catch(() => {});
}
const draft = {
  load: id => store('drafts', 'readonly', s => s.get(id)).then(d => d && d.blob).catch(() => null),
  save: (id, blob) => store('drafts', 'readwrite', s => s.put({ uploadId:id, blob })).catch(() => {}),
  drop: id => store('drafts', 'readwrite', s => s.delete(id)).catch(() => {})
};
const toBase64 = blob => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(r.result.split(',')[1]);
  r.onerror = () => reject(r.error);
  r.readAsDataURL(blob);
});
const audioFields = async blob => ({ audio:await toBase64(blob), mime:blob.type, size:blob.size });

/* ---- syncing: send what is waiting, then fetch what is new ---- */
let running = null, again = false;
function sync() {
  if (!key) return Promise.resolve();
  if (running) { again = true; return running; }
  running = (async () => {
    do { again = false; await cycle(); } while (again);
  })().finally(() => { running = null; });
  return running;
}
async function cycle() {
  syncingNow = true; drawSync();
  try {
    for (const item of await outbox()) {
      if (item.failed) continue;
      try { await api(item); await unqueue(item.uploadId); }
      catch (e) {
        if (!e.server || !PERMANENT.includes(e.message)) throw e;
        if (item.action === 'heart') await unqueue(item.uploadId);
        else await queue({ ...item, failed:e.message });  // keep it, but do not block the others
      }
    }
    const out = await api({ action:'list' });
    data = { me:out.me, messages:out.messages, kids:out.kids, people:out.people, photos:out.photos, v:out.version };
    syncedAt = Date.now(); online = true;
    try { localStorage.setItem(cacheName, JSON.stringify({ data, at:syncedAt })); } catch (e) {}
  } catch (e) {
    online = false;
    // No signal is normal. Anything else is worth knowing about.
    const noSignal = e.name === 'TimeoutError' || (e.name === 'TypeError' && /fetch|network|load failed/i.test(e.message));
    if (!e.server && !noSignal && navigator.onLine) window.noteError?.('sync', e);
    if (e.message === 'auth') { data = null; localStorage.removeItem(cacheName); status('link'); }
  }
  pending = await outbox();
  syncingNow = false;
  drawSync();
  refresh();
  loadPictures().then(prefetch);
}
function drawSync() {
  const time = syncedAt ? new Date(syncedAt).toLocaleTimeString(lang, { hour:'2-digit', minute:'2-digit' }) : t('never');
  const stuck = pending.filter(p => p.failed).length, waiting = pending.length - stuck;
  const text = syncingNow ? t('syncing')
    : stuck ? `${t('stuck')} ${stuck}`
    : online ? (waiting ? `${t('pending')} ${waiting}` : `${t('synced')} (${time})`)
    : `${t('offline')}: ${time}` + (waiting ? ` · ${t('pending')} ${waiting}` : '');
  $('sync').className = !syncingNow && (stuck || waiting || !online) ? 'warn' : '';
  $('sync').replaceChildren(el('span', { id:'syncText', textContent:text }),
    button('⟳ ' + t('refresh'), () => sync()));
}
/* Redraw after a sync, unless that would disturb someone who is busy. */
function refresh() {
  if (view || recording || unsent || signature() === shown) return drawTabs();
  const active = document.activeElement;
  if (active && /^(INPUT|TEXTAREA)$/.test(active.tagName)) return drawTabs();
  if ($('text')?.value) return drawTabs();
  render();
}

/* What the screens are drawn from: redraw only when this changes. */
function signature() {
  return JSON.stringify([data, pending.map(p => [p.uploadId, p.failed]), heard.size, pictures.size]);
}

/* ---- recording ---- */
function recorder({ label, draftId, onChange }) {
  const box = el('div', { className:'rec' });
  function ready(blob) {
    unsent = true;
    box.replaceChildren(el('audio', { controls:true, src:URL.createObjectURL(blob) }),
      button(t('again'), () => { if (confirm(t('discard'))) start(); }));
    onChange(blob);
  }
  async function start() {
    let stream, media;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio:true });
      const type = ['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/mp4', 'audio/webm']
        .find(x => MediaRecorder.isTypeSupported(x));
      media = new MediaRecorder(stream, { mimeType:type, audioBitsPerSecond:64000 });
    } catch (e) { stream?.getTracks().forEach(x => x.stop()); window.noteError?.('microphone', e); status('mic'); return; }
    status(); $('speaker').pause();
    const chunks = [];
    let timer = null, lock = null, seconds = 0;
    media.ondataavailable = e => chunks.push(e.data);
    media.onstop = async () => {
      clearInterval(timer); lock?.release().catch(() => {}); recording = false;
      stream.getTracks().forEach(x => x.stop());
      const blob = new Blob(chunks, { type:media.mimeType.split(';')[0] });
      if (draftId) await draft.save(draftId, blob);      // survives closing the app
      ready(blob);
    };
    media.start(1000);
    recording = true; onChange(null);
    lock = await navigator.wakeLock?.request('screen').catch(() => null);
    const clock = el('strong'), wrap = el('div', { className:'clock' }, el('span', { className:'dot' }), clock);
    const show = () => { clock.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`; };
    show();
    timer = setInterval(() => {
      if (media.state !== 'recording') return;
      seconds++; show();
      if (seconds >= MAX_SECONDS) media.stop();
    }, 1000);
    const pause = button(t('pause'), () => {
      if (media.state === 'recording') { media.pause(); pause.textContent = t('resume'); wrap.classList.add('paused'); }
      else { media.resume(); pause.textContent = t('pause'); wrap.classList.remove('paused'); }
    });
    box.replaceChildren(wrap, pause, button(t('stop'), () => media.stop(), 'primary'));
  }
  box.append(button(label, start, 'primary'));
  if (draftId) draft.load(draftId).then(blob => { if (blob && !recording) ready(blob); });
  return box;
}

/* Put it in the outbox first, then send. Nothing is lost if sending fails. */
async function submit(item, draftId) {
  await queue(item);
  await draft.drop(draftId);
  unsent = false;
  await sync();
  return !(await outbox()).some(p => p.uploadId === item.uploadId);
}
function doneView(sent, key_, extra) {
  status();
  view = 'done';               // stays until the person moves on
  drawTabs();
  $('view').replaceChildren(el('div', { className:'card done' },
    el('p', { textContent:t(sent ? key_ : 'queued') }), extra));
  window.scrollTo(0, 0);
}

/* ---- playing ---- */
async function fetchSound(id) {
  if (!sounds.has(id)) {
    const out = await api({ action:'media', id });
    const bytes = Uint8Array.from(atob(out.data), c => c.charCodeAt(0));
    sounds.set(id, URL.createObjectURL(new Blob([bytes], { type:out.mime })));
  }
  return sounds.get(id);
}
/* ---- conversations ----
   A page is one conversation: the first question, the answer and any follow-ups. */
const GP = ['nono', 'nana'];
const nameOf = x => GP.includes(x) || x === 'beide' ? t(x) : x;
const covers = (x, person) => x === person || (x === 'beide' && GP.includes(person));
/* The people who speak through this phone. */
const mine = () => isFamily() ? [...(data.me.kids || []), data.me.name] : [data.me.role];
const isMine = x => mine().some(p => covers(x, p));
function pages() {
  const map = new Map();
  for (const m of data.messages) {
    if (!map.has(m.page)) map.set(m.page, []);
    map.get(m.page).push(m);
  }
  return [...map].map(([id, list]) => ({ id, list, first:list[0] }))
    .filter(pg => pg.first.kind === 'frage');      // skip leftovers of a question deleted in the sheet
}
/* The question this person still has to answer on a page, if there is one. */
function owed(pg, person) {
  for (let i = pg.list.length - 1; i >= 0; i--) {
    const m = pg.list[i];
    if (covers(m.from, person)) return null;
    if (m.kind === 'frage' && covers(m.to, person)) return m;
  }
  return null;
}
function todo() {
  const queued = new Set(pending.filter(p => p.kind === 'antwort' && !p.failed).map(p => `${p.page}|${p.from}`));
  const out = [];
  for (const pg of pages())
    for (const person of mine()) {
      const q = owed(pg, person);
      if (q && !queued.has(`${pg.id}|${person}`)) out.push({ pg, person, q });
    }
  return out;
}
/* Greetings sit outside the books: newest first, shown to Nono and Nana. */
const greetings = () => {
  const groups = new Map();         // one card, even if it went to several children
  for (const m of data.messages) {
    if (m.kind !== 'gruss' || isMine(m.from) || !isMine(m.to)) continue;
    const same = `${m.from}|${m.date}|${m.audio.join()}|${m.text}`;
    if (groups.has(same)) groups.get(same).names.push(m.to);
    else groups.set(same, { ...m, names:[m.to] });
  }
  return [...groups.values()].reverse();
};
/* A new script is needed for hearts and for greetings from Nono and Nana. */
const newer = () => Number(data && data.v) >= 4;

/* ---- hearts: "I liked listening to this" ---- */
async function sendHeart(m, from) {
  await queue({ action:'heart', uploadId:newId(), target:m.id, from });
  pending = await outbox();
  render(); status('heartSent');
  sync();
}
function hearts(m) {
  if (!newer()) return null;
  const given = [...new Set([...data.messages.filter(x => x.kind === 'herz' && x.text === m.id),
    ...pending.filter(p => p.action === 'heart' && p.target === m.id)].map(x => x.from))];
  const names = given.length ? el('p', { className:'hearts', textContent:'❤️ ' + given.map(nameOf).join(', ') }) : null;
  if (isMine(m.from)) return names;
  const left = (isFamily() ? data.me.kids || [] : [data.me.role]).filter(p => !given.includes(p));
  if (!left.length) return names;
  const box = el('div', { className:'heartrow' });
  box.append(...[names, button('🤍 ' + t('giveHeart'), () => {
    if (left.length === 1) return sendHeart(m, left[0]);
    box.replaceChildren(el('p', { className:'meta', textContent:t('whoseHeart') }),
      chips(left.map(p => [p, p, face(p)]), null, p => sendHeart(m, p)));
  }, 'heart')].filter(Boolean));
  return box;
}
/* Hearts received since last time. */
function heartCards() {
  const own = new Map(data.messages.filter(m => m.kind !== 'herz' && isMine(m.from)).map(m => [m.id, m]));
  const news = data.messages.filter(h => h.kind === 'herz' && own.has(h.text) && !heard.has(h.id)).slice(-5).reverse();
  if (!news.length) return null;
  setTimeout(() => markSeen(news.map(h => h.id)), 6000);
  return el('section', {}, ...news.map(h => {
    const m = own.get(h.text), what = m.kind === 'gruss' ? 'Greeting' : 'Answer';
    const words = t((isFamily() ? 'liked' : 'likedYour') + what)
      .replace('{who}', nameOf(h.from)).replace('{of}', nameOf(m.from));
    return el('div', { className:'card liked' }, face(h.from, nameOf(h.from)), el('strong', { textContent:`❤️ ${words}` }));
  }));
}
/* A person's book holds the conversations in which they were asked and have answered. */
const bookPages = owner => pages().filter(pg => covers(pg.first.to, owner)
  && pg.list.some(m => m.kind === 'antwort' && covers(m.from, owner)));
const marks = m => m.audio.length ? m.audio : [m.id];
const isNew = m => !isMine(m.from) && marks(m).some(x => !heard.has(x));
const pageIsNew = pg => pg.list.some(isNew);
const freshPages = () => {
  const owners = [...GP, ...(data.kids || [])];
  return pages().filter(pg => pageIsNew(pg) && owners.some(o => bookPages(o).some(b => b.id === pg.id)));
};
function markSeen(ids) {
  ids.forEach(x => heard.add(x));
  localStorage.setItem('heard', JSON.stringify([...heard]));
  if (data) drawTabs();
}

/* ---- playing ---- */
async function fetchSound(id) {
  if (!sounds.has(id)) {
    const out = await api({ action:'media', id });
    const bytes = Uint8Array.from(atob(out.data), c => c.charCodeAt(0));
    sounds.set(id, URL.createObjectURL(new Blob([bytes], { type:out.mime })));
  }
  return sounds.get(id);
}
/* Load the newest new answers early, so that one tap plays them. */
async function prefetch() {
  if (!data || !online) return;
  for (const m of greetings().filter(isNew).slice(0, 3))
    for (const id of m.audio) await fetchSound(id).catch(() => {});
  for (const pg of freshPages().slice(-3))
    for (const m of pg.list)
      for (const id of m.audio) await fetchSound(id).catch(() => {});
}
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
let playRun = 0;
async function playAll(ids, play, label) {
  const speaker = $('speaker'), mine = ++playRun;
  $('player').hidden = false;
  speaker.onended = null;
  // iPhones only play sound started by a tap, so unlock the speaker before loading.
  if (!sounds.has(ids[0])) { speaker.src = SILENCE; speaker.play().catch(() => {}); }
  let i = 0;
  const next = async () => {
    if (i >= ids.length || mine !== playRun) return;
    const id = ids[i++];
    try {
      if (!sounds.has(id)) { play.textContent = t('loading'); await fetchSound(id); }
      if (mine !== playRun) return;
      speaker.src = sounds.get(id);
      speaker.onended = next;
      await speaker.play().catch(() => {});
      markSeen([id]);
    } catch (e) { window.noteError?.('playback', e); status('failed'); }
    play.textContent = label;
  };
  await next();
}
function playButton(ids, label, cls) {
  const b = button(label, () => playAll(ids, b, label), cls);
  return b;
}

/* ---- writing and recording a message ---- */
function composer({ draftId, record, send = t('send'), label = t('yourText'), ideas, extra, check, deliver }) {
  let audio = null;
  const text = el('textarea', { id:'text', rows:3, ariaLabel:label });
  const answering = draftId.startsWith('r:');
  if (answering) {
    text.value = typed.get(draftId) || '';
    text.oninput = () => typed.set(draftId, text.value);
  }
  const typing = el('details', { open:!!text.value }, el('summary', { textContent:t('type') }), text,
    ideas ? button(t('idea'), () => {
      const rest = IDEAS[lang].filter(x => x !== text.value);
      text.value = rest[Math.floor(Math.random() * rest.length)];
    }) : null);
  const go = button(send, async () => {
    if (recording) return;
    const problem = check && check();
    if (problem) return status(problem);
    if (!text.value.trim() && !audio) return status('needQ');
    go.disabled = true;
    const item = { action:'post', uploadId:newId(), text:text.value, ...(audio ? await audioFields(audio) : {}) };
    text.value = ''; typed.delete(draftId);
    await deliver(item);
  }, 'primary');
  return el('div', {},
    recorder({ label:record, draftId, onChange:blob => { audio = blob; go.disabled = recording; } }),
    typing, extra || null, go);
}

/* An answer given together shows both faces. */
const bubble = (who, verb) => who === 'beide'
  ? el('div', { className:'byline' }, face('nono', t('nono')), face('nana', t('nana')),
      el('h2', { textContent:t('bothTell') }))
  : el('div', { className:'byline' }, face(who, nameOf(who)), el('h2', { textContent:`${nameOf(who)} ${verb}` }));
function message(pg, m, i) {
  const verb = m.kind === 'antwort' ? t('tells') : i ? t('followAsk') : t('asks');
  return el('div', { className:'message ' + m.kind },
    bubble(m.from, verb),
    m.text ? el('p', { className:'q', textContent:m.text }) : null,
    m.audio.length ? playButton(m.audio, t('listen'), m.kind === 'antwort' ? 'primary' : '') : null,
    m.kind === 'antwort' ? hearts(m) : null);
}
const heading = pg => [
  el('p', { className:'meta', textContent:`${nameOf(pg.first.from)} → ${nameOf(pg.first.to)} · ${
    new Date(pg.first.date).toLocaleDateString(lang)}` }),
  el('p', { className:'q', textContent:pg.first.text || t('spoken') })
];

/* ---- the screens ---- */
function askView() {
  const label = k => el('label', { textContent:t(k) });
  const both = isFamily() || newer();
  const hello = both && greeting;                    // a greeting instead of a question
  let fields, check, from;
  if (isFamily()) {
    const kids = [...(data.me.kids || []), data.me.name];
    const nameInput = el('input', { type:'text', id:'from', ariaLabel:t('name'), placeholder:t('name'),
      value:kids.includes(asker) ? '' : asker });
    nameInput.oninput = () => { asker = nameInput.value; };
    nameInput.hidden = !asker || kids.includes(asker);
    const who = chips([...kids.map(k => [k, k, face(k)]), ['', t('other'), face('', '+')]],
      kids.includes(asker) ? asker : null, v => { asker = v; nameInput.hidden = v !== ''; nameInput.value = ''; });
    fields = [label(hello ? 'whoG' : 'who'), who, nameInput, label(hello ? 'greetsFor' : 'whom'),
      chips([...GP, 'beide'].map(v => [v, t(v), v === 'beide' ? null : face(v, t(v))]), askTo, v => { askTo = v; })];
    check = () => asker.trim() ? null : 'needName';
    from = () => { localStorage.setItem('from', asker); return { from:asker, to:askTo }; };
  } else {
    const kids = data.kids || [];
    const row = el('div', { className:'chips' });
    const draw = () => row.replaceChildren(...['*', ...kids].map(k => {
      const on = k === '*' ? kids.every(x => askKids.has(x)) : askKids.has(k);
      const b = button(k === '*' ? t('allKids') : k, () => {
        if (k !== '*') askKids.has(k) ? askKids.delete(k) : askKids.add(k);
        else if (on) askKids.clear(); else kids.forEach(x => askKids.add(x));
        draw();
      });
      b.setAttribute('aria-pressed', on);
      if (k !== '*') { b.prepend(face(k)); b.classList.add('person'); }
      return b;
    }));
    draw();
    fields = [label(hello ? 'greetsFor' : 'whichKids'), row];
    check = () => askKids.size ? null : 'needWhom';
    from = () => ({ to:[...askKids] });
  }
  const draftId = hello ? 'greet' : 'ask';
  const mode = both ? chips([[false, t('askMode')], [true, t('greetMode')]], greeting,
    v => { if (!recording) { greeting = v; unsent = false; status(); render(); } }) : null;
  return [mode, el('div', { className:'card' },
    hello ? el('p', { className:'meta', textContent:t('greetHelp') }) : null, ...fields,
    hello ? null : label('question'),
    composer({ draftId, record:t(hello ? 'recordG' : 'recordQ'), label:t(hello ? 'yourText' : 'question'),
      send:t(hello ? 'sendG' : 'send'), ideas:isFamily() && !hello, check,
      deliver:async item => {
        const sent = await submit({ ...item, kind:hello ? 'gruss' : 'frage', ...from() }, draftId);
        askKids.clear();
        doneView(sent, hello ? 'greetSent' : 'done',
          button(t(hello ? 'anotherG' : 'another'), () => { view = null; render(); }, 'primary'));
      } }))].filter(Boolean);
}

/* One open question at a time, with whatever was said on that page before. */
function greetingCards() {
  const all = greetings();
  if (!all.length) return null;
  const card = m => el('div', { className:'card greeting' },
    isNew(m) ? el('span', { className:'badge', textContent:t('isNew') }) : null,
    el('div', { className:'byline' }, face(m.from, nameOf(m.from)), el('div', {},
      el('h2', { textContent:nameOf(m.from) }),
      el('p', { className:'meta', textContent:new Date(m.date).toLocaleDateString(lang) +
        (isFamily() ? ` · ${t('greetingFor')} ${m.names.map(nameOf).join(', ')}` : '') }))),
    m.text ? el('p', { className:'q', textContent:m.text }) : null,
    m.audio.length ? playButton(m.audio, t('listen'), 'primary') : null,
    hearts(m));
  const written = all.filter(m => !m.audio.length && isNew(m)).map(m => m.id);
  if (written.length) setTimeout(() => markSeen(written), 4000);
  // New ones and the latest stay in view; the rest are folded away.
  const top = all.filter((m, i) => i < 2 || isNew(m)), rest = all.filter(m => !top.includes(m));
  return el('section', {}, el('h2', { textContent:t('greetings') }), ...top.map(card),
    rest.length ? el('details', {}, el('summary', { textContent:`${t('olderG')} (${rest.length})` }), ...rest.map(card)) : null);
}

const openId = x => `${x.pg.id}:${x.person}`;
/* All open questions at once, newest first; tap one to answer it. */
function openList(list) {
  // The family link covers several children: offer to show one child at a time.
  const people = isFamily() ? mine().filter(p => list.some(x => x.person === p)) : [];
  if (!people.includes(openFor)) openFor = '';
  const filters = people.length > 1 ? chips([['', t('everyone')], ...people.map(p => [p, nameOf(p), face(p)])], openFor,
    p => { openFor = p; render(); }) : null;
  if (openFor) list = list.filter(x => x.person === openFor);
  const newest = [...list].sort((a, b) => String(b.q.date).localeCompare(String(a.q.date)));
  return [el('h2', { textContent:`${t('left')} ${list.length}` }), filters, ...newest.map(item => {
    const { pg, person, q } = item, again = pg.list.indexOf(q) > 0;
    const unfinished = el('p', { className:'unfinished', textContent:t('unfinished'), hidden:!typed.get(`r:${openId(item)}`) });
    draft.load(`r:${openId(item)}`).then(blob => { if (blob) unfinished.hidden = false; });
    const asks = again ? t('followAsk') : t('asks') + (q.from === 'Die Familie' ? '' : ` ${nameOf(person)}`);
    return el('div', { className:'card open' },
      el('div', { className:'byline' }, face(q.from, nameOf(q.from)), el('h2', { textContent:`${nameOf(q.from)} ${asks}:` })),
      again ? el('p', { className:'meta', textContent:`${t('about')} ${pg.first.text || t('spoken')}` }) : null,
      el('p', { className:'q', textContent:q.text || t('spoken') }),
      q.audio.length ? el('div', { className:'row' }, playButton(q.audio, t('listen'))) : null,
      unfinished,
      button(t('openAnswer'), () => { openKey = openId(item); status(); render(); window.scrollTo(0, 0); }, 'primary'));
  })].filter(Boolean);
}

function todoView() {
  const list = todo();
  const item = list.find(x => openId(x) === openKey);
  const back = item && button(t('allOpen'), () => {
    if (recording) return;
    openKey = null; unsent = false; status(); render(); window.scrollTo(0, 0);
  });
  const out = (back ? [el('div', { className:'row' }, back)] : [heartCards(), greetingCards()]).filter(Boolean);
  if (list.length && !item) out.push(...openList(list));
  else if (list.length) {
    const { pg, person, q } = item;
    const before = pg.list.slice(0, pg.list.indexOf(q));
    const together = el('input', { type:'checkbox' });
    const asked = q.from === 'Die Familie' ? '' : ` ${nameOf(person)}`;
    const read = !isFamily() && q.text && window.speechSynthesis && button(t('read'), () => {
      speechSynthesis.cancel();
      const say = new SpeechSynthesisUtterance(q.text);
      say.lang = 'de-DE'; say.rate = 0.9;                // questions are written in German
      speechSynthesis.speak(say);
    });
    out.push(el('div', { className:'card' },
        before.length ? el('details', {}, el('summary', { textContent:`${t('about')} ${pg.first.text || t('spoken')}` }),
          ...before.map((m, i) => message(pg, m, i))) : null,
        el('div', { className:'byline' }, face(q.from, nameOf(q.from), 'large'),
          el('div', {}, el('p', { className:'meta', textContent:t('you') }),
            el('h2', { textContent:`${nameOf(q.from)} ${before.length ? t('followAsk') : t('asks') + asked}:` }))),
        q.text ? el('p', { className:'q', textContent:q.text }) : null,
        q.audio.length ? el('div', { className:'row' }, playButton(q.audio, t('listen'))) : null,
        read ? el('div', { className:'row' }, read) : null,
        composer({ draftId:`r:${pg.id}:${person}`, record:t('record'),
          extra:!isFamily() && q.to === 'beide' ? el('label', { className:'check' }, together, t('together')) : null,
          deliver:async item => {
            const sent = await submit({ ...item, kind:'antwort', page:pg.id, to:q.from,
              ...(isFamily() ? { from:person } : { together:together.checked }) }, `r:${pg.id}:${person}`);
            openKey = null;
            doneView(sent, 'thanks', list.length > 1
              ? button(`${t('questions')} →`, () => { view = null; render(); }, 'primary') : null);
          } })));
  } else out.push(el('p', { className:'done', textContent:t('nothingOpen') }));

  const waiting = pages().filter(pg => {
    const q = [...pg.list].reverse().find(m => m.kind === 'frage');
    return isMine(q.from) && !pg.list.slice(pg.list.indexOf(q) + 1).some(m => m.kind === 'antwort');
  });
  if (waiting.length) out.push(el('details', { className:'waiting' },
    el('summary', { textContent:`${t('waitingList')} (${waiting.length})` }),
    ...waiting.map(pg => el('div', { className:'card' }, ...heading(pg)))));
  return out;
}

/* ---- photos ---- */
function face(name, label, size) {
  const box = el('span', { className:'face ' + (size || '') });
  const url = data && pictures.get((data.photos || {})[name]);
  if (url) box.append(el('img', { src:url, alt:'' }));
  else box.textContent = (label || name || '?').charAt(0).toUpperCase();
  return box;
}
async function keepPicture(id, url) {
  pictures.set(id, url);
  await store('photos', 'readwrite', s => s.put({ uploadId:id, url })).catch(() => {});
}
/* Photos are downloaded once and then kept on the phone. */
async function loadPictures() {
  let added = false;
  for (const id of Object.values((data && data.photos) || {})) {
    if (pictures.has(id) || !online) continue;
    try {
      const out = await api({ action:'media', id });
      await keepPicture(id, `data:${out.mime};base64,${out.data}`);
      added = true;
    } catch (e) {}
  }
  if (added) refresh();
}
/* Cut to a square and shrink on the phone, so photos stay small. */
async function squarePhoto(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  try {
    img.src = url; await img.decode();
    const side = Math.min(img.naturalWidth, img.naturalHeight), size = Math.min(side, 600);
    const canvas = el('canvas', { width:size, height:size });
    // Keep a little more of the top than the bottom: that is where heads are.
    canvas.getContext('2d').drawImage(img, (img.naturalWidth - side) / 2,
      (img.naturalHeight - side) * 0.3, side, side, 0, 0, size, size);
    return await new Promise((resolve, reject) =>
      canvas.toBlob(x => x ? resolve(x) : reject(new Error('photo')), 'image/jpeg', 0.85));
  } finally { URL.revokeObjectURL(url); }
}
function photosView() {
  const tiles = ['nono', 'nana', ...(data.people || [])].map(name => {
    const label = name === 'nono' || name === 'nana' ? t(name) : name;
    const input = el('input', { type:'file', accept:'image/*', className:'hidden-input' });
    input.onchange = async () => {
      if (!input.files[0]) return;
      status('savingPhoto');
      try {
        const blob = await squarePhoto(input.files[0]);
        const base64 = await toBase64(blob);
        const out = await api({ action:'photo', name, data:base64, size:blob.size });
        await keepPicture(out.id, 'data:image/jpeg;base64,' + base64);
        data.photos[name] = out.id;
        render(); status('photoSaved');
        sync();
      } catch (e) { window.noteError?.('photo', e); status('failed'); }
    };
    const tile = el('label', { className:'tile' }, face(name, label, 'large'),
      el('strong', { textContent:label }), el('span', { className:'meta', textContent:t('choosePhoto') }), input);
    tile.dataset.person = name;
    return tile;
  });
  return [el('p', { textContent:t('photoHelp') }), el('div', { className:'tiles' }, ...tiles),
    button(t('back'), () => { view = null; status(); render(); })];
}

/* ---- the books ---- */
const styleOf = owner => GP.includes(owner) ? owner : 'c' + (((data.kids || []).indexOf(owner) % 7 + 7) % 7 + 1);

/* A front cover: the child's own drawing if there is one, otherwise the photo. */
function coverFace(owner) {
  const art = pictures.get((data.photos || {})['cover:' + owner]);
  const count = bookPages(owner).length;
  return el('div', { className:`cover ${styleOf(owner)}${art ? ' drawn' : ''}` },
    art ? el('img', { className:'art', src:art, alt:'' }) : null,
    el('span', { className:'title', textContent:nameOf(owner) }),
    art ? null : face(owner, nameOf(owner), 'portrait'),
    el('span', { className:'count', textContent:`${count} ${t(count === 1 ? 'story' : 'storiesN')}` }));
}

/* The bookcase: books stand with their spines out, showing photo and name. */
function shelf() {
  const spine = (owner, small) => {
    const list = bookPages(owner), fresh = list.filter(pageIsNew).length;
    const b = button('', () => {
      book = owner; turn = ''; replying = null;
      const target = list.find(pageIsNew) || list[0];
      pageId = target ? target.id : null;
      openingBook(b, owner, target && target.first);    // needs the spine while it is on screen
      render();
      window.scrollTo(0, 0);
    }, `spine ${styleOf(owner)}${small ? ' small' : ''}`);
    b.dataset.owner = owner;
    b.ariaLabel = `${nameOf(owner)}, ${list.length} ${t(list.length === 1 ? 'story' : 'storiesN')}`;
    b.append(face(owner, nameOf(owner)), el('span', { className:'name', textContent:nameOf(owner) }),
      fresh ? el('span', { className:'badge', textContent:fresh }) : '');
    return b;
  };
  const filler = kind => { const f = el('span', { className:'filler ' + kind }); f.ariaHidden = 'true'; return f; };
  const row = (...books) => el('div', { className:'plank' }, ...books);
  const kids = data.kids || [];
  const rows = [row(filler('a'), spine('nono'), spine('nana'), filler('b'), filler('c'))];
  for (let i = 0; i < kids.length; i += 4) {
    const group = kids.slice(i, i + 4);              // a full shelf has no room for extra books
    rows.push(row(...group.map(k => spine(k, true)), group.length < 4 ? filler('c') : ''));
  }
  const own = isFamily() ? data.me.kids || [] : [];
  return [el('div', { className:'bookcase' }, ...rows),
    own.length ? coverButtons(own) : null];
}

/* One set of buttons; with several children, first tap whose cover it is. */
let coverFor = null;
function coverButtons(own) {
  if (!own.includes(coverFor)) coverFor = own[0];
  return el('div', { className:'design' }, el('strong', { textContent:t('design') }),
    own.length > 1 ? chips(own.map(k => [k, k, face(k)]), coverFor, k => { coverFor = k; render(); }) : null,
    el('div', { className:'turner' }, button('🎨 ' + t('draw'), () => openStudio(coverFor)),
      pictureInput(t('upload'), file => openStudio(coverFor, file))),
    removeCoverButton(coverFor));
}
/* Only there when the child has a drawing: takes the book back to plain leather. */
function removeCoverButton(kid) {
  if (!(data.photos || {})['cover:' + kid]) return null;
  const b = button(`🗑 ${t('removeCover')}: ${kid}`, async () => {
    if (!confirm(t('removeSure'))) return;
    b.disabled = true;
    try {
      await api({ action:'photo', name:'cover:' + kid, remove:true });
      delete data.photos['cover:' + kid];
      studio = null; if (view === 'studio') view = null;
      render(); status('coverRemoved'); sync();
    } catch (e) { window.noteError?.('remove cover', e); b.disabled = false; status('failed'); }
  }, 'design');
  return b;
}

/* ---- children design their own cover ---- */
const INKS = ['#1d1d1d', '#d63a2f', '#f08a1d', '#f4c430', '#3a9b46', '#2a6fc9', '#7b3fa0', '#ffffff'];
const PAPERS = ['#fdf6e3', '#bfe3f5', '#cdeac0', '#ffd6dc', '#1f2a44'];
const STAMPS = ['⭐', '❤️', '🌞', '🌈', '⚽', '⛳', '🚲', '🐶'];
let studio = null;
/* Puts a photo on the sheet, keeping all of it: a wide drawing is not cut off. */
async function placePicture(file) {
  const img = new Image(), url = URL.createObjectURL(file);
  try {
    img.src = url; await img.decode(); studio.keep();
    const scale = Math.min(420 / img.naturalWidth, 744 / img.naturalHeight);
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    studio.c.drawImage(img, (420 - w) / 2, (744 - h) / 2, w, h);
  } catch (e) { window.noteError?.('picture', e); status('failed'); } finally { URL.revokeObjectURL(url); }
}
function pictureInput(label, onFile) {
  const input = el('input', { type:'file', accept:'image/*', className:'hidden-input' });
  input.onchange = () => { if (input.files[0]) onFile(input.files[0]); };
  return el('label', { className:'filebutton' }, '📷 ' + label, input);
}
function openStudio(kid, file) {
  const canvas = el('canvas', { width:420, height:744, className:'studio' });
  const c = canvas.getContext('2d');
  studio = { kid, canvas, c, ink:INKS[1], size:14, stamp:'', undo:[], changed:false, last:null };
  c.fillStyle = PAPERS[0]; c.fillRect(0, 0, 420, 744);
  const art = pictures.get((data.photos || {})['cover:' + kid]);
  if (art && !file) { const img = new Image(); img.onload = () => c.drawImage(img, 0, 0, 420, 744); img.src = art; }
  const at = e => {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) * 420 / r.width, (e.clientY - r.top) * 744 / r.height];
  };
  const keep = () => {
    studio.undo.push(c.getImageData(0, 0, 420, 744));
    if (studio.undo.length > 12) studio.undo.shift();
    studio.changed = true;
  };
  const line = (from, to) => {
    c.strokeStyle = studio.ink; c.lineWidth = studio.size; c.lineCap = c.lineJoin = 'round';
    c.beginPath(); c.moveTo(...from); c.lineTo(...to); c.stroke();
  };
  canvas.onpointerdown = e => {
    e.preventDefault(); keep();
    if (studio.stamp) { c.font = '76px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(studio.stamp, ...at(e)); return; }
    canvas.setPointerCapture(e.pointerId);
    studio.last = at(e); line(studio.last, studio.last);
  };
  canvas.onpointermove = e => { if (studio.last) { const p = at(e); line(studio.last, p); studio.last = p; } };
  canvas.onpointerup = canvas.onpointercancel = () => { studio.last = null; };
  studio.keep = keep;
  view = 'studio'; status(); render();
  window.scrollTo(0, 0);
  if (file) placePicture(file);
}
function studioView() {
  const { kid, canvas, c } = studio;
  const swatch = (colour, pick, pressed) => {
    const b = button('', pick, 'swatch');
    b.style.background = colour; b.ariaLabel = colour; b.setAttribute('aria-pressed', !!pressed);
    return b;
  };
  const tools = el('div', {});
  const drawTools = () => tools.replaceChildren(
    el('div', { className:'chips' }, ...INKS.map(x => swatch(x, () => { studio.ink = x; studio.stamp = ''; drawTools(); },
      !studio.stamp && studio.ink === x))),
    el('div', { className:'chips' }, ...[6, 14, 34].map(n => {
      const b = button('●', () => { studio.size = n; studio.stamp = ''; drawTools(); });
      b.style.fontSize = `${n / 2 + 8}px`; b.setAttribute('aria-pressed', !studio.stamp && studio.size === n);
      return b;
    })),
    el('div', { className:'chips' }, ...STAMPS.map(x => {
      const b = button(x, () => { studio.stamp = x; drawTools(); });
      b.setAttribute('aria-pressed', studio.stamp === x);
      return b;
    })));
  drawTools();
  const leave = () => { studio = null; view = null; render(); };
  const save = button(t('saveCover'), async () => {
    save.disabled = true; status('savingPhoto');
    try {
      const blob = await new Promise((ok, no) => canvas.toBlob(x => x ? ok(x) : no(new Error('photo')), 'image/jpeg', 0.85));
      const base64 = await toBase64(blob);
      const out = await api({ action:'photo', name:'cover:' + kid, data:base64, size:blob.size });
      await keepPicture(out.id, 'data:image/jpeg;base64,' + base64);
      data.photos['cover:' + kid] = out.id;
      leave(); status('coverSaved'); sync();
    } catch (e) { window.noteError?.('save cover', e); save.disabled = false; status('failed'); }    // the drawing stays on screen
  }, 'primary');
  return [el('h2', { textContent:`${t('design')}: ${kid}` }), canvas, tools,
    el('label', { textContent:t('paper') }),
    el('div', { className:'chips' }, ...PAPERS.map(x => swatch(x, () => {
      if (studio.changed && !confirm(t('startOver'))) return;
      studio.keep(); c.fillStyle = x; c.fillRect(0, 0, 420, 744);
    }))),
    el('div', { className:'turner' },
      button('↶ ' + t('undo'), () => { const last = studio.undo.pop(); if (last) c.putImageData(last, 0, 0); }),
      pictureInput(t('upload'), placePicture)),
    save, removeCoverButton(kid),
    el('div', { className:'row' }, button(t('back'), () => { if (!studio.changed || confirm(t('discardDrawing'))) leave(); }))].filter(Boolean);
}

/* The cover lifts off the shelf, opens, and a few pages flip by to reach the question.
   It is only decoration on top of the real page. A tap skips it. */
function openingBook(spine, owner, q) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const who = styleOf(owner);
  const from = spine.getBoundingClientRect();
  const width = Math.min(innerWidth * 0.47, 240), height = width * 780 / 540;
  const left = innerWidth / 2, top = Math.max(20, (innerHeight - height) / 2);   // spine in the middle
  // The book as it stands on the shelf: its spine, with the front cover hidden round the corner.
  const back = spine.cloneNode(true);
  back.tabIndex = -1;
  back.querySelector('.badge')?.remove();
  const side = coverFace(owner);
  Object.assign(side.style, { left:from.width + 'px', width:from.height * 540 / 780 + 'px', height:from.height + 'px' });
  const pull = el('div', { className:'pull' }, back, side);
  Object.assign(pull.style, { left:from.left + 'px', top:from.top + 'px', width:from.width + 'px',
    height:from.height + 'px', transformOrigin:`${from.width}px 0` });
  const board = el('div', { className:'board ' + who }, coverFace(owner), el('div', { className:'inside' }));
  const last = el('div', { className:'sheet last' }, ...(q
    ? [face(q.from, nameOf(q.from), 'large'), el('strong', { textContent:`${nameOf(q.from)} ${t('asks')}` }),
       el('p', { textContent:q.text || t('spoken') })]
    : [el('p', { textContent:t('emptyBook') })]));
  const leaves = [1, 2, 3, 4, 5].map(() => el('div', { className:'sheet leaf' }));
  const volume = el('div', { className:'volume ' + who }, last, ...leaves, board);
  Object.assign(volume.style, { width:width + 'px', height:height + 'px', left:left + 'px', top:top + 'px' });
  const stage = el('div', { className:'opening', onclick:() => stage.remove() }, volume, pull);
  stage.setAttribute('aria-hidden', 'true');
  document.body.append(stage);
  spine.style.visibility = 'hidden';

  const move = (node, frames, delay, duration) =>
    node.animate(frames, { delay, duration, fill:'both', easing:'ease-in-out' });
  const tx = left - (from.left + from.width), ty = top - from.top, scale = height / from.height;
  const pose = (x, y, s, turned) => ({ transform:`translate(${x}px, ${y}px) scale(${s}) rotateY(${turned}deg)` });
  move(pull, [pose(0, 0, 1, 0), { ...pose(0, -36, 1.08, -8), offset:.3 }, pose(tx, ty, scale, -90)], 0, 1100);
  move(pull, [{ visibility:'visible' }, { visibility:'hidden' }], 1100, 1);
  move(volume, [{ visibility:'hidden' }, { visibility:'visible' }], 1100, 1);
  const turnOver = (node, z, delay, duration) => move(node, [
    { transform:`rotateY(0deg) translateZ(${z}px)` }, { transform:`rotateY(-178deg) translateZ(${z}px)` }], delay, duration);
  turnOver(board, 7, 1200, 800);
  leaves.forEach((leaf, i) => turnOver(leaf, i + 1, 0, 1));                  // stack them
  [...leaves].reverse().forEach((leaf, i) => turnOver(leaf, 5 - i, 1700 + i * 190, 650));
  move(stage, [{ opacity:1 }, { opacity:0 }], 3600, 400).onfinish = () => stage.remove();
}

function contentsPage(list) {
  const box = el('div');
  const search = el('input', { type:'search', placeholder:t('search'), ariaLabel:t('search'), value:query });
  const names = [...new Set(list.map(pg => pg.first.from))];
  const draw = () => {
    const s = query.toLowerCase();
    const hits = list.filter(pg => (!filter || pg.first.from === filter) &&
      `${pg.list.map(m => m.text).join(' ')} ${pg.first.from}`.toLowerCase().includes(s));
    box.replaceChildren(...hits.map(pg => {
      const entry = button('', () => { pageId = pg.id; turn = 'next'; render(); }, 'entry');
      entry.append(face(pg.first.from, nameOf(pg.first.from)),
        el('span', { textContent:pg.first.text || `${t('spoken')} (${nameOf(pg.first.from)})` }),
        pageIsNew(pg) ? el('span', { className:'badge', textContent:t('isNew') }) : '');
      return entry;
    }));
  };
  search.oninput = () => { query = search.value; draw(); };
  draw();
  return el('article', { className:'page ' + turn }, el('h2', { textContent:t('contents') }),
    names.length > 1 ? chips([['', t('all')], ...names.map(n => [n, nameOf(n), face(n, nameOf(n))])], filter,
      v => { filter = v; draw(); }) : '', search, box);
}

/* The button under a page: ask more, or (in your own book) tell more. */
function replyBox(pg) {
  const own = isMine(book);
  if (replying !== pg.id)
    return button(t(own ? 'addMore' : 'followUp'), () => { replying = pg.id; render(); }, 'reply');
  const kids = data.me.kids || [];
  let who = kids.includes(pg.first.from) ? pg.first.from : kids[0] || data.me.name;
  if (own && isFamily()) who = book;
  const draftId = `f:${pg.id}`;
  return el('div', { className:'replying' },
    isFamily() && !own ? el('label', { textContent:t('who') }) : null,
    isFamily() && !own ? chips([...kids, data.me.name].map(k => [k, k, face(k)]), who, v => { who = v; }) : null,
    composer({ draftId, record:t(own ? 'record' : 'recordQ'),
      deliver:async item => {
        const sent = await submit({ ...item, kind:own ? 'antwort' : 'frage', page:pg.id,
          to:own ? pg.first.from : book, ...(isFamily() ? { from:who } : {}) }, draftId);
        replying = null; render();
        status(sent ? (own ? 'thanks' : 'done') : 'queued');
      } }),
    button(t('cancel'), () => { if (!recording) { replying = null; draft.drop(draftId); render(); } }));
}

function storyPage(list, index) {
  const pg = list[index];
  const go = step => {
    if (!list[index + step] || recording) return;
    pageId = list[index + step].id; turn = step > 0 ? 'next' : 'prev'; replying = null; unsent = false; render();
  };
  const all = pg.list.flatMap(m => m.audio);
  const page = el('article', { className:'page ' + turn },
    pageIsNew(pg) ? el('span', { className:'badge', textContent:t('isNew') }) : '',
    el('p', { className:'meta', textContent:new Date(pg.first.date).toLocaleDateString(lang,
      { day:'numeric', month:'long', year:'numeric' }) }),
    ...pg.list.map((m, i) => message(pg, m, i)),
    all.length > 1 ? playButton(all, t('listenAll'), 'quiet') : '',
    el('p', { className:'ornament', textContent:'❦' }),
    replyBox(pg),
    el('p', { className:'number', textContent:`${t('page')} ${index + 1} / ${list.length}` }));
  // Written messages count as read once their page has been shown.
  const written = pg.list.filter(m => !m.audio.length && isNew(m)).map(m => m.id);
  if (written.length) setTimeout(() => markSeen(written), 1500);
  let x = null;
  page.ontouchstart = e => { x = e.changedTouches[0].clientX; };
  page.ontouchend = e => {
    const moved = e.changedTouches[0].clientX - x;
    if (Math.abs(moved) > 60 && replying !== pg.id) go(moved < 0 ? 1 : -1);
  };
  const prev = button(t('prev'), () => go(-1)), next = button(t('next'), () => go(1));
  prev.disabled = index === 0; next.disabled = index === list.length - 1;
  return [page, el('div', { className:'turner' }, prev, next)];
}

function storiesView() {
  if (!book) return shelf();
  const list = bookPages(book), index = list.findIndex(pg => pg.id === pageId);
  const top = el('div', { className:'turner' },
    button('📚 ' + t('shelf'), () => { if (!recording) { book = null; replying = null; query = filter = ''; render(); } }),
    button('☰ ' + t('contents'), () => { if (!recording) { pageId = null; replying = null; turn = 'prev'; render(); } }));
  const inside = !list.length
    ? [el('article', { className:'page ' + turn }, el('p', { className:'q', textContent:t('emptyBook') }))]
    : index < 0 ? [contentsPage(list)] : storyPage(list, index);
  turn = '';                        // animate only when a page is turned
  const redesign = isFamily() && (data.me.kids || []).includes(book);
  const owner = book;
  return [el('h2', { className:'booktitle', textContent:nameOf(book) }), top, ...inside,
    redesign ? button(`🎨 ${t('design')}`, () => openStudio(owner), 'design') : null,
    redesign ? removeCoverButton(owner) : null].filter(Boolean);
}

/* ---- technical check ---- */
async function runCheck(list, copy) {
  const lines = [];
  const add = (name, ok, detail) => {
    lines.push(`${ok ? 'OK  ' : 'FAIL'} ${name} ${detail || ''}`.trim());
    list.append(el('li', { textContent:`${ok ? '✅' : '❌'} ${t('c_' + name) || name}${detail ? ' (' + detail + ')' : ''}` }));
  };
  const attempt = async (name, fn) => {
    try { add(name, true, await fn()); return true; }
    catch (e) { add(name, false, e.message); return false; }
  };
  list.replaceChildren();
  let clip = null;
  await attempt('record', () => { if (!window.MediaRecorder) throw new Error('MediaRecorder'); });
  await attempt('mic', async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio:true });
    try {
      const rec = new MediaRecorder(stream, { audioBitsPerSecond:64000,
        mimeType:['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/mp4', 'audio/webm']
          .find(x => MediaRecorder.isTypeSupported(x)) });
      const chunks = [];
      rec.ondataavailable = e => chunks.push(e.data);
      const stopped = new Promise(r => { rec.onstop = r; });
      rec.start(); await new Promise(r => setTimeout(r, 3000)); rec.stop(); await stopped;
      clip = new Blob(chunks, { type:rec.mimeType.split(';')[0] });
    } finally { stream.getTracks().forEach(x => x.stop()); }
    if (!clip.size) throw new Error('empty');
    return `${clip.type}, ${clip.size} bytes`;
  });
  await attempt('local', async () => {
    await store('drafts', 'readwrite', s => s.put({ uploadId:'check', blob:new Blob(['x']) }));
    if (!(await draft.load('check'))) throw new Error('lost');
    await draft.drop('check');
  });
  await attempt('server', async () => {
    const started = Date.now();
    const out = await api({ action:'selftest', ...(clip && clip.size ? await audioFields(clip) : {}) });
    for (const c of out.checks) add(c.name, c.ok, c.detail);
    return `${((Date.now() - started) / 1000).toFixed(1)} s`;
  });
  const waiting = (await outbox()).length;
  add('queue', !waiting, waiting || '');
  lines.push(navigator.userAgent, new Date().toISOString());
  copy.hidden = false;
  copy.onclick = () => navigator.clipboard.writeText(lines.join('\n')).catch(() => {});
}
function checkView() {
  const list = el('ul', { id:'checks' });
  const copy = button(t('copy'), null); copy.hidden = true;
  const run = button(t('run'), async () => {
    run.disabled = true; await runCheck(list, copy); run.disabled = false;
  }, 'primary');
  // Recordings the server refused can be saved to the phone, so they are never stuck.
  const stuck = pending.filter(p => p.failed && p.audio).map((p, i) => el('a', {
    href:`data:${p.mime};base64,${p.audio}`, download:`aufnahme-${i + 1}.${p.mime === 'audio/mp4' ? 'm4a' : 'webm'}`,
    textContent:`⬇ ${t('save')} ${i + 1} (${p.failed})` }));
  return [el('div', { className:'card' }, run, list, copy, ...stuck.map(a => el('p', {}, a))),
    button(t('back'), () => { view = null; render(); })];
}

/* An installed app may start without the link: let the person paste it once. */
function linkView() {
  const input = el('input', { type:'text', id:'link', ariaLabel:t('pasteLink'), autocomplete:'off' });
  return [el('div', { className:'card' }, el('label', { textContent:t('pasteLink') }), input,
    el('div', { className:'row' }, button(t('open'), () => {
      const found = input.value.match(/#k=([\w-]+)/);
      if (!found) return status('link');
      localStorage.setItem('key', found[1]);
      history.replaceState(null, '', '#k=' + found[1]);
      location.reload();
    }, 'primary')))];
}

/* ---- tabs and drawing ---- */
function drawTabs() {
  // The faces in the header update even while the screen itself is left alone.
  $('faces').replaceChildren(...(data ? [face('nono', 'Nono'), face('nana', 'Nana')] : []));
  if (!data) return $('tabs').replaceChildren();
  const fresh = freshPages().length, open = todo().length;
  const tabs = isFamily() ? [['ask', t('ask')], ['todo', t('forYou')], ['stories', t('books')]]
    : [['todo', t('questions')], ['ask', t('askKids')], ['stories', t('ourBooks')]];
  if (!tab) tab = !isFamily() || open || greetings().some(isNew) ? 'todo' : fresh ? 'stories' : 'ask';
  $('tabs').replaceChildren(...tabs.map(([name, label]) => {
    const b = button(label, () => {
      if (recording) return;
      tab = name; view = null; book = null; replying = null; openKey = null; unsent = false; status(); render();
    });
    const count = name === 'stories' ? fresh : name === 'todo' ? open + greetings().filter(isNew).length : 0;
    if (count) b.append(' ', el('span', { className:'badge', textContent:count }));
    b.setAttribute('aria-current', !view && name === tab);
    return b;
  }));
}
/* If a screen cannot be drawn, say so and keep the rest of the app usable. */
function render() {
  try { draw(); }
  catch (e) {
    window.noteError?.(`screen ${view || tab}`, e);
    view = null; openKey = null;
    $('view').replaceChildren(el('div', { className:'card done broke' }, el('p', { textContent:t('broke') }),
      button(t('reload'), () => location.reload(), 'primary')));
  }
}
function draw() {
  document.documentElement.lang = lang;
  $('lang').textContent = lang === 'de' ? 'EN' : 'DE';
  $('check').textContent = '🛠 ' + t('check');
  $('install').textContent = '📲 ' + t('install');
  $('install').hidden = !data || !!installed();
  $('photos').textContent = '📷 ' + t('photos');
  $('photos').hidden = !data;
  unsent = false;
  if (view === 'done') view = null;
  shown = data ? signature() : '';
  $('view').dataset.book = tab === 'stories' && !view && book ? styleOf(book) : '';   // colours the album pages
  drawTabs(); drawSync();
  if (view === 'check') return $('view').replaceChildren(...checkView());
  if (!data) return $('view').replaceChildren(...(syncedAt || key ? [] : linkView()));
  if (view === 'photos') return $('view').replaceChildren(...photosView());
  if (view === 'studio') return $('view').replaceChildren(...studioView());
  document.body.classList.toggle('big', !isFamily());
  const screens = { ask:askView, todo:todoView, stories:storiesView };
  $('view').replaceChildren(...screens[tab]().filter(Boolean));
}

$('lang').onclick = () => {
  if (recording) return;
  lang = lang === 'de' ? 'en' : 'de';
  localStorage.setItem('lang', lang);
  status(); render();
};
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; });
window.addEventListener('appinstalled', () => { installer = null; $('install').hidden = true; });
$('install').onclick = async () => {
  if (installer) { await installer.prompt(); installer = null; return; }
  status(apple ? 'installApple' : 'installOther');
  $('status').scrollIntoView({ block:'center' });
};
$('photos').onclick = () => { if (!recording) { view = 'photos'; status(); render(); } };
$('check').onclick = () => { if (!recording) { view = 'check'; status(); render(); } };
window.addEventListener('online', () => sync());
window.addEventListener('offline', () => { online = false; drawSync(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
setInterval(() => { if (!document.hidden) sync(); }, window.REFRESH_MS || REFRESH_MS);
navigator.serviceWorker?.register('sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});

(async () => {
  pending = await outbox();
  for (const p of await store('photos', 'readonly', s => s.getAll()).catch(() => []))
    pictures.set(p.uploadId, p.url);
  render();                       // show the saved copy at once
  if (!key) return status('link');
  await sync();
})();
window.appStarted = true;             // errors.js shows a message if this line is never reached

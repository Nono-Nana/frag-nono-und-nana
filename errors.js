/* Notes errors on this phone and sends them to the family's script.
   It is separate from app.js, so it still works if the app itself fails to start. */
(function () {
  const STORE = 'errors', MAX = 20, seen = new Set();
  let sending = false;
  const read = () => { try { return JSON.parse(localStorage.getItem(STORE)) || []; } catch (e) { return []; } };
  const write = list => { try { localStorage.setItem(STORE, JSON.stringify(list.slice(-MAX))); } catch (e) {} };
  const clean = x => String(x || '').replace(/#k=[\w-]+/g, '#k=…').slice(0, 600);

  async function send() {
    const batch = read().slice(0, 10);
    const key = localStorage.getItem('key') || new URLSearchParams(location.hash.slice(1)).get('k');
    if (sending || !batch.length || !key || !navigator.onLine) return;
    sending = true;
    try {
      const res = await fetch(window.API_URL, { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' },
        body:JSON.stringify({ action:'log', key, errors:batch }) });
      if ((await res.json()).ok) write(read().slice(batch.length));
    } catch (e) {} finally { sending = false; }        // kept for next time
  }

  window.noteError = (where, error) => {
    try {
      const message = clean(error && (error.message || error.name || error));
      // Errors the script itself reported are already in the log.
      if (seen.has(where + message) || (error && (error.name === 'AbortError' || error.server))) return;
      seen.add(where + message);
      write([...read(), { where, message, stack:clean(error && error.stack), agent:navigator.userAgent,
        time:new Date().toISOString() }]);
      setTimeout(send, 1000);
    } catch (e) {}                                      // noting an error must never cause one
  };
  addEventListener('error', e => window.noteError(`script ${String(e.filename).split('/').pop()}:${e.lineno}`, e.error || e.message));
  addEventListener('unhandledrejection', e => window.noteError('promise', e.reason));
  addEventListener('online', send);
  addEventListener('load', () => {
    setTimeout(send, 3000);
    if (window.appStarted) return;                      // app.js could not start: say so, do not stay blank
    window.noteError('start', 'the app did not start');
    const again = document.createElement('button');
    again.type = 'button'; again.textContent = 'Neu laden / Reload'; again.onclick = () => location.reload();
    const card = document.createElement('div');
    card.className = 'card done';
    card.append('Etwas ist schiefgelaufen. / Something went wrong.', again);
    document.getElementById('view').replaceChildren(card);
  });
})();

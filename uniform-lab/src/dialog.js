// Uniform Lab: in-page dialogs. The Claude artifact viewer refuses confirm(), prompt() and downloads, so the lab
// asks, names and saves through these instead; they work the same on GitHub Pages and a local server.
//   await UiDialog.ask({title, text, ok, cancel})               -> true / false
//   await UiDialog.ask({title, text, input: 'default'})         -> the text, or null
//   UiDialog.json({title, name, data})                          a JSON panel with Copy and Download
//   await UiDialog.paste({title, file: inputElement})           -> pasted text, or null (Choose file uses `file`)
(function (root) {
  'use strict';
  const css = `
.uld{border:1px solid #3a4048;border-radius:10px;background:#1d2024;color:#e8e9eb;padding:16px 18px;width:min(560px,92vw);max-height:86vh;
  font:14px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.5)}
.uld::backdrop{background:rgba(0,0,0,.55)}
.uld h3{margin:0 0 8px;font-size:15px}.uld p{margin:0 0 10px;color:#b7bdc4;white-space:pre-wrap}
.uld input,.uld textarea{width:100%;font:inherit;color:inherit;background:#121417;border:1px solid #3a4048;border-radius:6px;padding:7px 8px;font-size:16px}
.uld textarea{height:min(46vh,380px);font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;resize:vertical}
.uld .acts{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:12px}
.uld button{font:inherit;color:inherit;background:#2a2f35;border:1px solid #3a4048;border-radius:6px;padding:7px 12px;min-height:36px;cursor:pointer}
.uld button.ok{background:#21456b;border-color:#4aa3ff}.uld .note{font-size:12px;color:#9aa1a9;margin-right:auto;align-self:center}`;
  let styled = false;
  function open(build) {
    if (!styled) { const s = document.createElement('style'); s.textContent = css; document.head.append(s); styled = true; }
    const d = document.createElement('dialog');
    d.className = 'uld';
    document.body.append(d);
    return new Promise(resolve => {
      const done = v => { d.close(); d.remove(); resolve(v); };
      d.addEventListener('cancel', ev => { ev.preventDefault(); done(null); });
      build(d, done);
      d.showModal();
    });
  }
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

  function ask({ title, text = '', input, ok = 'OK', cancel = 'Cancel' }) {
    return open((d, done) => {
      const field = input !== undefined ? el('input', { type: 'text', value: input }) : null;
      const finish = () => done(field ? field.value.trim() || null : true);
      if (field) field.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); finish(); } });
      d.append(el('h3', { textContent: title }), text ? el('p', { textContent: text }) : '', field ?? '',
        el('div', { className: 'acts' }, el('button', { textContent: cancel, onclick: () => done(field ? null : false) }), el('button', { className: 'ok', textContent: ok, onclick: finish })));
      setTimeout(() => (field ?? d.querySelector('.ok')).focus(), 0);
    }).then(v => (input === undefined ? !!v : v));
  }

  function json({ title, name, data }) {
    const text = JSON.stringify(data, null, 2) + '\n';
    return open((d, done) => {
      const area = el('textarea', { readOnly: true, value: text, spellcheck: false });
      const note = el('span', { className: 'note', textContent: Math.round(text.length / 1024) + ' KB · ' + name });
      d.append(el('h3', { textContent: title }), area, el('div', { className: 'acts' }, note,
        el('button', { textContent: 'Download', onclick: () => {
          try {
            const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name });
            document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            note.textContent = 'Download started (if this page may download files).';
          } catch { note.textContent = 'Downloads are blocked here: use Copy.'; }
        } }),
        el('button', { className: 'ok', textContent: 'Copy', onclick: async () => {
          try { await navigator.clipboard.writeText(text); note.textContent = 'Copied. Paste it into ' + name + '.'; }
          catch { area.focus(); area.select(); note.textContent = 'Selected: press Ctrl+C (⌘C) to copy.'; }
        } }),
        el('button', { textContent: 'Close', onclick: () => done(true) })));
    });
  }

  function paste({ title, file }) {
    return open((d, done) => {
      const area = el('textarea', { placeholder: 'Paste a template or design JSON here', spellcheck: false });
      d.append(el('h3', { textContent: title }), area, el('div', { className: 'acts' },
        file ? el('button', { textContent: 'Choose file…', onclick: () => { done(null); file.click(); } }) : '',
        el('button', { textContent: 'Cancel', onclick: () => done(null) }),
        el('button', { className: 'ok', textContent: 'Load', onclick: () => done(area.value.trim() || null) })));
      setTimeout(() => area.focus(), 0);
    });
  }

  root.UiDialog = { ask, json, paste };
})(typeof self !== 'undefined' ? self : this);

/* The brief form's behaviour, shared by every version of the site. Each version draws its own
   form; this script only needs these hooks in the markup:

   form[data-slip]                         the form
     input[name="need"][value][data-label] radios: what the client needs (data-label is the wording used in the email)
     select[name="when"]                   when it should be published
     [name="organisation"], [name="name"]  required text fields
     [name="document"], [name="aim"], [name="pages"], [name="notes"]  optional fields
     [data-error-for="<field name>"]       where a field's error message is written
     [data-slip-status]                    live region for the result of sending
     [data-slip-brief][hidden]             wrapper shown once the brief is written out
       [data-slip-sheet]                   the written brief, as plain text
       button[data-slip-copy]              copies the written brief
       [data-slip-copied]                  live region for the result of copying

   ?need=<value>&when=<value> in the address preselects those two fields.
   Sending opens the visitor's mail app with the brief written out, and leaves it on the page too.
   No data leaves the browser. */

const mail = 'hola@thinkthings.es';

export function initBrief() {
  const form = document.querySelector<HTMLFormElement>('[data-slip]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-slip-status]');
  const brief = form.querySelector<HTMLElement>('[data-slip-brief]');
  const sheet = form.querySelector<HTMLElement>('[data-slip-sheet]');
  const copied = form.querySelector<HTMLElement>('[data-slip-copied]');
  const params = new URLSearchParams(window.location.search);

  /* The written brief stays on the page, so it survives a mail app that never opens. */
  form.querySelector<HTMLButtonElement>('[data-slip-copy]')?.addEventListener('click', async () => {
    if (!sheet || !copied) return;
    const text = sheet.textContent ?? '';
    let done = false;
    try {
      await navigator.clipboard.writeText(text);
      done = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(sheet);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      done = document.execCommand('copy');
    }
    copied.textContent = done ? 'Copied. Paste it into an email to us.' : 'Select the text above and copy it by hand.';
  });

  const need = params.get('need');
  if (need) {
    const radio = form.querySelector<HTMLInputElement>(`input[name="need"][value="${CSS.escape(need)}"]`);
    if (radio) radio.checked = true;
  }
  const when = params.get('when');
  if (when) {
    const select = form.querySelector<HTMLSelectElement>('select[name="when"]');
    if (select && Array.from(select.options).some((o) => o.value === when)) select.value = when;
  }

  const fieldError = (name: string, message: string) => {
    const el = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    const input = form.querySelector<HTMLElement>(`[name="${name}"]`);
    if (el) el.textContent = message;
    if (input) {
      if (message) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    return input;
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? '').trim();

    let firstBad: HTMLElement | null = null;
    const check = (name: string, message: string, ok: boolean) => {
      const input = fieldError(name, ok ? '' : message);
      if (!ok && !firstBad) firstBad = input;
    };

    /* Checked in the order the fields appear, so focus lands on the first one to fix. */
    let missing = 0;
    const required: [string, string][] = [
      ['organisation', 'Add the organisation the publication is for.'],
      ['name', 'Add your name so we know who to answer.'],
    ];
    for (const [name, message] of required) {
      const ok = value(name).length > 1;
      if (!ok) missing += 1;
      check(name, message, ok);
    }

    if (firstBad) {
      (firstBad as HTMLElement).focus();
      if (brief) brief.hidden = true;
      if (status) {
        status.dataset.state = 'error';
        status.textContent =
          missing > 1 ? 'Two things are missing. They are marked above.' : 'One thing is missing. It is marked above.';
      }
      return;
    }

    const needLabel =
      form.querySelector<HTMLInputElement>('input[name="need"]:checked')?.dataset.label ?? 'Not sure yet';
    const whenSelect = form.querySelector<HTMLSelectElement>('select[name="when"]');
    const whenLabel = whenSelect?.selectedOptions[0]?.textContent?.trim() ?? '';

    const facts = [
      `We need: ${needLabel}`,
      `Organisation: ${value('organisation')}`,
      value('document') && `Document: ${value('document')}`,
      value('aim') && `What it should change: ${value('aim')}`,
      value('pages') && `Pages, roughly: ${value('pages')}`,
      whenLabel && `Published: ${whenLabel}`,
    ].filter(Boolean);
    const blocks = ['Hello Think Things,', facts.join('\n'), value('notes'), value('name')].filter(Boolean);

    const subject = `Brief: ${needLabel}, ${value('organisation')}`;
    const body = blocks.join('\n\n');
    const href = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;

    if (sheet && brief && copied) {
      sheet.textContent = `To: ${mail}\nSubject: ${subject}\n\n${body}`;
      copied.textContent = '';
      brief.hidden = false;
    }
    if (status) {
      status.dataset.state = 'sent';
      status.textContent = `Your email app should now be open with the brief written out. If nothing opened, copy it from below and send it to ${mail}.`;
    }
  });

  form.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.name && target.getAttribute('aria-invalid')) fieldError(target.name, '');
  });
}

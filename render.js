/* Builds the pages from content.js. build.js runs this file too, to write the
   same markup into index.html so link previews and search engines can read it. */

// Public by design: this key can only send mail to the CADA inbox.
const WEB3FORMS_ACCESS_KEY = "9fc8c095-1725-4640-b188-29fb64968483";
const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const C = CONTENT;
const el = (id) => document.getElementById(id);

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const mailLink = () => `<a href="mailto:${esc(C.org.email)}">${esc(C.org.email)}</a>`;
const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2);
// Wraps a logo in a link to the organization's own site; without a url it stays plain.
const siteLink = (o, inner) => o.url
  ? `<a href="${esc(o.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(o.logoAlt || o.name)} website (opens in a new tab)">${inner}</a>`
  : inner;
const pageHead = (heading, body) => `
    <header class="page-head"><div class="wrap">
      <h1>${esc(heading)}</h1>${body ? `
      <p>${body}</p>` : ''}
    </div></header>`;
const steps = (rows) => `<div class="steps">${rows.map((r) => `
        <div><h3>${esc(r.name)}</h3><p>${esc(r.text)}</p></div>`).join('')}
      </div>`;

function homeHTML() {
  return `
    <header class="hero">
      <div class="wrap">
        <img src="assets/cada-wing.png" alt="">
        <h1>${esc(C.org.name)}</h1>
        <p>${esc(C.hero.line)}</p>
        <div class="btns">
          <a class="btn btn-white" href="#contact">Contact us</a>
          <a class="btn btn-outline" href="#engagements">See our work</a>
        </div>
      </div>
    </header>

    <section class="wrap section center">
      <h2>${esc(C.about.heading)}</h2>
      <p class="lede">${esc(C.about.body)}</p>
    </section>

    <section class="tint">
      <div class="wrap section columns">
        ${C.practices.map((p) => `
        <div>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.about)}</p>
          <a href="#capabilities">${esc(p.name)} services</a>
        </div>`).join('')}
      </div>
    </section>

    <section class="wrap section center">
      <h2>${esc(C.placements.heading)}</h2>
      <ul class="tiles">
        ${C.placements.employers.map((e) => `
        <li>${siteLink(e, `<img src="${esc(e.logo)}" alt="" width="300" height="300" loading="lazy">
          <span>${esc(e.name)}</span>`)}</li>`).join('')}
      </ul>
      <p class="credit">Positions held by individual analysts; logos don't imply endorsement.</p>
    </section>

    <section class="wrap section center ruled">
      <h2>${esc(C.clientsHeading)}</h2>
      <ul class="logos">
        ${C.clients.map((c) => `
        <li>${siteLink(c, `<img src="${esc(c.logo)}" alt="" width="300" height="300" loading="lazy">
          <span>${esc(c.name)}</span>`)}</li>`).join('')}
      </ul>
    </section>

    <section class="cta">
      <div class="wrap section center">
        <h2>${esc(C.cta.heading)}</h2>
        <p class="lede">${esc(C.cta.body)}</p>
        <a class="btn btn-white" href="#contact">${esc(C.cta.button)}</a>
      </div>
    </section>`;
}

function capabilitiesHTML() {
  return `${pageHead('Capabilities')}
    <section class="wrap section lists">
      ${C.practices.map((p) => `
      <div>
        <h2>${esc(p.name)}</h2>
        <ul>${p.services.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      </div>`).join('')}
    </section>
    <section class="tint">
      <div class="wrap section">
        <h2 class="center">${esc(C.process.heading)}</h2>
        <ol class="flow">${C.process.steps.map((s) => `
          <li><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></li>`).join('')}
        </ol>
      </div>
    </section>`;
}

function engagementsHTML() {
  return `${pageHead('Engagements')}
    <div class="wrap section">
      <ul class="engagements">
        ${C.clients.map((c) => `
        <li>
          ${siteLink(c, `<img src="${esc(c.logo)}" alt="" width="300" height="300" loading="lazy">`)}
          <div>
            <h2>${esc(c.name)}</h2>
            <p class="term">${esc(c.term)}</p>
            <p>${esc(c.about)}</p>
            ${c.work ? `<p>${esc(c.work)}</p>` : ''}
          </div>
        </li>`).join('')}
      </ul>
    </div>`;
}

function memberCard(m) {
  const inner = `${m.photo
    ? `<img src="${esc(m.photo)}" alt="" width="760" height="760" loading="lazy">`
    : `<span class="initials" aria-hidden="true">${esc(initials(m.name))}</span>`}
            <span class="who">
              <span class="name">${esc(m.name)}</span>
              ${m.title ? `<span>${esc(m.title)}</span>` : ''}
              <span class="school">${esc(m.school)}</span>
              ${m.note ? `<span class="school">${esc(m.note)}</span>` : ''}
            </span>`;
  return m.bio
    ? `<button type="button" class="person" data-member="${C.members.indexOf(m)}" aria-haspopup="dialog">${inner}</button>`
    : `<div class="person">${inner}</div>`;
}

function teamHTML() {
  return `${pageHead('Our team', 'Select someone to read more about them.')}
    <div class="wrap section">
      ${C.practices.map((p) => `
      <section class="team">
        <h2>${p.logo ? siteLink(p, `<img src="${esc(p.logo)}" alt="${esc(p.logoAlt)}" width="288" height="288">`) : ''}${esc(p.name)}</h2>
        <ul class="people">
          ${C.members.filter((m) => m.team === p.name).map((m) => `
          <li>${memberCard(m)}</li>`).join('')}
        </ul>
      </section>`).join('')}
    </div>`;
}

function openMember(i) {
  const m = C.members[i];
  el('member-body').innerHTML = `
    ${m.photo ? `<img src="${esc(m.photo)}" alt="" width="760" height="760">` : ''}
    <div>
      <h2 id="member-name">${esc(m.name)}</h2>
      <p class="school">${m.title ? esc(m.title) + ', ' : ''}${esc(m.school)}</p>
      ${m.why ? `<p class="why">“${esc(m.why)}”</p>` : ''}
      <p>${esc(m.bio)}</p>
      ${m.linkedin ? `<p><a href="${esc(m.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>` : ''}
    </div>`;
  el('member').showModal();
}

function joinHTML() {
  return `${pageHead(C.join.heading, esc(C.join.status))}
    <div class="wrap section center">
      ${steps(C.join.details)}
      <a class="btn" href="#contact">${esc(C.join.button)}</a>
    </div>`;
}

function contactHTML() {
  const field = (id, label, input) => `
        <div class="field">
          <label for="${id}">${label}</label>
          ${input}
          <p class="field-error" id="${id}-error" hidden></p>
        </div>`;
  return `${pageHead(C.contact.heading, `${esc(C.contact.body)} ${mailLink()}.`)}
    <div class="wrap section">
      <form id="cform" novalidate action="${esc(WEB3FORMS_ENDPOINT)}" method="POST">
        <input type="hidden" name="access_key" value="${esc(WEB3FORMS_ACCESS_KEY)}">
        <label class="hp" aria-hidden="true"><input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off"></label>
        ${field('c-name', 'Name', '<input type="text" name="name" id="c-name" autocomplete="name" required aria-describedby="c-name-error">')}
        ${field('c-org', 'Company or school', '<input type="text" name="organization" id="c-org" autocomplete="organization">')}
        ${field('c-email', 'Email', '<input type="email" name="email" id="c-email" autocomplete="email" required aria-describedby="c-email-error">')}
        ${field('c-message', 'Message', '<textarea name="message" id="c-message" rows="6" required aria-describedby="c-message-error"></textarea>')}
        <p class="warning">${esc(C.contact.warning)}</p>
        <p class="send-error" id="c-error" role="alert" hidden></p>
        <button class="btn" type="submit" id="c-submit">Send</button>
      </form>
    </div>`;
}

// Keep these in the same order as the menu in index.html.
const PAGE_HTML = {
  home: homeHTML,
  capabilities: capabilitiesHTML,
  engagements: engagementsHTML,
  team: teamHTML,
  join: joinHTML,
  contact: contactHTML
};

/* Contact form ------------------------------------------------------------ */

function fieldError(id, message) {
  const box = el(id + '-error');
  box.textContent = message;
  box.hidden = !message;
  el(id).setAttribute('aria-invalid', message ? 'true' : 'false');
  return !message;
}

function validate(v) {
  const checks = [
    fieldError('c-name', v.name ? '' : 'Please add your name.'),
    fieldError('c-email', !v.email ? 'Please add your email.'
      : /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email) ? '' : 'Please check your email address.'),
    fieldError('c-message', v.message ? '' : 'Please add a message.')
  ];
  if (checks.every(Boolean)) return true;
  document.querySelector('#cform [aria-invalid="true"]').focus();
  return false;
}

async function submitContact(e) {
  e.preventDefault();
  const v = {
    name: el('c-name').value.trim(),
    organization: el('c-org').value.trim() || 'Not given',
    email: el('c-email').value.trim(),
    message: el('c-message').value.trim()
  };
  if (!validate(v)) return;

  const btn = el('c-submit');
  el('c-error').hidden = true;
  btn.disabled = true;
  btn.textContent = 'Sending';
  let sent = false;
  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(Object.assign({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: 'CADA Website Inquiry from ' + v.name,
        from_name: 'CADA Website',
        replyto: v.email,
        // The time keeps Gmail from merging two identical messages.
        submitted: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        botcheck: el('cform').botcheck.checked
      }, v))
    });
    const data = await res.json().catch(() => ({}));
    sent = res.ok && data.success;
  } catch (err) { sent = false; }

  if (sent) {
    el('cform').outerHTML = `<p class="sent" role="status">${esc(C.contact.success)}</p>`;
    return;
  }
  btn.disabled = false;
  btn.textContent = 'Send';
  el('c-error').innerHTML = `${esc(C.contact.error)} ${mailLink()}.`;
  el('c-error').hidden = false;
}

/* Pages ------------------------------------------------------------------- */

function setMenu(open) {
  document.querySelector('.top').classList.toggle('is-open', open);
  el('menu').setAttribute('aria-expanded', String(open));
}

function route() {
  const hash = location.hash.slice(1);
  const page = PAGE_HTML[hash] ? hash : 'home';
  Object.keys(PAGE_HTML).forEach((p) => el('page-' + p).classList.toggle('is-active', p === page));
  document.querySelectorAll('.nav a').forEach((a) => {
    if (a.getAttribute('href') === '#' + page) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = (page === 'home' ? '' : el('page-' + page).querySelector('h1').textContent + ' | ') + C.org.name;
  setMenu(false);
  if (el('member').open) el('member').close();
  window.scrollTo(0, 0);
}

if (typeof document !== 'undefined') {
  Object.keys(PAGE_HTML).forEach((p) => { el('page-' + p).innerHTML = PAGE_HTML[p](); });
  el('foot-note').textContent = C.org.disclaimer;
  el('cform').addEventListener('submit', submitContact);
  document.querySelectorAll('[data-member]').forEach((b) =>
    b.addEventListener('click', () => openMember(Number(b.dataset.member))));
  el('member-close').addEventListener('click', () => el('member').close());
  // A click on the dialog element itself is a click on the backdrop.
  el('member').addEventListener('click', (e) => { if (e.target === el('member')) el('member').close(); });
  el('menu').addEventListener('click', () => setMenu(!document.querySelector('.top').classList.contains('is-open')));
  window.addEventListener('hashchange', route);
  route();
}

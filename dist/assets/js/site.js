// Ofício Hospitality: menu móvel, cabeçalho, animações de entrada e formulário de contacto.
(() => {
  // Cabeçalho com linha inferior depois de sair do topo.
  const header = document.querySelector('[data-header]');
  if (header && 'IntersectionObserver' in window) {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;';
    document.body.prepend(sentinel);
    new IntersectionObserver(([e]) => header.classList.toggle('is-scrolled', !e.isIntersecting)).observe(sentinel);
  }

  // Menu móvel.
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      toggle.querySelector('.sr-only').textContent = open ? toggle.dataset.closeLabel : toggle.dataset.openLabel;
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  // Animação de entrada ao fazer scroll (desligada com "reduzir movimento").
  const reveals = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Formulário de contacto.
  const form = document.getElementById('formulario');
  if (!form) return;
  const d = form.dataset;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const buttonLabel = button.textContent;

  const setError = (input, msg) => {
    const err = document.getElementById(`${input.id}-err`);
    if (msg) { input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-errormessage', err.id); }
    else { input.removeAttribute('aria-invalid'); input.removeAttribute('aria-errormessage'); }
    if (err) err.textContent = msg || '';
  };
  const validate = () => {
    let first = null;
    const check = (input, msg) => { setError(input, msg); if (msg && !first) first = input; };
    const name = form.elements.name, email = form.elements.email, message = form.elements.message, consent = form.elements.consent;
    check(name, name.value.trim() ? '' : d.msgRequired);
    check(email, !email.value.trim() ? d.msgRequired : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : d.msgEmail));
    check(message, message.value.trim() ? '' : d.msgRequired);
    check(consent, consent.checked ? '' : d.msgConsent);
    if (first) first.focus();
    return !first;
  };
  ['name', 'email', 'message', 'consent'].forEach((n) => {
    form.elements[n].addEventListener(n === 'consent' ? 'change' : 'input', () => setError(form.elements[n], ''));
  });

  const setStatus = (msg, kind) => {
    status.textContent = msg;
    status.className = `form-status${kind ? ` is-${kind}` : ''}`;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    setStatus('', '');
    if (form.elements.website.value) return; // proteção contra spam
    if (!validate()) return;

    const data = new FormData(form);
    data.delete('website');

    if (!d.endpoint) {
      // Sem serviço de formulários configurado: abre o email do visitante com a mensagem preenchida.
      if (!d.email) { setStatus(d.msgError, 'error'); return; }
      const lines = [
        `${data.get('name')}`,
        `${data.get('email')}${data.get('phone') ? ` | ${data.get('phone')}` : ''}`,
        `${data.get('type')} | ${data.get('stage')}`,
        '',
        `${data.get('message')}`,
      ];
      window.location.href = `mailto:${d.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      setStatus(d.msgMailto, 'success');
      return;
    }

    button.disabled = true;
    button.textContent = d.msgSending;
    try {
      data.append('_subject', d.subject);
      const res = await fetch(d.endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus(d.msgSuccess, 'success');
    } catch {
      setStatus(d.msgError, 'error');
    } finally {
      button.disabled = false;
      button.textContent = buttonLabel;
    }
  });
})();

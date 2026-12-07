/* Lameyer · leyenda legal «Próximamente» (stopgap until the site's full legal pack is published).
   Source: builds/legal/leyenda-proximamente/leyenda-legal.js · audit: audits/2026-12-06-legal/
   Usage (one line before </body>, copied file at the site root):
     <script src="leyenda-legal.js" data-modo="preliminar|actualizacion" data-contacto="correo@dominio" defer></script>
   - preliminar:    staging / concept / catalogue sites: content illustrative, not a binding offer.
   - actualizacion: live shops: the conditions confirmed in each order apply.
   Dismissal is kept in localStorage (a UI preference the user asked for: strictly necessary, no consent needed).
   It does NOT replace a privacy notice or consumer terms. Remove the line once the site's P1 items are closed. */
(() => {
  'use strict';
  const me = document.currentScript;
  const modo = (me && me.dataset.modo) || 'preliminar';
  const correo = (me && me.dataset.contacto) || '';
  const KEY = 'lm-leyenda-legal-v1';
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) { /* storage blocked: show it */ }

  const en = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const contacto = correo
    ? `<a href="mailto:${correo}">${correo}</a>`
    : (en ? 'the contact channels on this site' : 'los canales de contacto de este sitio');
  const T = en ? {
    titulo: modo === 'preliminar' ? 'Preview version · Coming soon' : 'Legal notices being updated · Coming soon',
    texto: (modo === 'preliminar'
      ? 'This site is under development. Texts, prices, images and availability are illustrative, may change without notice and are not a binding offer until confirmed in writing. '
      : 'We are updating our legal notices. The price and conditions confirmed in your order are the ones that apply. ')
      + `Our full privacy notice and terms are coming soon. To access, correct or delete your personal data, or for any question, write to ${contacto}.`,
    cerrar: 'Got it',
  } : {
    titulo: modo === 'preliminar' ? 'Versión preliminar · Próximamente' : 'Avisos legales en actualización · Próximamente',
    texto: (modo === 'preliminar'
      ? 'Este sitio está en desarrollo. Textos, precios, imágenes y disponibilidad son ilustrativos, pueden cambiar sin previo aviso y no constituyen una oferta vinculante hasta su confirmación por escrito. '
      : 'Estamos actualizando nuestros avisos legales. El precio y las condiciones confirmados en tu pedido son los que aplican. ')
      + `Próximamente publicaremos el aviso de privacidad y los términos completos. Para ejercer tus derechos ARCO (acceso, rectificación, cancelación u oposición) o cualquier aclaración, escribe a ${contacto}.`,
    cerrar: 'Entendido',
  };

  const css = `#lm-leyenda{position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:min(380px,calc(100vw - 32px));
    background:#fff;color:#1d1d1f;border:1px solid #d6d6d6;border-left:4px solid #b8860b;border-radius:10px;
    box-shadow:0 8px 28px rgba(0,0,0,.18);padding:12px 14px;font:13px/1.45 system-ui,-apple-system,"Segoe UI",Arial,sans-serif}
    #lm-leyenda strong{display:block;font-size:13px;margin-bottom:4px}#lm-leyenda p{margin:0 0 8px}
    #lm-leyenda a{color:inherit;text-decoration:underline}
    #lm-leyenda button{font:inherit;font-weight:600;border:1px solid #1d1d1f;background:#1d1d1f;color:#fff;border-radius:6px;padding:4px 12px;cursor:pointer}
    #lm-leyenda button:focus-visible{outline:2px solid #b8860b;outline-offset:2px}
    @media print{#lm-leyenda{display:none}}`;

  function mostrar() {
    if (document.getElementById('lm-leyenda')) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    const box = document.createElement('aside');
    box.id = 'lm-leyenda'; box.setAttribute('role', 'note'); box.setAttribute('aria-label', T.titulo);
    box.innerHTML = `<strong>${T.titulo}</strong><p>${T.texto}</p><button type="button">${T.cerrar}</button>`;
    box.querySelector('button').addEventListener('click', () => {
      try { localStorage.setItem(KEY, '1'); } catch (e) { /* ignore */ }
      box.remove();
    });
    document.body.appendChild(box);
  }
  if (document.body) mostrar(); else document.addEventListener('DOMContentLoaded', mostrar);
})();

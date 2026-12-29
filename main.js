const { whatsappNumber, whatsappMessage } = window.SITE_CONFIG;

// Links de agendamento
const notice = document.querySelector('.cta__notice');
for (const link of document.querySelectorAll('[data-whatsapp]')) {
  if (whatsappNumber) {
    link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    link.target = '_blank';
    link.rel = 'noopener';
  } else if (notice) {
    link.addEventListener('click', () => {
      notice.textContent = 'O número de WhatsApp será publicado em breve.';
      notice.hidden = false;
    });
  }
}

// Cookies: a escolha é efêmera (sessionStorage) e nenhum rastreador é carregado.
const KEY = 'consent';
const banner = document.getElementById('cookie-banner');
const dialog = document.getElementById('cookie-dialog');
const measurement = document.getElementById('measurement');
const ads = document.getElementById('ads');
let consent = null;
try { consent = JSON.parse(sessionStorage.getItem(KEY)); } catch {}

function setConsent(value) {
  consent = value;
  try { sessionStorage.setItem(KEY, JSON.stringify(value)); } catch {}
  banner.hidden = true;
  if (dialog.open) dialog.close();
  // Ponto de ligação para quando houver rastreamento.
  document.dispatchEvent(new CustomEvent('consentchange', { detail: value }));
  updateSticky();
}

document.addEventListener('click', (event) => {
  const action = event.target.closest('[data-consent]')?.dataset.consent;
  if (action === 'accept') setConsent({ measurement: true, ads: true });
  if (action === 'reject') setConsent({ measurement: false, ads: false });
  if (action === 'save') setConsent({ measurement: measurement.checked, ads: ads.checked });
  if (event.target.closest('[data-open-preferences]')) {
    measurement.checked = Boolean(consent?.measurement);
    ads.checked = Boolean(consent?.ads);
    dialog.showModal();
  }
});
dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

// Barra fixa no celular: aparece depois que os botões do topo saem da tela.
const sticky = document.getElementById('sticky-cta');
const heroActions = document.getElementById('hero-actions');
const finalCta = document.getElementById('agendar');

function updateSticky() {
  if (!sticky) return;
  const pastHero = heroActions.getBoundingClientRect().bottom < 0;
  const atEnd = finalCta.getBoundingClientRect().top < window.innerHeight;
  sticky.hidden = !(pastHero && !atEnd && banner.hidden);
}

banner.hidden = consent !== null;
updateSticky();
addEventListener('scroll', updateSticky, { passive: true });
addEventListener('resize', updateSticky);

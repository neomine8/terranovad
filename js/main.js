// ===== Menu mobile, année du pied de page, formulaire de contact =====
const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Ouvrir le menu');
  });
});

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== Formulaire de contact : 1) mur des bénévoles  2) e-mail à l'association =====
// Sur le mur : seulement prénom + initiale + message (jamais l'e-mail).
// Stockage dans le navigateur (localStorage) : visible sur cet ordinateur uniquement.
const VOLUNTEERS_KEY = 'terranova_volunteers';
const CONTACT_EMAIL = 'terra.nova.newfuture@gmail.com';
const contactForm = document.getElementById('contact-form');

function shortName(full) { // "Amel Ben Salah" -> "Amel B."
  const parts = full.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const data = new FormData(contactForm);
  let list = [];
  try { list = JSON.parse(localStorage.getItem(VOLUNTEERS_KEY)) || []; } catch (e) { list = []; }
  list.push({
    name: shortName(String(data.get('name'))),
    message: String(data.get('message')).trim(),
    date: new Date().toLocaleDateString('fr-FR')
  });
  try { localStorage.setItem(VOLUNTEERS_KEY, JSON.stringify(list)); } catch (e) { /* stockage indisponible */ }
  const note = document.getElementById('form-note');
  const wallLink = ' <a href="benevoles.html" style="text-decoration:underline">Voir la page Bénévoles →</a>';
  note.textContent = 'Envoi en cours...';

  // 2) Envoi du message complet (avec l'e-mail) à l'adresse de l'association via FormSubmit.co (gratuit, sans serveur)
  const payload = {
    _subject: `[Site TerraNova] ${data.get('subject')}`,
    _template: 'table',
    Nom: data.get('name'),
    Email: data.get('email'),
    Sujet: data.get('subject'),
    Message: data.get('message'),
    _replyto: data.get('email')
  };
  fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload)
  })
    .then((r) => { if (!r.ok) throw new Error('envoi refusé'); return r.json(); })
    .then(() => { contactForm.reset(); note.innerHTML = 'Merci ! Votre message a été envoyé à l’association et ajouté à la page Bénévoles.' + wallLink; })
    .catch(() => {
      // Plan B : ouvre la messagerie du visiteur avec le message prêt à envoyer
      const body = encodeURIComponent(`Nom : ${data.get('name')}\nE-mail : ${data.get('email')}\n\n${data.get('message')}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload._subject)}&body=${body}`;
      contactForm.reset();
      note.innerHTML = 'Votre message est ajouté à la page Bénévoles. Envoyez-le aussi depuis votre messagerie.' + wallLink;
    });
});

// Apparition douce des sections au défilement
const revealTargets = document.querySelectorAll('.value-card, .time-card, .action-card, .team-grid article, .sdg-list article, .volunteer-cta');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  revealTargets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}

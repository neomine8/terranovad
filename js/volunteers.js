// ===== Page bénévoles =====
// Les inscriptions sont gardées dans le navigateur (localStorage).
// Elles restent visibles sur CET ordinateur uniquement : suffisant pour une démo scolaire.
// L'ajout se fait depuis le formulaire de contact (voir js/main.js). L'e-mail n'est jamais enregistré.
const STORAGE_KEY = 'terranova_volunteers';
const wallList = document.getElementById('wall-list');
const wallCount = document.getElementById('wall-count');

function loadVolunteers() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch (e) { return []; }
}
function saveVolunteers(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) { /* stockage indisponible */ }
}

// "Amel Ben Salah" -> "Amel B."  (le prénom + l'initiale du dernier mot)
function shortName(full) {
  const parts = full.trim().split(/\s+/);
  if (parts.length === 1) return parts[0];
  return `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.`;
}

function render() {
  const list = loadVolunteers();
  wallCount.textContent = `${list.length} bénévole${list.length > 1 ? 's' : ''}`;
  const clearBtn = document.getElementById('wall-clear');
  if (clearBtn) clearBtn.hidden = !list.length;
  wallList.innerHTML = '';
  if (!list.length) {
    const empty = document.createElement('p');
    empty.className = 'wall-empty';
    empty.textContent = 'Aucun bénévole pour le moment. Soyez la première personne à vous inscrire !';
    wallList.appendChild(empty);
    return;
  }
  list.slice().reverse().forEach((v) => {
    const card = document.createElement('article');
    card.className = 'wall-card';
    const who = document.createElement('strong');
    who.textContent = v.name;
    const msg = document.createElement('p');
    msg.textContent = v.message;
    const date = document.createElement('small');
    date.textContent = v.date;
    card.append(who, msg, date);
    wallList.appendChild(card);
  });
}

document.getElementById('wall-clear')?.addEventListener('click', () => {
  if (!confirm('Effacer tous les bénévoles enregistrés dans ce navigateur ?')) return;
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignoré */ }
  render();
});

render();

/* =========================================================
   CNDCI — scripts de la page d'accueil
   1. Menu mobile (hamburger)
   2. Lien de menu actif selon la section visible
   3. Validation du formulaire de contact
   ========================================================= */

/* ---------- 1. Menu mobile ---------- */
const boutonMenu = document.getElementById('boutonMenu');
const menu = document.getElementById('menu');

boutonMenu.addEventListener('click', () => {
  const ouvert = menu.classList.toggle('ouvert');
  boutonMenu.classList.toggle('ouvert', ouvert);
  boutonMenu.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
});

// Ferme le menu quand on clique sur un lien (utile sur mobile)
menu.querySelectorAll('a').forEach((lien) => {
  lien.addEventListener('click', () => {
    menu.classList.remove('ouvert');
    boutonMenu.classList.remove('ouvert');
    boutonMenu.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- 2. Lien actif selon la section visible ---------- */
const liensMenu = document.querySelectorAll('.menu a');
const sections = document.querySelectorAll('main section[id]');

const observateur = new IntersectionObserver(
  (entrees) => {
    entrees.forEach((entree) => {
      if (!entree.isIntersecting) return;
      const id = entree.target.id;
      liensMenu.forEach((lien) => {
        lien.classList.toggle('actif', lien.getAttribute('href') === '#' + id);
      });
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => observateur.observe(section));

/* ---------- 3. Validation du formulaire de contact ---------- */
const formulaire = document.getElementById('formulaireContact');
const messageSucces = document.getElementById('messageSucces');

// Règles de validation : chaque règle renvoie un message d'erreur ou null
const regles = {
  nom: (valeur) => (valeur.trim().length < 2 ? 'Merci d’indiquer votre nom.' : null),
  email: (valeur) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valeur.trim())
      ? null
      : 'Merci d’indiquer une adresse email valide.',
  sujet: (valeur) => (valeur.trim().length < 3 ? 'Merci de préciser un sujet.' : null),
  message: (valeur) =>
    valeur.trim().length < 10 ? 'Votre message doit contenir au moins 10 caractères.' : null,
};

// Affiche (ou efface) l'erreur d'un champ
function validerChamp(champ) {
  const regle = regles[champ.name];
  if (!regle) return true;

  const erreur = regle(champ.value);
  const zoneErreur = document.querySelector(`[data-erreur="${champ.name}"]`);
  const conteneur = champ.closest('.champ');

  if (zoneErreur) zoneErreur.textContent = erreur || '';
  if (conteneur) conteneur.classList.toggle('invalide', Boolean(erreur));

  return !erreur;
}

// Vérifie un champ dès qu'on le quitte, ou pendant la saisie après erreur
Object.keys(regles).forEach((nom) => {
  const champ = formulaire.elements[nom];
  if (!champ) return;
  champ.addEventListener('blur', () => validerChamp(champ));
  champ.addEventListener('input', () => {
    // On efface l'erreur pendant la correction
    const conteneur = champ.closest('.champ');
    if (conteneur && conteneur.classList.contains('invalide')) validerChamp(champ);
  });
});

formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault(); // On gère l'envoi nous-mêmes (pas de serveur ici)

  // Valide tous les champs et garde le premier invalide
  let premierInvalide = null;
  Object.keys(regles).forEach((nom) => {
    const champ = formulaire.elements[nom];
    if (champ && !validerChamp(champ) && !premierInvalide) {
      premierInvalide = champ;
    }
  });

  if (premierInvalide) {
    messageSucces.hidden = true;
    premierInvalide.focus();
    return;
  }

  // Tout est valide : on simule l'envoi et on confirme à l'utilisateur
  messageSucces.hidden = false;
  formulaire.reset();

  // Efface les états d'erreur après réinitialisation
  formulaire.querySelectorAll('.champ').forEach((champ) => {
    champ.classList.remove('invalide');
  });

  console.log('Formulaire de contact envoyé (simulation).');
});

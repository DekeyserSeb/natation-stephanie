/**
 * ============================================================
 *  CONTENU DU SITE – À MODIFIER ICI
 *  Horaires, tarifs, adresses, FAQ… tout est centralisé dans ce fichier.
 *  Le formulaire de contact se met à jour automatiquement.
 * ============================================================
 */

export const site = {
  name: "Natation avec Stéphanie",
  title: "Cours de natation 100 % féminin – Montignies-sur-Sambre & Gilly",
  description:
    "Cours de natation 100 % féminin, tous niveaux, en petits groupes de 6 femmes maximum. Piscine privée chauffée à 32 °C, sans chlore, à Montignies-sur-Sambre et Gilly.",
  phone: "0474 02 62 20",
  phoneLink: "+32474026220",
  email: "stephanie.natation@proton.me",
};

/**
 * Formulaire de contact (Web3Forms, gratuit) : les demandes sont envoyées par e-mail à l'adresse ci-dessus.
 * Clé d'accès à obtenir sur https://web3forms.com (saisir l'adresse e-mail, la clé arrive par e-mail).
 * Cette clé est publique par conception : elle peut rester dans le code.
 */
export const formConfig = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "e779acb7-a7ef-463a-b1a2-cb06df11ed56", // gitleaks:allow (clé publique Web3Forms)
};

/** Préfixe un chemin avec le dossier de publication (nécessaire sur GitHub Pages). */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, "") + path;

export interface Slot {
  /** Identifiant technique unique (ne pas dupliquer) */
  id: string;
  day: string;
  time: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  postalCode: string;
  city: string;
  slots: Slot[];
}

export const locations: Location[] = [
  {
    id: "montignies",
    name: "Montignies-sur-Sambre",
    address: "Rue des Prêys 86",
    postalCode: "6061",
    city: "Montignies-sur-Sambre",
    slots: [
      { id: "montignies-lundi-13h", day: "Lundi", time: "13h00 à 14h00" },
      { id: "montignies-lundi-14h", day: "Lundi", time: "14h00 à 15h00" },
      { id: "montignies-dimanche-14h", day: "Dimanche", time: "14h00 à 15h00" },
      { id: "montignies-dimanche-15h", day: "Dimanche", time: "15h00 à 16h00" },
    ],
  },
  {
    id: "gilly",
    name: "Gilly",
    address: "Rue des Hamendes 42",
    postalCode: "6060",
    city: "Gilly",
    slots: [
      { id: "gilly-dimanche-1630", day: "Dimanche", time: "16h30 à 17h30" },
      { id: "gilly-dimanche-1730", day: "Dimanche", time: "17h30 à 18h30" },
      { id: "gilly-dimanche-1830", day: "Dimanche", time: "18h30 à 19h30" },
    ],
  },
];

/**
 * Saison et calendrier scolaire (Fédération Wallonie-Bruxelles, 2027-2028).
 * Source : enseignement.be/calendrier-scolaire.
 * Aucun cours pendant les semaines de vacances (du lundi au dimanche) ni les jours fériés scolaires.
 * Dates au format AAAA-MM-JJ.
 */
export const season = {
  label: "2027-2028",
  start: "2027-09-01",
  end: "2028-06-30",
};

export const vacations = [
  { name: "Vacances d'automne (Toussaint)", from: "2027-10-25", to: "2027-11-07" },
  { name: "Vacances d'hiver (Noël)", from: "2027-12-27", to: "2028-01-09" },
  { name: "Vacances de détente (Carnaval)", from: "2028-02-28", to: "2028-03-12" },
  { name: "Vacances de printemps (Pâques)", from: "2028-05-01", to: "2028-05-14" },
];

/** Jours fériés hors vacances où il n'y a pas cours */
export const holidays = [
  { name: "Fête de la Communauté française", date: "2027-09-27" },
  { name: "Jour de l'Armistice", date: "2027-11-11" },
  { name: "Lundi de Pâques", date: "2028-04-17" },
  { name: "Jeudi de l'Ascension", date: "2028-05-25" },
  { name: "Lundi de Pentecôte", date: "2028-06-05" },
];

/** Tarif par séance (20 €) : le prix d'un module = nombre de séances × tarif */
export const pricePerLesson = 20;

const WEEKDAY_INDEX: Record<string, number> = {
  Dimanche: 0, Lundi: 1, Mardi: 2, Mercredi: 3, Jeudi: 4, Vendredi: 5, Samedi: 6,
};

/** Nombre de séances d'un jour de la semaine sur une période (hors vacances et jours fériés) */
function countLessons(day: string, from: string, to: string): number {
  let n = 0;
  for (let d = new Date(`${from}T00:00:00Z`); d <= new Date(`${to}T00:00:00Z`); d.setUTCDate(d.getUTCDate() + 1)) {
    const date = d.toISOString().slice(0, 10);
    if (d.getUTCDay() !== WEEKDAY_INDEX[day]) continue;
    if (holidays.some((h) => h.date === date)) continue;
    if (vacations.some((v) => date >= v.from && date <= v.to)) continue;
    n++;
  }
  return n;
}

const courseDays = [...new Set(locations.flatMap((l) => l.slots.map((s) => s.day)))];

function byDay(from: string, to: string) {
  return courseDays.map((day) => {
    const lessons = countLessons(day, from, to);
    return { day, lessons, total: lessons * pricePerLesson };
  });
}

export const pricing = [
  {
    id: "module-1",
    name: "Module 1",
    duration: "4 mois",
    period: "Septembre à décembre",
    byDay: byDay("2027-09-01", "2027-12-31"),
  },
  {
    id: "module-2",
    name: "Module 2",
    duration: "6 mois",
    period: "Janvier à juin",
    byDay: byDay("2028-01-01", "2028-06-30"),
  },
];

/** Année complète : seul le prix final est communiqué */
export const fullYear = {
  name: "Les 2 modules",
  duration: "Année complète",
  period: "Septembre à juin",
  byDay: courseDays.map((day, i) => {
    const total = pricing.reduce((sum, p) => sum + p.byDay[i].total, 0);
    return { day, total };
  }),
};

export const pricingNote = `Tarif : ${pricePerLesson} € par séance. Le prix du module dépend du jour choisi : aucune séance n'est donnée pendant les vacances scolaires ni les jours fériés.`;

const euros = (a: { day: string; total: number }[]) => a.map((x) => `${x.day} ${x.total} €`).join(" / ");

/** Types de cours proposés dans le formulaire */
export const courseTypes = [
  { value: "module-1", label: `Module 1 – septembre à décembre – ${pricePerLesson} € par séance (${euros(pricing[0].byDay)})` },
  { value: "module-2", label: `Module 2 – janvier à juin – ${pricePerLesson} € par séance (${euros(pricing[1].byDay)})` },
  { value: "modules-1-2", label: `Les 2 modules – année complète – ${euros(fullYear.byDay)}` },
  { value: "renseignements", label: "Je souhaite d'abord des renseignements" },
];

export const features = [
  { icon: "swim", title: "Natation tous niveaux", text: "Débutante ou confirmée, chacune progresse à son rythme." },
  { icon: "female", title: "100 % féminin", text: "Un cadre bienveillant, réservé aux femmes." },
  { icon: "drop", title: "Piscine chauffée à 32 °C", text: "Une piscine privée, chauffée, sans chlore." },
  { icon: "group", title: "6 femmes maximum", text: "De petits groupes pour un vrai suivi." },
];

export const benefits = [
  "Apprendre à nager",
  "Se dépasser en toute liberté",
  "Améliorer son endurance et sa condition physique",
  "Se relaxer et évacuer le stress",
];

/** Présentation du professeur – à compléter (laisser vide pour masquer le texte d'exemple) */
export const teacher = {
  name: "Stéphanie",
  photo: "", // ex. "/images/stephanie.jpg"
  paragraphs: [] as string[], // ex. ["Texte 1…", "Texte 2…"]
};

/** FAQ – uniquement des réponses issues de l'affiche */
export const faq = [
  {
    q: "Les cours sont-ils réservés aux femmes ?",
    a: "Oui, tous les cours sont 100 % féminins.",
  },
  {
    q: "Quel niveau faut-il avoir ?",
    a: "Les cours s'adressent à tous les niveaux.",
  },
  {
    q: "Combien de personnes par groupe ?",
    a: "Les groupes sont limités à 6 femmes maximum.",
  },
  {
    q: "Dans quelle piscine ont lieu les cours ?",
    a: "Dans une piscine privée, chauffée à 32 °C et sans chlore, à Montignies-sur-Sambre ou à Gilly.",
  },
  {
    q: "Le bonnet de bain est-il obligatoire ?",
    a: "Non, le bonnet n'est pas obligatoire.",
  },
  {
    q: "Comment s'inscrire ?",
    a: "Remplissez le formulaire de contact avec vos disponibilités : je vous rappelle personnellement. Vous pouvez aussi m'appeler directement au 0474 02 62 20. Aucune inscription n'est confirmée automatiquement.",
  },
];

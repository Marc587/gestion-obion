const firebaseConfig = {
  apiKey: "AIzaSyAjOKy6EDW4ga3WMdanlXoFl2zmZWakdFM",
  authDomain: "obion-9dd88.firebaseapp.com",
  databaseURL: "https://obion-9dd88-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "obion-9dd88",
  storageBucket: "obion-9dd88.firebasestorage.app",
  messagingSenderId: "323290176171",
  appId: "1:323290176171:web:0a8e937e0e3127ce9535ee",
  measurementId: "G-TXEM0R3769"
};

firebase.initializeApp(firebaseConfig);
const firestoreDb = firebase.firestore();
firestoreDb.settings({
  experimentalForceLongPolling: true,
  useFetchStreams: false
});
const docRefObion = firestoreDb.collection("erp_obion").doc("groupe_principal");

const BACKUP_KEY = "obion_erp_backup_v1";
const SESSION_KEY = "obion_erp_session_v1";
const BRANCHES = ["Oisillon", "Meute", "Troupe", "Chemin", "Route"];

const ALL_BRANCH_LABELS = [
  "Oisillon",
  "Oisillons",
  "Meute",
  "Louveteau",
  "Troupe",
  "Troupier",
  "Chemin",
  "Cheminot",
  "Route",
  "Routier"
];

const ACTIVITY_CATEGORIES = [
  { id: "camp", label: "Camps", badge: "badge-amber" },
  { id: "sortie", label: "Sorties", badge: "badge-blue" },
  { id: "educative", label: "Activités éducatives", badge: "badge-green" },
  { id: "spirituelle", label: "Activités spirituelles", badge: "badge-purple" }
];

const PASTORAL_OPINION_TYPES = [
  { id: "info_consultee", label: "Information consultée", badge: "badge-blue" },
  { id: "favorable", label: "Avis favorable", badge: "badge-green" },
  { id: "favorable_obs", label: "Avis favorable avec observations", badge: "badge-amber" },
  { id: "complement_demande", label: "Informations complémentaires demandées", badge: "badge-amber" },
  { id: "defavorable", label: "Avis défavorable", badge: "badge-red" }
];

const OFFICIAL_AUTH_STATUSES = [
  { id: "non_necessaire", label: "Non nécessaire", badge: "badge-gray" },
  { id: "a_demander", label: "À demander", badge: "badge-amber" },
  { id: "en_attente", label: "En attente", badge: "badge-blue" },
  { id: "accord_obtenu", label: "Accord obtenu", badge: "badge-green" },
  { id: "refuse", label: "Refusé", badge: "badge-red" }
];

const WHATSAPP_ITEM_STATES = [
  { id: "a_preparer", label: "À préparer", badge: "badge-gray" },
  { id: "pret", label: "Prêt à envoyer", badge: "badge-blue" },
  { id: "ouvert_wa", label: "Ouvert dans WhatsApp", badge: "badge-amber" },
  { id: "confirme_manuel", label: "Envoi confirmé manuellement", badge: "badge-green" },
  { id: "annule", label: "Annulé", badge: "badge-red" }
];

const DEFAULT_MESSAGE_TEMPLATES = [
  {
    id: "tpl_cot_nat",
    titre: "Rappel de cotisation nationale",
    type: "cotisation_nationale",
    contenu:
      "Bonjour {{nom_parent}}, rappel concernant la cotisation nationale pour {{nom_jeune}} ({{branche}}). Montant restant dû : {{montant_du}}. Échéance : {{date_limite}}. Merci pour votre soutien au Groupe Obion."
  },
  {
    id: "tpl_cot_mens",
    titre: "Rappel de cotisation mensuelle",
    type: "cotisation_mensuelle",
    contenu:
      "Bonjour {{nom_parent}}, nous vous rappelons la cotisation mensuelle pour {{nom_jeune}} ({{branche}}). Montant restant dû : {{montant_du}}. Merci de régulariser avant le {{date_limite}}."
  },
  {
    id: "tpl_convoc_act",
    titre: "Convocation à une activité",
    type: "convocation",
    contenu:
      "Bonjour {{nom_parent}}, {{nom_jeune}} ({{branche}}) est convoqué(e) à l'activité « {{nom_activite}} » prévue le {{date_limite}} à {{heure}} au lieu suivant : {{lieu}}. Merci de confirmer."
  },
  {
    id: "tpl_convoc_chef",
    titre: "Convocation des chefs",
    type: "convocation_chefs",
    contenu:
      "Bonjour {{nom_parent}}, convocation pour l'activité « {{nom_activite}} » prévue le {{date_limite}} à {{heure}} ({{lieu}}). Merci de votre présence et de votre encadrement."
  },
  {
    id: "tpl_camp",
    titre: "Annonce de camp",
    type: "camp",
    contenu:
      "Bonjour {{nom_parent}}, le camp « {{nom_activite}} » est annoncé pour {{nom_jeune}} ({{branche}}) du {{date_limite}} à {{lieu}}. Heure de rassemblement : {{heure}}."
  },
  {
    id: "tpl_sortie",
    titre: "Annonce de sortie",
    type: "sortie",
    contenu:
      "Bonjour {{nom_parent}}, une sortie « {{nom_activite}} » est programmée pour {{nom_jeune}} ({{branche}}) le {{date_limite}} à {{heure}}, lieu : {{lieu}}."
  },
  {
    id: "tpl_modif_act",
    titre: "Modification ou annulation d'une activité",
    type: "modification_activite",
    contenu:
      "Bonjour {{nom_parent}}, information importante concernant « {{nom_activite}} » ({{branche}}) : mise à jour prévue pour le {{date_limite}} à {{heure}} ({{lieu}}). Merci de prendre note."
  },
  {
    id: "tpl_autorisation",
    titre: "Demande d'autorisation parentale",
    type: "autorisation_parentale",
    contenu:
      "Bonjour {{nom_parent}}, merci de nous transmettre l'autorisation parentale de {{nom_jeune}} ({{branche}}) pour « {{nom_activite}} » prévue le {{date_limite}} à {{lieu}}."
  },
  {
    id: "tpl_urgent",
    titre: "Information urgente",
    type: "urgence",
    contenu:
      "URGENT — Bonjour {{nom_parent}}, message important du Groupe Obion concernant {{nom_jeune}} ({{branche}}) : rendez-vous le {{date_limite}} à {{heure}} ({{lieu}})."
  },
  {
    id: "tpl_felicitations",
    titre: "Félicitations et encouragements",
    type: "encouragements",
    contenu:
      "Bonjour {{nom_parent}}, toute la maîtrise félicite et encourage {{nom_jeune}} ({{branche}}) pour son engagement lors de « {{nom_activite}} » ({{date_limite}})."
  }
];

function cloneSafe(obj) {
  try {
    if (typeof structuredClone === "function") return structuredClone(obj);
  } catch (e) {}
  return JSON.parse(JSON.stringify(obj));
}

const defaultData = {
  scouts: [],
  chefs: [],
  camps: [],
  activites: [],
  presences: [],
  finances: [],
  budgets: [],
  dons: [],
  materiel: [],
  auditLog: [],
  aumonierNotifications: [],
  cotisationsCustom: [],
  cotisationPayments: {},
  cotisationReminderHistory: [],
  activityPayments: {},
  activityInscriptions: {},
  messageTemplates: DEFAULT_MESSAGE_TEMPLATES.map((t) => ({ ...t })),
  communicationCampaigns: [],
  reminderSchedules: [],
  objectifsResponsables: [],
  rapportsHebdomadaires: [],
  rapportsActivites: [],
  missionsResponsables: [],
  delegationsResponsabilite: [],
  settings: {
    cg_nom: "Chef de Groupe Obion",
    cg_tel: "",
    aumonier_nom: "Aumônier du Groupe Obion",
    paroisse: "Paroisse St Bernard d'Adiopodoumé",
    wave_url: "",
    logo_app: "logo-app.jpg",
    logo_district: "logo-district.jpg",
    logo_groupe: "logo.jpg",
    cachet_actif: true,
    cot_j_total: 2500,
    cot_j_ascci: 2085,
    cot_j_groupe: 415,
    cot_mens_j: 1000,
    cot_mens_chef: 2000,
    pins: {
      cg: "1111",
      financier: "2222",
      cu: "3333",
      aumonier: "4444"
    },
    prog: {
      Oisillon: "Découverte, Petit pas, Aile déployée",
      Meute: "Patte tendre, 1re étoile, 2e étoile, 3e étoile",
      Troupe: "Aspirant, 2e classe, 1re classe, Brevet",
      Chemin: "En route, Compagnon de route, Engagement",
      Route: "Novice, Routier engagé, Service communautaire"
    }
  }
};

function inferActivityCategory(a) {
  if (a.categorie && ["camp", "sortie", "educative", "spirituelle"].includes(a.categorie)) {
    return a.categorie;
  }
  const txt = `${a.titre || ""} ${a.notes || ""}`.toLowerCase();
  if (/\bcamp\b/.test(txt)) return "camp";
  if (/\b(messe|pri[eè]re|c[eé]l[eé]bration|retraite|r[eé]collection|spirituel|aum[oô]n|adoration|confession)\b/.test(txt)) return "spirituelle";
  if (/\b(sortie|excursion|visite|randonn[eé]e|p[eè]lerinage)\b/.test(txt)) return "sortie";
  return "educative";
}

function normalizePastoralFields(item, defaultAuth = "non_necessaire") {
  const avisList = Array.isArray(item.avisPastoraux) ? item.avisPastoraux : [];
  return {
    avisPastoraux: avisList,
    avisStatut: item.avisStatut || (avisList.length ? avisList[0].statut : ""),
    avisReexamenRequis: Boolean(item.avisReexamenRequis),
    autorisationStatut: item.autorisationStatut || defaultAuth,
    autorisationNote: (item.autorisationNote || "").trim(),
    responsable: (item.responsable || item.superviseurs || "").trim(),
    statutPlanification: item.statutPlanification || "planifiee"
  };
}

function normalizeParticipantConfig(rawItem) {
  const cfg = rawItem && rawItem.participantsConfig && typeof rawItem.participantsConfig === "object"
    ? rawItem.participantsConfig
    : {};

  let defaultMode = "all_group";
  if (cfg.mode) {
    defaultMode = cfg.mode;
  } else if (rawItem && rawItem.cible === "cu_only") {
    defaultMode = "chefs_only";
  } else if (rawItem && rawItem.branche) {
    defaultMode = "branches";
  }

  const branches = Array.isArray(cfg.branches)
    ? cfg.branches.filter(Boolean)
    : rawItem && rawItem.branche
      ? [rawItem.branche]
      : [];
  const scoutIds = Array.isArray(cfg.scoutIds) ? cfg.scoutIds.filter(Boolean) : [];
  const chefIds = Array.isArray(cfg.chefIds) ? cfg.chefIds.filter(Boolean) : [];

  return {
    mode: defaultMode,
    branches,
    scoutIds,
    chefIds
  };
}

function normalizeActivityDates(a) {
  const start = (a.date_debut || a.date || "").trim();
  const end = (a.date_fin || start || "").trim();
  const categorie = inferActivityCategory(a);
  const defaultAuth = (categorie === "sortie" || categorie === "camp") ? "a_demander" : "non_necessaire";
  return {
    ...a,
    categorie,
    date: start,
    date_debut: start,
    date_fin: end && start && end < start ? start : end,
    heure_debut: (a.heure_debut || "").trim(),
    heure_fin: (a.heure_fin || "").trim(),
    lieu: (a.lieu || "").trim(),
    notes: (a.notes || "").trim(),
    participantsConfig: normalizeParticipantConfig(a),
    ...normalizePastoralFields(a, defaultAuth)
  };
}

function normalizeCampDates(c) {
  const rawDates = String(c.dates || "").trim();
  const isoMatch = rawDates.match(/(\d{4}-\d{2}-\d{2})(?:\s*(?:au|->|-|\/)\s*(\d{4}-\d{2}-\d{2}))?/);
  const start = (c.date_debut || (isoMatch ? isoMatch[1] : "")).trim();
  const end = (c.date_fin || (isoMatch && isoMatch[2] ? isoMatch[2] : start)).trim();
  return {
    ...c,
    categorie: "camp",
    date_debut: start,
    date_fin: end && start && end < start ? start : end,
    heure_debut: (c.heure_debut || "").trim(),
    heure_fin: (c.heure_fin || "").trim(),
    dates: c.dates || (start ? (end && end !== start ? `Du ${start} au ${end}` : start) : ""),
    lieu: (c.lieu || "").trim(),
    notes: (c.notes || "").trim(),
    participantsConfig: normalizeParticipantConfig(c),
    ...normalizePastoralFields(c, "a_demander")
  };
}

function normalizeDb(raw) {
  const base = cloneSafe(defaultData);
  if (!raw || typeof raw !== "object") return base;
  return {
    scouts: Array.isArray(raw.scouts) ? raw.scouts : [],
    chefs: Array.isArray(raw.chefs) ? raw.chefs : [],
    camps: Array.isArray(raw.camps) ? raw.camps.map(normalizeCampDates) : [],
    activites: Array.isArray(raw.activites) ? raw.activites.map(normalizeActivityDates) : [],
    presences: Array.isArray(raw.presences) ? raw.presences : [],
    finances: Array.isArray(raw.finances) ? raw.finances : [],
    budgets: Array.isArray(raw.budgets) ? raw.budgets : [],
    dons: Array.isArray(raw.dons) ? raw.dons : [],
    materiel: Array.isArray(raw.materiel) ? raw.materiel : [],
    auditLog: Array.isArray(raw.auditLog) ? raw.auditLog : [],
    aumonierNotifications: Array.isArray(raw.aumonierNotifications) ? raw.aumonierNotifications : [],
    cotisationsCustom: Array.isArray(raw.cotisationsCustom) ? raw.cotisationsCustom : [],
    cotisationPayments: raw.cotisationPayments && typeof raw.cotisationPayments === "object" ? raw.cotisationPayments : {},
    cotisationReminderHistory: Array.isArray(raw.cotisationReminderHistory) ? raw.cotisationReminderHistory : [],
    activityPayments: raw.activityPayments && typeof raw.activityPayments === "object" ? raw.activityPayments : {},
    activityInscriptions: raw.activityInscriptions && typeof raw.activityInscriptions === "object" ? raw.activityInscriptions : {},
    messageTemplates: Array.isArray(raw.messageTemplates) && raw.messageTemplates.length
      ? raw.messageTemplates
      : DEFAULT_MESSAGE_TEMPLATES.map((t) => ({ ...t })),
    communicationCampaigns: Array.isArray(raw.communicationCampaigns) ? raw.communicationCampaigns : [],
    reminderSchedules: Array.isArray(raw.reminderSchedules) ? raw.reminderSchedules : [],
    objectifsResponsables: Array.isArray(raw.objectifsResponsables) ? raw.objectifsResponsables : [],
    rapportsHebdomadaires: Array.isArray(raw.rapportsHebdomadaires) ? raw.rapportsHebdomadaires : [],
    rapportsActivites: Array.isArray(raw.rapportsActivites) ? raw.rapportsActivites : [],
    missionsResponsables: Array.isArray(raw.missionsResponsables) ? raw.missionsResponsables : [],
    delegationsResponsabilite: Array.isArray(raw.delegationsResponsabilite) ? raw.delegationsResponsabilite : [],
    settings: {
      ...base.settings,
      ...(raw.settings || {}),
      cot_mens_j: raw.settings && raw.settings.cot_mens_j !== undefined ? Number(raw.settings.cot_mens_j) : base.settings.cot_mens_j,
      cot_mens_chef: raw.settings && raw.settings.cot_mens_chef !== undefined ? Number(raw.settings.cot_mens_chef) : base.settings.cot_mens_chef,
      pins: {
        ...base.settings.pins,
        ...((raw.settings && raw.settings.pins) || {})
      },
      prog: {
        ...base.settings.prog,
        ...((raw.settings && raw.settings.prog) || {})
      }
    }
  };
}

function readLocalBackup() {
  try {
    return normalizeDb(JSON.parse(localStorage.getItem(BACKUP_KEY) || "null"));
  } catch (e) {
    return cloneSafe(defaultData);
  }
}

function readSession() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
  } catch (e) {
    return null;
  }
}

let db = readLocalBackup();
let currentUser = readSession();
let currentActiveTab = "dashboard";
let isSavingCloud = false;
let pendingCloudWrites = 0;
let cloudReady = false;
let cloudAvailable = false;
let cloudWriteQueue = Promise.resolve();
let unsubscribeRealtime = null;
let quickAppelStates = {};
let lastReceiptText = "";

let calendarViewMode = "month";
let calendarCursorDate = new Date().toISOString().slice(0, 10);
let collapsibleStates = {};
let tableSortStates = {
  scouts: { key: "nom", dir: "asc" },
  finances: { key: "date", dir: "desc" }
};
let conflictOverridePending = false;
let campaignLifecycleSavePending = false;

let commState = {
  selectedTemplateId: DEFAULT_MESSAGE_TEMPLATES[0].id,
  recipientMode: "all_parents",
  selectedBranches: [],
  selectedScoutIds: [],
  selectedChefIds: [],
  selectedActivityId: "",
  selectedSingleParentKey: "",
  debtType: "all",
  dueDate: "",
  scheduleDate: "",
  customMessage: "",
  motif: "",
  activeCampaignId: null,
  activeQueueIndex: 0,
  historyFilterDate: "",
  historyFilterBranch: "all",
  historyFilterType: "all",
  historyFilterRecipient: ""
};

function uid(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function formatMoney(val) {
  const n = Number(val || 0);
  return `${n.toLocaleString("fr-FR")} FCFA`;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalizeWaPhone(rawPhone) {
  const digits = String(rawPhone || "").replace(/[^0-9]/g, "");
  if (!digits) return "";
  if (digits.startsWith("00225")) return digits.slice(2);
  if (digits.startsWith("225")) return digits;
  return `225${digits}`;
}

function inspectPhoneNumber(rawPhone) {
  const raw = String(rawPhone || "").trim();
  if (!raw) {
    return { valid: false, normalized: "", reason: "Numéro manquant" };
  }
  const digits = raw.replace(/[^0-9]/g, "");
  let norm = digits;
  if (norm.startsWith("00225")) norm = norm.slice(2);
  else if (!norm.startsWith("225") && norm.length >= 8 && norm.length <= 10) {
    norm = `225${norm}`;
  }
  if (norm.length < 10 || norm.length > 15) {
    return { valid: false, normalized: "", reason: `Numéro invalide (${raw})` };
  }
  return { valid: true, normalized: norm, reason: "" };
}

function setSyncStatus(text, ok = true) {
  const el = document.getElementById("syncStatus");
  if (!el) return;
  el.textContent = text;
  el.style.background = ok ? "rgba(22, 163, 74, 0.25)" : "rgba(220, 38, 38, 0.28)";
}

// Compare les données sans tenir compte de l'ordre des propriétés des objets.
// Cela permet d'ignorer l'écho onSnapshot d'une sauvegarde locale, au lieu de
// reconstruire inutilement toute l'interface et d'interrompre les saisies.
function stableDbStringify(value) {
  if (value === null || typeof value !== "object") {
    const encoded = JSON.stringify(value);
    return encoded === undefined ? "null" : encoded;
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableDbStringify(item)).join(",")}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${stableDbStringify(value[key])}`).join(",")}}`;
}

function createReversalEntry({ date, categorie, montant, originalLibelle, reason, activityId = "" }) {
  const cleanMontant = Math.abs(Number(montant || 0));
  if (cleanMontant <= 0) return null;
  return {
    id: uid("fin_rev"),
    date: date || new Date().toISOString().slice(0, 10),
    type: "sortie",
    categorie: `${categorie || "Trésorerie"} (Contre-passation)`,
    libelle: `ANNULATION / CONTRE-PASSATION — ${originalLibelle}${reason ? " (" + reason + ")" : ""}`,
    montant: cleanMontant,
    activityId,
    isReversal: true
  };
}

async function persistDb(auditAction = "", auditDetail = "") {
  if (auditAction && currentUser) {
    db.auditLog.unshift({
      id: uid("log"),
      date: new Date().toLocaleString("fr-FR"),
      auteur: `${currentUser.role.toUpperCase()}${currentUser.branche ? " (" + currentUser.branche + ")" : ""}`,
      action: auditAction,
      detail: auditDetail
    });
    db.auditLog = db.auditLog.slice(0, 150);
  }

  db = normalizeDb(db);
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify(db));
  } catch (e) {
    console.warn("Erreur localStorage:", e);
  }

  if (!cloudAvailable) {
    renderAllViews();
    setSyncStatus("⚠️ Sauvegardé sur cet appareil", false);
    return;
  }

  const snapshotToSave = cloneSafe(db);
  // Le compteur est incrémenté immédiatement, avant l'attente dans la file.
  // Ainsi, un ancien onSnapshot ne peut pas écraser la nouvelle campagne.
  pendingCloudWrites += 1;
  renderAllViews();

  cloudWriteQueue = cloudWriteQueue.catch(() => {}).then(async () => {
    try {
      if (!cloudAvailable) return;
      isSavingCloud = true;
      setSyncStatus("☁️ Synchronisation...", true);
      await docRefObion.set(snapshotToSave);
      setSyncStatus("☁️ Synchronisé", true);
    } catch (err) {
      // Une erreur d'écriture ne signifie pas que l'écoute temps réel est coupée.
      // Garder cloudAvailable actif permet de réessayer à la prochaine sauvegarde.
      console.error("Erreur Firestore set:", err);
      setSyncStatus("⚠️ Échec de sauvegarde cloud — copie locale conservée", false);
    } finally {
      isSavingCloud = false;
      pendingCloudWrites = Math.max(0, pendingCloudWrites - 1);
    }
  });
  await cloudWriteQueue;
}

function startRealtimeSync() {
  if (typeof unsubscribeRealtime === "function") unsubscribeRealtime();
  cloudReady = false;
  cloudAvailable = false;
  setSyncStatus("⏳ Connexion cloud...", true);
  unsubscribeRealtime = docRefObion.onSnapshot(
    (snap) => {
      cloudReady = true;
      if (snap && snap.exists) {
        cloudAvailable = true;
        const remoteDb = normalizeDb(snap.data());
        const remoteHasPendingWrites = !!(snap.metadata && snap.metadata.hasPendingWrites);
        const remoteIsDifferent = stableDbStringify(remoteDb) !== stableDbStringify(normalizeDb(db));

        // Ne jamais réappliquer à l'écran l'écho d'une sauvegarde locale.
        // Une vraie modification distante reste appliquée dès qu'aucune écriture
        // locale n'est en attente.
        if (!remoteHasPendingWrites && !isSavingCloud && pendingCloudWrites === 0 && remoteIsDifferent) {
          db = remoteDb;
          try {
            localStorage.setItem(BACKUP_KEY, JSON.stringify(db));
          } catch (e) {}
          if (currentUser) renderAllViews();
        }
        setSyncStatus("☁️ Connecté au cloud", true);
      } else {
        cloudAvailable = false;
        setSyncStatus("⚠️ Document groupe absent", false);
      }
    },
    (err) => {
      console.error("Erreur onSnapshot:", err);
      cloudReady = true;
      cloudAvailable = false;
      setSyncStatus("⚠️ Hors ligne / accès cloud refusé", false);
    }
  );
}

/* ============================================================================
   UI ERGONOMIQUE : TABLEAUX REPLIABLES (FERMÉS PAR DÉFAUT) & ADAPTATION MOBILE
   ============================================================================ */
function injectSmartUiStyles() {
  if (document.getElementById("obionSmartUiStyles")) return;
  const style = document.createElement("style");
  style.id = "obionSmartUiStyles";
  style.textContent = `
    .obion-collapsible-wrap {
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      background: #ffffff;
      margin-bottom: 14px;
      overflow: hidden;
    }
    .obion-collapsible-header {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 14px;
      background: #f8fafc;
      border: none;
      border-bottom: 1px solid transparent;
      cursor: pointer;
      text-align: left;
      font-weight: 700;
      font-size: 0.95rem;
      color: #0f172a;
    }
    .obion-collapsible-header.is-open {
      border-bottom-color: #e2e8f0;
      background: #f1f5f9;
    }
    .obion-collapsible-body {
      padding: 12px;
      overflow-x: auto;
    }
    .obion-toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 10px;
      padding: 8px 10px;
      background: #f8fafc;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
    }
    .obion-toolbar input, .obion-toolbar select {
      min-height: 36px;
      font-size: 0.86rem;
    }
    .cal-grid-month {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
    }
    .cal-cell {
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      min-height: 76px;
      padding: 4px;
      background: #fff;
      font-size: 0.76rem;
    }
    .cal-cell.is-today {
      border-color: #16a34a;
      background: #f0fdf4;
    }
    .cal-pill {
      display: block;
      margin-top: 2px;
      padding: 2px 5px;
      border-radius: 4px;
      font-size: 0.7rem;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
    }
    @media (max-width: 720px) {
      .cal-grid-month {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .obion-responsive-table thead {
        display: none;
      }
      .obion-responsive-table tr {
        display: block;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        margin-bottom: 10px;
        padding: 8px;
        background: #ffffff;
      }
      .obion-responsive-table td {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
        border: none !important;
        border-bottom: 1px dashed #e2e8f0 !important;
        padding: 6px 4px !important;
        text-align: right;
      }
      .obion-responsive-table td:last-child {
        border-bottom: none !important;
      }
      .obion-responsive-table td::before {
        content: attr(data-label);
        font-weight: 700;
        color: #475569;
        text-align: left;
        flex: 0 0 38%;
      }
    }
  `;
  document.head.appendChild(style);
}

function enhanceCollapsibleTable(tbodyId, titleText, countLabel) {
  const tbody = document.getElementById(tbodyId);
  if (!tbody) return;
  const table = tbody.closest("table");
  if (!table) return;

  table.classList.add("obion-responsive-table");
  const headers = Array.from(table.querySelectorAll("thead th")).map((th) => th.textContent.trim());
  if (headers.length) {
    tbody.querySelectorAll("tr").forEach((tr) => {
      const cells = tr.querySelectorAll("td");
      if (cells.length === headers.length) {
        cells.forEach((td, i) => {
          td.setAttribute("data-label", headers[i]);
        });
      }
    });
  }

  let wrap = document.getElementById(`collapse_wrap_${tbodyId}`);
  if (!wrap) {
    const targetToWrap = table.parentElement && table.parentElement.classList.contains("table-responsive")
      ? table.parentElement
      : table;
    wrap = document.createElement("div");
    wrap.id = `collapse_wrap_${tbodyId}`;
    wrap.className = "obion-collapsible-wrap";
    targetToWrap.parentNode.insertBefore(wrap, targetToWrap);

    const headerBtn = document.createElement("button");
    headerBtn.type = "button";
    headerBtn.id = `collapse_btn_${tbodyId}`;
    headerBtn.className = "obion-collapsible-header";
    headerBtn.onclick = () => toggleCollapsibleSection(tbodyId);

    const bodyDiv = document.createElement("div");
    bodyDiv.id = `collapse_body_${tbodyId}`;
    bodyDiv.className = "obion-collapsible-body";
    bodyDiv.appendChild(targetToWrap);

    wrap.appendChild(headerBtn);
    wrap.appendChild(bodyDiv);
  }

  const isOpen = Boolean(collapsibleStates[tbodyId]);
  const btn = document.getElementById(`collapse_btn_${tbodyId}`);
  const body = document.getElementById(`collapse_body_${tbodyId}`);
  if (btn) {
    btn.classList.toggle("is-open", isOpen);
    btn.innerHTML = `
      <span>${isOpen ? "▼" : "▶"} ${escapeHtml(titleText)} — <span style="color:#1b4332;">${escapeHtml(countLabel)}</span></span>
      <span style="font-size:0.78rem; color:#64748b;">${isOpen ? "Cliquer pour replier" : "Cliquer pour afficher"}</span>
    `;
  }
  if (body) {
    body.style.display = isOpen ? "block" : "none";
  }
}

function toggleCollapsibleSection(tbodyId) {
  collapsibleStates[tbodyId] = !collapsibleStates[tbodyId];
  renderAllViews();
}

/* LOGOS (DISTRICT À GAUCHE, GROUPE À DROITE) & CACHET DROIT */
function getHeaderWithSideLogos(titleText, subtitleText = "") {
  const s = db.settings || {};
  const logoDistrict = s.logo_district || "logo-district.jpg";
  const logoGroupe = s.logo_groupe || "logo.jpg";

  return `
    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:2px solid #1b4332; padding-bottom:10px; margin-bottom:14px; gap:12px;">
      <div style="flex:0 0 auto;">
        <img src="${escapeHtml(logoDistrict)}" alt="Logo District"
          style="width:48px; height:48px; border-radius:50%; object-fit:cover; border:1px solid #1b4332;"
          onerror="this.style.display='none'">
      </div>
      <div style="flex:1; text-align:center;">
        <h2 style="margin:0; font-size:1.15rem; color:#1b4332;">${escapeHtml(titleText)}</h2>
        ${subtitleText ? `<p style="margin:4px 0 0; font-size:0.85rem; color:#334155;">${escapeHtml(subtitleText)}</p>` : ""}
      </div>
      <div style="flex:0 0 auto;">
        <img src="${escapeHtml(logoGroupe)}" alt="Logo Groupe OBION"
          style="width:48px; height:48px; border-radius:50%; object-fit:cover; border:1px solid #1b4332;"
          onerror="this.style.display='none'">
      </div>
    </div>
  `;
}

function getPrintHeaderWithSideLogos(titleText, subtitleText = "") {
  return getHeaderWithSideLogos(titleText, subtitleText);
}

function getPrintCachetHtml(label = "VALIDATION OFFICIELLE") {
  if (!db.settings || !db.settings.cachet_actif) return "";
  const s = db.settings;
  const cgNom = s.cg_nom || "Chef de Groupe Obion";
  const cgTel = s.cg_tel ? `Tél. : ${s.cg_tel}` : "";
  const paroisse = s.paroisse || "Paroisse St Bernard d'Adiopodoumé";
  const dateStr = new Date().toLocaleDateString("fr-FR");

  return `
    <div style="margin-top:22px; display:flex; justify-content:flex-end; page-break-inside:avoid;">
      <div style="
        border:2px solid #1b4332;
        color:#1b4332;
        background:#ffffff;
        padding:10px 16px;
        border-radius:8px;
        font-size:0.8rem;
        line-height:1.4;
        text-align:center;
        min-width:235px;
        print-color-adjust:exact;
        -webkit-print-color-adjust:exact;
      ">
        <div style="font-weight:800; text-transform:uppercase; letter-spacing:0.03em;">
          ${escapeHtml(label)}
        </div>
        <div style="font-size:0.74rem; font-weight:700; color:#334155; margin-top:2px;">
          ${escapeHtml(paroisse)}
        </div>
        <div style="border-top:1px solid #cbd5e1; margin:6px 0;"></div>
        <div style="font-weight:800; color:#0f172a;">
          ${escapeHtml(cgNom)}
        </div>
        <div style="font-size:0.74rem; font-weight:700; color:#1b4332;">
          Chef de Groupe (CG)
        </div>
        ${cgTel ? `<div style="font-size:0.72rem; color:#475569; margin-top:2px;">${escapeHtml(cgTel)}</div>` : ""}
        <div style="font-size:0.68rem; color:#64748b; margin-top:4px;">
          Fait le ${escapeHtml(dateStr)}
        </div>
      </div>
    </div>
  `;
}

function triggerPrintHtml(html) {
  const pz = document.getElementById("printZone");
  pz.innerHTML = `<div style="font-family:sans-serif; padding:12px;">${html}</div>`;
  window.print();
}

/* ============================================================================
   AUTHENTIFICATION & ACCÈS INDIVIDUEL CU / CUA / CU ASS. / AUMÔNIER
   ============================================================================ */
function ensureAumonierLoginOption() {
  const sel = document.getElementById("loginRole");
  if (!sel) return;
  if (!Array.from(sel.options).some((o) => o.value === "aumonier")) {
    const opt = document.createElement("option");
    opt.value = "aumonier";
    opt.textContent = "Aumônier (Garant pastoral)";
    sel.appendChild(opt);
  }
}

function toggleLoginBranch() {
  ensureAumonierLoginOption();
  const role = document.getElementById("loginRole").value;
  document.getElementById("loginBranchGroup").style.display = role === "cu" ? "block" : "none";
}

function handleLogin(e) {
  e.preventDefault();
  if (!cloudReady) {
    alert("Connexion en cours. Attends quelques secondes puis réessaie.");
    return;
  }
  const role = document.getElementById("loginRole").value;
  const branche = role === "cu" ? document.getElementById("loginBranch").value : null;
  const pin = document.getElementById("loginPin").value.trim();

  if (role === "cu") {
    const cuChefs = db.chefs.filter((c) => c.branche === branche);
    const individualMatch = cuChefs.find((c) => c.pin && String(c.pin).trim() === pin);
    const hasAnyIndividualPin = cuChefs.some((c) => c.pin && String(c.pin).trim().length > 0);
    const fallbackPin = (db.settings.pins && db.settings.pins.cu) || "3333";

    if (individualMatch) {
      currentUser = {
        role: "cu",
        branche,
        chefId: individualMatch.id,
        chefNom: individualMatch.nom,
        chefFonction: individualMatch.fonction || "Chef d'Unité",
        loginAt: Date.now()
      };
    } else if (!hasAnyIndividualPin && pin === fallbackPin) {
      currentUser = {
        role: "cu",
        branche,
        chefId: null,
        chefNom: `CU ${branche}`,
        chefFonction: "Chef d'Unité",
        loginAt: Date.now()
      };
    } else {
      alert("PIN individuel ou branche incorrect pour ce Chef d'Unité.");
      return;
    }
  } else {
    const defaults = { cg: "1111", financier: "2222", aumonier: "4444" };
    const expectedPin = (db.settings.pins && db.settings.pins[role]) || defaults[role];
    if (pin !== expectedPin) {
      alert("Code PIN incorrect pour ce rôle.");
      return;
    }
    currentUser = { role, branche: null, loginAt: Date.now() };
  }

  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
  } catch (err) {}
  showAppShell();
}

function handleLogout() {
  currentUser = null;
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (err) {}
  document.getElementById("appShell").style.display = "none";
  document.getElementById("loginScreen").style.display = "flex";
  document.getElementById("loginPin").value = "";
}

function isCG() { return currentUser && currentUser.role === "cg"; }
function isFinancier() { return currentUser && currentUser.role === "financier"; }
function isCU() { return currentUser && currentUser.role === "cu"; }
function isAumonier() { return currentUser && currentUser.role === "aumonier"; }
function canManageFinances() { return isCG() || isFinancier(); }
function canManageStructure() { return isCG(); }

function canCreateProgrammeItem() {
  return isCG() || isAumonier();
}

function canEditProgrammeItem(item) {
  if (isCG()) return true;
  if (isAumonier()) return item && item.categorie === "spirituelle";
  return false;
}

function getScopedScouts() {
  if (isAumonier()) return [];
  if (isCU() && currentUser.branche) {
    return db.scouts.filter((s) => s.branche === currentUser.branche);
  }
  return db.scouts;
}

function getScopedChefs() {
  if (isAumonier()) return [];
  if (isCU() && currentUser.branche) {
    return db.chefs.filter((c) => c.branche === currentUser.branche);
  }
  return db.chefs;
}

function getScopedCamps() {
  if (isCU() && currentUser.branche) {
    return db.camps.filter((c) => {
      const cfg = normalizeParticipantConfig(c);
      if (cfg.mode === "all_group" || cfg.mode === "all_scouts" || cfg.mode === "scouts_and_chefs") return true;
      if (cfg.mode === "branches") return cfg.branches.includes(currentUser.branche);
      return c.type === "branche" && c.branche === currentUser.branche;
    });
  }
  return db.camps;
}

function getScopedProgramme() {
  if (isAumonier()) {
    return db.activites;
  }
  if (isCU() && currentUser.branche) {
    return db.activites.filter((a) => {
      const cfg = normalizeParticipantConfig(a);
      if (cfg.mode === "all_group" || cfg.mode === "all_scouts" || cfg.mode === "scouts_and_chefs" || cfg.mode === "chefs_only") return true;
      if (cfg.mode === "branches") return cfg.branches.includes(currentUser.branche);
      return (
        a.cible === "cu_only" ||
        a.cible === "tous_chefs" ||
        (a.branche && a.branche === currentUser.branche)
      );
    });
  }
  return db.activites;
}

function showAppShell() {
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("appShell").style.display = "block";

  const roleLabels = {
    cg: "Chef de Groupe",
    financier: "Financier / Trésorier",
    cu: currentUser.chefNom || "Chef d'Unité",
    aumonier: db.settings.aumonier_nom || "Aumônier du Groupe"
  };

  document.getElementById("activeUserLabel").textContent =
    currentUser.role === "cg" ? (db.settings.cg_nom || "Chef de Groupe") : roleLabels[currentUser.role];

  document.getElementById("activeRoleBadge").textContent =
    currentUser.role === "cu"
      ? (currentUser.chefFonction || "Chef d'Unité (CU)")
      : (isAumonier() ? "Aumônier (Pastoral)" : roleLabels[currentUser.role]);

  const scopeBadge = document.getElementById("activeScopeBadge");
  if (isCU()) {
    scopeBadge.textContent = `Branche : ${currentUser.branche}`;
    scopeBadge.className = "badge badge-amber";
  } else if (isAumonier()) {
    scopeBadge.textContent = `Pastoral · ${db.settings.paroisse || "Paroisse"}`;
    scopeBadge.className = "badge badge-purple";
  } else {
    scopeBadge.textContent = "Périmètre : Groupe OBION";
    scopeBadge.className = "badge badge-blue";
  }

  applyRoleVisibility();
  initDefaultControls();
  renderAllViews();
}

function _obionOriginalApplyRoleVisibility() {
  const cuMode = isCU();
  const aumMode = isAumonier();
  const restrictedTabsForAumonier = ["effectifs", "presences", "finances", "materiel", "annonces", "parametres"];

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    const t = btn.dataset.tab;
    if (aumMode) {
      btn.style.display = restrictedTabsForAumonier.includes(t) ? "none" : "inline-flex";
    } else if (t === "finances") {
      btn.style.display = cuMode ? "none" : "inline-flex";
    } else if (t === "parametres") {
      btn.style.display = isCG() ? "inline-flex" : "none";
    } else {
      btn.style.display = "inline-flex";
    }
  });

  const btnAddChef = document.getElementById("btnAddChef");
  if (btnAddChef) btnAddChef.style.display = canManageStructure() ? "inline-flex" : "none";

  const btnAddAct = document.getElementById("btnAddActivite");
  if (btnAddAct) {
    btnAddAct.style.display = canCreateProgrammeItem() ? "inline-flex" : "none";
    btnAddAct.textContent = aumMode ? "+ Activité spirituelle" : "+ Ajouter une activité";
  }

  const btnAddCamp = document.getElementById("btnAddCamp");
  if (btnAddCamp) btnAddCamp.style.display = canManageStructure() ? "inline-flex" : "none";

  const btnQuickReceipt = document.getElementById("btnQuickReceiptDash");
  if (btnQuickReceipt) btnQuickReceipt.style.display = canManageFinances() ? "inline-flex" : "none";

  if (cuMode && (currentActiveTab === "finances" || currentActiveTab === "parametres")) {
    currentActiveTab = "dashboard";
  }
  if (aumMode && restrictedTabsForAumonier.includes(currentActiveTab)) {
    currentActiveTab = "programme";
  }
}

function initDefaultControls() {
  const today = new Date().toISOString().slice(0, 10);
  const month = new Date().toISOString().slice(0, 7);

  const dateInput = document.getElementById("appelDateInput");
  if (dateInput && !dateInput.value) dateInput.value = today;

  const monthPicker = document.getElementById("financeMonthPicker");
  if (monthPicker && !monthPicker.value) monthPicker.value = month;

  const appelBranche = document.getElementById("appelBrancheSelect");
  const filterBranche = document.getElementById("filterScoutBranche");
  const pedagoBranche = document.getElementById("pedagoBrancheSelect");

  if (isCU() && currentUser.branche) {
    if (appelBranche) { appelBranche.value = currentUser.branche; appelBranche.disabled = true; }
    if (filterBranche) { filterBranche.value = currentUser.branche; filterBranche.disabled = true; }
    if (pedagoBranche) { pedagoBranche.value = currentUser.branche; pedagoBranche.disabled = true; }
  } else {
    if (appelBranche) appelBranche.disabled = false;
    if (filterBranche) filterBranche.disabled = false;
    if (pedagoBranche) pedagoBranche.disabled = false;
  }

  if (!isAumonier()) {
    applyAnnonceTemplate();
  }
}

function _obionOriginalSwitchTab(tabName) {
  const restrictedTabsForAumonier = ["effectifs", "presences", "finances", "materiel", "annonces", "parametres"];
  if (isCU() && (tabName === "finances" || tabName === "parametres")) {
    tabName = "dashboard";
  }
  if (isAumonier() && restrictedTabsForAumonier.includes(tabName)) {
    tabName = "programme";
  }
  currentActiveTab = tabName;
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });
  renderAllViews();
}

function _obionOriginalRenderAllViews() {
  if (!currentUser) return;
  injectSmartUiStyles();
  applyRoleVisibility();
  renderDashboard();
  renderProgrammeAnnuel();
  renderCamps();
  renderPedagogie();

  if (!isAumonier()) {
    renderTenueMatriculeSummary();
    renderEffectifs();
    renderQuickAppel();
    renderPresencesHistory();
    renderMateriel();
    renderAnnonceRecipients();
    renderCommunicationHub();
  }
  if (canManageFinances()) {
    renderFinances();
  }
  if (isCG()) {
    renderSettingsInputs();
  }
}

function computeGenderStats(list) {
  const total = list.length;
  const garcons = list.filter((x) => x.sexe === "Garçon").length;
  const filles = list.filter((x) => x.sexe === "Fille").length;
  const pctG = total ? Math.round((garcons / total) * 100) : 0;
  const pctF = total ? Math.round((filles / total) * 100) : 0;
  return { total, garcons, filles, pctG, pctF };
}

/* 1. TABLEAU DE BORD, ALERTES & RÉCAPITULATIF TENUE / MATRICULE */
function renderDashboard() {
  if (isAumonier()) {
    const allItems = getProgrammeAnnuelItems("all", "all");
    const spiCount = allItems.filter((x) => x.categorie === "spirituelle").length;
    const pendingAvis = allItems.filter((x) => x.categorie !== "spirituelle" && (!x.avisStatut || x.avisReexamenRequis)).length;
    const unreadNotifs = (db.aumonierNotifications || []).filter((n) => !n.lu).length;

    document.getElementById("dashKpiGrid").innerHTML = `
      <div class="kpi-box">
        <div class="kpi-label">Activités au programme</div>
        <div class="kpi-value">${allItems.length}</div>
        <div class="kpi-sub">Dont ${spiCount} activité(s) spirituelle(s)</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">Avis pastoraux à rendre / réexaminer</div>
        <div class="kpi-value" style="color:var(--warning);">${pendingAvis}</div>
        <div class="kpi-sub">Camps, sorties et activités du groupe</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">Notifications non lues</div>
        <div class="kpi-value" style="color:var(--accent);">${unreadNotifs}</div>
        <div class="kpi-sub">Créations, reports et modifications</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">Paroisse de rattachement</div>
        <div class="kpi-value" style="font-size:1rem;">${escapeHtml(db.settings.paroisse || "Paroisse")}</div>
        <div class="kpi-sub">Espace pastoral Aumônier</div>
      </div>
    `;

    const catCounts = ACTIVITY_CATEGORIES.map((c) => {
      const cnt = allItems.filter((x) => x.categorie === c.id).length;
      const avisOk = allItems.filter((x) => x.categorie === c.id && (x.avisStatut === "favorable" || x.avisStatut === "favorable_obs")).length;
      return `
        <tr>
          <td><strong>${escapeHtml(c.label)}</strong></td>
          <td>${cnt}</td>
          <td>${avisOk}</td>
          <td>-</td>
          <td>-</td>
        </tr>
      `;
    }).join("");
    document.getElementById("dashGenderTableBody").innerHTML = catCounts;

    document.getElementById("dashAlertsContainer").innerHTML = `
      <div class="alert-item info">
        <span>🕊️ <strong>${pendingAvis}</strong> activité(s) en attente d'avis pastoral ou modifiée(s) depuis votre dernier avis.</span>
        <button type="button" class="btn btn-sm btn-success" onclick="switchTab('programme')">Ouvrir le Programme annuel</button>
      </div>
    `;
    return;
  }

  const scouts = getScopedScouts();
  const chefs = getScopedChefs();
  const sStats = computeGenderStats(scouts);
  const cStats = computeGenderStats(chefs);
  const solde = db.finances.reduce((acc, f) => acc + (f.type === "entree" ? Number(f.montant || 0) : -Number(f.montant || 0)), 0);

  document.getElementById("dashKpiGrid").innerHTML = `
    <div class="kpi-box">
      <div class="kpi-label">Total Jeunes (${isCU() ? currentUser.branche : "Groupe"})</div>
      <div class="kpi-value">${sStats.total}</div>
      <div class="kpi-sub">Garçons : ${sStats.garcons} (${sStats.pctG}%) · Filles : ${sStats.filles} (${sStats.pctF}%)</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Maîtrise / Chefs</div>
      <div class="kpi-value">${cStats.total}</div>
      <div class="kpi-sub">Garçons : ${cStats.garcons} (${cStats.pctG}%) · Filles : ${cStats.filles} (${cStats.pctF}%)</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">Programme visible</div>
      <div class="kpi-value">${getScopedProgramme().length}</div>
      <div class="kpi-sub">Camps visibles : ${getScopedCamps().length}</div>
    </div>
    ${canManageFinances() ? `
    <div class="kpi-box">
      <div class="kpi-label">Solde Trésorerie</div>
      <div class="kpi-value">${formatMoney(solde)}</div>
      <div class="kpi-sub">Dons : ${db.dons.length}</div>
    </div>` : `
    <div class="kpi-box">
      <div class="kpi-label">Sans tenue scoute</div>
      <div class="kpi-value">${scouts.filter((s) => !s.tenue_complete).length}</div>
      <div class="kpi-sub">À signaler aux parents</div>
    </div>`}
  `;

  const branchesToShow = isCU() && currentUser.branche ? [currentUser.branche] : BRANCHES;
  document.getElementById("dashGenderTableBody").innerHTML = branchesToShow.map((br) => {
    const st = computeGenderStats(scouts.filter((s) => s.branche === br));
    const bChefs = chefs.filter((c) => c.branche === br).length;
    return `
      <tr>
        <td><strong>${escapeHtml(br)}</strong></td>
        <td>${st.total}</td>
        <td>${st.garcons} (${st.pctG}%)</td>
        <td>${st.filles} (${st.pctF}%)</td>
        <td>${bChefs}</td>
      </tr>
    `;
  }).join("");

  const alerts = [];
  const noPhone = scouts.filter((s) => !s.parent_tel || !s.parent_tel.trim());
  const noTenue = scouts.filter((s) => !s.tenue_complete);
  const noMatricule = scouts.filter((s) => !s.matricule || !s.matricule.trim());
  const unreadNotifs = (db.aumonierNotifications || []).filter((n) => !n.lu).length;

  if (noPhone.length) alerts.push(`<div class="alert-item"><span>📱 <strong>${noPhone.length}</strong> jeune(s) sans numéro parent.</span><button type="button" class="btn btn-sm btn-secondary" onclick="switchTab('effectifs')">Compléter</button></div>`);
  if (noTenue.length) alerts.push(`<div class="alert-item info"><span>⚜️ <strong>${noTenue.length}</strong> jeune(s) sans tenue scoute.</span></div>`);
  if (noMatricule.length) alerts.push(`<div class="alert-item danger"><span>🆔 <strong>${noMatricule.length}</strong> jeune(s) sans matricule enregistré.</span></div>`);
  if (isCG() && unreadNotifs) alerts.push(`<div class="alert-item info"><span>🕊️ <strong>${unreadNotifs}</strong> notification(s) / échange(s) pastoral(aux) avec l'Aumônier.</span><button type="button" class="btn btn-sm btn-secondary" onclick="switchTab('programme')">Consulter</button></div>`);

  document.getElementById("dashAlertsContainer").innerHTML = alerts.length
    ? alerts.join("")
    : `<p style="color:var(--muted); font-size:0.88rem;">Aucune alerte bloquante.</p>`;
}

function renderTenueMatriculeSummary() {
  const tbody = document.getElementById("tenueMatriculeTableBody");
  if (!tbody) return;

  const list = getScopedScouts().filter((s) => !s.tenue_complete || !s.matricule || !s.matricule.trim());
  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Tous les jeunes visibles ont une tenue complète et un matricule.</td></tr>`;
    enhanceCollapsibleTable("tenueMatriculeTableBody", "Suivi Tenue & Matricule", "0 alerte");
    return;
  }

  tbody.innerHTML = list.map((s) => {
    const missingTenue = !s.tenue_complete;
    const missingMat = !s.matricule || !s.matricule.trim();
    let situationBadge = "";
    let presetMsg = "";

    if (missingTenue && missingMat) {
      situationBadge = `<span class="badge badge-red">Sans tenue & Sans matricule</span>`;
      presetMsg = `Bonjour chers parents (Groupe OBION), nous vous informons que ${s.prenom} ${s.nom} (${s.branche}) n'a pas encore de tenue scoute complète et que son matricule est en attente de régularisation. Merci de nous contacter.`;
    } else if (missingTenue) {
      situationBadge = `<span class="badge badge-amber">Sans tenue</span>`;
      presetMsg = `Bonjour chers parents (Groupe OBION), nous vous signalons que ${s.prenom} ${s.nom} (${s.branche}) n'a pas encore de tenue scoute complète. Merci de prévoir de la régulariser pour les activités.`;
    } else {
      situationBadge = `<span class="badge badge-blue">Sans matricule</span>`;
      presetMsg = `Bonjour chers parents (Groupe OBION), le matricule de ${s.prenom} ${s.nom} (${s.branche}) n'est pas encore enregistré. Merci de vous rapprocher de la trésorerie / maîtrise pour le suivi.`;
    }

    const waPhone = normalizeWaPhone(s.parent_tel);
    const waHref = waPhone ? `https://wa.me/${waPhone}?text=${encodeURIComponent(presetMsg)}` : "";

    return `
      <tr>
        <td><strong>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</strong></td>
        <td>${escapeHtml(s.branche)}</td>
        <td>${situationBadge}</td>
        <td>${escapeHtml(s.parent_nom || "Parent")} — ${escapeHtml(s.parent_tel || "Non renseigné")}</td>
        <td>
          <div style="font-size:0.78rem; color:#334155; margin-bottom:6px;">${escapeHtml(presetMsg)}</div>
          ${waHref
            ? `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-success">Envoyer sur WhatsApp</a>`
            : `<span class="badge badge-gray">Numéro absent</span>`}
        </td>
      </tr>
    `;
  }).join("");

  enhanceCollapsibleTable("tenueMatriculeTableBody", "Suivi Tenue & Matricule", `${list.length} jeune(s)`);
}

/* 2. EFFECTIFS, FILTRES/TRI & AJOUT DE CHEFS / ACCÈS CU / CUA / CU ASS. */
function toggleScoutsSort() {
  tableSortStates.scouts.dir = tableSortStates.scouts.dir === "asc" ? "desc" : "asc";
  renderEffectifs();
}

function renderEffectifs() {
  if (isAumonier()) return;
  const filterBr = document.getElementById("filterScoutBranche").value;
  const query = (document.getElementById("searchScoutInput").value || "").trim().toLowerCase();

  let list = [...getScopedScouts()];
  if (filterBr && filterBr !== "Toutes") list = list.filter((s) => s.branche === filterBr);

  let statusFilter = document.getElementById("scoutStatusFilter")?.value || "all";
  if (statusFilter === "tenue_ok") list = list.filter((s) => s.tenue_complete);
  if (statusFilter === "tenue_no") list = list.filter((s) => !s.tenue_complete);
  if (statusFilter === "ann_ok") list = list.filter((s) => s.cotisation_annuelle === "paye");
  if (statusFilter === "ann_no") list = list.filter((s) => s.cotisation_annuelle !== "paye");

  if (query) {
    list = list.filter((s) => `${s.nom} ${s.prenom} ${s.matricule || ""} ${s.parent_nom || ""}`.toLowerCase().includes(query));
  }

  list.sort((a, b) => {
    const cmp = `${a.nom} ${a.prenom}`.localeCompare(`${b.nom} ${b.prenom}`, "fr", { sensitivity: "base" });
    return tableSortStates.scouts.dir === "asc" ? cmp : -cmp;
  });

  const st = computeGenderStats(list);
  document.getElementById("scoutStatsBar").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Effectif filtré</div><div class="kpi-value">${st.total}</div></div>
    <div class="kpi-box"><div class="kpi-label">Garçons</div><div class="kpi-value">${st.garcons} <small>(${st.pctG}%)</small></div></div>
    <div class="kpi-box"><div class="kpi-label">Filles</div><div class="kpi-value">${st.filles} <small>(${st.pctF}%)</small></div></div>
    <div class="kpi-box"><div class="kpi-label">Avec matricule</div><div class="kpi-value">${list.filter((x) => x.matricule).length}</div></div>
  `;

  const scoutsTbody = document.getElementById("scoutsTableBody");
  let scoutTools = document.getElementById("scoutsExtraToolbar");
  if (!scoutTools && scoutsTbody && scoutsTbody.closest("table")) {
    scoutTools = document.createElement("div");
    scoutTools.id = "scoutsExtraToolbar";
    scoutTools.className = "obion-toolbar";
    scoutTools.innerHTML = `
      <select id="scoutStatusFilter" onchange="renderEffectifs()" style="width:auto;">
        <option value="all">Tous statuts (Tenue / Annuelle)</option>
        <option value="tenue_ok">Tenue complète</option>
        <option value="tenue_no">Sans tenue</option>
        <option value="ann_ok">Annuelle payée</option>
        <option value="ann_no">Annuelle en attente</option>
      </select>
      <button type="button" class="btn btn-sm btn-secondary" onclick="toggleScoutsSort()">Tri alphabétique (${tableSortStates.scouts.dir === "asc" ? "A → Z" : "Z → A"})</button>
      <span id="scoutsFilterCountBadge" class="badge badge-blue"></span>
    `;
    scoutsTbody.closest("table").parentNode.insertBefore(scoutTools, scoutsTbody.closest("table"));
  }
  const countBadge = document.getElementById("scoutsFilterCountBadge");
  if (countBadge) countBadge.textContent = `${list.length} résultat(s)`;

  scoutsTbody.innerHTML = list.length ? list.map((s) => `
    <tr>
      <td>
        <strong>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</strong><br>
        <small style="color:var(--muted);">${s.allergies ? "🩺 " + escapeHtml(s.allergies) : ""}</small>
      </td>
      <td><span class="badge badge-blue">${escapeHtml(s.branche)}</span></td>
      <td>${escapeHtml(s.sexe || "-")}</td>
      <td>${s.tenue_complete ? `<span class="badge badge-green">Complète</span>` : `<span class="badge badge-amber">À prévoir</span>`}</td>
      <td>
        ${escapeHtml(s.parent_nom || "Parent")}<br>
        <small>${escapeHtml(s.parent_tel || "Non renseigné")}</small>
      </td>
      <td>
        ${s.cotisation_annuelle === "paye" ? `<span class="badge badge-green">Annuelle OK</span>` : `<span class="badge badge-gray">En attente</span>`}<br>
        <small>${escapeHtml(s.matricule || "Sans matricule")}</small>
      </td>
      <td>
        <div class="actions-row">
          <button type="button" class="btn btn-sm btn-secondary" onclick="openScoutModal('${s.id}')">Modifier</button>
          ${canManageStructure() ? `<button type="button" class="btn btn-sm btn-danger" onclick="deleteScout('${s.id}')">Suppr.</button>` : ""}
        </div>
      </td>
    </tr>
  `).join("") : `<tr><td colspan="7" style="text-align:center; color:var(--muted);">Aucun jeune trouvé.</td></tr>`;

  enhanceCollapsibleTable("scoutsTableBody", "Liste des jeunes", `${list.length} jeune(s)`);

  const chefs = getScopedChefs();
  const cSt = computeGenderStats(chefs);
  document.getElementById("chefsStatsBar").innerHTML =
    `Total maîtrise : <strong>${cSt.total}</strong> · Garçons : <strong>${cSt.garcons} (${cSt.pctG}%)</strong> · Filles : <strong>${cSt.filles} (${cSt.pctF}%)</strong>`;

  document.getElementById("chefsTableBody").innerHTML = chefs.length ? chefs.map((c) => `
    <tr>
      <td><strong>${escapeHtml(c.nom)}</strong></td>
      <td>${escapeHtml(c.fonction || "Chef")}</td>
      <td>${escapeHtml(c.branche || "Groupe")}</td>
      <td>${escapeHtml(c.sexe || "-")}</td>
      <td>${escapeHtml(c.tel || "-")}</td>
      <td>${canManageStructure() ? (c.pin ? `<span class="badge badge-blue">${escapeHtml(c.pin)}</span>` : `<span class="badge badge-gray">Défaut</span>`) : `<span class="badge badge-gray">Masqué</span>`}</td>
      <td>
        ${canManageStructure() ? `
          <button type="button" class="btn btn-sm btn-secondary" onclick="openChefModal('${c.id}')">Modifier</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="deleteChef('${c.id}')">Suppr.</button>
        ` : `<span class="badge badge-gray">Lecture</span>`}
      </td>
    </tr>
  `).join("") : `<tr><td colspan="7" style="text-align:center; color:var(--muted);">Aucun chef enregistré.</td></tr>`;

  enhanceCollapsibleTable("chefsTableBody", "Maîtrise / Chefs", `${chefs.length} chef(s)`);
}

function openScoutModal(scoutId = null) {
  if (isAumonier() || isCGAdjoint()) return;
  const existing = scoutId ? db.scouts.find((s) => s.id === scoutId) : null;
  const defaultBr = isCU() && currentUser.branche ? currentUser.branche : (existing ? existing.branche : "Meute");

  openModal(existing ? "Modifier la fiche jeune" : "Ajouter un jeune", `
    <form onsubmit="saveScout(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group"><label>Nom *</label><input type="text" id="sc_nom" value="${escapeHtml(existing ? existing.nom : "")}" required></div>
        <div class="form-group"><label>Prénoms *</label><input type="text" id="sc_prenom" value="${escapeHtml(existing ? existing.prenom : "")}" required></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Branche *</label>
          <select id="sc_branche" ${isCU() && currentUser.branche ? "disabled" : ""}>
            ${BRANCHES.map((b) => `<option value="${b}" ${defaultBr === b ? "selected" : ""}>${b}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Sexe *</label>
          <select id="sc_sexe">
            <option value="Garçon" ${existing && existing.sexe === "Garçon" ? "selected" : ""}>Garçon</option>
            <option value="Fille" ${existing && existing.sexe === "Fille" ? "selected" : ""}>Fille</option>
          </select>
        </div>
        <div class="form-group">
          <label>Tenue scoute</label>
          <select id="sc_tenue">
            <option value="1" ${!existing || existing.tenue_complete ? "selected" : ""}>Tenue complète</option>
            <option value="0" ${existing && !existing.tenue_complete ? "selected" : ""}>Sans tenue / Incomplète</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Nom du parent</label><input type="text" id="sc_parent_nom" value="${escapeHtml(existing ? existing.parent_nom : "")}"></div>
        <div class="form-group"><label>Téléphone parent (WhatsApp)</label><input type="text" id="sc_parent_tel" value="${escapeHtml(existing ? existing.parent_tel : "")}"></div>
        <div class="form-group"><label>Contact d'urgence</label><input type="text" id="sc_urgence_tel" value="${escapeHtml(existing ? existing.urgence_tel : "")}"></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Cotisation annuelle</label>
          <select id="sc_cot_annuelle">
            <option value="en_attente" ${!existing || existing.cotisation_annuelle !== "paye" ? "selected" : ""}>En attente</option>
            <option value="paye" ${existing && existing.cotisation_annuelle === "paye" ? "selected" : ""}>Payée</option>
          </select>
        </div>
        <div class="form-group"><label>Matricule (optionnel)</label><input type="text" id="sc_matricule" value="${escapeHtml(existing ? existing.matricule : "")}"></div>
      </div>
      <div class="form-group"><label>Allergies / Infos médicales en camp</label><input type="text" id="sc_allergies" value="${escapeHtml(existing ? existing.allergies : "")}"></div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>
  `);
}

async function saveScout(e, id) {
  e.preventDefault();
  if (isAumonier() || isCGAdjoint()) return;
  const brancheVal = isCU() && currentUser.branche ? currentUser.branche : document.getElementById("sc_branche").value;
  const matricule = document.getElementById("sc_matricule").value.trim();
  const cotAnn = document.getElementById("sc_cot_annuelle").value;

  const payload = {
    id: id || uid("scout"),
    nom: document.getElementById("sc_nom").value.trim(),
    prenom: document.getElementById("sc_prenom").value.trim(),
    branche: brancheVal,
    sexe: document.getElementById("sc_sexe").value,
    tenue_complete: document.getElementById("sc_tenue").value === "1",
    parent_nom: document.getElementById("sc_parent_nom").value.trim(),
    parent_tel: document.getElementById("sc_parent_tel").value.trim(),
    urgence_tel: document.getElementById("sc_urgence_tel").value.trim(),
    cotisation_annuelle: cotAnn,
    matricule,
    allergies: document.getElementById("sc_allergies").value.trim()
  };

  if (id) {
    db.scouts = db.scouts.map((s) => (s.id === id ? { ...s, ...payload } : s));
  } else {
    db.scouts.push({ ...payload, etape_pedago: "Début", notes_pedago: "" });
  }
  closeModal();
  await persistDb(id ? "Modification jeune" : "Ajout jeune", `${payload.nom} ${payload.prenom}`);
}

async function deleteScout(id) {
  if (!canManageStructure()) return;
  db.scouts = db.scouts.filter((s) => s.id !== id);
  await persistDb("Suppression jeune", id);
}

function openChefModal(chefId = null) {
  if (!canManageStructure()) return;
  const existing = chefId ? db.chefs.find((c) => c.id === chefId) : null;
  const fonctions = [
    "Chef d'Unité",
    "Chef d'Unité Adjoint",
    "Chef d'Unité Assistant",
    "Chef de Groupe",
    "Chef de Groupe Adjoint",
    "Trésorier / Financier",
    "Secrétaire"
  ];
  const currentFn = existing && existing.fonction ? existing.fonction : "Chef d'Unité";

  openModal(existing ? "Modifier un chef / accès CU" : "Ajouter un chef / accès CU", `
    <form onsubmit="saveChef(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group"><label>Nom & Prénoms *</label><input type="text" id="ch_nom" value="${escapeHtml(existing ? existing.nom : "")}" required></div>
        <div class="form-group">
          <label>Fonction</label>
          <select id="ch_fonction">
            ${fonctions.map((fn) => `<option value="${escapeHtml(fn)}" ${currentFn === fn ? "selected" : ""}>${escapeHtml(fn)}</option>`).join("")}
            ${!fonctions.includes(currentFn) ? `<option value="${escapeHtml(currentFn)}" selected>${escapeHtml(currentFn)}</option>` : ""}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Branche</label>
          <select id="ch_branche">
            <option value="Groupe" ${!existing || existing.branche === "Groupe" ? "selected" : ""}>Groupe / Direction</option>
            ${BRANCHES.map((b) => `<option value="${b}" ${existing && existing.branche === b ? "selected" : ""}>${b}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Sexe</label>
          <select id="ch_sexe">
            <option value="Garçon" ${!existing || existing.sexe === "Garçon" ? "selected" : ""}>Garçon</option>
            <option value="Fille" ${existing && existing.sexe === "Fille" ? "selected" : ""}>Fille</option>
          </select>
        </div>
        <div class="form-group"><label>Téléphone</label><input type="text" id="ch_tel" value="${escapeHtml(existing ? existing.tel : "")}"></div>
      </div>
      <div class="form-group"><label>Code PIN individuel (CU / CUA / Assistant)</label><input type="text" id="ch_pin" value="${escapeHtml(existing && existing.pin ? existing.pin : "")}" placeholder="Ex: 4101"></div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>
  `);
}

async function saveChef(e, id) {
  e.preventDefault();
  if (!canManageStructure()) return;
  const prev = id ? db.chefs.find((c) => c.id === id) : null;
  const payload = {
    ...(prev || {}),
    id: id || uid("chef"),
    nom: document.getElementById("ch_nom").value.trim(),
    fonction: document.getElementById("ch_fonction").value.trim(),
    branche: document.getElementById("ch_branche").value,
    sexe: document.getElementById("ch_sexe").value,
    tel: document.getElementById("ch_tel").value.trim(),
    pin: document.getElementById("ch_pin").value.trim()
  };
  if (id) db.chefs = db.chefs.map((c) => (c.id === id ? payload : c));
  else db.chefs.push(payload);
  closeModal();
  await persistDb(id ? "Modification chef" : "Ajout chef", payload.nom);
}

async function deleteChef(id) {
  if (!canManageStructure()) return;
  db.chefs = db.chefs.filter((c) => c.id !== id);
  await persistDb("Suppression chef", id);
}

/* 3. APPELS, MESSAGES AUTO & IMPRESSION AVEC LOGOS GAUCHE/DROITE + CACHET */
function renderQuickAppel() {
  if (isAumonier()) return;
  const br = document.getElementById("appelBrancheSelect").value;
  const list = db.scouts.filter((s) => br === "Toutes" || s.branche === br);
  const container = document.getElementById("quickAppelList");

  if (!list.length) {
    container.innerHTML = `<p style="color:var(--muted); font-size:0.88rem;">Aucun jeune dans cette branche.</p>`;
    return;
  }

  list.forEach((s) => {
    if (!quickAppelStates[s.id]) quickAppelStates[s.id] = "Présent";
  });

  container.innerHTML = list.map((s) => {
    const st = quickAppelStates[s.id];
    return `
      <div class="appel-row">
        <div>
          <strong>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</strong>
          <span class="badge badge-gray" style="margin-left:6px;">${escapeHtml(s.branche)}</span>
        </div>
        <div class="appel-toggle">
          <button type="button" class="btn btn-sm ${st === "Présent" ? "btn-success" : "btn-secondary"}" onclick="setAppelState('${s.id}', 'Présent')">Présent</button>
          <button type="button" class="btn btn-sm ${st === "Absent" ? "btn-danger" : "btn-secondary"}" onclick="setAppelState('${s.id}', 'Absent')">Absent</button>
          <button type="button" class="btn btn-sm ${st === "Excusé" ? "btn-warning" : "btn-secondary"}" onclick="setAppelState('${s.id}', 'Excusé')">Excusé</button>
        </div>
      </div>
    `;
  }).join("");
}

function setAppelState(scoutId, state) {
  quickAppelStates[scoutId] = state;
  renderQuickAppel();
}

function markAllAppel(state) {
  const br = document.getElementById("appelBrancheSelect").value;
  db.scouts.filter((s) => br === "Toutes" || s.branche === br).forEach((s) => {
    quickAppelStates[s.id] = state;
  });
  renderQuickAppel();
}

function buildAppelMessages({ date, branche, theme, presentScouts, absentScouts }) {
  const summary = [
    `📋 POINT D'APPEL — GROUPE SCOUT OBION`,
    `Date : ${date}`,
    `Branche : ${branche}`,
    `Thème : ${theme}`,
    `Présents (${presentScouts.length}) : ${presentScouts.length ? presentScouts.map((s) => `${s.nom} ${s.prenom}`).join(", ") : "Aucun"}`,
    `Absents (${absentScouts.length}) : ${absentScouts.length ? absentScouts.map((s) => `${s.nom} ${s.prenom}`).join(", ") : "Aucun"}`
  ].join("\n");

  const absentBtns = absentScouts.map((s) => {
    const msgAbsent = `Bonjour chers parents (Groupe OBION), nous vous signalons que ${s.prenom} ${s.nom} (${s.branche}) était absent(e) à l'activité du ${date} (${theme}). Merci de nous tenir informés.`;
    const waPhone = normalizeWaPhone(s.parent_tel);
    const waUrl = waPhone ? `https://wa.me/${waPhone}?text=${encodeURIComponent(msgAbsent)}` : "";
    return waUrl
      ? `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-warning">WhatsApp absent : ${escapeHtml(s.prenom)} ${escapeHtml(s.nom)}</a>`
      : `<span class="badge badge-gray">Absent sans tél : ${escapeHtml(s.prenom)} ${escapeHtml(s.nom)}</span>`;
  }).join("");

  return { summary, absentBtns };
}

async function saveQuickAppel() {
  if (isAumonier() || isCGAdjoint()) return;
  const br = document.getElementById("appelBrancheSelect").value;
  const date = document.getElementById("appelDateInput").value || new Date().toISOString().slice(0, 10);
  const theme = document.getElementById("appelThemeInput").value.trim() || "Réunion d'unité";
  const targets = db.scouts.filter((s) => br === "Toutes" || s.branche === br);

  if (!targets.length) {
    alert("Aucun jeune à enregistrer.");
    return;
  }

  const presentScouts = targets.filter((s) => (quickAppelStates[s.id] || "Présent") === "Présent");
  const absentScouts = targets.filter((s) => quickAppelStates[s.id] === "Absent");
  const excusesScouts = targets.filter((s) => quickAppelStates[s.id] === "Excusé");

  db.presences.unshift({
    id: uid("pres"),
    date,
    branche: br,
    theme,
    activityId: document.getElementById("appelActivitySelect")?.value || "",
    presents: presentScouts.map((s) => s.id),
    absents: absentScouts.map((s) => s.id),
    excuses: excusesScouts.map((s) => s.id)
  });

  const { summary, absentBtns } = buildAppelMessages({ date, branche: br, theme, presentScouts, absentScouts });
  document.getElementById("appelAutoMessageArea").value = summary;
  document.getElementById("absentParentActions").innerHTML = absentBtns;
  document.getElementById("appelAutoMessageBox").style.display = "block";
  document.getElementById("appelThemeInput").value = "";

  await persistDb("Enregistrement appel", `${br} — ${date}`);
}

function copyAppelAutoMessage() {
  const txt = document.getElementById("appelAutoMessageArea").value || "";
  if (!txt.trim()) return;
  navigator.clipboard?.writeText(txt);
  alert("Message d'appel copié !");
}

function printCurrentAppelSheet() {
  const br = document.getElementById("appelBrancheSelect").value;
  const date = document.getElementById("appelDateInput").value || new Date().toISOString().slice(0, 10);
  const theme = document.getElementById("appelThemeInput").value.trim() || "Réunion d'unité";
  const targets = db.scouts.filter((s) => br === "Toutes" || s.branche === br);

  triggerPrintHtml(`
    ${getPrintHeaderWithSideLogos("LISTE DE PRÉSENCE — GROUPE SCOUT OBION", `Branche : ${br} · Date : ${date} · Thème : ${theme}`)}
    <table style="width:100%; border-collapse:collapse;">
      <thead>
        <tr>
          <th style="border:1px solid #333; padding:6px;">N°</th>
          <th style="border:1px solid #333; padding:6px;">Nom & Prénoms</th>
          <th style="border:1px solid #333; padding:6px;">Branche</th>
          <th style="border:1px solid #333; padding:6px;">Statut</th>
        </tr>
      </thead>
      <tbody>
        ${targets.map((s, idx) => `
          <tr>
            <td style="border:1px solid #333; padding:6px;">${idx + 1}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(s.branche)}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(quickAppelStates[s.id] || "Présent")}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${getPrintCachetHtml("LISTE DE PRÉSENCE VALIDÉE")}
  `);
}

function renderPresencesHistory() {
  if (isAumonier()) return;
  const tbody = document.getElementById("presencesHistoryBody");
  const list = isCU() && currentUser.branche
    ? db.presences.filter((p) => p.branche === currentUser.branche || p.branche === "Toutes")
    : db.presences;

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--muted);">Aucun appel enregistré.</td></tr>`;
    enhanceCollapsibleTable("presencesHistoryBody", "Historique des appels", "0 appel");
    return;
  }

  tbody.innerHTML = list.map((p) => `
    <tr>
      <td>${escapeHtml(p.date)}</td>
      <td>${escapeHtml(p.branche)}</td>
      <td>${escapeHtml(p.theme)}</td>
      <td><span class="badge badge-green">${(p.presents || []).length}</span></td>
      <td><span class="badge badge-red">${(p.absents || []).length}</span></td>
      <td>
        <div class="actions-row">
          <button type="button" class="btn btn-sm btn-secondary" onclick="showHistoryAppelMessage('${p.id}')">Messages</button>
          ${canManageStructure() ? `<button type="button" class="btn btn-sm btn-danger" onclick="deletePresence('${p.id}')">Suppr.</button>` : ""}
        </div>
      </td>
    </tr>
  `).join("");

  enhanceCollapsibleTable("presencesHistoryBody", "Historique des appels", `${list.length} appel(s)`);
}

function showHistoryAppelMessage(presId) {
  const p = db.presences.find((x) => x.id === presId);
  if (!p) return;
  const presentScouts = db.scouts.filter((s) => (p.presents || []).includes(s.id));
  const absentScouts = db.scouts.filter((s) => (p.absents || []).includes(s.id));
  const { summary, absentBtns } = buildAppelMessages({
    date: p.date,
    branche: p.branche,
    theme: p.theme,
    presentScouts,
    absentScouts
  });
  document.getElementById("appelAutoMessageArea").value = summary;
  document.getElementById("absentParentActions").innerHTML = absentBtns;
  document.getElementById("appelAutoMessageBox").style.display = "block";
}

async function deletePresence(id) {
  if (!canManageStructure()) return;
  db.presences = db.presences.filter((p) => p.id !== id);
  await persistDb("Suppression appel", id);
}

/* ============================================================================
   4. CALENDRIER INTELLIGENT, 4 CATÉGORIES, CONFLITS, AVIS PASTORAL & AUTORISATIONS
   ============================================================================ */
function getCategoryMeta(catId) {
  return ACTIVITY_CATEGORIES.find((c) => c.id === catId) || ACTIVITY_CATEGORIES[2];
}

function getPastoralOpinionMeta(statutId) {
  return PASTORAL_OPINION_TYPES.find((p) => p.id === statutId) || null;
}

function getOfficialAuthMeta(statutId) {
  return OFFICIAL_AUTH_STATUSES.find((a) => a.id === statutId) || OFFICIAL_AUTH_STATUSES[0];
}

function formatActivityPeriod(item) {
  const start = item.date_debut || item.date || "";
  const end = item.date_fin || start;
  const hStart = item.heure_debut ? ` (${item.heure_debut}${item.heure_fin ? " - " + item.heure_fin : ""})` : "";
  if (!start) return "-";
  if (end && end !== start) {
    return `Du ${start} au ${end}${hStart}`;
  }
  return `${start}${hStart}`;
}

function getActivityChronoStatus(item) {
  if (item.statutPlanification === "annulee") {
    return { code: "cancelled", label: "Annulée", badge: "badge-red" };
  }
  const today = new Date().toISOString().slice(0, 10);
  const start = item.date_debut || item.date || "";
  const end = item.date_fin || start;
  if (!start) return { code: "upcoming", label: "À planifier", badge: "badge-gray" };
  if (end < today) return { code: "past", label: "Passée", badge: "badge-gray" };
  if (start <= today && end >= today) return { code: "ongoing", label: "En cours", badge: "badge-green" };
  return { code: "upcoming", label: "À venir", badge: "badge-blue" };
}

function getProgrammeAnnuelItems(cibleFilter = "all", categoryFilter = "all") {
  const activites = getScopedProgramme()
    .filter((a) => cibleFilter === "all" || a.cible === cibleFilter)
    .map((a) => {
      const norm = normalizeActivityDates(a);
      return {
        ...norm,
        typeItem: "activite",
        store: "activites"
      };
    });

  const camps = getScopedCamps().map((c) => {
    const norm = normalizeCampDates(c);
    return {
      ...norm,
      id: norm.id,
      typeItem: "camp",
      store: "camps",
      categorie: "camp",
      titre: norm.nom,
      tarif: Number(norm.frais || 0),
      campType: norm.type || "groupe"
    };
  });

  const combined = [...activites, ...camps].filter((it) =>
    categoryFilter === "all" || it.categorie === categoryFilter
  );

  combined.sort((a, b) => {
    const da = a.date_debut || "9999-12-31";
    const dbDate = b.date_debut || "9999-12-31";
    if (da !== dbDate) return da.localeCompare(dbDate);
    return (a.heure_debut || "").localeCompare(b.heure_debut || "");
  });
  return combined;
}

/* --- RÉSOLUTION DES PARTICIPANTS D'UNE ACTIVITÉ / CAMP (PARTIE 2) --- */
function getAllBranchesForSelection() {
  const existing = new Set(ALL_BRANCH_LABELS);
  (db.scouts || []).forEach((s) => {
    if (s.branche) existing.add(String(s.branche).trim());
  });
  (db.chefs || []).forEach((c) => {
    if (c.branche && c.branche !== "Groupe") existing.add(String(c.branche).trim());
  });
  return Array.from(existing);
}

function resolveParticipantsForActivity(item) {
  const cfg = normalizeParticipantConfig(item);
  const scouts = Array.isArray(db.scouts) ? db.scouts : [];
  const chefs = Array.isArray(db.chefs) ? db.chefs : [];

  let matchedScouts = [];
  let matchedChefs = [];

  switch (cfg.mode) {
    case "all_group":
      matchedScouts = [...scouts];
      matchedChefs = [...chefs];
      break;
    case "all_scouts":
      matchedScouts = [...scouts];
      break;
    case "chefs_only":
      matchedChefs = [...chefs];
      break;
    case "scouts_and_chefs":
      matchedScouts = [...scouts];
      matchedChefs = [...chefs];
      break;
    case "branches": {
      const brSet = new Set(cfg.branches);
      matchedScouts = scouts.filter((s) => brSet.has(s.branche));
      matchedChefs = chefs.filter((c) => brSet.has(c.branche));
      break;
    }
    case "selected_individuals": {
      const scSet = new Set(cfg.scoutIds);
      const chSet = new Set(cfg.chefIds);
      matchedScouts = scouts.filter((s) => scSet.has(s.id));
      matchedChefs = chefs.filter((c) => chSet.has(c.id));
      break;
    }
    default:
      matchedScouts = [...scouts];
      matchedChefs = [...chefs];
  }

  const uniqueScouts = Array.from(new Map(matchedScouts.map((s) => [s.id, s])).values());
  const uniqueChefs = Array.from(new Map(matchedChefs.map((c) => [c.id, c])).values());

  return {
    config: cfg,
    scouts: uniqueScouts,
    chefs: uniqueChefs,
    totalCount: uniqueScouts.length + uniqueChefs.length
  };
}

function describeParticipantConfig(item) {
  const resolved = resolveParticipantsForActivity(item);
  const cfg = resolved.config;
  if (cfg.mode === "all_group") return `Tous les membres Obion (${resolved.totalCount})`;
  if (cfg.mode === "all_scouts") return `Tous les jeunes (${resolved.scouts.length})`;
  if (cfg.mode === "chefs_only") return `Chefs uniquement (${resolved.chefs.length})`;
  if (cfg.mode === "scouts_and_chefs") return `Jeunes & Chefs (${resolved.scouts.length}J / ${resolved.chefs.length}C)`;
  if (cfg.mode === "branches") {
    const brLabel = cfg.branches.length ? cfg.branches.join(", ") : item.branche || "Branches";
    return `Branches : ${brLabel} (${resolved.totalCount})`;
  }
  if (cfg.mode === "selected_individuals") {
    return `Sélection individuelle (${resolved.scouts.length}J / ${resolved.chefs.length}C)`;
  }
  return `Participants (${resolved.totalCount})`;
}

/* --- DÉTECTION DES CONFLITS DE PROGRAMMATION & DATES ALTERNATIVES --- */
function getItemConcernedBranches(item) {
  const cfg = normalizeParticipantConfig(item);
  if (cfg.mode === "branches" && cfg.branches.length) return cfg.branches;
  if (cfg.mode === "chefs_only") return [];
  if (item.branche && ALL_BRANCH_LABELS.includes(item.branche)) {
    return [item.branche];
  }
  return [...BRANCHES];
}

function getItemParticipantIds(item) {
  const resolved = resolveParticipantsForActivity(item);
  return resolved.scouts.map((s) => s.id);
}

function addDaysToIso(isoDate, days) {
  const parts = isoDate.split("-").map(Number);
  const d = new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1));
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function suggestAlternativeDates(candidate, allExisting) {
  const start = candidate.date_debut;
  const end = candidate.date_fin || start;
  const partsS = start.split("-").map(Number);
  const partsE = end.split("-").map(Number);
  const durationDays = Math.max(0, Math.round((Date.UTC(partsE[0], partsE[1] - 1, partsE[2]) - Date.UTC(partsS[0], partsS[1] - 1, partsS[2])) / 86400000));

  const suggestions = [];
  for (let offset = 1; offset <= 35 && suggestions.length < 3; offset++) {
    const altStart = addDaysToIso(start, offset);
    const altEnd = addDaysToIso(altStart, durationDays);
    const probe = { ...candidate, date_debut: altStart, date_fin: altEnd };
    const conflicts = detectScheduleConflicts(probe, allExisting);
    if (!conflicts.length) {
      suggestions.push({ date_debut: altStart, date_fin: altEnd });
    }
  }
  return suggestions;
}

function detectScheduleConflicts(candidate, existingItems = null) {
  if (candidate.statutPlanification === "annulee") return [];
  const items = existingItems || getProgrammeAnnuelItems("all", "all");
  const cStart = candidate.date_debut;
  const cEnd = candidate.date_fin || cStart;
  if (!cStart) return [];

  const candBranches = getItemConcernedBranches(candidate);
  const candScouts = new Set(getItemParticipantIds(candidate));
  const conflicts = [];

  items.forEach((other) => {
    if (other.id === candidate.id || other.statutPlanification === "annulee") return;
    const oStart = other.date_debut || other.date;
    const oEnd = other.date_fin || oStart;
    if (!oStart) return;

    const overlaps = cStart <= oEnd && cEnd >= oStart;
    if (!overlaps) return;

    const otherBranches = getItemConcernedBranches(other);
    const sharedBranches = candBranches.filter((b) => otherBranches.includes(b));
    const otherScouts = getItemParticipantIds(other);
    const sharedScoutsCount = otherScouts.filter((id) => candScouts.has(id)).length;

    if (sharedBranches.length === 0 && sharedScoutsCount === 0) return;

    const overlapStart = cStart > oStart ? cStart : oStart;
    const overlapEnd = cEnd < oEnd ? cEnd : oEnd;
    conflicts.push({
      other,
      sharedBranches,
      sharedScoutsCount,
      overlapPeriod: overlapStart === overlapEnd ? overlapStart : `Du ${overlapStart} au ${overlapEnd}`
    });
  });

  return conflicts;
}

function renderConflictAlertHtml(conflicts, suggestions) {
  const rows = conflicts.map((c) => `
    <li style="margin-bottom:6px;">
      <strong>${escapeHtml(c.other.titre)}</strong> (${escapeHtml(getCategoryMeta(c.other.categorie).label)})<br>
      <span style="font-size:0.82rem;">
        • Période en conflit : <strong>${escapeHtml(c.overlapPeriod)}</strong><br>
        • Branches concernées : <strong>${escapeHtml(c.sharedBranches.join(", ") || "Groupe entier")}</strong>
        ${c.sharedScoutsCount ? ` (${c.sharedScoutsCount} jeune(s) en commun)` : ""}
      </span>
    </li>
  `).join("");

  const suggHtml = suggestions.length
    ? `<div style="margin-top:8px;">
        <strong>Dates alternatives sans conflit :</strong>
        <div class="actions-row" style="margin-top:4px;">
          ${suggestions.map((s) => {
            const lbl = s.date_debut === s.date_fin ? s.date_debut : `${s.date_debut} → ${s.date_fin}`;
            return `<button type="button" class="btn btn-sm btn-secondary" onclick="applySuggestedDates('${s.date_debut}', '${s.date_fin}')">📅 ${escapeHtml(lbl)}</button>`;
          }).join("")}
        </div>
      </div>`
    : "";

  const derogationHtml = isCG()
    ? `<div style="margin-top:10px; padding-top:8px; border-top:1px dashed #dc2626;">
        <label style="display:flex; align-items:center; gap:6px; font-weight:700; color:#991b1b; cursor:pointer;">
          <input type="checkbox" id="act_conflict_override_chk" onchange="toggleConflictOverrideField()">
          Accorder une dérogation exceptionnelle (Chef de Groupe)
        </label>
        <div id="act_conflict_reason_wrap" style="display:none; margin-top:6px;">
          <input type="text" id="act_conflict_reason" placeholder="Justification obligatoire de la dérogation...">
        </div>
      </div>`
    : `<div style="margin-top:8px; font-size:0.82rem; color:#991b1b;">Seul le Chef de Groupe peut accorder une dérogation exceptionnelle.</div>`;

  return `
    <div style="background:#fef2f2; border:1px solid #dc2626; color:#7f1d1d; padding:12px; border-radius:8px; margin:10px 0;">
      <div style="font-weight:800; margin-bottom:6px;">⚠️ Conflit de programmation détecté (enregistrement bloqué par défaut)</div>
      <ul style="margin:0 0 6px 18px; padding:0;">${rows}</ul>
      ${suggHtml}
      ${derogationHtml}
    </div>
  `;
}

function applySuggestedDates(start, end) {
  const sEl = document.getElementById("act_date_debut") || document.getElementById("cp_date_debut");
  const eEl = document.getElementById("act_date_fin") || document.getElementById("cp_date_fin");
  const modeEl = document.getElementById("act_duration_mode");
  if (modeEl) modeEl.value = end > start ? "multi" : "single";
  if (sEl) sEl.value = start;
  if (eEl) eEl.value = end;
  const box = document.getElementById("scheduleConflictAlertBox");
  if (box) box.innerHTML = `<div style="background:#f0fdf4; border:1px solid #16a34a; color:#166534; padding:8px; border-radius:6px; margin:8px 0;">✅ Dates alternatives appliquées (${escapeHtml(start)}). Clique sur Enregistrer pour valider.</div>`;
}

function toggleConflictOverrideField() {
  const chk = document.getElementById("act_conflict_override_chk");
  const wrap = document.getElementById("act_conflict_reason_wrap");
  if (wrap) wrap.style.display = chk && chk.checked ? "block" : "none";
}

/* --- NOTIFICATIONS AUMÔNIER & ÉCHANGES --- */
function pushAumonierNotification({ activityId, activityTitle, category, eventType, summary, details = "" }) {
  if (!Array.isArray(db.aumonierNotifications)) db.aumonierNotifications = [];
  const auteur = currentUser
    ? `${currentUser.role.toUpperCase()}${currentUser.branche ? " (" + currentUser.branche + ")" : ""}`
    : "Système";

  db.aumonierNotifications.unshift({
    id: uid("notif"),
    date: new Date().toLocaleString("fr-FR"),
    auteur,
    activityId,
    activityTitle,
    category,
    eventType,
    summary,
    details,
    lu: false
  });
  db.aumonierNotifications = db.aumonierNotifications.slice(0, 200);
}

function checkAndNotifyAumonierOnChange(prevItem, nextItem, isCreation) {
  const catLabel = getCategoryMeta(nextItem.categorie).label;
  const shouldNotifyCreation =
    nextItem.categorie === "camp" ||
    nextItem.categorie === "sortie" ||
    !nextItem.branche ||
    nextItem.cible === "tous_chefs" ||
    nextItem.categorie === "spirituelle";

  if (isCreation) {
    if (shouldNotifyCreation) {
      pushAumonierNotification({
        activityId: nextItem.id,
        activityTitle: nextItem.titre,
        category: catLabel,
        eventType: "Création",
        summary: `Nouvelle activité (${catLabel}) : ${nextItem.titre}`,
        details: `Période : ${formatActivityPeriod(nextItem)} · Lieu : ${nextItem.lieu || "Non précisé"} · Participants : ${describeParticipantConfig(nextItem)}`
      });
    }
    return;
  }

  if (!prevItem) return;
  const changes = [];
  if ((prevItem.date_debut || prevItem.date) !== nextItem.date_debut || (prevItem.date_fin || prevItem.date) !== nextItem.date_fin) {
    changes.push(`Dates modifiées (${formatActivityPeriod(prevItem)} → ${formatActivityPeriod(nextItem)})`);
  }
  if ((prevItem.lieu || "") !== (nextItem.lieu || "")) {
    changes.push(`Lieu modifié (${prevItem.lieu || "-"} → ${nextItem.lieu || "-"})`);
  }
  if ((prevItem.branche || "Groupe") !== (nextItem.branche || "Groupe")) {
    changes.push(`Branches modifiées (${prevItem.branche || "Groupe"} → ${nextItem.branche || "Groupe"})`);
  }
  if (prevItem.statutPlanification !== "annulee" && nextItem.statutPlanification === "annulee") {
    changes.push("Activité annulée");
  }

  if (changes.length > 0) {
    if (nextItem.avisStatut) {
      nextItem.avisReexamenRequis = true;
    }
    pushAumonierNotification({
      activityId: nextItem.id,
      activityTitle: nextItem.titre,
      category: catLabel,
      eventType: nextItem.statutPlanification === "annulee" ? "Annulation" : "Modification / Report",
      summary: `Mise à jour sur « ${nextItem.titre} »`,
      details: changes.join(" | ") + (nextItem.avisStatut ? " — Réexamen de l'avis pastoral requis." : "")
    });
  }
}

async function markAllAumonierNotificationsRead() {
  db.aumonierNotifications = (db.aumonierNotifications || []).map((n) => ({ ...n, lu: true }));
  await persistDb("Lecture notifications Aumônier", "Marquées comme lues");
}

function renderAumonierNotificationCenter() {
  if (!isAumonier() && !isCG()) return "";
  const notifs = db.aumonierNotifications || [];
  const unread = notifs.filter((n) => !n.lu).length;
  const isOpen = Boolean(collapsibleStates["aumonierNotifPanel"]);

  return `
    <div class="obion-collapsible-wrap" style="margin-bottom:14px; border-color:#c4b5fd;">
      <button type="button" class="obion-collapsible-header ${isOpen ? "is-open" : ""}" style="background:#f5f3ff;" onclick="toggleCollapsibleSection('aumonierNotifPanel')">
        <span>🕊️ Journal des notifications & échanges pastoraux (${notifs.length} · <strong style="color:#6d28d9;">${unread} non lue(s)</strong>)</span>
        <span style="font-size:0.78rem; color:#64748b;">${isOpen ? "Replier" : "Afficher"}</span>
      </button>
      <div class="obion-collapsible-body" style="display:${isOpen ? "block" : "none"};">
        <div class="actions-row" style="margin-bottom:8px;">
          ${unread ? `<button type="button" class="btn btn-sm btn-secondary" onclick="markAllAumonierNotificationsRead()">Tout marquer comme lu</button>` : ""}
        </div>
        ${notifs.length ? notifs.slice(0, 25).map((n) => `
          <div style="padding:8px 10px; border:1px solid ${n.lu ? "#e2e8f0" : "#8b5cf6"}; background:${n.lu ? "#fff" : "#faf5ff"}; border-radius:6px; margin-bottom:6px; font-size:0.84rem;">
            <div style="display:flex; justify-content:space-between; gap:8px;">
              <strong>[${escapeHtml(n.eventType)}] ${escapeHtml(n.summary)}</strong>
              <small style="color:#64748b;">${escapeHtml(n.date)} · ${escapeHtml(n.auteur)}</small>
            </div>
            ${n.details ? `<div style="color:#334155; margin-top:3px;">${escapeHtml(n.details)}</div>` : ""}
          </div>
        `).join("") : `<p style="color:var(--muted); font-size:0.85rem;">Aucune notification enregistrée.</p>`}
      </div>
    </div>
  `;
}

/* --- AVIS PASTORAL & SUIVI SÉPARÉ DES AUTORISATIONS OFFICIELLES --- */
function findProgrammeItemAnyStore(itemId) {
  const act = db.activites.find((a) => a.id === itemId);
  if (act) return { store: "activites", raw: normalizeActivityDates(act) };
  const camp = db.camps.find((c) => c.id === itemId);
  if (camp) return { store: "camps", raw: normalizeCampDates(camp) };
  return null;
}

function updateProgrammeItemInStore(store, itemId, updaterFn) {
  if (store === "activites") {
    db.activites = db.activites.map((a) => (a.id === itemId ? updaterFn(normalizeActivityDates(a)) : a));
  } else if (store === "camps") {
    db.camps = db.camps.map((c) => (c.id === itemId ? updaterFn(normalizeCampDates(c)) : c));
  }
}

function openPastoralModal(itemId) {
  if (!isAumonier() && !isCG()) return;
  const found = findProgrammeItemAnyStore(itemId);
  if (!found) return;
  const item = found.raw;
  const title = item.titre || item.nom || "Activité";
  const catMeta = getCategoryMeta(item.categorie);
  const authMeta = getOfficialAuthMeta(item.autorisationStatut);

  const historyHtml = (item.avisPastoraux && item.avisPastoraux.length)
    ? item.avisPastoraux.map((av) => {
        const meta = getPastoralOpinionMeta(av.statut);
        return `
          <div style="border:1px solid #cbd5e1; border-radius:8px; padding:8px 10px; margin-bottom:8px; background:#f8fafc;">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; flex-wrap:wrap;">
              <span class="badge ${meta ? meta.badge : "badge-blue"}">${escapeHtml(meta ? meta.label : av.statut)}</span>
              <small style="color:#475569;">Par <strong>${escapeHtml(av.auteur)}</strong> le ${escapeHtml(av.date)}</small>
            </div>
            <p style="margin:6px 0 0; font-size:0.86rem;">${escapeHtml(av.commentaire || "Aucune observation écrite.")}</p>
            ${av.reponseCG ? `
              <div style="margin-top:6px; padding:6px 8px; background:#ecfdf5; border-left:3px solid #16a34a; font-size:0.83rem;">
                <strong>Réponse du Chef de Groupe (${escapeHtml(av.reponseCGDate || "")}) :</strong> ${escapeHtml(av.reponseCG)}
              </div>
            ` : ""}
          </div>
        `;
      }).join("")
    : `<p style="color:var(--muted); font-size:0.84rem;">Aucun avis pastoral enregistré pour le moment.</p>`;

  const aumonierFormHtml = isAumonier() ? `
    <form onsubmit="savePastoralOpinion(event, '${item.id}')" style="margin-top:10px; padding:10px; border:1px solid #c4b5fd; border-radius:8px; background:#faf5ff;">
      <div style="font-weight:700; color:#5b21b6; margin-bottom:8px;">🕊️ Rédiger / Réexaminer l'avis pastoral</div>
      <div class="form-group">
        <label>Décision / Avis pastoral *</label>
        <select id="past_statut">
          ${PASTORAL_OPINION_TYPES.map((p) => `<option value="${p.id}" ${item.avisStatut === p.id ? "selected" : ""}>${escapeHtml(p.label)}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>Observations & recommandations pastorales</label>
        <textarea id="past_commentaire" placeholder="Préciser vos recommandations, accompagnement spirituel, points de vigilance..."></textarea>
      </div>
      <button type="submit" class="btn btn-success">Enregistrer l'avis pastoral</button>
    </form>
  ` : "";

  const cgControlsHtml = isCG() ? `
    <div style="margin-top:12px; padding:10px; border:1px solid #cbd5e1; border-radius:8px; background:#f8fafc;">
      <div style="font-weight:700; margin-bottom:8px;">📋 Suivi officiel & Réponse du Chef de Groupe</div>
      <form onsubmit="saveOfficialAuthorization(event, '${item.id}')" style="margin-bottom:10px;">
        <div class="form-row">
          <div class="form-group">
            <label>Statut de l'autorisation officielle (distinct de l'avis pastoral)</label>
            <select id="auth_officielle_statut">
              ${OFFICIAL_AUTH_STATUSES.map((st) => `<option value="${st.id}" ${item.autorisationStatut === st.id ? "selected" : ""}>${escapeHtml(st.label)}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Référence / Note d'autorisation</label>
            <input type="text" id="auth_officielle_note" value="${escapeHtml(item.autorisationNote || "")}" placeholder="Ex: Accord Curé / District du...">
          </div>
        </div>
        <button type="submit" class="btn btn-sm btn-secondary">Mettre à jour l'autorisation officielle</button>
      </form>
      ${(item.avisPastoraux && item.avisPastoraux.length) ? `
        <form onsubmit="saveCgReplyToPastoral(event, '${item.id}')">
          <div class="form-group">
            <label>Répondre au dernier avis de l'Aumônier</label>
            <input type="text" id="cg_pastoral_reply" value="${escapeHtml(item.avisPastoraux[0].reponseCG || "")}" placeholder="Votre réponse / suite donnée aux observations...">
          </div>
          <button type="submit" class="btn btn-sm btn-success">Envoyer la réponse à l'Aumônier</button>
        </form>
      ` : ""}
    </div>
  ` : "";

  openModal(`Accompagnement pastoral & Autorisation — ${title}`, `
    <div style="padding:8px 10px; background:#f1f5f9; border-radius:8px; margin-bottom:10px; font-size:0.85rem;">
      <span class="badge ${catMeta.badge}">${escapeHtml(catMeta.label)}</span>
      <span class="badge ${authMeta.badge}" style="margin-left:6px;">Autorisation : ${escapeHtml(authMeta.label)}</span>
      ${item.avisReexamenRequis ? `<span class="badge badge-red" style="margin-left:6px;">Réexamen pastoral requis</span>` : ""}
      <div style="margin-top:6px;">
        <strong>Période :</strong> ${escapeHtml(formatActivityPeriod(item))} ·
        <strong>Lieu :</strong> ${escapeHtml(item.lieu || "Non précisé")} ·
        <strong>Participants :</strong> ${escapeHtml(describeParticipantConfig(item))}
      </div>
      <div style="margin-top:4px; font-size:0.78rem; color:#475569;">
        ℹ️ L'avis pastoral de l'Aumônier et l'autorisation officielle de sortie/camp font l'objet de deux suivis distincts.
      </div>
    </div>
    ${aumonierFormHtml}
    ${cgControlsHtml}
    <div style="margin-top:14px;">
      <strong>Historique des avis pastoraux (${(item.avisPastoraux || []).length})</strong>
      <div style="margin-top:6px;">${historyHtml}</div>
    </div>
    <div class="actions-row" style="margin-top:12px;">
      <button type="button" class="btn btn-secondary" onclick="closeModal()">Fermer</button>
    </div>
  `);
}

async function savePastoralOpinion(e, itemId) {
  e.preventDefault();
  if (!isAumonier()) return;
  const found = findProgrammeItemAnyStore(itemId);
  if (!found) return;

  const statut = document.getElementById("past_statut").value;
  const commentaire = document.getElementById("past_commentaire").value.trim();
  const auteur = db.settings.aumonier_nom || "Aumônier du Groupe";
  const dateStr = new Date().toLocaleString("fr-FR");
  const opinionMeta = getPastoralOpinionMeta(statut);

  const newEntry = {
    id: uid("avis"),
    date: dateStr,
    auteur,
    statut,
    commentaire,
    reponseCG: "",
    reponseCGDate: ""
  };

  updateProgrammeItemInStore(found.store, itemId, (it) => ({
    ...it,
    avisPastoraux: [newEntry, ...(it.avisPastoraux || [])],
    avisStatut: statut,
    avisReexamenRequis: false
  }));

  const title = found.raw.titre || found.raw.nom || itemId;
  pushAumonierNotification({
    activityId: itemId,
    activityTitle: title,
    category: getCategoryMeta(found.raw.categorie).label,
    eventType: "Avis pastoral",
    summary: `${opinionMeta ? opinionMeta.label : statut} sur « ${title} »`,
    details: commentaire || "Avis enregistré sans observation supplémentaire."
  });

  closeModal();
  await persistDb("Avis pastoral Aumônier", `${title} — ${opinionMeta ? opinionMeta.label : statut}`);
}

async function saveOfficialAuthorization(e, itemId) {
  e.preventDefault();
  if (!isCG()) return;
  const found = findProgrammeItemAnyStore(itemId);
  if (!found) return;

  const statut = document.getElementById("auth_officielle_statut").value;
  const note = document.getElementById("auth_officielle_note").value.trim();

  updateProgrammeItemInStore(found.store, itemId, (it) => ({
    ...it,
    autorisationStatut: statut,
    autorisationNote: note
  }));

  const title = found.raw.titre || found.raw.nom || itemId;
  closeModal();
  await persistDb("Suivi autorisation officielle", `${title} → ${getOfficialAuthMeta(statut).label}`);
}

async function saveCgReplyToPastoral(e, itemId) {
  e.preventDefault();
  if (!isCG()) return;
  const found = findProgrammeItemAnyStore(itemId);
  if (!found) return;
  const replyText = document.getElementById("cg_pastoral_reply").value.trim();
  if (!replyText) return;

  updateProgrammeItemInStore(found.store, itemId, (it) => {
    const list = [...(it.avisPastoraux || [])];
    if (list.length) {
      list[0] = {
        ...list[0],
        reponseCG: replyText,
        reponseCGDate: new Date().toLocaleString("fr-FR")
      };
    }
    return { ...it, avisPastoraux: list };
  });

  const title = found.raw.titre || found.raw.nom || itemId;
  pushAumonierNotification({
    activityId: itemId,
    activityTitle: title,
    category: getCategoryMeta(found.raw.categorie).label,
    eventType: "Réponse CG",
    summary: `Réponse du Chef de Groupe sur « ${title} »`,
    details: replyText
  });

  closeModal();
  await persistDb("Réponse CG à l'Aumônier", `${title} : ${replyText}`);
}

/* --- VUES CALENDRIER (MENSUELLE, HEBDOMADAIRE, CHRONOLOGIQUE, ANNUELLE) --- */
function setCalendarViewMode(mode) {
  calendarViewMode = mode;
  renderProgrammeAnnuel();
}

function shiftCalendarCursor(delta) {
  const parts = (calendarCursorDate || new Date().toISOString().slice(0, 10)).split("-").map(Number);
  const d = new Date(Date.UTC(parts[0], (parts[1] || 1) - 1, parts[2] || 1));
  if (calendarViewMode === "week") {
    d.setUTCDate(d.getUTCDate() + delta * 7);
  } else if (calendarViewMode === "year") {
    d.setUTCFullYear(d.getUTCFullYear() + delta);
  } else {
    d.setUTCMonth(d.getUTCMonth() + delta);
  }
  calendarCursorDate = d.toISOString().slice(0, 10);
  renderProgrammeAnnuel();
}

function jumpCalendarToDate(val) {
  if (val) {
    calendarCursorDate = val;
    renderProgrammeAnnuel();
  }
}

function renderSmartCalendarViews(items) {
  const tbody = document.getElementById("activitesTableBody");
  if (!tbody) return;
  const table = tbody.closest("table");
  if (!table) return;

  let calBox = document.getElementById("smartCalendarContainer");
  if (!calBox) {
    calBox = document.createElement("div");
    calBox.id = "smartCalendarContainer";
    calBox.style.marginBottom = "16px";
    calBox.style.padding = "12px";
    calBox.style.border = "1px solid #cbd5e1";
    calBox.style.borderRadius = "10px";
    calBox.style.background = "#ffffff";
    const target = document.getElementById("collapse_wrap_activitesTableBody") || table;
    target.parentNode.insertBefore(calBox, target);
  }

  const cursor = calendarCursorDate || new Date().toISOString().slice(0, 10);
  const [yr, mo, dy] = cursor.split("-").map(Number);
  const monthNames = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const todayStr = new Date().toISOString().slice(0, 10);

  const catPillColors = {
    camp: "#fef3c7; color:#92400e;",
    sortie: "#e0f2fe; color:#075985;",
    educative: "#dcfce7; color:#166534;",
    spirituelle: "#f3e8ff; color:#6b21a8;"
  };

  const navHeader = `
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
      <div class="actions-row">
        <button type="button" class="btn btn-sm ${calendarViewMode === "month" ? "btn-success" : "btn-secondary"}" onclick="setCalendarViewMode('month')">Vue mensuelle</button>
        <button type="button" class="btn btn-sm ${calendarViewMode === "week" ? "btn-success" : "btn-secondary"}" onclick="setCalendarViewMode('week')">Vue hebdomadaire</button>
        <button type="button" class="btn btn-sm ${calendarViewMode === "chrono" ? "btn-success" : "btn-secondary"}" onclick="setCalendarViewMode('chrono')">Vue chronologique</button>
        <button type="button" class="btn btn-sm ${calendarViewMode === "year" ? "btn-success" : "btn-secondary"}" onclick="setCalendarViewMode('year')">Vue annuelle</button>
      </div>
      <div class="actions-row">
        <button type="button" class="btn btn-sm btn-secondary" onclick="shiftCalendarCursor(-1)">◀ Préc.</button>
        <input type="date" value="${escapeHtml(cursor)}" onchange="jumpCalendarToDate(this.value)" style="min-height:32px; padding:2px 8px;">
        <button type="button" class="btn btn-sm btn-secondary" onclick="shiftCalendarCursor(1)">Suiv. ▶</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="jumpCalendarToDate('${todayStr}')">Aujourd'hui</button>
      </div>
    </div>
  `;

  let bodyHtml = "";

  if (calendarViewMode === "month") {
    const firstDay = new Date(Date.UTC(yr, mo - 1, 1));
    const daysInMonth = new Date(Date.UTC(yr, mo, 0)).getUTCDate();
    const startWeekday = (firstDay.getUTCDay() + 6) % 7;
    const dayLabels = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

    let cells = dayLabels.map((d) => `<div style="font-weight:700; text-align:center; padding:4px; background:#f1f5f9; border-radius:4px; font-size:0.78rem;">${d}</div>`).join("");
    for (let i = 0; i < startWeekday; i++) {
      cells += `<div class="cal-cell" style="background:#f8fafc;"></div>`;
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${yr}-${String(mo).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dayItems = items.filter((it) => it.date_debut && it.date_debut <= dateStr && (it.date_fin || it.date_debut) >= dateStr);
      const pills = dayItems.map((it) => {
        const bg = catPillColors[it.categorie] || catPillColors.educative;
        const clickFn = canEditProgrammeItem(it)
          ? (it.typeItem === "camp" ? `openCampModal('${it.id}')` : `openActiviteModal('${it.id}')`)
          : ((isAumonier() || isCG()) ? `openPastoralModal('${it.id}')` : "");
        return `<span class="cal-pill" style="background:${bg}" onclick="${clickFn}" title="${escapeHtml(it.titre)} (${escapeHtml(formatActivityPeriod(it))})">${escapeHtml(it.titre)}</span>`;
      }).join("");
      cells += `
        <div class="cal-cell ${dateStr === todayStr ? "is-today" : ""}">
          <div style="font-weight:700; color:#334155;">${day}</div>
          ${pills}
        </div>
      `;
    }
    bodyHtml = `
      <div style="font-weight:800; color:#1b4332; margin-bottom:8px;">📅 ${monthNames[mo - 1]} ${yr}</div>
      <div class="cal-grid-month">${cells}</div>
    `;
  } else if (calendarViewMode === "week") {
    const base = new Date(Date.UTC(yr, mo - 1, dy));
    const offset = (base.getUTCDay() + 6) % 7;
    base.setUTCDate(base.getUTCDate() - offset);
    const weekCols = [];
    for (let i = 0; i < 7; i++) {
      const cur = new Date(base.getTime());
      cur.setUTCDate(base.getUTCDate() + i);
      const dStr = cur.toISOString().slice(0, 10);
      const dayItems = items.filter((it) => it.date_debut && it.date_debut <= dStr && (it.date_fin || it.date_debut) >= dStr);
      weekCols.push(`
        <div class="cal-cell ${dStr === todayStr ? "is-today" : ""}" style="min-height:110px;">
          <div style="font-weight:700; border-bottom:1px solid #e2e8f0; padding-bottom:3px; margin-bottom:4px;">${dStr}</div>
          ${dayItems.length ? dayItems.map((it) => `
            <div style="padding:4px; margin-bottom:4px; border-radius:5px; background:${catPillColors[it.categorie] || "#e0f2fe"} font-size:0.75rem;">
              <strong>${escapeHtml(it.titre)}</strong><br>
              <span>${escapeHtml(it.lieu || "Lieu non précisé")}</span>
            </div>
          `).join("") : `<span style="color:#94a3b8;">Aucune activité</span>`}
        </div>
      `);
    }
    bodyHtml = `
      <div style="font-weight:800; color:#1b4332; margin-bottom:8px;">📆 Semaine du ${base.toISOString().slice(0, 10)}</div>
      <div class="cal-grid-month">${weekCols.join("")}</div>
    `;
  } else if (calendarViewMode === "year") {
    const monthCards = monthNames.map((mName, idx) => {
      const mPrefix = `${yr}-${String(idx + 1).padStart(2, "0")}`;
      const mStart = `${mPrefix}-01`;
      const mEnd = `${mPrefix}-31`;
      const mItems = items.filter((it) => it.date_debut && it.date_debut <= mEnd && (it.date_fin || it.date_debut) >= mStart);
      return `
        <div style="border:1px solid #e2e8f0; border-radius:8px; padding:8px; background:#f8fafc;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <strong style="color:#1b4332;">${mName} ${yr}</strong>
            <span class="badge badge-blue">${mItems.length}</span>
          </div>
          ${mItems.length ? mItems.map((it) => `
            <div style="font-size:0.78rem; padding:3px 0; border-bottom:1px dashed #cbd5e1;">
              <strong>${escapeHtml(it.titre)}</strong> · <small>${escapeHtml(formatActivityPeriod(it))}</small>
            </div>
          `).join("") : `<div style="font-size:0.76rem; color:#94a3b8;">Rien de planifié</div>`}
        </div>
      `;
    }).join("");
    bodyHtml = `
      <div style="font-weight:800; color:#1b4332; margin-bottom:8px;">🗓️ Vue annuelle ${yr}</div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:8px;">${monthCards}</div>
    `;
  } else {
    const groups = { ongoing: [], upcoming: [], past: [], cancelled: [] };
    items.forEach((it) => {
      const st = getActivityChronoStatus(it);
      groups[st.code].push(it);
    });
    const renderChronoBlock = (label, list, badgeClass) => `
      <div style="margin-bottom:10px;">
        <div style="font-weight:700; margin-bottom:4px;"><span class="badge ${badgeClass}">${label} (${list.length})</span></div>
        ${list.length ? list.map((it) => `
          <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; padding:6px 8px; border:1px solid #e2e8f0; border-radius:6px; margin-bottom:4px; gap:8px;">
            <div>
              <span class="badge ${getCategoryMeta(it.categorie).badge}">${escapeHtml(getCategoryMeta(it.categorie).label)}</span>
              <strong>${escapeHtml(it.titre)}</strong>
              <span class="badge badge-gray" style="margin-left:6px;">${escapeHtml(formatActivityPeriod(it))}</span>
              ${it.lieu ? `<span style="font-size:0.8rem; color:#475569; margin-left:6px;">📍 ${escapeHtml(it.lieu)}</span>` : ""}
              <span class="badge badge-blue" style="margin-left:6px;">${escapeHtml(describeParticipantConfig(it))}</span>
            </div>
            <div class="actions-row">
              ${!isAumonier() ? `<button type="button" class="btn btn-sm btn-success" onclick="triggerConvocationsForItem('${it.id}')">📣 Suivi convocations</button>` : ""}
              ${(isAumonier() || isCG()) ? `<button type="button" class="btn btn-sm btn-secondary" onclick="openPastoralModal('${it.id}')">🕊️ Avis / Suivi</button>` : ""}
              ${canEditProgrammeItem(it) ? `
                <button type="button" class="btn btn-sm btn-secondary" onclick="${it.typeItem === "camp" ? `openCampModal('${it.id}')` : `openActiviteModal('${it.id}')`}">Reprogrammer</button>
              ` : ""}
            </div>
          </div>
        `).join("") : `<div style="font-size:0.8rem; color:#94a3b8;">Aucun élément.</div>`}
      </div>
    `;
    bodyHtml = `
      ${renderChronoBlock("En cours", groups.ongoing, "badge-green")}
      ${renderChronoBlock("À venir", groups.upcoming, "badge-blue")}
      ${renderChronoBlock("Passées", groups.past, "badge-gray")}
      ${groups.cancelled.length ? renderChronoBlock("Annulées", groups.cancelled, "badge-red") : ""}
    `;
  }

  calBox.innerHTML = navHeader + bodyHtml;
}

function renderProgrammeAnnuel() {
  const cibleEl = document.getElementById("filterActiviteCible");
  const cibleFilter = cibleEl ? cibleEl.value : "all";

  if (cibleEl && !document.getElementById("filterActiviteCategorie")) {
    const catSel = document.createElement("select");
    catSel.id = "filterActiviteCategorie";
    catSel.style.width = "auto";
    catSel.style.marginLeft = "8px";
    catSel.onchange = () => renderProgrammeAnnuel();
    catSel.innerHTML = `
      <option value="all">Toutes catégories (4)</option>
      ${ACTIVITY_CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c.label)}</option>`).join("")}
    `;
    cibleEl.parentNode.insertBefore(catSel, cibleEl.nextSibling);
  }

  const categoryFilter = document.getElementById("filterActiviteCategorie")?.value || "all";
  const list = getProgrammeAnnuelItems(cibleFilter, categoryFilter);

  const tbody = document.getElementById("activitesTableBody");
  const table = tbody ? tbody.closest("table") : null;

  if (table) {
    let notifContainer = document.getElementById("aumonierNotifCenterContainer");
    if (!notifContainer) {
      notifContainer = document.createElement("div");
      notifContainer.id = "aumonierNotifCenterContainer";
      const anchor = document.getElementById("smartCalendarContainer") || document.getElementById("collapse_wrap_activitesTableBody") || table;
      anchor.parentNode.insertBefore(notifContainer, anchor);
    }
    notifContainer.innerHTML = renderAumonierNotificationCenter();

    const theadRow = table.querySelector("thead tr");
    if (theadRow) {
      theadRow.innerHTML = `
        <th>Période / Dates</th>
        <th>Catégorie & Intitulé</th>
        <th>Lieu & Responsable</th>
        <th>Participants & Convocations</th>
        <th>Avis Pastoral & Autorisation</th>
        <th>Actions</th>
      `;
    }
  }

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--muted);">Aucune activité ni aucun camp au programme.</td></tr>`;
    enhanceCollapsibleTable("activitesTableBody", "Programme annuel (4 catégories)", "0 élément");
    renderSmartCalendarViews(list);
    return;
  }

  tbody.innerHTML = list.map((item) => {
    const isCamp = item.typeItem === "camp";
    const status = getActivityChronoStatus(item);
    const catMeta = getCategoryMeta(item.categorie);
    const opinionMeta = getPastoralOpinionMeta(item.avisStatut);
    const authMeta = getOfficialAuthMeta(item.autorisationStatut);
    const participantSummary = describeParticipantConfig(item);

    const avisBadgeHtml = opinionMeta
      ? `<span class="badge ${opinionMeta.badge}">🕊️ ${escapeHtml(opinionMeta.label)}</span>`
      : `<span class="badge badge-gray">🕊️ Avis en attente</span>`;

    const reexamHtml = item.avisReexamenRequis
      ? `<div style="margin-top:3px;"><span class="badge badge-red">⚠️ Modifiée — Réexamen requis</span></div>`
      : "";

    const authBadgeHtml = `<div style="margin-top:4px;"><span class="badge ${authMeta.badge}">📋 Autorisation : ${escapeHtml(authMeta.label)}</span></div>`;

    return `
      <tr>
        <td>
          <strong>${escapeHtml(formatActivityPeriod(item))}</strong><br>
          <span class="badge ${status.badge}">${escapeHtml(status.label)}</span>
        </td>
        <td>
          <span class="badge ${catMeta.badge}">${escapeHtml(catMeta.label)}</span><br>
          <strong>${escapeHtml(item.titre || "-")}</strong>
          ${Number(item.tarif || 0) > 0 ? `<br><small>Tarif : ${formatMoney(item.tarif)}</small>` : ""}
        </td>
        <td>
          <div>📍 ${escapeHtml(item.lieu || "-")}</div>
          ${item.responsable ? `<small style="color:#475569;">Resp. : ${escapeHtml(item.responsable)}</small>` : ""}
          ${item.notes ? `<div style="font-size:0.78rem; color:var(--muted);">${escapeHtml(item.notes)}</div>` : ""}
        </td>
        <td>
          <span class="badge badge-blue">${escapeHtml(participantSummary)}</span>
          ${!isAumonier() ? `<div style="margin-top:4px;"><button type="button" class="btn btn-sm btn-success" onclick="triggerConvocationsForItem('${item.id}')">📣 Suivi convocations</button></div>` : ""}
        </td>
        <td>
          ${avisBadgeHtml}
          ${reexamHtml}
          ${authBadgeHtml}
        </td>
        <td>
          <div class="actions-row">
            ${(isAumonier() || isCG()) ? `
              <button type="button" class="btn btn-sm btn-accent" onclick="openPastoralModal('${item.id}')">
                ${isAumonier() ? "🕊️ Avis pastoral" : "🕊️ Suivi / Répondre"}
              </button>
            ` : ""}
            ${canEditProgrammeItem(item) ? (isCamp ? `
              <button type="button" class="btn btn-sm btn-secondary" onclick="openCampModal('${item.id}')">Modifier</button>
              <button type="button" class="btn btn-sm btn-danger" onclick="deleteCamp('${item.id}')">Suppr.</button>
            ` : `
              <button type="button" class="btn btn-sm btn-secondary" onclick="openActiviteModal('${item.id}')">Modifier</button>
              <button type="button" class="btn btn-sm btn-danger" onclick="deleteActivite('${item.id}')">Suppr.</button>
            `) : (!isAumonier() ? `<span class="badge badge-gray">Lecture</span>` : "")}
          </div>
        </td>
      </tr>
    `;
  }).join("");

  enhanceCollapsibleTable("activitesTableBody", "Programme annuel (4 catégories)", `${list.length} activité(s)`);
  renderSmartCalendarViews(list);
}

/* --- SÉLECTEUR UNIVERSEL DE PARTICIPANTS POUR ACTIVITÉS & CAMPS (PARTIE 2) --- */
function buildParticipantSelectorHtml(rawItem) {
  const cfg = normalizeParticipantConfig(rawItem);
  const branches = getAllBranchesForSelection();
  const scouts = db.scouts || [];
  const chefs = db.chefs || [];

  return `
    <div style="border:1px solid #cbd5e1; background:#f8fafc; border-radius:8px; padding:10px; margin:10px 0;">
      <div style="font-weight:700; color:#1b4332; margin-bottom:8px;">
        👥 Personnes concernées & Convocations (indépendant de la catégorie d'activité)
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Périmètre des participants *</label>
          <select id="part_cfg_mode" onchange="toggleParticipantSubSelectors()">
            <option value="all_group" ${cfg.mode === "all_group" ? "selected" : ""}>Tous les membres du Groupe Obion</option>
            <option value="all_scouts" ${cfg.mode === "all_scouts" ? "selected" : ""}>Tous les jeunes</option>
            <option value="chefs_only" ${cfg.mode === "chefs_only" ? "selected" : ""}>Les chefs uniquement</option>
            <option value="scouts_and_chefs" ${cfg.mode === "scouts_and_chefs" ? "selected" : ""}>Les jeunes et les chefs</option>
            <option value="branches" ${cfg.mode === "branches" ? "selected" : ""}>Une ou plusieurs branches</option>
            <option value="selected_individuals" ${cfg.mode === "selected_individuals" ? "selected" : ""}>Jeunes et/ou chefs sélectionnés individuellement</option>
          </select>
        </div>
        <div class="form-group">
          <label>Préparer les convocations après enregistrement</label>
          <select id="part_prepare_convoc_now">
            <option value="no" selected>Non — Créer le suivi en attente</option>
            <option value="yes">Oui — Préparer immédiatement les messages WhatsApp</option>
          </select>
        </div>
      </div>

      <div id="part_branches_box" style="display:${cfg.mode === "branches" ? "block" : "none"}; margin-top:6px;">
        <label>Branches concernées (Routier, Cheminot, Troupier, Louveteau, Oisillons...)</label>
        <div style="display:flex; flex-wrap:wrap; gap:10px; padding:6px; background:#fff; border:1px solid #e2e8f0; border-radius:6px;">
          ${branches.map((b) => {
            const chk = cfg.branches.includes(b);
            return `<label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer;">
              <input type="checkbox" class="part-branch-chk" value="${escapeHtml(b)}" ${chk ? "checked" : ""}>
              ${escapeHtml(b)}
            </label>`;
          }).join("")}
        </div>
      </div>

      <div id="part_individuals_box" style="display:${cfg.mode === "selected_individuals" ? "block" : "none"}; margin-top:8px;">
        <div class="form-row">
          <div class="form-group">
            <label>Jeunes sélectionnés individuellement (${scouts.length})</label>
            <div style="max-height:120px; overflow-y:auto; background:#fff; border:1px solid #e2e8f0; border-radius:6px; padding:6px;">
              ${scouts.map((s) => {
                const chk = cfg.scoutIds.includes(s.id);
                return `<label style="display:flex; align-items:center; gap:5px; font-size:0.82rem; cursor:pointer;">
                  <input type="checkbox" class="part-scout-chk" value="${escapeHtml(s.id)}" ${chk ? "checked" : ""}>
                  ${escapeHtml(s.nom)} ${escapeHtml(s.prenom)} (${escapeHtml(s.branche)})
                </label>`;
              }).join("")}
            </div>
          </div>
          <div class="form-group">
            <label>Chefs sélectionnés individuellement (${chefs.length})</label>
            <div style="max-height:120px; overflow-y:auto; background:#fff; border:1px solid #e2e8f0; border-radius:6px; padding:6px;">
              ${chefs.map((c) => {
                const chk = cfg.chefIds.includes(c.id);
                return `<label style="display:flex; align-items:center; gap:5px; font-size:0.82rem; cursor:pointer;">
                  <input type="checkbox" class="part-chef-chk" value="${escapeHtml(c.id)}" ${chk ? "checked" : ""}>
                  ${escapeHtml(c.nom)} (${escapeHtml(c.branche || "Groupe")})
                </label>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function toggleParticipantSubSelectors() {
  const mode = document.getElementById("part_cfg_mode")?.value || "all_group";
  const brBox = document.getElementById("part_branches_box");
  const indBox = document.getElementById("part_individuals_box");
  if (brBox) brBox.style.display = mode === "branches" ? "block" : "none";
  if (indBox) indBox.style.display = mode === "selected_individuals" ? "block" : "none";
}

function readParticipantConfigFromForm(fallbackBranche = "") {
  const mode = document.getElementById("part_cfg_mode")?.value || "all_group";
  const branches = Array.from(document.querySelectorAll(".part-branch-chk:checked")).map((el) => el.value);
  const scoutIds = Array.from(document.querySelectorAll(".part-scout-chk:checked")).map((el) => el.value);
  const chefIds = Array.from(document.querySelectorAll(".part-chef-chk:checked")).map((el) => el.value);
  const prepareNow = (document.getElementById("part_prepare_convoc_now")?.value || "yes") === "yes";

  return {
    config: {
      mode,
      branches: mode === "branches" ? (branches.length ? branches : (fallbackBranche ? [fallbackBranche] : [])) : branches,
      scoutIds,
      chefIds
    },
    prepareNow
  };
}

function toggleActiviteDurationMode() {
  const mode = document.getElementById("act_duration_mode")?.value || "single";
  const startVal = document.getElementById("act_date_debut")?.value || "";
  const endInput = document.getElementById("act_date_fin");
  const endWrap = document.getElementById("act_date_fin_wrap");
  if (!endInput || !endWrap) return;
  if (mode === "single") {
    endInput.value = startVal;
    endWrap.style.opacity = "0.7";
  } else {
    endWrap.style.opacity = "1";
    if (!endInput.value || endInput.value < startVal) {
      endInput.value = startVal;
    }
  }
}

function syncActiviteEndMin() {
  const startVal = document.getElementById("act_date_debut")?.value || "";
  const endInput = document.getElementById("act_date_fin");
  const mode = document.getElementById("act_duration_mode")?.value || "single";
  if (!endInput) return;
  endInput.min = startVal;
  if (mode === "single" || !endInput.value || endInput.value < startVal) {
    endInput.value = startVal;
  }
}

function openActiviteModal(id = null) {
  if (!canCreateProgrammeItem()) return;
  const rawExisting = id ? db.activites.find((a) => a.id === id) : null;
  const existing = rawExisting ? normalizeActivityDates(rawExisting) : null;
  if (existing && !canEditProgrammeItem(existing)) return;

  const defaultStart = existing ? existing.date_debut : new Date().toISOString().slice(0, 10);
  const defaultEnd = existing ? existing.date_fin : defaultStart;
  const isMulti = existing && existing.date_fin && existing.date_fin > existing.date_debut;
  const defaultCat = isAumonier() ? "spirituelle" : (existing ? existing.categorie : "educative");

  const allowedCats = isAumonier()
    ? ACTIVITY_CATEGORIES.filter((c) => c.id === "spirituelle")
    : ACTIVITY_CATEGORIES.filter((c) => c.id !== "camp");

  openModal(existing ? "Modifier / Reprogrammer l'activité" : (isAumonier() ? "Programmer une activité spirituelle" : "Ajouter une activité au calendrier"), `
    <form onsubmit="saveActivite(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group">
          <label>Catégorie d'activité *</label>
          <select id="act_categorie" ${isAumonier() ? "disabled" : ""}>
            ${allowedCats.map((c) => `<option value="${c.id}" ${defaultCat === c.id ? "selected" : ""}>${escapeHtml(c.label)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group"><label>Nom / Intitulé de l'activité *</label><input type="text" id="act_titre" value="${escapeHtml(existing ? existing.titre : "")}" required></div>
        <div class="form-group"><label>Lieu</label><input type="text" id="act_lieu" value="${escapeHtml(existing ? existing.lieu : "")}" placeholder="Ex: Paroisse St Bernard, Base d'Adiopodoumé..."></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Durée</label>
          <select id="act_duration_mode" onchange="toggleActiviteDurationMode()">
            <option value="single" ${!isMulti ? "selected" : ""}>Activité d'une journée</option>
            <option value="multi" ${isMulti ? "selected" : ""}>Activité sur plusieurs jours</option>
          </select>
        </div>
        <div class="form-group">
          <label>Date de début *</label>
          <input type="date" id="act_date_debut" value="${escapeHtml(defaultStart)}" onchange="syncActiviteEndMin()" required>
        </div>
        <div class="form-group" id="act_date_fin_wrap">
          <label>Date de fin *</label>
          <input type="date" id="act_date_fin" value="${escapeHtml(defaultEnd)}" min="${escapeHtml(defaultStart)}" required>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Heure de début (facultatif)</label><input type="time" id="act_heure_debut" value="${escapeHtml(existing ? existing.heure_debut : "")}"></div>
        <div class="form-group"><label>Heure de fin (facultatif)</label><input type="time" id="act_heure_fin" value="${escapeHtml(existing ? existing.heure_fin : "")}"></div>
        <div class="form-group"><label>Tarif / Participation due par jeune (FCFA)</label><input type="number" id="act_tarif" min="0" value="${existing ? Number(existing.tarif || 0) : 0}" ${isAumonier() ? "disabled" : ""}></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Visibilité maîtrise</label>
          <select id="act_cible">
            <option value="tous_chefs" ${!existing || existing.cible === "tous_chefs" ? "selected" : ""}>Tous les chefs / Groupe</option>
            <option value="cu_only" ${existing && existing.cible === "cu_only" ? "selected" : ""}>CU uniquement</option>
            <option value="cg_only" ${existing && existing.cible === "cg_only" ? "selected" : ""}>CG uniquement</option>
          </select>
        </div>
        <div class="form-group">
          <label>Branche principale (optionnel)</label>
          <select id="act_branche">
            <option value="">Toutes / Multi-branches</option>
            ${ALL_BRANCH_LABELS.map((b) => `<option value="${b}" ${existing && existing.branche === b ? "selected" : ""}>${b}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Statut de planification</label>
          <select id="act_statut_planif">
            <option value="planifiee" ${!existing || existing.statutPlanification !== "annulee" ? "selected" : ""}>Planifiée / Maintenue</option>
            <option value="annulee" ${existing && existing.statutPlanification === "annulee" ? "selected" : ""}>Annulée</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Responsable de l'activité</label><input type="text" id="act_responsable" value="${escapeHtml(existing ? existing.responsable : (isAumonier() ? (db.settings.aumonier_nom || "Aumônier") : ""))}" placeholder="Nom du chef ou responsable"></div>
        ${isCG() ? `
        <div class="form-group">
          <label>Autorisation officielle</label>
          <select id="act_autorisation_statut">
            ${OFFICIAL_AUTH_STATUSES.map((st) => `<option value="${st.id}" ${existing && existing.autorisationStatut === st.id ? "selected" : ""}>${escapeHtml(st.label)}</option>`).join("")}
          </select>
        </div>` : ""}
      </div>
      ${buildParticipantSelectorHtml(existing)}
      <div class="form-group"><label>Notes / Observations</label><textarea id="act_notes">${escapeHtml(existing ? existing.notes : "")}</textarea></div>
      <div id="scheduleConflictAlertBox"></div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>
  `);
  toggleActiviteDurationMode();
}

async function saveActivite(e, id) {
  e.preventDefault();
  if (!canCreateProgrammeItem()) return;
  const prevRaw = id ? db.activites.find((a) => a.id === id) : null;
  const prev = prevRaw ? normalizeActivityDates(prevRaw) : null;
  if (prev && !canEditProgrammeItem(prev)) return;

  const categorie = isAumonier() ? "spirituelle" : document.getElementById("act_categorie").value;
  const titre = document.getElementById("act_titre").value.trim();
  const dateDebut = document.getElementById("act_date_debut").value;
  const mode = document.getElementById("act_duration_mode").value;
  let dateFin = mode === "single" ? dateDebut : (document.getElementById("act_date_fin").value || dateDebut);

  if (dateFin < dateDebut) {
    alert("La date de fin ne peut pas être antérieure à la date de début.");
    return;
  }

  const brancheVal = document.getElementById("act_branche").value;
  const { config: participantsConfig, prepareNow } = readParticipantConfigFromForm(brancheVal);

  const defaultAuth = (categorie === "sortie" || categorie === "camp") ? "a_demander" : "non_necessaire";
  const authStatut = isCG() && document.getElementById("act_autorisation_statut")
    ? document.getElementById("act_autorisation_statut").value
    : (prev ? prev.autorisationStatut : defaultAuth);

  const payload = normalizeActivityDates({
    ...(prev || {}),
    id: id || uid("act"),
    categorie,
    titre,
    lieu: document.getElementById("act_lieu").value.trim(),
    date: dateDebut,
    date_debut: dateDebut,
    date_fin: dateFin,
    heure_debut: document.getElementById("act_heure_debut").value,
    heure_fin: document.getElementById("act_heure_fin").value,
    cible: document.getElementById("act_cible").value,
    branche: brancheVal,
    tarif: isAumonier() ? (prev ? prev.tarif : 0) : Number(document.getElementById("act_tarif").value || 0),
    responsable: document.getElementById("act_responsable").value.trim(),
    statutPlanification: document.getElementById("act_statut_planif").value,
    autorisationStatut: authStatut,
    notes: document.getElementById("act_notes").value.trim(),
    participantsConfig
  });
  payload.participantsConfig = participantsConfig;

  const conflicts = detectScheduleConflicts(payload);
  let auditSuffix = "";
  if (conflicts.length > 0) {
    const overrideChk = document.getElementById("act_conflict_override_chk");
    const overrideReason = (document.getElementById("act_conflict_reason")?.value || "").trim();
    if (!(isCG() && overrideChk && overrideChk.checked)) {
      const suggestions = suggestAlternativeDates(payload, getProgrammeAnnuelItems("all", "all"));
      const box = document.getElementById("scheduleConflictAlertBox");
      if (box) box.innerHTML = renderConflictAlertHtml(conflicts, suggestions);
      return;
    }
    if (!overrideReason) {
      alert("Veuillez saisir une justification obligatoire pour accorder la dérogation exceptionnelle.");
      return;
    }
    auditSuffix = ` [DÉROGATION CG : ${overrideReason}]`;
  }

  checkAndNotifyAumonierOnChange(prev, payload, !id);

  if (id) db.activites = db.activites.map((a) => (a.id === id ? { ...a, ...payload, id: a.id } : a));
  else db.activites.unshift(payload);

  if (!isAumonier()) {
    prepareConvocationsForSavedActivity(payload, { prepareNow });
  }

  closeModal();
  await persistDb(
    id ? "Reprogrammation / Modification activité" : "Ajout activité",
    `${payload.titre} (${formatActivityPeriod(payload)} · ${describeParticipantConfig(payload)})${auditSuffix}`
  );

  if (!isAumonier()) {
    switchTab("annonces");
  }
}

async function deleteActivite(id) {
  const prevRaw = db.activites.find((a) => a.id === id);
  const prev = prevRaw ? normalizeActivityDates(prevRaw) : null;
  if (!prev || !canEditProgrammeItem(prev)) return;
  if (!confirm(`Supprimer l'activité « ${prev.titre} » ?`)) return;

  pushAumonierNotification({
    activityId: prev.id,
    activityTitle: prev.titre,
    category: getCategoryMeta(prev.categorie).label,
    eventType: "Suppression",
    summary: `Suppression de l'activité « ${prev.titre} »`,
    details: `Initialement prévue : ${formatActivityPeriod(prev)}`
  });

  db.activites = db.activites.filter((a) => a.id !== id);
  await persistDb("Suppression programme annuel", `${prev.titre} (${id})`);
}

function printProgrammeAnnuel() {
  const list = getProgrammeAnnuelItems("all", "all");
  const scopeLabel = isCU() ? `CU — Branche ${currentUser.branche}` : (isAumonier() ? "Espace Pastoral — Groupe OBION" : "Groupe OBION");
  triggerPrintHtml(`
    ${getPrintHeaderWithSideLogos("PROGRAMME D'ACTIVITÉS ANNUEL — GROUPE OBION", `Périmètre : ${scopeLabel}`)}
    <table style="width:100%; border-collapse:collapse;">
      <thead>
        <tr>
          <th style="border:1px solid #333; padding:6px;">Période</th>
          <th style="border:1px solid #333; padding:6px;">Catégorie</th>
          <th style="border:1px solid #333; padding:6px;">Nom / Intitulé</th>
          <th style="border:1px solid #333; padding:6px;">Lieu</th>
          <th style="border:1px solid #333; padding:6px;">Participants</th>
          <th style="border:1px solid #333; padding:6px;">Avis & Autorisation</th>
        </tr>
      </thead>
      <tbody>
        ${list.map((item) => `
          <tr>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(formatActivityPeriod(item))}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(getCategoryMeta(item.categorie).label)}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(item.titre)}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(item.lieu || "-")}</td>
            <td style="border:1px solid #333; padding:6px;">${escapeHtml(describeParticipantConfig(item))}</td>
            <td style="border:1px solid #333; padding:6px;">
              Avis : ${escapeHtml(getPastoralOpinionMeta(item.avisStatut)?.label || "En attente")}<br>
              Auth. : ${escapeHtml(getOfficialAuthMeta(item.autorisationStatut).label)}
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${getPrintCachetHtml("PROGRAMME ANNUEL OFFICIEL")}
  `);
}

/* 5. CAMPS (SYNCHRONISÉS AVEC PROGRAMME ANNUEL, CONVOCATIONS, CONFLITS, AVIS PASTORAL & AUTORISATION) */
function renderCamps() {
  const scopeEl = document.getElementById("filterCampScope");
  const scope = scopeEl ? scopeEl.value : "all";
  let list = getScopedCamps().map(normalizeCampDates);
  if (scope !== "all") list = list.filter((c) => c.type === scope);

  const tbody = document.getElementById("campsTableBody");
  const table = tbody ? tbody.closest("table") : null;
  if (table) {
    const theadRow = table.querySelector("thead tr");
    if (theadRow) {
      theadRow.innerHTML = `
        <th>Nom du camp</th>
        <th>Participants / Branche</th>
        <th>Dates / Période</th>
        <th>Lieu</th>
        <th>Supervision & Suivi Pastoral</th>
        <th>Frais</th>
        <th>Actions</th>
      `;
    }
  }

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--muted);">Aucun camp visible.</td></tr>`;
    enhanceCollapsibleTable("campsTableBody", "Camps planifiés", "0 camp");
    return;
  }

  tbody.innerHTML = list.map((c) => {
    const opinionMeta = getPastoralOpinionMeta(c.avisStatut);
    const authMeta = getOfficialAuthMeta(c.autorisationStatut);
    return `
      <tr>
        <td><strong>${escapeHtml(c.nom)}</strong></td>
        <td>
          <span class="badge badge-blue">${escapeHtml(describeParticipantConfig(c))}</span>
        </td>
        <td>${escapeHtml(formatActivityPeriod(c))}</td>
        <td>${escapeHtml(c.lieu || "-")}</td>
        <td>
          <div>${escapeHtml(c.superviseurs || "Chefs superviseurs")}</div>
          <div style="margin-top:4px;">
            <span class="badge ${opinionMeta ? opinionMeta.badge : "badge-gray"}">🕊️ ${escapeHtml(opinionMeta ? opinionMeta.label : "Avis en attente")}</span>
            <span class="badge ${authMeta.badge}">📋 ${escapeHtml(authMeta.label)}</span>
          </div>
          ${c.notes ? `<small style="color:var(--muted);">${escapeHtml(c.notes)}</small>` : ""}
        </td>
        <td>${isAumonier() ? "-" : formatMoney(c.frais || 0)}</td>
        <td>
          <div class="actions-row">
            ${!isAumonier() ? `<button type="button" class="btn btn-sm btn-success" onclick="triggerConvocationsForItem('${c.id}')">📣 Suivi convocations</button>` : ""}
            ${(isAumonier() || isCG()) ? `<button type="button" class="btn btn-sm btn-accent" onclick="openPastoralModal('${c.id}')">🕊️ Pastoral</button>` : ""}
            ${!isAumonier() ? `<button type="button" class="btn btn-sm btn-secondary" onclick="printAutorisationCamp('${c.id}')">📄 Autorisation</button>` : ""}
            ${canManageStructure() ? `
              <button type="button" class="btn btn-sm btn-secondary" onclick="openCampModal('${c.id}')">Modifier</button>
              <button type="button" class="btn btn-sm btn-danger" onclick="deleteCamp('${c.id}')">Suppr.</button>
            ` : ""}
          </div>
        </td>
      </tr>
    `;
  }).join("");

  enhanceCollapsibleTable("campsTableBody", "Camps planifiés", `${list.length} camp(s)`);
}

function syncCampEndMin() {
  const startVal = document.getElementById("cp_date_debut")?.value || "";
  const endInput = document.getElementById("cp_date_fin");
  if (!endInput) return;
  endInput.min = startVal;
  if (!endInput.value || endInput.value < startVal) {
    endInput.value = startVal;
  }
}

function openCampModal(id = null) {
  if (!canManageStructure()) return;
  const rawExisting = id ? db.camps.find((c) => c.id === id) : null;
  const existing = rawExisting ? normalizeCampDates(rawExisting) : null;
  const defaultStart = existing && existing.date_debut ? existing.date_debut : new Date().toISOString().slice(0, 10);
  const defaultEnd = existing && existing.date_fin ? existing.date_fin : defaultStart;

  openModal(existing ? "Modifier / Reprogrammer le camp" : "Nouveau camp", `
    <form onsubmit="saveCamp(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group"><label>Nom / Intitulé du camp *</label><input type="text" id="cp_nom" value="${escapeHtml(existing ? existing.nom : "")}" required></div>
        <div class="form-group"><label>Lieu *</label><input type="text" id="cp_lieu" value="${escapeHtml(existing ? existing.lieu : "")}" placeholder="Ex: Bingerville, Grand-Bassam..."></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Type de camp</label>
          <select id="cp_type" onchange="toggleCampBrancheInput()">
            <option value="branche" ${!existing || existing.type === "branche" ? "selected" : ""}>Camp de branche(s)</option>
            <option value="groupe" ${existing && existing.type === "groupe" ? "selected" : ""}>Camp de groupe</option>
            <option value="national" ${existing && existing.type === "national" ? "selected" : ""}>Camp national</option>
          </select>
        </div>
        <div class="form-group" id="cp_branche_wrap">
          <label>Branche principale</label>
          <select id="cp_branche">
            ${ALL_BRANCH_LABELS.map((b) => `<option value="${b}" ${existing && existing.branche === b ? "selected" : ""}>${b}</option>`).join("")}
          </select>
        </div>
        <div class="form-group"><label>Frais / Prix fixé (FCFA)</label><input type="number" id="cp_frais" min="0" value="${existing ? Number(existing.frais || 0) : 0}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Date de début *</label><input type="date" id="cp_date_debut" value="${escapeHtml(defaultStart)}" onchange="syncCampEndMin()" required></div>
        <div class="form-group"><label>Date de fin *</label><input type="date" id="cp_date_fin" value="${escapeHtml(defaultEnd)}" min="${escapeHtml(defaultStart)}" required></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Heure de départ (facultatif)</label><input type="time" id="cp_heure_debut" value="${escapeHtml(existing ? existing.heure_debut : "")}"></div>
        <div class="form-group"><label>Heure de retour (facultatif)</label><input type="time" id="cp_heure_fin" value="${escapeHtml(existing ? existing.heure_fin : "")}"></div>
        <div class="form-group"><label>Chefs superviseurs</label><input type="text" id="cp_superviseurs" value="${escapeHtml(existing ? existing.superviseurs : "")}"></div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Autorisation officielle</label>
          <select id="cp_autorisation_statut">
            ${OFFICIAL_AUTH_STATUSES.map((st) => `<option value="${st.id}" ${existing && existing.autorisationStatut === st.id ? "selected" : ""}>${escapeHtml(st.label)}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Statut de planification</label>
          <select id="cp_statut_planif">
            <option value="planifiee" ${!existing || existing.statutPlanification !== "annulee" ? "selected" : ""}>Planifié / Maintenu</option>
            <option value="annulee" ${existing && existing.statutPlanification === "annulee" ? "selected" : ""}>Annulé</option>
          </select>
        </div>
      </div>
      ${buildParticipantSelectorHtml(existing)}
      <div class="form-group"><label>Notes / Observations</label><textarea id="cp_notes">${escapeHtml(existing ? existing.notes : "")}</textarea></div>
      <div id="scheduleConflictAlertBox"></div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>
  `);
  toggleCampBrancheInput();
}

function toggleCampBrancheInput() {
  const wrap = document.getElementById("cp_branche_wrap");
  if (wrap) wrap.style.display = document.getElementById("cp_type").value === "branche" ? "block" : "none";
}

async function saveCamp(e, id) {
  e.preventDefault();
  if (!canManageStructure()) return;
  const type = document.getElementById("cp_type").value;
  const dateDebut = document.getElementById("cp_date_debut").value;
  const dateFin = document.getElementById("cp_date_fin").value || dateDebut;

  if (dateFin < dateDebut) {
    alert("La date de fin du camp ne peut pas être antérieure à la date de début.");
    return;
  }

  const prevRaw = id ? db.camps.find((c) => c.id === id) : null;
  const prev = prevRaw ? normalizeCampDates(prevRaw) : null;
  const datesLabel = dateFin !== dateDebut ? `Du ${dateDebut} au ${dateFin}` : dateDebut;
  const nom = document.getElementById("cp_nom").value.trim();
  const brancheVal = type === "branche" ? document.getElementById("cp_branche").value : "";
  const { config: participantsConfig, prepareNow } = readParticipantConfigFromForm(brancheVal);

  const payload = normalizeCampDates({
    ...(prev || {}),
    id: id || uid("camp"),
    nom,
    titre: nom,
    type,
    branche: brancheVal,
    frais: Number(document.getElementById("cp_frais").value || 0),
    date_debut: dateDebut,
    date_fin: dateFin,
    heure_debut: document.getElementById("cp_heure_debut").value,
    heure_fin: document.getElementById("cp_heure_fin").value,
    dates: datesLabel,
    lieu: document.getElementById("cp_lieu").value.trim(),
    superviseurs: document.getElementById("cp_superviseurs").value.trim(),
    responsable: document.getElementById("cp_superviseurs").value.trim(),
    autorisationStatut: document.getElementById("cp_autorisation_statut").value,
    statutPlanification: document.getElementById("cp_statut_planif").value,
    notes: document.getElementById("cp_notes").value.trim(),
    participantsConfig
  });
  payload.participantsConfig = participantsConfig;

  const conflicts = detectScheduleConflicts({ ...payload, titre: payload.nom });
  let auditSuffix = "";
  if (conflicts.length > 0) {
    const overrideChk = document.getElementById("act_conflict_override_chk");
    const overrideReason = (document.getElementById("act_conflict_reason")?.value || "").trim();
    if (!(isCG() && overrideChk && overrideChk.checked)) {
      const suggestions = suggestAlternativeDates({ ...payload, titre: payload.nom }, getProgrammeAnnuelItems("all", "all"));
      const box = document.getElementById("scheduleConflictAlertBox");
      if (box) box.innerHTML = renderConflictAlertHtml(conflicts, suggestions);
      return;
    }
    if (!overrideReason) {
      alert("Veuillez saisir une justification obligatoire pour accorder la dérogation exceptionnelle.");
      return;
    }
    auditSuffix = ` [DÉROGATION CG : ${overrideReason}]`;
  }

  checkAndNotifyAumonierOnChange(
    prev ? { ...prev, titre: prev.nom } : null,
    { ...payload, titre: payload.nom },
    !id
  );

  if (id) db.camps = db.camps.map((c) => (c.id === id ? { ...c, ...payload, id: c.id } : c));
  else db.camps.unshift(payload);

  if (!isAumonier()) {
    prepareConvocationsForSavedActivity(payload, { prepareNow });
  }

  closeModal();
  await persistDb(
    id ? "Reprogrammation / Modification camp" : "Création camp",
    `${payload.nom} (${datesLabel} · ${describeParticipantConfig(payload)})${auditSuffix}`
  );

  if (!isAumonier()) {
    switchTab("annonces");
  }
}

async function deleteCamp(id) {
  if (!canManageStructure()) return;
  const prevRaw = db.camps.find((c) => c.id === id);
  const prev = prevRaw ? normalizeCampDates(prevRaw) : null;
  if (!prev) return;
  if (!confirm(`Supprimer le camp « ${prev.nom} » ?`)) return;

  pushAumonierNotification({
    activityId: prev.id,
    activityTitle: prev.nom,
    category: "Camps",
    eventType: "Suppression",
    summary: `Suppression du camp « ${prev.nom} »`,
    details: `Initialement prévu : ${formatActivityPeriod(prev)}`
  });

  db.camps = db.camps.filter((c) => c.id !== id);
  await persistDb("Suppression camp", `${prev.nom} (${id})`);
}

function printAutorisationCamp(campId) {
  const rawCamp = db.camps.find((c) => c.id === campId);
  if (!rawCamp) return;
  const camp = normalizeCampDates(rawCamp);
  triggerPrintHtml(`
    ${getPrintHeaderWithSideLogos("AUTORISATION PARENTALE — GROUPE OBION", camp.nom)}
    <p style="margin:12px 0;">Je soussigné(e), parent / tuteur légal, autorise mon enfant à participer au camp :</p>
    <p><strong>Camp :</strong> ${escapeHtml(camp.nom)}</p>
    <p><strong>Participants :</strong> ${escapeHtml(describeParticipantConfig(camp))}</p>
    <p><strong>Dates :</strong> ${escapeHtml(formatActivityPeriod(camp))}</p>
    <p><strong>Lieu :</strong> ${escapeHtml(camp.lieu || "À préciser")}</p>
    <p><strong>Supervision :</strong> ${escapeHtml(camp.superviseurs || "Chefs du Groupe OBION")}</p>
    ${camp.notes ? `<p><strong>Observations :</strong> ${escapeHtml(camp.notes)}</p>` : ""}
    <p style="margin-top:28px;">Signature du parent / tuteur : ___________________________</p>
    ${getPrintCachetHtml("AUTORISATION DE CAMP")}
  `);
}

/* 6. PÉDAGOGIE (MODIFIABLE DANS L'INTERFACE) & 7. MATÉRIEL */
function renderPedagogie() {
  const br = document.getElementById("pedagoBrancheSelect").value;
  const refBox = document.getElementById("pedagoReferentielBox");

  const editBtnHtml = canManageStructure()
    ? '<div style="margin-top:10px;"><button type="button" class="btn btn-sm btn-secondary" onclick="openProgReferentielModal()">✏️ Modifier les étapes de progression</button></div>'
    : "";

  if (br && br !== "Toutes" && db.settings.prog && db.settings.prog[br]) {
    refBox.innerHTML = `<div><strong>Référentiel ${escapeHtml(br)} :</strong> ${escapeHtml(db.settings.prog[br])}</div>${editBtnHtml}`;
  } else {
    const allProg = Object.entries(db.settings.prog || {})
      .map(([k, v]) => `<div><strong>${escapeHtml(k)} :</strong> ${escapeHtml(v)}</div>`)
      .join("");
    refBox.innerHTML = `<div>${allProg}</div>${editBtnHtml}`;
  }

  let list = getScopedScouts();
  if (br && br !== "Toutes") list = list.filter((s) => s.branche === br);

  document.getElementById("pedagoTableBody").innerHTML = list.length ? list.map((s) => `
    <tr>
      <td><strong>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</strong></td>
      <td>${escapeHtml(s.branche)}</td>
      <td><span class="badge badge-green">${escapeHtml(s.etape_pedago || "Début")}</span></td>
      <td>${escapeHtml(s.notes_pedago || "-")}</td>
      <td><button type="button" class="btn btn-sm btn-secondary" onclick="openPedagoModal('${s.id}')">Mettre à jour</button></td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucun jeune visible.</td></tr>`;

  enhanceCollapsibleTable("pedagoTableBody", "Suivi pédagogique", `${list.length} jeune(s)`);
}

function openProgReferentielModal() {
  if (!canManageStructure()) return;
  const prog = (db.settings && db.settings.prog) || {};

  const fieldsHtml = BRANCHES.map((b) => `
    <div class="form-group">
      <label for="prog_${escapeHtml(b)}">${escapeHtml(b)}</label>
      <input type="text" id="prog_${escapeHtml(b)}" value="${escapeHtml(prog[b] || "")}" placeholder="Ex: Étape 1, Étape 2, Étape 3">
    </div>
  `).join("");

  openModal(
    "Modifier les étapes de progression par branche",
    `<form onsubmit="saveProgReferentiel(event)">
      ${fieldsHtml}
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>`
  );
}

async function saveProgReferentiel(e) {
  e.preventDefault();
  if (!canManageStructure()) return;

  const nextProg = { ...((db.settings && db.settings.prog) || {}) };
  BRANCHES.forEach((b) => {
    const input = document.getElementById(`prog_${b}`);
    if (input) nextProg[b] = input.value.trim();
  });

  db.settings = {
    ...db.settings,
    prog: nextProg
  };

  closeModal();
  await persistDb("Mise à jour référentiel progression", "Étapes par branche");
}

function openPedagoModal(scoutId) {
  if (isAumonier()) return;
  const s = db.scouts.find((x) => x.id === scoutId);
  if (!s) return;

  const stepsRaw = (db.settings && db.settings.prog && db.settings.prog[s.branche]) || "";
  const steps = stepsRaw.split(",").map((t) => t.trim()).filter(Boolean);

  const quickSelectHtml = steps.length
    ? `<div class="form-group">
        <label>Choisir une étape (${escapeHtml(s.branche)})</label>
        <select onchange="if(this.value) document.getElementById('pd_etape').value = this.value;">
          <option value="">-- Sélection rapide --</option>
          ${steps.map((st) => `<option value="${escapeHtml(st)}" ${s.etape_pedago === st ? "selected" : ""}>${escapeHtml(st)}</option>`).join("")}
        </select>
      </div>`
    : "";

  openModal(
    `Progression - ${s.nom} ${s.prenom}`,
    `<form onsubmit="savePedago(event, '${s.id}')">
      ${quickSelectHtml}
      <div class="form-group"><label>Étape</label><input type="text" id="pd_etape" value="${escapeHtml(s.etape_pedago || "")}"></div>
      <div class="form-group"><label>Notes</label><textarea id="pd_notes">${escapeHtml(s.notes_pedago || "")}</textarea></div>
      <div class="actions-row"><button type="submit" class="btn btn-success">Enregistrer</button><button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button></div>
    </form>`
  );
}

async function savePedago(e, scoutId) {
  e.preventDefault();
  if (isAumonier() || isCGAdjoint()) return;
  db.scouts = db.scouts.map((s) => s.id === scoutId ? {
    ...s,
    etape_pedago: document.getElementById("pd_etape").value.trim(),
    notes_pedago: document.getElementById("pd_notes").value.trim()
  } : s);
  closeModal();
  await persistDb("Mise à jour pédagogie", scoutId);
}

function renderMateriel() {
  if (isAumonier()) return;
  document.getElementById("materielTableBody").innerHTML = db.materiel.length ? db.materiel.map((m) => `
    <tr>
      <td><strong>${escapeHtml(m.nom)}</strong></td>
      <td>${Number(m.quantite || 0)}</td>
      <td>${escapeHtml(m.etat || "Bon")}</td>
      <td>${escapeHtml(m.affectation || "Groupe")}</td>
      <td>
        <button type="button" class="btn btn-sm btn-secondary" onclick="openMaterielModal('${m.id}')">Modifier</button>
        <button type="button" class="btn btn-sm btn-danger" onclick="deleteMateriel('${m.id}')">Suppr.</button>
      </td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucun matériel.</td></tr>`;

  enhanceCollapsibleTable("materielTableBody", "Inventaire du matériel", `${db.materiel.length} article(s)`);
}

function openMaterielModal(id = null) {
  if (isAumonier()) return;
  const existing = id ? db.materiel.find((m) => m.id === id) : null;
  openModal(existing ? "Modifier matériel" : "Ajouter matériel", `
    <form onsubmit="saveMateriel(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group"><label>Désignation *</label><input type="text" id="mat_nom" value="${escapeHtml(existing ? existing.nom : "")}" required></div>
        <div class="form-group"><label>Quantité *</label><input type="number" id="mat_qte" min="0" value="${existing ? Number(existing.quantite || 0) : 1}" required></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>État</label><input type="text" id="mat_etat" value="${escapeHtml(existing ? existing.etat : "Bon état")}"></div>
        <div class="form-group"><label>Affectation</label><input type="text" id="mat_aff" value="${escapeHtml(existing ? existing.affectation : "Groupe")}"></div>
      </div>
      <div class="actions-row"><button type="submit" class="btn btn-success">Enregistrer</button><button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button></div>
    </form>
  `);
}

async function saveMateriel(e, id) {
  e.preventDefault();
  if (isAumonier()) return;
  const payload = {
    id: id || uid("mat"),
    nom: document.getElementById("mat_nom").value.trim(),
    quantite: Number(document.getElementById("mat_qte").value || 0),
    etat: document.getElementById("mat_etat").value.trim(),
    affectation: document.getElementById("mat_aff").value.trim()
  };
  if (id) db.materiel = db.materiel.map((m) => (m.id === id ? payload : m));
  else db.materiel.push(payload);
  closeModal();
  await persistDb(id ? "Modification matériel" : "Ajout matériel", payload.nom);
}

async function deleteMateriel(id) {
  if (isAumonier()) return;
  db.materiel = db.materiel.filter((m) => m.id !== id);
  await persistDb("Suppression matériel", id);
}

/* ============================================================================
   8. FINANCES COMPLÈTES : BUDGET PRÉVISIONNEL, COTISATIONS (JEUNES/CHEFS),
      INSCRIPTIONS & VERSEMENTS PARTIELS PAR ACTIVITÉ/CAMP, CONTRE-PASSATION
   ============================================================================ */
function renderWaveTresorerieBox() {
  const box = document.getElementById("waveTresorerieBox");
  const url = String((db.settings && db.settings.wave_url) || "").trim();
  if (!box) return;
  if (!url) { box.style.display = "none"; return; }
  box.style.display = "flex";
  document.getElementById("waveTresorerieUrlLabel").textContent = url;
  document.getElementById("waveTresorerieLinkBtn").href = url;
}

function copyWavePaymentLink() {
  const url = String((db.settings && db.settings.wave_url) || "").trim();
  if (!url) return alert("Aucun lien configuré.");
  navigator.clipboard?.writeText(url);
  alert("Lien copié !");
}

function getCotGroupFilter() {
  return document.getElementById("cotGroupFilter")?.value || "jeunes";
}

function getAvailableCotisationsOptions() {
  const month = document.getElementById("financeMonthPicker")?.value || new Date().toISOString().slice(0, 7);
  const group = getCotGroupFilter();
  const defaultMens = group === "chefs"
    ? Number(db.settings.cot_mens_chef ?? 2000)
    : Number(db.settings.cot_mens_j ?? 1000);

  const base = [
    { id: `mens_${month}`, label: `Cotisation mensuelle (${month})`, montant: defaultMens }
  ];
  const custom = (db.cotisationsCustom || []).map((c) => ({
    id: c.id,
    label: c.titre,
    montant: group === "chefs" && c.montantChef !== undefined ? Number(c.montantChef) : Number(c.montant || 0)
  }));
  return [...base, ...custom];
}

function openCreateCustomCotisationModal() {
  if (!canManageFinances()) return;
  openModal("Créer une cotisation mensuelle ou spéciale", `
    <form onsubmit="saveCustomCotisation(event)">
      <div class="form-group"><label>Titre / Nom de la cotisation *</label><input type="text" id="cc_titre" placeholder="Ex: Cotisation mensuelle Décembre ou Cotisation tenue" required></div>
      <div class="form-row">
        <div class="form-group"><label>Montant Jeunes (FCFA) *</label><input type="number" id="cc_montant" min="0" value="${Number(db.settings.cot_mens_j ?? 1000)}" required></div>
        <div class="form-group"><label>Montant Chefs (FCFA) *</label><input type="number" id="cc_montant_chef" min="0" value="${Number(db.settings.cot_mens_chef ?? 2000)}" required></div>
      </div>
      <div class="actions-row"><button type="submit" class="btn btn-success">Créer</button><button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button></div>
    </form>
  `);
}

async function saveCustomCotisation(e) {
  e.preventDefault();
  if (!canManageFinances()) return;
  const titre = document.getElementById("cc_titre").value.trim();
  const montant = Number(document.getElementById("cc_montant").value || 0);
  const montantChef = Number(document.getElementById("cc_montant_chef").value ?? montant);
  db.cotisationsCustom.push({ id: uid("cot"), titre, montant, montantChef });
  closeModal();
  await persistDb("Création cotisation", `${titre} (Jeunes: ${formatMoney(montant)} · Chefs: ${formatMoney(montantChef)})`);
}

function renderCotisationsSuivi() {
  if (!(canManageFinances() || isCGAdjoint())) return;
  const sel = document.getElementById("cotTypeSelect");
  const tbody = document.getElementById("cotisationsSuiviBody");
  if (!sel || !tbody) return;

  if (!document.getElementById("cotGroupFilter")) {
    const groupSel = document.createElement("select");
    groupSel.id = "cotGroupFilter";
    groupSel.style.width = "auto";
    groupSel.style.marginRight = "8px";
    groupSel.onchange = () => renderCotisationsSuivi();
    groupSel.innerHTML = `
      <option value="jeunes">Jeunes (${formatMoney(db.settings.cot_mens_j ?? 1000)}/mois)</option>
      <option value="chefs">Chefs (${formatMoney(db.settings.cot_mens_chef ?? 2000)}/mois)</option>
    `;
    sel.parentNode.insertBefore(groupSel, sel);
  }

  const prevVal = sel.value;
  const opts = getAvailableCotisationsOptions();
  sel.innerHTML = opts.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)} (${formatMoney(o.montant)})</option>`).join("");
  if (prevVal && opts.some((o) => o.id === prevVal)) sel.value = prevVal;

  const activeCot = opts.find((o) => o.id === sel.value) || opts[0];
  const brFilter = document.getElementById("cotFilterBranche")?.value || "Toutes";
  const group = getCotGroupFilter();

  let counterEl = document.getElementById("cotPaymentCounter");
  if (!counterEl && tbody.closest("table")) {
    counterEl = document.createElement("div");
    counterEl.id = "cotPaymentCounter";
    counterEl.style.marginBottom = "10px";
    counterEl.style.fontSize = "0.86rem";
    counterEl.style.color = "#334155";
    tbody.closest("table").parentNode.insertBefore(counterEl, tbody.closest("table"));
  }

  if (!activeCot) {
    if (counterEl) counterEl.textContent = "";
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucune cotisation disponible.</td></tr>`;
    enhanceCollapsibleTable("cotisationsSuiviBody", "Suivi des cotisations", "0 élément");
    return;
  }

  if (group === "chefs") {
    const chefsList = db.chefs.filter((c) => brFilter === "Toutes" || c.branche === brFilter);
    const paidCount = chefsList.filter((c) => Boolean(db.cotisationPayments[`${activeCot.id}__chef_${c.id}`])).length;
    const totalEncaisse = paidCount * Number(activeCot.montant || 0);

    if (counterEl) {
      counterEl.innerHTML = `Paiements (${escapeHtml(activeCot.label)}) — Chefs : <strong>${paidCount}</strong> / ${chefsList.length} payé(s) · Encaissé : <strong>${formatMoney(totalEncaisse)}</strong>`;
    }

    tbody.innerHTML = chefsList.length ? chefsList.map((c) => {
      const key = `${activeCot.id}__chef_${c.id}`;
      const cotPaye = Boolean(db.cotisationPayments[key]);
      return `
        <tr>
          <td><strong>${escapeHtml(c.nom)}</strong> <span class="badge badge-purple">Chef</span></td>
          <td>${escapeHtml(c.branche || "Groupe")}</td>
          <td><span class="badge badge-gray">N/A (Chef)</span></td>
          <td>
            <button type="button" class="btn btn-sm ${cotPaye ? "btn-success" : "btn-secondary"}" onclick="toggleCustomChefCotPayment('${c.id}', '${activeCot.id}')">
              ${cotPaye ? "✅ Payée" : "❌ Non payée"}
            </button>
          </td>
          <td>
            <button type="button" class="btn btn-sm btn-accent" onclick="openReceiptForChefCot('${c.id}', '${activeCot.id}')">🧾 Reçu</button>
          </td>
        </tr>
      `;
    }).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucun chef trouvé.</td></tr>`;

    enhanceCollapsibleTable("cotisationsSuiviBody", "Suivi des cotisations (Chefs)", `${chefsList.length} chef(s)`);
    return;
  }

  const list = db.scouts.filter((s) => brFilter === "Toutes" || s.branche === brFilter);
  const paidCount = list.filter((s) => Boolean(db.cotisationPayments[`${activeCot.id}__${s.id}`])).length;
  const totalEncaisse = paidCount * Number(activeCot.montant || 0);

  if (counterEl) {
    counterEl.innerHTML = `Paiements (${escapeHtml(activeCot.label)}) — Jeunes : <strong>${paidCount}</strong> / ${list.length} payé(s) · Encaissé : <strong>${formatMoney(totalEncaisse)}</strong>`;
  }

  tbody.innerHTML = list.length ? list.map((s) => {
    const annPaye = s.cotisation_annuelle === "paye";
    const key = `${activeCot.id}__${s.id}`;
    const cotPaye = Boolean(db.cotisationPayments[key]);

    return `
      <tr>
        <td><strong>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</strong></td>
        <td>${escapeHtml(s.branche)}</td>
        <td>
          <div class="actions-row">
            <button type="button" class="btn btn-sm ${annPaye ? "btn-success" : "btn-warning"}" onclick="toggleAnnuelleWithMatricule('${s.id}')">
              ${annPaye ? "✅ Payée" : "❌ Non payée"}
            </button>
            <input type="text" value="${escapeHtml(s.matricule || "")}" placeholder="Matricule..."
              style="min-height:32px; padding:4px 8px; width:125px;"
              onchange="confirmAnnuelleByMatricule('${s.id}', this.value)">
          </div>
        </td>
        <td>
          <button type="button" class="btn btn-sm ${cotPaye ? "btn-success" : "btn-secondary"}" onclick="toggleCustomCotPaymentByKey('${s.id}', '${activeCot.id}')">
            ${cotPaye ? "✅ Payée" : "❌ Non payée"}
          </button>
        </td>
        <td>
          <button type="button" class="btn btn-sm btn-accent" onclick="openReceiptForCot('${s.id}', '${activeCot.id}')">🧾 Reçu</button>
        </td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucun jeune.</td></tr>`;

  enhanceCollapsibleTable("cotisationsSuiviBody", "Suivi des cotisations (Jeunes)", `${list.length} jeune(s)`);
}

function getFinanceReminderConfig() {
  const group = document.getElementById("financeReminderGroup")?.value || "jeunes";
  const typeSel = document.getElementById("financeReminderType");
  const selectedType = typeSel?.value || (group === "jeunes" ? "annuelle" : "mensuelle");
  const month = document.getElementById("financeMonthPicker")?.value || new Date().toISOString().slice(0, 7);

  if (selectedType === "annuelle" && group === "jeunes") {
    return { group, id: "annuelle", label: "Cotisation annuelle ASCCI", montant: Number(db.settings.cot_j_total ?? 2500), type: "annuelle" };
  }
  if (selectedType === "mensuelle") {
    return {
      group,
      id: `mens_${month}`,
      label: `Cotisation mensuelle (${month})`,
      montant: Number(group === "chefs" ? (db.settings.cot_mens_chef ?? 2000) : (db.settings.cot_mens_j ?? 1000)),
      type: "mensuelle"
    };
  }
  const custom = (db.cotisationsCustom || []).find((c) => c.id === selectedType);
  if (custom) {
    return {
      group,
      id: custom.id,
      label: custom.titre || "Cotisation spéciale",
      montant: Number(group === "chefs" && custom.montantChef !== undefined ? custom.montantChef : (custom.montant || 0)),
      type: "speciale"
    };
  }
  return { group, id: "mens_" + month, label: `Cotisation mensuelle (${month})`, montant: Number(group === "chefs" ? (db.settings.cot_mens_chef ?? 2000) : (db.settings.cot_mens_j ?? 1000)), type: "mensuelle" };
}

function getFinanceReminderRows() {
  const config = getFinanceReminderConfig();
  const branch = document.getElementById("financeReminderBranch")?.value || "Toutes";
  const history = Array.isArray(db.cotisationReminderHistory) ? db.cotisationReminderHistory : [];
  const rows = [];

  if (config.group === "jeunes") {
    (db.scouts || []).forEach((scout) => {
      if (branch !== "Toutes" && scout.branche !== branch) return;
      const paid = config.type === "annuelle"
        ? scout.cotisation_annuelle === "paye"
        : Boolean((db.cotisationPayments || {})[`${config.id}__${scout.id}`]);
      if (paid) return;
      const phone = String(scout.parent_tel || "").trim();
      const parentName = String(scout.parent_nom || "").trim() || "Parent";
      const reminderKey = `jeunes__${scout.id}__${config.id}`;
      const last = history.filter((h) => h.reminderKey === reminderKey).sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))[0] || null;
      rows.push({
        group: "jeunes", personId: scout.id, reminderKey,
        personName: `${scout.prenom || ""} ${scout.nom || ""}`.trim(),
        contactName: parentName, branch: scout.branche || "-", phone,
        amount: config.montant, label: config.label, last
      });
    });
  } else {
    (db.chefs || []).forEach((chef) => {
      if (branch !== "Toutes" && chef.branche !== branch) return;
      const paid = Boolean((db.cotisationPayments || {})[`${config.id}__chef_${chef.id}`]);
      if (paid) return;
      const phone = String(chef.tel || "").trim();
      const reminderKey = `chefs__${chef.id}__${config.id}`;
      const last = history.filter((h) => h.reminderKey === reminderKey).sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))[0] || null;
      rows.push({
        group: "chefs", personId: chef.id, reminderKey,
        personName: chef.nom || "Chef", contactName: chef.nom || "Chef",
        branch: chef.branche || "Groupe", phone,
        amount: config.montant, label: config.label, last
      });
    });
  }
  return rows;
}

function renderFinanceCotisationReminders() {
  const host = document.getElementById("financeCotisationReminderContent");
  if (!host) return;
  if (!canManageFinances()) {
    host.innerHTML = `<p class="muted">Accès réservé au Chef de Groupe et au financier.</p>`;
    return;
  }

  const groupSel = document.getElementById("financeReminderGroup");
  const typeSel = document.getElementById("financeReminderType");
  const group = groupSel?.value || "jeunes";
  if (typeSel) {
    const previous = typeSel.value;
    const options = [];
    if (group === "jeunes") options.push({ id: "annuelle", label: `Cotisation annuelle ASCCI (${formatMoney(db.settings.cot_j_total ?? 2500)})` });
    options.push({ id: "mensuelle", label: `Cotisation mensuelle (${formatMoney(group === "chefs" ? (db.settings.cot_mens_chef ?? 2000) : (db.settings.cot_mens_j ?? 1000))})` });
    (db.cotisationsCustom || []).forEach((c) => options.push({ id: c.id, label: `${c.titre || "Cotisation spéciale"} (${formatMoney(group === "chefs" && c.montantChef !== undefined ? c.montantChef : c.montant || 0)})` }));
    typeSel.innerHTML = options.map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`).join("");
    typeSel.value = options.some((o) => o.id === previous) ? previous : (group === "jeunes" ? "annuelle" : "mensuelle");
  }

  const config = getFinanceReminderConfig();
  const rows = getFinanceReminderRows();
  const totalDue = rows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  const missingPhone = rows.filter((row) => !inspectPhoneNumber(row.phone).valid).length;
  host.innerHTML = `
    <div class="grid-4" style="margin-bottom:12px;">
      <div class="kpi-box"><div class="kpi-label">Personnes à relancer</div><div class="kpi-value">${rows.length}</div></div>
      <div class="kpi-box"><div class="kpi-label">Montant total restant</div><div class="kpi-value">${formatMoney(totalDue)}</div></div>
      <div class="kpi-box"><div class="kpi-label">Contacts sans WhatsApp valide</div><div class="kpi-value">${missingPhone}</div></div>
    </div>
    <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">${escapeHtml(config.label)} — ${group === "chefs" ? "Cotisations des chefs" : "Cotisations des jeunes (rappel adressé au parent)"}. Les personnes payées sont automatiquement retirées de cette liste.</p>
    <div class="table-wrap">
      <table>
        <thead><tr><th>${group === "chefs" ? "Chef" : "Jeune"}</th><th>${group === "chefs" ? "Fonction / unité" : "Parent à contacter"}</th><th>Téléphone</th><th>Reste dû</th><th>Dernier rappel</th><th>Actions</th></tr></thead>
        <tbody>
          ${rows.length ? rows.map((row) => `
            <tr>
              <td><strong>${escapeHtml(row.personName)}</strong></td>
              <td>${escapeHtml(row.contactName)}<br><small>${escapeHtml(row.branch)}</small></td>
              <td>${escapeHtml(row.phone || "Non renseigné")}</td>
              <td><strong>${formatMoney(row.amount)}</strong></td>
              <td>${row.last ? `<span class="badge ${row.last.status === "relance_confirmee" ? "badge-green" : "badge-amber"}">${row.last.status === "relance_confirmee" ? "Relance confirmée" : "WhatsApp ouvert"}</span><br><small>${escapeHtml(new Date(row.last.createdAt).toLocaleString("fr-FR"))}</small>` : `<span class="badge badge-gray">Aucun</span>`}</td>
              <td><div class="actions-row">
                <button type="button" class="btn btn-sm btn-success" ${inspectPhoneNumber(row.phone).valid ? "" : "disabled"} onclick="openFinanceCotisationWhatsApp('${row.group}', '${row.personId}')">WhatsApp</button>
                <button type="button" class="btn btn-sm btn-secondary" onclick="markFinanceCotisationReminderSent('${row.group}', '${row.personId}')">Confirmer relance</button>
              </div></td>
            </tr>`).join("") : `<tr><td colspan="6" style="text-align:center;color:var(--muted);">Aucune cotisation impayée pour ces critères.</td></tr>`}
        </tbody>
      </table>
    </div>`;
}

function getFinanceReminderPerson(group, personId) {
  const config = getFinanceReminderConfig();
  if (group === "chefs") {
    const chef = (db.chefs || []).find((c) => c.id === personId);
    if (!chef) return null;
    const paid = Boolean((db.cotisationPayments || {})[`${config.id}__chef_${chef.id}`]);
    if (paid) return null;
    const phone = inspectPhoneNumber(chef.tel);
    const message = `Bonjour ${chef.nom || ""}, nous vous rappelons que votre ${config.label.toLowerCase()} reste à régulariser. Montant restant dû : ${formatMoney(config.montant)}. Merci de prendre les dispositions nécessaires auprès de la trésorerie du Groupe Scout Obion.`;
    return { config, group, personId, personName: chef.nom || "Chef", contactName: chef.nom || "Chef", phone, message, reminderKey: `chefs__${chef.id}__${config.id}` };
  }
  const scout = (db.scouts || []).find((s) => s.id === personId);
  if (!scout) return null;
  const paid = config.type === "annuelle" ? scout.cotisation_annuelle === "paye" : Boolean((db.cotisationPayments || {})[`${config.id}__${scout.id}`]);
  if (paid) return null;
  const phone = inspectPhoneNumber(scout.parent_tel);
  const parentName = String(scout.parent_nom || "").trim() || "Parent";
  const message = `Bonjour ${parentName}, nous vous rappelons que la ${config.label.toLowerCase()} de ${`${scout.prenom || ""} ${scout.nom || ""}`.trim()} reste à régulariser. Montant restant dû : ${formatMoney(config.montant)}. Merci de prendre les dispositions nécessaires auprès de la trésorerie du Groupe Scout Obion.`;
  return { config, group, personId, personName: `${scout.prenom || ""} ${scout.nom || ""}`.trim(), contactName: parentName, phone, message, reminderKey: `jeunes__${scout.id}__${config.id}` };
}

function addFinanceCotisationReminderHistory(entry, status) {
  if (!Array.isArray(db.cotisationReminderHistory)) db.cotisationReminderHistory = [];
  db.cotisationReminderHistory.unshift({
    id: uid("cotrem"), reminderKey: entry.reminderKey,
    group: entry.group, personId: entry.personId,
    personName: entry.personName, contactName: entry.contactName,
    cotisationId: entry.config.id, cotisationLabel: entry.config.label,
    amount: Number(entry.config.montant || 0), phone: entry.phone.normalized,
    status, createdAt: new Date().toISOString()
  });
  if (db.cotisationReminderHistory.length > 1000) db.cotisationReminderHistory.length = 1000;
}

async function openFinanceCotisationWhatsApp(group, personId) {
  if (!canManageFinances()) return;
  const entry = getFinanceReminderPerson(group, personId);
  if (!entry || !entry.phone.valid) return alert("Impossible d'ouvrir WhatsApp : cotisation déjà payée ou numéro invalide.");
  const url = `https://wa.me/${entry.phone.normalized}?text=${encodeURIComponent(entry.message)}`;
  const opened = window.open(url, "_blank");
  if (!opened) return alert("Le navigateur a bloqué l'ouverture de WhatsApp. Autorise les fenêtres pop-up puis réessaie.");
  addFinanceCotisationReminderHistory(entry, "wa_ouvert");
  await persistDb("Ouverture rappel cotisation", `${entry.contactName} — ${entry.config.label}`);
}

async function markFinanceCotisationReminderSent(group, personId) {
  if (!canManageFinances()) return;
  const entry = getFinanceReminderPerson(group, personId);
  if (!entry) return alert("Cette cotisation est déjà réglée ou la personne n'existe plus.");
  if (!confirm(`Confirmer que le rappel concernant ${entry.personName} a bien été envoyé ?`)) return;
  addFinanceCotisationReminderHistory(entry, "relance_confirmee");
  await persistDb("Rappel cotisation confirmé", `${entry.contactName} — ${entry.config.label}`);
}

async function confirmAnnuelleByMatricule(scoutId, matVal) {
  if (!canManageFinances()) return;
  const scout = db.scouts.find((s) => s.id === scoutId);
  if (!scout) return;
  const cleanMat = String(matVal || "").trim();
  const prevMat = String(scout.matricule || "").trim();
  scout.matricule = cleanMat;

  if (!cleanMat && prevMat && scout.cotisation_annuelle === "paye") {
    scout.cotisation_annuelle = "en_attente";
    const mntAnn = Number(db.settings.cot_j_total || 2500);
    const rev = createReversalEntry({
      categorie: "Cotisation annuelle",
      montant: mntAnn,
      originalLibelle: `Cotisation annuelle (Mat. ${prevMat}) — ${scout.nom} ${scout.prenom}`,
      reason: "Matricule effacé"
    });
    if (rev) db.finances.unshift(rev);
  }
  await persistDb("Mise à jour matricule", `${scout.nom} ${scout.prenom} (${cleanMat || "effacé"})`);
}

async function toggleAnnuelleWithMatricule(scoutId) {
  if (!canManageFinances()) return;
  const scout = db.scouts.find((s) => s.id === scoutId);
  if (!scout) return;
  const mntAnn = Number(db.settings.cot_j_total || 2500);

  if (scout.cotisation_annuelle !== "paye") {
    const mat = prompt(`Saisir le numéro de matricule de ${scout.nom} ${scout.prenom} pour confirmer le paiement annuel :`, scout.matricule || "");
    if (!mat || !mat.trim()) {
      alert("Le numéro de matricule est requis pour confirmer la cotisation annuelle.");
      return;
    }
    scout.matricule = mat.trim();
    scout.cotisation_annuelle = "paye";
    if (mntAnn > 0) {
      db.finances.unshift({
        id: uid("fin"),
        date: new Date().toISOString().slice(0, 10),
        type: "entree",
        categorie: "Cotisation annuelle",
        libelle: `Cotisation annuelle (Mat. ${scout.matricule}) — ${scout.nom} ${scout.prenom}`,
        montant: mntAnn
      });
    }
    await persistDb("Confirmation cotisation annuelle", `${scout.nom} ${scout.prenom} (Mat. ${scout.matricule})`);
  } else {
    if (!confirm(`Passer la cotisation annuelle de ${scout.nom} ${scout.prenom} en Non payée et enregistrer une contre-passation ?`)) return;
    const prevMat = scout.matricule || "sans matricule";
    scout.cotisation_annuelle = "en_attente";
    const rev = createReversalEntry({
      categorie: "Cotisation annuelle",
      montant: mntAnn,
      originalLibelle: `Cotisation annuelle (Mat. ${prevMat}) — ${scout.nom} ${scout.prenom}`,
      reason: "Paiement annulé"
    });
    if (rev) db.finances.unshift(rev);
    await persistDb("Annulation cotisation annuelle", `${scout.nom} ${scout.prenom}`);
  }
}

async function toggleCustomCotPaymentByKey(scoutId, cotId) {
  if (!canManageFinances()) return;
  const scout = db.scouts.find((s) => s.id === scoutId);
  const opts = getAvailableCotisationsOptions();
  const activeCot = opts.find((o) => o.id === cotId) || opts[0];
  if (!scout || !activeCot) return;

  const key = `${activeCot.id}__${scoutId}`;
  const nextState = !db.cotisationPayments[key];
  db.cotisationPayments[key] = nextState;
  const libelle = `${activeCot.label} — ${scout.nom} ${scout.prenom}`;
  const montant = Number(activeCot.montant || 0);

  if (nextState && montant > 0) {
    db.finances.unshift({
      id: uid("fin"),
      date: new Date().toISOString().slice(0, 10),
      type: "entree",
      categorie: "Cotisation",
      libelle,
      montant
    });
  } else if (!nextState && montant > 0) {
    const rev = createReversalEntry({
      categorie: "Cotisation",
      montant,
      originalLibelle: libelle,
      reason: "Cotisation annulée"
    });
    if (rev) db.finances.unshift(rev);
  }
  await persistDb(nextState ? "Paiement cotisation" : "Contre-passation cotisation", libelle);
}

async function toggleCustomChefCotPayment(chefId, cotId) {
  if (!canManageFinances()) return;
  const chef = db.chefs.find((c) => c.id === chefId);
  const opts = getAvailableCotisationsOptions();
  const activeCot = opts.find((o) => o.id === cotId) || opts[0];
  if (!chef || !activeCot) return;

  const key = `${activeCot.id}__chef_${chefId}`;
  const nextState = !db.cotisationPayments[key];
  db.cotisationPayments[key] = nextState;
  const libelle = `${activeCot.label} (Chef) — ${chef.nom}`;
  const montant = Number(activeCot.montant ?? db.settings.cot_mens_chef ?? 2000);

  if (nextState && montant > 0) {
    db.finances.unshift({
      id: uid("fin"),
      date: new Date().toISOString().slice(0, 10),
      type: "entree",
      categorie: "Cotisation Chef",
      libelle,
      montant
    });
  } else if (!nextState && montant > 0) {
    const rev = createReversalEntry({
      categorie: "Cotisation Chef",
      montant,
      originalLibelle: libelle,
      reason: "Cotisation chef annulée"
    });
    if (rev) db.finances.unshift(rev);
  }
  await persistDb(nextState ? "Paiement cotisation chef" : "Contre-passation cotisation chef", libelle);
}

function openReceiptForCot(scoutId, cotId) {
  const opts = getAvailableCotisationsOptions();
  const activeCot = opts.find((o) => o.id === cotId) || opts[0];
  openReceiptForScout(scoutId, activeCot ? activeCot.label : "Cotisation", activeCot ? activeCot.montant : Number(db.settings.cot_mens_j ?? 1000));
}

function openReceiptForChefCot(chefId, cotId) {
  const chef = db.chefs.find((c) => c.id === chefId);
  const opts = getAvailableCotisationsOptions();
  const activeCot = opts.find((o) => o.id === cotId) || opts[0];
  const montant = activeCot ? activeCot.montant : Number(db.settings.cot_mens_chef ?? 2000);
  const motif = activeCot ? activeCot.label : "Cotisation mensuelle chef";
  const date = new Date().toISOString().slice(0, 10);
  const nomChef = chef ? chef.nom : "Chef";

  openModal("Reçu de paiement — Chef", `
    <div class="receipt-box" id="printableReceiptCard">
      ${getPrintHeaderWithSideLogos("REÇU DE PAIEMENT — GROUPE OBION", `Date : ${date}`)}
      <p><strong>Membre :</strong> ${escapeHtml(nomChef)} (Chef — ${escapeHtml(chef ? chef.branche : "Groupe")})</p>
      <p><strong>Motif :</strong> ${escapeHtml(motif)}</p>
      <p style="margin-top:8px; font-size:1.05rem;"><strong>Montant :</strong> ${formatMoney(montant)}</p>
      ${getPrintCachetHtml("REÇU TRÉSORERIE VALIDÉ")}
    </div>
    <div class="actions-row" style="margin-top:12px;">
      <button type="button" class="btn btn-sm btn-secondary" onclick="printReceiptCard()">🖨️ Imprimer / PDF</button>
    </div>
  `);
}

/* ============================================================================
   PARTICIPATIONS INDIVIDUELLES, INSCRIPTIONS & VERSEMENTS PARTIELS PAR ACTIVITÉ/CAMP
   ============================================================================ */
function getPaidActivitiesList() {
  return [
    ...db.activites.map((a) => ({
      id: a.id,
      kind: "activite",
      title: `[Programme] ${a.titre}`,
      price: Number(a.tarif || 0),
      branche: a.branche || ""
    })),
    ...db.camps.map((c) => ({
      id: c.id,
      kind: "camp",
      title: `[Camp] ${c.nom}`,
      price: Number(c.frais || 0),
      branche: c.branche || ""
    }))
  ];
}

function getParticipantRecord(actId, scoutId, defaultDue) {
  const key = `${actId}__${scoutId}`;
  const existing = db.activityInscriptions[key];
  if (existing && typeof existing === "object") {
    const versements = Array.isArray(existing.versements) ? existing.versements : [];
    const totalPaye = versements
      .filter((v) => !v.annule)
      .reduce((acc, v) => acc + Number(v.montant || 0), 0);
    const montantDu = existing.montant_du !== undefined ? Number(existing.montant_du) : Number(defaultDue || 0);
    const reste = Math.max(0, montantDu - totalPaye);
    let statut = "Non payé";
    if (montantDu <= 0 || totalPaye >= montantDu) statut = "Payé";
    else if (totalPaye > 0) statut = "Partiel";
    return {
      inscribed: existing.inscribed !== false,
      montant_du: montantDu,
      versements,
      totalPaye,
      reste,
      statut
    };
  }

  const legacyPaid = Boolean(db.activityPayments[key]);
  const due = Number(defaultDue || 0);
  const totalPaye = legacyPaid ? due : 0;
  return {
    inscribed: legacyPaid,
    montant_du: due,
    versements: legacyPaid && due > 0
      ? [{ id: `legacy_${key}`, date: "", montant: due, mode: "Espèces", annule: false }]
      : [],
    totalPaye,
    reste: Math.max(0, due - totalPaye),
    statut: legacyPaid ? "Payé" : "Non payé"
  };
}

async function enrollScoutInActivity(actId, scoutId, silent = false) {
  if (!canManageFinances()) return;
  const act = getPaidActivitiesList().find((x) => x.id === actId);
  if (!act) return;
  const key = `${actId}__${scoutId}`;
  const current = getParticipantRecord(actId, scoutId, act.price);
  db.activityInscriptions[key] = {
    inscribed: true,
    montant_du: current.montant_du || act.price,
    versements: current.versements
  };
  if (!silent) {
    await persistDb("Inscription activité/camp", `${act.title} — ${scoutId}`);
  }
}

async function enrollAllScoutsInActivity(actId) {
  if (!canManageFinances()) return;
  const act = getPaidActivitiesList().find((x) => x.id === actId);
  if (!act) return;
  const targets = act.branche
    ? db.scouts.filter((s) => s.branche === act.branche)
    : db.scouts;
  if (!targets.length) {
    alert("Aucun jeune concerné.");
    return;
  }
  targets.forEach((s) => {
    const key = `${actId}__${s.id}`;
    const current = getParticipantRecord(actId, s.id, act.price);
    db.activityInscriptions[key] = {
      inscribed: true,
      montant_du: current.montant_du || act.price,
      versements: current.versements
    };
  });
  await persistDb("Inscription groupée activité/camp", `${act.title} (${targets.length} jeunes)`);
}

function openIndividualInscriptionModal(actId) {
  if (!canManageFinances()) return;
  const act = getPaidActivitiesList().find((x) => x.id === actId);
  if (!act) return;
  const nonInscrits = db.scouts.filter((s) => !getParticipantRecord(actId, s.id, act.price).inscribed);
  if (!nonInscrits.length) {
    alert("Tous les jeunes sont déjà inscrits à cette activité.");
    return;
  }
  openModal(`Inscrire un jeune — ${act.title}`, `
    <form onsubmit="submitIndividualInscription(event, '${actId}')">
      <div class="form-group">
        <label>Jeune à inscrire *</label>
        <select id="ins_scout_id">
          ${nonInscrits.map((s) => `<option value="${s.id}">${escapeHtml(s.nom)} ${escapeHtml(s.prenom)} (${escapeHtml(s.branche)})</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>Montant dû par ce jeune (FCFA)</label>
        <input type="number" id="ins_montant_du" min="0" value="${Number(act.price || 0)}" required>
      </div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Inscrire</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>
  `);
}

async function submitIndividualInscription(e, actId) {
  e.preventDefault();
  const scoutId = document.getElementById("ins_scout_id").value;
  const due = Number(document.getElementById("ins_montant_du").value || 0);
  const key = `${actId}__${scoutId}`;
  const current = getParticipantRecord(actId, scoutId, due);
  db.activityInscriptions[key] = {
    inscribed: true,
    montant_du: due,
    versements: current.versements
  };
  closeModal();
  await persistDb("Inscription individuelle", `${actId} — ${scoutId}`);
}

function openVersementModal(actId, scoutId) {
  if (!canManageFinances()) return;
  const act = getPaidActivitiesList().find((x) => x.id === actId);
  const scout = db.scouts.find((s) => s.id === scoutId);
  if (!act || !scout) return;
  const rec = getParticipantRecord(actId, scoutId, act.price);

  const histHtml = rec.versements.length
    ? `<table style="width:100%; border-collapse:collapse; margin-top:8px; font-size:0.82rem;">
        <thead>
          <tr>
            <th style="border:1px solid #cbd5e1; padding:4px;">Date</th>
            <th style="border:1px solid #cbd5e1; padding:4px;">Montant</th>
            <th style="border:1px solid #cbd5e1; padding:4px;">Mode</th>
            <th style="border:1px solid #cbd5e1; padding:4px;">État / Action</th>
          </tr>
        </thead>
        <tbody>
          ${rec.versements.map((v) => `
            <tr>
              <td style="border:1px solid #cbd5e1; padding:4px;">${escapeHtml(v.date || "-")}</td>
              <td style="border:1px solid #cbd5e1; padding:4px;">${formatMoney(v.montant)}</td>
              <td style="border:1px solid #cbd5e1; padding:4px;">${escapeHtml(v.mode || "Espèces")}</td>
              <td style="border:1px solid #cbd5e1; padding:4px;">
                ${v.annule
                  ? `<span class="badge badge-red">Annulé (${escapeHtml(v.motifAnnulation || "Motif")})</span>`
                  : `<button type="button" class="btn btn-sm btn-danger" onclick="cancelActivityVersement('${actId}', '${scoutId}', '${v.id}')">Annuler</button>`}
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>`
    : `<p style="color:var(--muted); font-size:0.82rem;">Aucun versement enregistré pour le moment.</p>`;

  openModal(`Versements — ${scout.nom} ${scout.prenom}`, `
    <div style="margin-bottom:10px; padding:8px; background:#f8fafc; border-radius:6px; font-size:0.86rem;">
      <strong>${escapeHtml(act.title)}</strong><br>
      Dû : <strong>${formatMoney(rec.montant_du)}</strong> · Payé : <strong style="color:var(--success);">${formatMoney(rec.totalPaye)}</strong> · Reste : <strong style="color:var(--danger);">${formatMoney(rec.reste)}</strong>
    </div>
    <form onsubmit="saveActivityVersement(event, '${actId}', '${scoutId}')">
      <div class="form-row">
        <div class="form-group"><label>Nouveau versement (FCFA) *</label><input type="number" id="vs_montant" min="1" value="${rec.reste > 0 ? rec.reste : act.price}" required></div>
        <div class="form-group">
          <label>Mode de paiement *</label>
          <select id="vs_mode">
            <option value="Espèces">Espèces</option>
            <option value="Wave">Wave</option>
            <option value="Virement">Virement</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
        <div class="form-group"><label>Date *</label><input type="date" id="vs_date" value="${new Date().toISOString().slice(0, 10)}" required></div>
      </div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer le versement</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Fermer</button>
      </div>
    </form>
    <div style="margin-top:14px;">
      <strong>Historique des versements</strong>
      ${histHtml}
    </div>
  `);
}

async function saveActivityVersement(e, actId, scoutId) {
  e.preventDefault();
  if (!canManageFinances()) return;
  const act = getPaidActivitiesList().find((x) => x.id === actId);
  const scout = db.scouts.find((s) => s.id === scoutId);
  if (!act || !scout) return;

  const montant = Number(document.getElementById("vs_montant").value || 0);
  const mode = document.getElementById("vs_mode").value;
  const date = document.getElementById("vs_date").value || new Date().toISOString().slice(0, 10);
  if (montant <= 0) return;

  const key = `${actId}__${scoutId}`;
  const rec = getParticipantRecord(actId, scoutId, act.price);
  const versementId = uid("vers");
  const nextVersements = [
    ...rec.versements,
    { id: versementId, date, montant, mode, annule: false }
  ];

  db.activityInscriptions[key] = {
    inscribed: true,
    montant_du: rec.montant_du,
    versements: nextVersements
  };

  const updatedRec = getParticipantRecord(actId, scoutId, act.price);
  db.activityPayments[key] = updatedRec.statut === "Payé";

  const categorie = act.kind === "camp" ? "Participation camp" : "Participation activité";
  const libelle = `${act.title} — ${scout.nom} ${scout.prenom} (${mode})`;
  db.finances.unshift({
    id: uid("fin"),
    date,
    type: "entree",
    categorie,
    libelle,
    montant,
    activityId: actId,
    scoutId,
    versementId
  });

  closeModal();
  await persistDb("Versement activité/camp", `${libelle} : ${formatMoney(montant)}`);
}

async function cancelActivityVersement(actId, scoutId, versementId) {
  if (!canManageFinances()) return;
  const act = getPaidActivitiesList().find((x) => x.id === actId);
  const scout = db.scouts.find((s) => s.id === scoutId);
  if (!act || !scout) return;

  const motif = prompt("Motif de l'annulation du versement :");
  if (!motif || !motif.trim()) {
    alert("Le motif d'annulation est obligatoire pour conserver la traçabilité.");
    return;
  }

  const key = `${actId}__${scoutId}`;
  const rec = getParticipantRecord(actId, scoutId, act.price);
  const targetVers = rec.versements.find((v) => v.id === versementId);
  if (!targetVers || targetVers.annule) return;

  const nextVersements = rec.versements.map((v) =>
    v.id === versementId ? { ...v, annule: true, motifAnnulation: motif.trim(), dateAnnulation: new Date().toISOString().slice(0, 10) } : v
  );

  db.activityInscriptions[key] = {
    inscribed: true,
    montant_du: rec.montant_du,
    versements: nextVersements
  };

  const updatedRec = getParticipantRecord(actId, scoutId, act.price);
  db.activityPayments[key] = updatedRec.statut === "Payé";

  const categorie = act.kind === "camp" ? "Participation camp" : "Participation activité";
  const rev = createReversalEntry({
    categorie,
    montant: targetVers.montant,
    originalLibelle: `${act.title} — ${scout.nom} ${scout.prenom} (${targetVers.mode || "Espèces"})`,
    reason: motif.trim(),
    activityId: actId
  });
  if (rev) db.finances.unshift(rev);

  closeModal();
  await persistDb("Annulation versement activité/camp", `${act.title} — ${scout.nom} ${scout.prenom} (${motif.trim()})`);
}

function renderActivityPaymentsList() {
  if (!(canManageFinances() || isCGAdjoint())) return;
  const paidActs = getPaidActivitiesList();
  const sel = document.getElementById("paidActivitySelect");
  const tbody = document.getElementById("activityPaymentsBody");
  if (!sel || !tbody) return;

  const prev = sel.value;
  sel.innerHTML = paidActs.length
    ? paidActs.map((x) => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.title)} (${formatMoney(x.price)})</option>`).join("")
    : `<option value="">Aucune activité / camp</option>`;

  if (prev && paidActs.some((x) => x.id === prev)) sel.value = prev;
  const current = paidActs.find((x) => x.id === sel.value) || paidActs[0];

  const table = tbody.closest("table");
  if (table) {
    const theadRow = table.querySelector("thead tr");
    if (theadRow) {
      theadRow.innerHTML = `
        <th>Jeune</th>
        <th>Branche</th>
        <th>Dû / Payé / Reste</th>
        <th>Statut</th>
        <th>Actions</th>
      `;
    }
  }

  if (!current) {
    document.getElementById("activityPaymentSummary").textContent = "Ajoutez une activité ou un camp pour gérer les inscriptions et paiements.";
    tbody.innerHTML = "";
    enhanceCollapsibleTable("activityPaymentsBody", "Participations aux activités & camps", "0 inscrit");
    return;
  }

  const enrolledScouts = db.scouts.filter((s) => getParticipantRecord(current.id, s.id, current.price).inscribed);
  let totalAttendu = 0;
  let totalEncaisse = 0;
  let nbPayes = 0;
  let nbPartiels = 0;
  let nbNonPayes = 0;

  enrolledScouts.forEach((s) => {
    const rec = getParticipantRecord(current.id, s.id, current.price);
    totalAttendu += rec.montant_du;
    totalEncaisse += rec.totalPaye;
    if (rec.statut === "Payé") nbPayes++;
    else if (rec.statut === "Partiel") nbPartiels++;
    else nbNonPayes++;
  });
  const totalRestant = Math.max(0, totalAttendu - totalEncaisse);

  document.getElementById("activityPaymentSummary").innerHTML = `
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
      <div>
        Inscrits : <strong>${enrolledScouts.length}</strong> ·
        Attendu : <strong>${formatMoney(totalAttendu)}</strong> ·
        Encaissé : <strong style="color:var(--success);">${formatMoney(totalEncaisse)}</strong> ·
        Reste : <strong style="color:var(--danger);">${formatMoney(totalRestant)}</strong><br>
        <small>Payés : <strong>${nbPayes}</strong> · Partiels : <strong>${nbPartiels}</strong> · Non payés : <strong>${nbNonPayes}</strong></small>
      </div>
      <div class="actions-row">
        <button type="button" class="btn btn-sm btn-secondary" onclick="openIndividualInscriptionModal('${current.id}')">+ Inscrire un jeune</button>
        <button type="button" class="btn btn-sm btn-success" onclick="enrollAllScoutsInActivity('${current.id}')">Inscrire tous les concernés</button>
      </div>
    </div>
  `;

  tbody.innerHTML = enrolledScouts.length ? enrolledScouts.map((s) => {
    const rec = getParticipantRecord(current.id, s.id, current.price);
    const badgeClass = rec.statut === "Payé" ? "badge-green" : (rec.statut === "Partiel" ? "badge-amber" : "badge-red");
    return `
      <tr>
        <td><strong>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)}</strong></td>
        <td>${escapeHtml(s.branche)}</td>
        <td>
          Dû : ${formatMoney(rec.montant_du)}<br>
          Payé : <strong>${formatMoney(rec.totalPaye)}</strong> · Reste : <strong>${formatMoney(rec.reste)}</strong>
        </td>
        <td><span class="badge ${badgeClass}">${escapeHtml(rec.statut)}</span></td>
        <td>
          <div class="actions-row">
            <button type="button" class="btn btn-sm btn-success" onclick="openVersementModal('${current.id}', '${s.id}')">💳 Versements</button>
            <button type="button" class="btn btn-sm btn-accent" onclick="openReceiptForActivity('${s.id}', '${current.id}')">🧾 Reçu</button>
          </div>
        </td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucun jeune inscrit. Cliquez sur « Inscrire un jeune » ou « Inscrire tous les concernés ».</td></tr>`;

  enhanceCollapsibleTable("activityPaymentsBody", "Participations aux activités & camps", `${enrolledScouts.length} inscrit(s)`);
}

async function toggleActivityPaymentById(actId, scoutId) {
  openVersementModal(actId, scoutId);
}

function openReceiptForActivity(scoutId, actId) {
  const current = getPaidActivitiesList().find((x) => x.id === actId);
  const rec = current ? getParticipantRecord(actId, scoutId, current.price) : null;
  openReceiptForScout(scoutId, current ? current.title : "Activité", rec && rec.totalPaye > 0 ? rec.totalPaye : (current ? current.price : 0));
}

/* BUDGET PRÉVISIONNEL (DISTINCT DES FINANCES RÉELLES) */
function openBudgetModal(id = null) {
  if (!canManageFinances()) return;
  const existing = id ? db.budgets.find((b) => b.id === id) : null;
  const acts = getPaidActivitiesList();
  openModal(existing ? "Modifier ligne budgétaire" : "Ajouter au budget prévisionnel", `
    <form onsubmit="saveBudgetItem(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group">
          <label>Type prévisionnel *</label>
          <select id="bg_type">
            <option value="recette" ${!existing || existing.type === "recette" ? "selected" : ""}>Recette prévue</option>
            <option value="depense" ${existing && existing.type === "depense" ? "selected" : ""}>Dépense prévue</option>
          </select>
        </div>
        <div class="form-group"><label>Montant prévu (FCFA) *</label><input type="number" id="bg_montant" min="0" value="${existing ? Number(existing.montant || 0) : ""}" required></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Libellé *</label><input type="text" id="bg_libelle" value="${escapeHtml(existing ? existing.libelle : "")}" required></div>
        <div class="form-group">
          <label>Activité / Camp lié (facultatif)</label>
          <select id="bg_act">
            <option value="">Budget général</option>
            ${acts.map((a) => `<option value="${escapeHtml(a.id)}" ${existing && existing.activityId === a.id ? "selected" : ""}>${escapeHtml(a.title)}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="actions-row">
        <button type="submit" class="btn btn-success">Enregistrer</button>
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button>
      </div>
    </form>
  `);
}

async function saveBudgetItem(e, id) {
  e.preventDefault();
  if (!canManageFinances()) return;
  const payload = {
    id: id || uid("bud"),
    type: document.getElementById("bg_type").value,
    montant: Number(document.getElementById("bg_montant").value || 0),
    libelle: document.getElementById("bg_libelle").value.trim(),
    activityId: document.getElementById("bg_act").value
  };
  if (id) db.budgets = db.budgets.map((b) => (b.id === id ? payload : b));
  else db.budgets.unshift(payload);
  closeModal();
  await persistDb(id ? "Modification budget prévisionnel" : "Ajout budget prévisionnel", `${payload.libelle} (${formatMoney(payload.montant)})`);
}

async function deleteBudgetItem(id) {
  if (!canManageFinances()) return;
  db.budgets = db.budgets.filter((b) => b.id !== id);
  await persistDb("Suppression ligne budget", id);
}

function renderBudgetSection() {
  const finTable = document.getElementById("financesTableBody")?.closest("table");
  if (!finTable) return;
  let budgetCard = document.getElementById("obionBudgetCard");
  if (!budgetCard) {
    budgetCard = document.createElement("div");
    budgetCard.id = "obionBudgetCard";
    budgetCard.style.marginBottom = "14px";
    budgetCard.style.padding = "12px";
    budgetCard.style.border = "1px solid #cbd5e1";
    budgetCard.style.borderRadius = "10px";
    budgetCard.style.background = "#f8fafc";
    const anchor = document.getElementById("collapse_wrap_financesTableBody") || finTable;
    anchor.parentNode.insertBefore(budgetCard, anchor);
  }

  const recPrev = db.budgets.filter((b) => b.type === "recette").reduce((a, b) => a + Number(b.montant || 0), 0);
  const depPrev = db.budgets.filter((b) => b.type === "depense").reduce((a, b) => a + Number(b.montant || 0), 0);

  budgetCard.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
      <div>
        <strong>📊 Budget prévisionnel (distinct des opérations réelles)</strong><br>
        <small>Recettes prévues : <strong>${formatMoney(recPrev)}</strong> · Dépenses prévues : <strong>${formatMoney(depPrev)}</strong> · Solde prévu : <strong>${formatMoney(recPrev - depPrev)}</strong></small>
      </div>
      <button type="button" class="btn btn-sm btn-secondary" onclick="openBudgetModal()">+ Ligne budgétaire</button>
    </div>
    <table class="obion-responsive-table" style="width:100%; border-collapse:collapse;">
      <thead>
        <tr>
          <th>Type</th>
          <th>Libellé</th>
          <th>Montant prévu</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody id="budgetsTableBody">
        ${db.budgets.length ? db.budgets.map((b) => `
          <tr>
            <td data-label="Type">${b.type === "recette" ? `<span class="badge badge-green">Recette prévue</span>` : `<span class="badge badge-amber">Dépense prévue</span>`}</td>
            <td data-label="Libellé"><strong>${escapeHtml(b.libelle)}</strong></td>
            <td data-label="Montant">${formatMoney(b.montant)}</td>
            <td data-label="Actions">
              <button type="button" class="btn btn-sm btn-secondary" onclick="openBudgetModal('${b.id}')">Modifier</button>
              <button type="button" class="btn btn-sm btn-danger" onclick="deleteBudgetItem('${b.id}')">Suppr.</button>
            </td>
          </tr>
        `).join("") : `<tr><td colspan="4" style="text-align:center; color:var(--muted);">Aucune ligne au budget prévisionnel.</td></tr>`}
      </tbody>
    </table>
  `;
  enhanceCollapsibleTable("budgetsTableBody", "Budget prévisionnel", `${db.budgets.length} ligne(s)`);
}

function toggleFinancesSort(key) {
  if (tableSortStates.finances.key === key) {
    tableSortStates.finances.dir = tableSortStates.finances.dir === "asc" ? "desc" : "asc";
  } else {
    tableSortStates.finances.key = key;
    tableSortStates.finances.dir = "desc";
  }
  renderFinances();
}

function renderFinances() {
  if (!(canManageFinances() || isCGAdjoint())) return;
  renderWaveTresorerieBox();
  renderCotisationsSuivi();
  renderFinanceCotisationReminders();
  renderActivityPaymentsList();
  renderBudgetSection();

  const month = document.getElementById("financeMonthPicker").value || new Date().toISOString().slice(0, 7);
  const monthEntries = db.finances.filter((f) => String(f.date || "").startsWith(month));
  const entreesMois = monthEntries.filter((f) => f.type === "entree").reduce((a, b) => a + Number(b.montant || 0), 0);
  const sortiesMois = monthEntries.filter((f) => f.type === "sortie").reduce((a, b) => a + Number(b.montant || 0), 0);
  const soldeGlobal = db.finances.reduce((a, b) => a + (b.type === "entree" ? Number(b.montant || 0) : -Number(b.montant || 0)), 0);

  const cotMensJ = Number(db.settings.cot_mens_j ?? 1000);
  const unpaidMensJeunes = db.scouts.filter((s) => !db.cotisationPayments[`mens_${month}__${s.id}`]).length * cotMensJ;
  let resteActivitesTotal = 0;
  getPaidActivitiesList().forEach((act) => {
    db.scouts.forEach((s) => {
      const rec = getParticipantRecord(act.id, s.id, act.price);
      if (rec.inscribed) resteActivitesTotal += rec.reste;
    });
  });

  document.getElementById("financeKpiGrid").innerHTML = `
    <div class="kpi-box"><div class="kpi-label">Recettes réelles (${escapeHtml(month)})</div><div class="kpi-value" style="color:var(--success);">${formatMoney(entreesMois)}</div></div>
    <div class="kpi-box"><div class="kpi-label">Dépenses réelles (${escapeHtml(month)})</div><div class="kpi-value" style="color:var(--danger);">${formatMoney(sortiesMois)}</div></div>
    <div class="kpi-box"><div class="kpi-label">Solde réel global</div><div class="kpi-value">${formatMoney(soldeGlobal)}</div></div>
    <div class="kpi-box"><div class="kpi-label">Impayés (${escapeHtml(month)}) & Reste activités</div><div class="kpi-value" style="font-size:1rem;">${formatMoney(unpaidMensJeunes + resteActivitesTotal)}</div><div class="kpi-sub">Cotis. : ${formatMoney(unpaidMensJeunes)} · Act. : ${formatMoney(resteActivitesTotal)}</div></div>
  `;

  const finTbody = document.getElementById("financesTableBody");
  let finTools = document.getElementById("financesExtraToolbar");
  if (!finTools && finTbody && finTbody.closest("table")) {
    finTools = document.createElement("div");
    finTools.id = "financesExtraToolbar";
    finTools.className = "obion-toolbar";
    finTools.innerHTML = `
      <input type="text" id="finSearchInput" placeholder="Rechercher libellé / catégorie..." oninput="renderFinances()" style="width:190px;">
      <select id="finTypeFilter" onchange="renderFinances()" style="width:auto;">
        <option value="all">Toutes opérations</option>
        <option value="entree">Recettes / Entrées</option>
        <option value="sortie">Dépenses / Sorties</option>
      </select>
      <button type="button" class="btn btn-sm btn-secondary" onclick="toggleFinancesSort('date')">Tri Date</button>
      <button type="button" class="btn btn-sm btn-secondary" onclick="toggleFinancesSort('montant')">Tri Montant</button>
      <span id="finFilterCountBadge" class="badge badge-blue"></span>
    `;
    finTbody.closest("table").parentNode.insertBefore(finTools, finTbody.closest("table"));
  }

  const finQ = (document.getElementById("finSearchInput")?.value || "").trim().toLowerCase();
  const finType = document.getElementById("finTypeFilter")?.value || "all";
  let finList = [...db.finances];
  if (finType !== "all") finList = finList.filter((f) => f.type === finType);
  if (finQ) finList = finList.filter((f) => `${f.libelle} ${f.categorie} ${f.date}`.toLowerCase().includes(finQ));

  finList.sort((a, b) => {
    const dir = tableSortStates.finances.dir === "asc" ? 1 : -1;
    if (tableSortStates.finances.key === "montant") {
      return (Number(a.montant || 0) - Number(b.montant || 0)) * dir;
    }
    return String(a.date || "").localeCompare(String(b.date || "")) * dir;
  });

  const finBadge = document.getElementById("finFilterCountBadge");
  if (finBadge) finBadge.textContent = `${finList.length} opération(s)`;

  finTbody.innerHTML = finList.length ? finList.map((f) => `
    <tr>
      <td>${escapeHtml(f.date || "-")}</td>
      <td>${f.type === "entree" ? `<span class="badge badge-green">Recette</span>` : `<span class="badge badge-red">Dépense</span>`}</td>
      <td>${escapeHtml(f.categorie || "Général")}</td>
      <td><strong>${escapeHtml(f.libelle)}</strong></td>
      <td><strong>${formatMoney(f.montant)}</strong></td>
      <td>
        <div class="actions-row">
          <button type="button" class="btn btn-sm btn-secondary" onclick="openFinanceModal('${f.id}')">Modifier</button>
          <button type="button" class="btn btn-sm btn-accent" onclick="openReceiptModal('${f.id}')">Reçu</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="deleteFinanceEntry('${f.id}')">Suppr.</button>
        </div>
      </td>
    </tr>
  `).join("") : `<tr><td colspan="6" style="text-align:center; color:var(--muted);">Aucune écriture.</td></tr>`;

  enhanceCollapsibleTable("financesTableBody", "Journal financier (Recettes & Dépenses)", `${finList.length} opération(s)`);

  document.getElementById("donsTableBody").innerHTML = db.dons.length ? db.dons.map((d) => `
    <tr>
      <td>${escapeHtml(d.date || "-")}</td>
      <td><strong>${escapeHtml(d.donateur)}</strong></td>
      <td><span class="badge badge-blue">${escapeHtml(d.nature)}</span></td>
      <td>${d.nature === "Financier" ? formatMoney(d.montant) : escapeHtml(d.description || "")}</td>
      <td><button type="button" class="btn btn-sm btn-danger" onclick="deleteDon('${d.id}')">Suppr.</button></td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center; color:var(--muted);">Aucun don.</td></tr>`;

  enhanceCollapsibleTable("donsTableBody", "Registre des dons", `${db.dons.length} don(s)`);

  document.getElementById("auditLogTableBody").innerHTML = db.auditLog.length ? db.auditLog.slice(0, 30).map((l) => `
    <tr>
      <td>${escapeHtml(l.date)}</td>
      <td>${escapeHtml(l.auteur)}</td>
      <td>${escapeHtml(l.action)}</td>
      <td>${escapeHtml(l.detail)}</td>
    </tr>
  `).join("") : `<tr><td colspan="4" style="text-align:center; color:var(--muted);">Aucune trace.</td></tr>`;

  enhanceCollapsibleTable("auditLogTableBody", "Journal d'audit & traçabilité", `${db.auditLog.length} trace(s)`);
}

function openFinanceModal(id = null) {
  if (!canManageFinances()) return;
  const existing = id ? db.finances.find((f) => f.id === id) : null;
  openModal(existing ? "Modifier écriture" : "Ajouter écriture", `
    <form onsubmit="saveFinanceEntry(event, '${existing ? existing.id : ""}')">
      <div class="form-row">
        <div class="form-group"><label>Date *</label><input type="date" id="fin_date" value="${escapeHtml(existing ? existing.date : new Date().toISOString().slice(0, 10))}" required></div>
        <div class="form-group">
          <label>Type *</label>
          <select id="fin_type">
            <option value="entree" ${!existing || existing.type === "entree" ? "selected" : ""}>Entrée / Recette</option>
            <option value="sortie" ${existing && existing.type === "sortie" ? "selected" : ""}>Sortie / Dépense</option>
          </select>
        </div>
        <div class="form-group"><label>Montant (FCFA) *</label><input type="number" id="fin_montant" min="0" step="any" value="${existing ? Number(existing.montant || 0) : ""}" required></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Catégorie</label><input type="text" id="fin_cat" value="${escapeHtml(existing ? existing.categorie : "Trésorerie")}"></div>
        <div class="form-group"><label>Libellé *</label><input type="text" id="fin_libelle" value="${escapeHtml(existing ? existing.libelle : "")}" required></div>
      </div>
      <div class="actions-row"><button type="submit" class="btn btn-success">Enregistrer</button><button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button></div>
    </form>
  `);
}

async function saveFinanceEntry(e, id) {
  e.preventDefault();
  if (!canManageFinances()) return;
  const payload = {
    id: id || uid("fin"),
    date: document.getElementById("fin_date").value,
    type: document.getElementById("fin_type").value,
    montant: Number(document.getElementById("fin_montant").value || 0),
    categorie: document.getElementById("fin_cat").value.trim() || "Trésorerie",
    libelle: document.getElementById("fin_libelle").value.trim()
  };
  if (id) db.finances = db.finances.map((f) => (f.id === id ? payload : f));
  else db.finances.unshift(payload);
  closeModal();
  await persistDb(id ? "Modification écriture" : "Ajout écriture", `${payload.libelle} (${formatMoney(payload.montant)})`);
}

async function deleteFinanceEntry(id) {
  if (!canManageFinances()) return;
  if (!confirm("Supprimer cette écriture ?")) return;
  const target = db.finances.find((f) => f.id === id);
  db.finances = db.finances.filter((f) => f.id !== id);
  await persistDb("Suppression écriture", target ? target.libelle : id);
}

function openDonModal() {
  if (!canManageFinances()) return;
  openModal("Enregistrer un don", `
    <form onsubmit="saveDon(event)">
      <div class="form-row">
        <div class="form-group"><label>Donateur *</label><input type="text" id="don_donateur" required></div>
        <div class="form-group">
          <label>Nature</label>
          <select id="don_nature" onchange="toggleDonMontant()">
            <option value="Financier">Financier</option>
            <option value="En nature">En nature</option>
          </select>
        </div>
        <div class="form-group"><label>Date</label><input type="date" id="don_date" value="${new Date().toISOString().slice(0, 10)}"></div>
      </div>
      <div class="form-row">
        <div class="form-group" id="don_montant_wrap"><label>Montant (FCFA)</label><input type="number" id="don_montant" min="0" value="0"></div>
        <div class="form-group"><label>Description</label><input type="text" id="don_desc"></div>
      </div>
      <div class="actions-row"><button type="submit" class="btn btn-success">Enregistrer</button><button type="button" class="btn btn-secondary" onclick="closeModal()">Annuler</button></div>
    </form>
  `);
}

function toggleDonMontant() {
  const wrap = document.getElementById("don_montant_wrap");
  if (wrap) wrap.style.display = document.getElementById("don_nature").value === "Financier" ? "block" : "none";
}

async function saveDon(e) {
  e.preventDefault();
  if (!canManageFinances()) return;
  const donateur = document.getElementById("don_donateur").value.trim();
  const nature = document.getElementById("don_nature").value;
  const date = document.getElementById("don_date").value;
  const montant = Number(document.getElementById("don_montant").value || 0);
  const description = document.getElementById("don_desc").value.trim();

  db.dons.unshift({ id: uid("don"), donateur, nature, date, montant, description });
  if (nature === "Financier" && montant > 0) {
    db.finances.unshift({
      id: uid("fin"),
      date,
      type: "entree",
      categorie: "Don",
      libelle: `Don de ${donateur}${description ? " — " + description : ""}`,
      montant
    });
  }
  closeModal();
  await persistDb("Enregistrement don", `${donateur} (${nature})`);
}

async function deleteDon(id) {
  if (!canManageFinances()) return;
  db.dons = db.dons.filter((d) => d.id !== id);
  await persistDb("Suppression don", id);
}

/* REÇUS AVEC LOGOS GAUCHE/DROITE + CACHET */
function openReceiptModal(financeId = null) {
  if (!canManageFinances()) return;
  const f = financeId ? db.finances.find((x) => x.id === financeId) : null;
  const scoutOptions = db.scouts.map((s) => `<option value="${s.id}">${escapeHtml(s.nom)} ${escapeHtml(s.prenom)} (${escapeHtml(s.branche)})</option>`).join("");

  openModal("Générer un reçu de paiement", `
    <form onsubmit="buildReceiptPreview(event)">
      <div class="form-row">
        <div class="form-group"><label>Jeune / Membre</label><select id="rc_scout">${scoutOptions}</select></div>
        <div class="form-group">
          <label>Motif</label>
          <select id="rc_motif">
            <option value="Cotisation mensuelle">Cotisation mensuelle</option>
            <option value="Paiement d'activité">Paiement d'activité</option>
            <option value="Participation camp">Participation camp</option>
            <option value="Autre cotisation">Autre cotisation</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Montant (FCFA) *</label><input type="number" id="rc_montant" min="1" value="${f ? Number(f.montant || 0) : Number(db.settings.cot_mens_j ?? 1000)}" required></div>
        <div class="form-group"><label>Date *</label><input type="date" id="rc_date" value="${escapeHtml(f && f.date ? f.date : new Date().toISOString().slice(0, 10))}" required></div>
        <div class="form-group"><label>Précision</label><input type="text" id="rc_detail" value="${escapeHtml(f ? f.libelle : "")}"></div>
      </div>
      <button type="submit" class="btn btn-accent">Prévisualiser le reçu</button>
    </form>
    <div id="receiptPreviewArea" style="margin-top:16px;"></div>
  `);
}

function openReceiptForScout(scoutId, motifLabel, montantVal) {
  openReceiptModal();
  setTimeout(() => {
    const sel = document.getElementById("rc_scout");
    const det = document.getElementById("rc_detail");
    const mnt = document.getElementById("rc_montant");
    if (sel) sel.value = scoutId;
    if (det) det.value = motifLabel;
    if (mnt) mnt.value = montantVal;
  }, 30);
}

function buildReceiptPreview(e) {
  e.preventDefault();
  const scout = db.scouts.find((s) => s.id === document.getElementById("rc_scout").value);
  const motif = document.getElementById("rc_motif").value;
  const montant = Number(document.getElementById("rc_montant").value || 0);
  const date = document.getElementById("rc_date").value;
  const detail = document.getElementById("rc_detail").value.trim();

  const nomJeune = scout ? `${scout.nom} ${scout.prenom}` : "Membre";
  const brancheJeune = scout ? scout.branche : "";

  lastReceiptText = [
    `REÇU DE PAIEMENT — GROUPE SCOUT OBION`,
    `Date : ${date}`,
    `Membre : ${nomJeune} (${brancheJeune})`,
    `Motif : ${motif}${detail ? " — " + detail : ""}`,
    `Montant : ${formatMoney(montant)}`
  ].join("\n");

  document.getElementById("receiptPreviewArea").innerHTML = `
    <div class="receipt-box" id="printableReceiptCard">
      ${getPrintHeaderWithSideLogos("REÇU DE PAIEMENT — GROUPE OBION", `Date : ${date}`)}
      <p><strong>Membre :</strong> ${escapeHtml(nomJeune)} ${brancheJeune ? `(${escapeHtml(brancheJeune)})` : ""}</p>
      <p><strong>Motif :</strong> ${escapeHtml(motif)} ${detail ? `— ${escapeHtml(detail)}` : ""}</p>
      <p style="margin-top:8px; font-size:1.05rem;"><strong>Montant :</strong> ${formatMoney(montant)}</p>
      ${getPrintCachetHtml("REÇU TRÉSORERIE VALIDÉ")}
    </div>
    <div class="actions-row" style="margin-top:12px;">
      <button type="button" class="btn btn-sm btn-success" onclick="copyLastReceipt()">📋 Copier le reçu</button>
      <button type="button" class="btn btn-sm btn-secondary" onclick="printReceiptCard()">🖨️ Imprimer / PDF</button>
    </div>
  `;
}

function copyLastReceipt() {
  if (!lastReceiptText) return;
  navigator.clipboard?.writeText(lastReceiptText);
  alert("Reçu copié !");
}

function printReceiptCard() {
  const card = document.getElementById("printableReceiptCard");
  if (!card) return;
  triggerPrintHtml(card.outerHTML);
}

function printPointMensuel() {
  const month = document.getElementById("financeMonthPicker").value || new Date().toISOString().slice(0, 7);
  const rows = db.finances.filter((f) => String(f.date || "").startsWith(month));
  const entrees = rows.filter((f) => f.type === "entree").reduce((a, b) => a + Number(b.montant || 0), 0);
  const sorties = rows.filter((f) => f.type === "sortie").reduce((a, b) => a + Number(b.montant || 0), 0);

  triggerPrintHtml(`
    ${getPrintHeaderWithSideLogos(`POINT FINANCIER MENSUEL (${month}) — GROUPE OBION`, `Entrées : ${formatMoney(entrees)} · Sorties : ${formatMoney(sorties)} · Solde : ${formatMoney(entrees - sorties)}`)}
    <table style="width:100%; border-collapse:collapse;">
      <thead>
        <tr>
          <th style="border:1px solid #999; padding:6px;">Date</th>
          <th style="border:1px solid #999; padding:6px;">Type</th>
          <th style="border:1px solid #999; padding:6px;">Libellé</th>
          <th style="border:1px solid #999; padding:6px;">Montant</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map((r) => `
          <tr>
            <td style="border:1px solid #999; padding:6px;">${escapeHtml(r.date)}</td>
            <td style="border:1px solid #999; padding:6px;">${escapeHtml(r.type)}</td>
            <td style="border:1px solid #999; padding:6px;">${escapeHtml(r.libelle)}</td>
            <td style="border:1px solid #999; padding:6px;">${formatMoney(r.montant)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${getPrintCachetHtml("POINT MENSUEL VALIDÉ")}
  `);
}

/* ============================================================================
   9. COMMUNICATION CENTRALISÉE, RAPPELS COTISATIONS, MODÈLES & WHATSAPP (PARTIE 1)
   ============================================================================ */
function formatCurrencyAmount(val) {
  const num = Number(val || 0);
  if (!num || num <= 0) return "";
  return `${num.toLocaleString("fr-FR")} FCFA`;
}

function renderDynamicMessage(templateText, context = {}) {
  const vars = {
    nom_parent: String(context.nom_parent || "").trim(),
    nom_jeune: String(context.nom_jeune || "").trim(),
    branche: String(context.branche || "").trim(),
    montant_du: String(context.montant_du || "").trim(),
    date_limite: String(context.date_limite || "").trim(),
    nom_activite: String(context.nom_activite || "").trim(),
    lieu: String(context.lieu || "").trim(),
    heure: String(context.heure || "").trim()
  };

  let output = String(templateText || "");
  Object.entries(vars).forEach(([key, value]) => {
    const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, "gi");
    output = output.replace(regex, value);
  });

  output = output.replace(/\{\{[^}]*\}\}/g, "");
  output = output
    .replace(/\(\s*\)/g, "")
    .replace(/\s+([,.;:!?])/g, "$1")
    .replace(/:\s*([.;!?]|$)/g, "$1")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return output;
}

function getScoutUnpaidBreakdown(scout, cotTypeFilter = "all") {
  const items = [];
  const currentMonth =
    document.getElementById("financeMonthPicker")?.value ||
    new Date().toISOString().slice(0, 7);

  if (cotTypeFilter === "all" || cotTypeFilter === "nationale") {
    const mntNat = Number((db.settings && db.settings.cot_j_total) ?? 2500);
    const isNatPaid = scout.cotisation_annuelle === "paye";
    if (!isNatPaid && mntNat > 0) {
      items.push({
        kind: "nationale",
        label: "Cotisation nationale",
        due: mntNat,
        paid: 0,
        remaining: mntNat
      });
    }
  }

  if (cotTypeFilter === "all" || cotTypeFilter === "mensuelle") {
    const mntMensDefault = Number((db.settings && db.settings.cot_mens_j) ?? 1000);
    const mensOptions = [
      { id: `mens_${currentMonth}`, label: `Cotisation mensuelle (${currentMonth})`, montant: mntMensDefault },
      ...((db.cotisationsCustom || []).map((c) => ({
        id: c.id,
        label: c.titre || "Cotisation",
        montant: Number(c.montant || 0)
      })))
    ];

    mensOptions.forEach((opt) => {
      const paidKey = `${opt.id}__${scout.id}`;
      const isPaid = Boolean((db.cotisationPayments || {})[paidKey]);
      if (!isPaid && opt.montant > 0) {
        items.push({
          kind: "mensuelle",
          label: opt.label,
          due: opt.montant,
          paid: 0,
          remaining: opt.montant
        });
      }
    });
  }

  if (cotTypeFilter === "all" || cotTypeFilter === "activite") {
    const paidActs = getPaidActivitiesList();
    paidActs.forEach((act) => {
      const rec = getParticipantRecord(act.id, scout.id, act.price);
      if (rec && rec.inscribed && rec.reste > 0) {
        items.push({
          kind: "activite",
          label: act.title,
          due: rec.montant_du,
          paid: rec.totalPaye,
          remaining: rec.reste
        });
      }
    });
  }

  const totalRemaining = items.reduce((sum, it) => sum + Number(it.remaining || 0), 0);
  return {
    items,
    totalRemaining,
    hasDebt: totalRemaining > 0,
    summaryText: items.map((i) => `${i.label}: ${formatCurrencyAmount(i.remaining)}`).join(" | ")
  };
}

function buildRecipientEntries({
  mode = "all_parents",
  branches = [],
  scoutIds = [],
  chefIds = [],
  activityId = "",
  singleParentKey = "",
  debtType = "all",
  dueDate = "",
  activityContext = null
}) {
  const scouts = getScopedScouts();
  const chefs = getScopedChefs();

  let targetScouts = [];
  let targetChefs = [];
  const scoutDebtMap = new Map();

  if (mode === "all_parents") {
    targetScouts = [...scouts];
  } else if (mode === "one_branch") {
    const br = branches[0] || "";
    targetScouts = scouts.filter((s) => s.branche === br);
  } else if (mode === "multi_branch") {
    const setBr = new Set(branches);
    targetScouts = scouts.filter((s) => setBr.has(s.branche));
  } else if (mode === "selected_scouts") {
    const setIds = new Set(scoutIds);
    targetScouts = scouts.filter((s) => setIds.has(s.id));
  } else if (mode === "debtors") {
    scouts.forEach((s) => {
      const debt = getScoutUnpaidBreakdown(s, debtType);
      if (debt.hasDebt) {
        targetScouts.push(s);
        scoutDebtMap.set(s.id, debt);
      }
    });
  } else if (mode === "chefs_only") {
    targetChefs = chefIds.length
      ? chefs.filter((c) => chefIds.includes(c.id))
      : [...chefs];
  } else if (mode === "activity_linked") {
    const actObj =
      activityContext ||
      (activityId ? findProgrammeItemAnyStore(activityId)?.raw : null);
    if (actObj) {
      const resolved = resolveParticipantsForActivity(actObj);
      targetScouts = resolved.scouts;
      targetChefs = resolved.chefs;
      activityContext = actObj;
    }
  } else if (mode === "single_parent") {
    targetScouts = scouts.filter((s) => {
      const parentName = String(s.parent_nom || "").trim() || `Parent de ${s.prenom} ${s.nom}`;
      const key = `${String(s.parent_tel || "").trim()}__${parentName}`;
      return key === singleParentKey;
    });
  }

  const parentGroups = new Map();
  const invalidContacts = [];

  targetScouts.forEach((sc) => {
    const phoneInfo = inspectPhoneNumber(sc.parent_tel);
    const parentName = String(sc.parent_nom || "").trim() || `Parent de ${sc.prenom} ${sc.nom}`;
    const groupKey = phoneInfo.valid
      ? `phone_${phoneInfo.normalized}__${parentName.toLowerCase()}`
      : `invalid_scout_${sc.id}`;

    if (!phoneInfo.valid) {
      invalidContacts.push({
        recipientType: "parent",
        name: parentName,
        scoutName: `${sc.prenom} ${sc.nom}`,
        branche: sc.branche,
        rawPhone: sc.parent_tel || "",
        reason: phoneInfo.reason
      });
    }

    const debtInfo = scoutDebtMap.get(sc.id) || getScoutUnpaidBreakdown(sc, debtType);

    if (!parentGroups.has(groupKey)) {
      parentGroups.set(groupKey, {
        id: `rcp_parent_${groupKey}`,
        recipientType: "parent",
        parentName,
        phoneRaw: sc.parent_tel || "",
        phoneNormalized: phoneInfo.normalized,
        phoneValid: phoneInfo.valid,
        phoneReason: phoneInfo.reason,
        scouts: [],
        totalDue: 0,
        branches: new Set()
      });
    }

    const grp = parentGroups.get(groupKey);
    grp.scouts.push({
      id: sc.id,
      nom: sc.nom,
      prenom: sc.prenom,
      fullName: `${sc.prenom} ${sc.nom}`.trim(),
      branche: sc.branche || "",
      remainingDue: debtInfo.totalRemaining,
      debtDetails: debtInfo.summaryText
    });
    grp.branches.add(sc.branche || "");
    grp.totalDue += Number(debtInfo.totalRemaining || 0);
  });

  const entries = [];

  parentGroups.forEach((grp) => {
    const joinedJeunesNames = grp.scouts.map((x) => x.fullName).join(", ");
    const joinedBranches = Array.from(grp.branches).filter(Boolean).join(", ");
    const actTitle = activityContext ? (activityContext.titre || activityContext.nom || "") : "";
    const actLieu = activityContext ? (activityContext.lieu || "") : "";
    const actHeure = activityContext ? (activityContext.heure_debut || "") : "";
    const effectiveDate =
      dueDate ||
      (activityContext ? (activityContext.date_debut || activityContext.date || "") : "");

    entries.push({
      id: grp.id,
      recipientType: "parent",
      recipientName: grp.parentName,
      phoneRaw: grp.phoneRaw,
      phoneNormalized: grp.phoneNormalized,
      phoneValid: grp.phoneValid,
      phoneReason: grp.phoneReason,
      branche: joinedBranches,
      scoutsCount: grp.scouts.length,
      scoutsNames: joinedJeunesNames,
      contextVars: {
        nom_parent: grp.parentName,
        nom_jeune: joinedJeunesNames,
        branche: joinedBranches,
        montant_du: mode === "debtors" ? formatCurrencyAmount(grp.totalDue) : "",
        date_limite: effectiveDate,
        nom_activite: actTitle,
        lieu: actLieu,
        heure: actHeure
      }
    });
  });

  targetChefs.forEach((ch) => {
    const phoneInfo = inspectPhoneNumber(ch.tel);
    if (!phoneInfo.valid) {
      invalidContacts.push({
        recipientType: "chef",
        name: ch.nom,
        scoutName: "",
        branche: ch.branche || "Groupe",
        rawPhone: ch.tel || "",
        reason: phoneInfo.reason
      });
    }

    const actTitle = activityContext ? (activityContext.titre || activityContext.nom || "") : "";
    const actLieu = activityContext ? (activityContext.lieu || "") : "";
    const actHeure = activityContext ? (activityContext.heure_debut || "") : "";
    const effectiveDate =
      dueDate ||
      (activityContext ? (activityContext.date_debut || activityContext.date || "") : "");

    entries.push({
      id: `rcp_chef_${ch.id}`,
      recipientType: "chef",
      recipientName: ch.nom,
      phoneRaw: ch.tel || "",
      phoneNormalized: phoneInfo.normalized,
      phoneValid: phoneInfo.valid,
      phoneReason: phoneInfo.reason,
      branche: ch.branche || "Groupe",
      scoutsCount: 0,
      scoutsNames: "",
      contextVars: {
        nom_parent: ch.nom,
        nom_jeune: "",
        branche: ch.branche || "Groupe",
        montant_du: "",
        date_limite: effectiveDate,
        nom_activite: actTitle,
        lieu: actLieu,
        heure: actHeure
      }
    });
  });

  return {
    entries,
    validEntries: entries.filter((e) => e.phoneValid),
    invalidContacts,
    totalRawTargets: targetScouts.length + targetChefs.length
  };
}

function openTemplateManagerModal(templateId = null) {
  const tpl = templateId
    ? (db.messageTemplates || []).find((t) => t.id === templateId)
    : null;

  const listHtml = (db.messageTemplates || [])
    .map(
      (m) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px; border:1px solid #e2e8f0; border-radius:6px; margin-bottom:6px; background:#f8fafc;">
        <div>
          <strong>${escapeHtml(m.titre)}</strong> <span class="badge badge-blue">${escapeHtml(m.type || "modèle")}</span>
          <div style="font-size:0.78rem; color:#475569; margin-top:2px;">${escapeHtml(m.contenu)}</div>
        </div>
        <div class="actions-row">
          <button type="button" class="btn btn-sm btn-secondary" onclick="openTemplateManagerModal('${m.id}')">Modifier</button>
          <button type="button" class="btn btn-sm btn-danger" onclick="deleteMessageTemplate('${m.id}')">Suppr.</button>
        </div>
      </div>
    `
    )
    .join("");

  openModal(
    tpl ? "Modifier un modèle de message" : "Bibliothèque de modèles de messages",
    `
    <form onsubmit="saveMessageTemplate(event, '${tpl ? tpl.id : ""}')">
      <div class="form-row">
        <div class="form-group">
          <label>Titre du modèle *</label>
          <input type="text" id="tpl_titre" value="${escapeHtml(tpl ? tpl.titre : "")}" required>
        </div>
        <div class="form-group">
          <label>Type / Catégorie</label>
          <input type="text" id="tpl_type" value="${escapeHtml(tpl ? tpl.type : "general")}" placeholder="ex: convocation, rappel_cotisation...">
        </div>
      </div>
      <div class="form-group">
        <label>Contenu du modèle *</label>
        <textarea id="tpl_contenu" rows="4" required>${escapeHtml(tpl ? tpl.contenu : "")}</textarea>
        <small style="color:#475569;">Variables supportées : {{nom_parent}}, {{nom_jeune}}, {{branche}}, {{montant_du}}, {{date_limite}}, {{nom_activite}}, {{lieu}}, {{heure}}</small>
      </div>
      <div class="actions-row" style="margin-bottom:14px;">
        <button type="submit" class="btn btn-success">${tpl ? "Enregistrer les modifications" : "Ajouter le modèle"}</button>
        ${tpl ? `<button type="button" class="btn btn-secondary" onclick="openTemplateManagerModal(null)">Nouveau modèle</button>` : ""}
        <button type="button" class="btn btn-secondary" onclick="closeModal()">Fermer</button>
      </div>
    </form>
    <div style="border-top:1px solid #e2e8f0; padding-top:10px; max-height:240px; overflow-y:auto;">
      <strong>Modèles enregistrés (${(db.messageTemplates || []).length})</strong>
      <div style="margin-top:8px;">${listHtml}</div>
    </div>
  `
  );
}

async function saveMessageTemplate(e, id) {
  e.preventDefault();
  const titre = document.getElementById("tpl_titre").value.trim();
  const type = document.getElementById("tpl_type").value.trim() || "general";
  const contenu = document.getElementById("tpl_contenu").value.trim();
  if (!titre || !contenu) return;

  if (id) {
    db.messageTemplates = (db.messageTemplates || []).map((t) =>
      t.id === id ? { ...t, titre, type, contenu } : t
    );
  } else {
    const newId = uid("tpl");
    db.messageTemplates = [...(db.messageTemplates || []), { id: newId, titre, type, contenu }];
    commState.selectedTemplateId = newId;
  }

  openTemplateManagerModal(null);
  await persistDb(id ? "Modification modèle message" : "Ajout modèle message", titre);
}

async function deleteMessageTemplate(id) {
  if (!confirm("Supprimer ce modèle de message ?")) return;
  db.messageTemplates = (db.messageTemplates || []).filter((t) => t.id !== id);
  if (commState.selectedTemplateId === id && db.messageTemplates.length) {
    commState.selectedTemplateId = db.messageTemplates[0].id;
  }
  openTemplateManagerModal(null);
  await persistDb("Suppression modèle message", id);
}

function createCampaignFromSpec({
  motif,
  communicationType = "general",
  templateText,
  recipientSpec,
  activityId = "",
  scheduledFor = ""
}) {
  const built = buildRecipientEntries(recipientSpec);
  const author = currentUser
    ? `${String(currentUser.role || "").toUpperCase()}${currentUser.branche ? " (" + currentUser.branche + ")" : ""}`
    : "Responsable Obion";

  const items = built.validEntries.map((entry, idx) => {
    const personalizedMessage = renderDynamicMessage(templateText, entry.contextVars);
    const waLink =
      entry.phoneValid && entry.phoneNormalized
        ? `https://wa.me/${entry.phoneNormalized}?text=${encodeURIComponent(personalizedMessage)}`
        : "";

    return {
      id: uid("msg"),
      index: idx + 1,
      recipientId: entry.id,
      recipientType: entry.recipientType,
      recipientName: entry.recipientName,
      branche: entry.branche,
      scoutsNames: entry.scoutsNames,
      phoneRaw: entry.phoneRaw,
      phoneNormalized: entry.phoneNormalized,
      phoneValid: entry.phoneValid,
      phoneReason: entry.phoneReason,
      message: personalizedMessage,
      waLink,
      status: "pret",
      updatedAt: new Date().toLocaleString("fr-FR")
    };
  });

  const campaign = {
    id: uid("camp_comm"),
    createdAt: new Date().toLocaleString("fr-FR"),
    createdAtIso: new Date().toISOString(),
    scheduledFor: scheduledFor || "",
    author,
    motif: motif || "Communication Groupe Obion",
    communicationType,
    activityId: activityId || "",
    status: "active",
    isPreparationPlan: false,
    manualHold: false,
    preparedAt: new Date().toISOString(),
    invalidCount: built.invalidContacts.length,
    invalidContacts: built.invalidContacts,
    items
  };

  db.communicationCampaigns = [campaign, ...(db.communicationCampaigns || [])];
  commState.activeCampaignId = campaign.id;
  commState.activeQueueIndex = 0;
  return campaign;
}

function getActivityDaysRemaining(activityId) {
  if (!activityId) return null;
  const found = findProgrammeItemAnyStore(activityId);
  const raw = found && found.raw ? found.raw : null;
  const dateStr = raw ? (raw.date_debut || raw.date || "") : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const [ty, tm, td] = [new Date().getFullYear(), new Date().getMonth() + 1, new Date().getDate()];
  const targetUtc = Date.UTC(y, m - 1, d);
  const todayUtc = Date.UTC(ty, tm - 1, td);
  return Math.round((targetUtc - todayUtc) / 86400000);
}

function getActivityPlanStatus(activityId) {
  const days = getActivityDaysRemaining(activityId);
  if (days === null) return "en_attente";
  if (days < 0) return "terminee";
  return days <= 28 ? "a_preparer" : "en_attente";
}

function refreshActivityCampaignPlanStatuses() {
  let changed = false;
  (db.communicationCampaigns || []).forEach((campaign) => {
    if (!campaign.isPreparationPlan || campaign.preparedAt) return;
    if (campaign.manualHold) {
      if (campaign.status !== "en_attente") { campaign.status = "en_attente"; changed = true; }
      return;
    }
    const nextStatus = getActivityPlanStatus(campaign.activityId);
    if (campaign.status !== nextStatus) {
      campaign.status = nextStatus;
      campaign.statusUpdatedAt = new Date().toISOString();
      changed = true;
    }
  });
  return changed;
}

function createActivityCampaignPlan({ activityObj, motif, communicationType, templateText, recipientSpec }) {
  const existing = (db.communicationCampaigns || []).find((c) =>
    c.activityId === activityObj.id && c.communicationType === communicationType
  );
  if (existing) return existing;
  const author = currentUser
    ? `${String(currentUser.role || "").toUpperCase()}${currentUser.branche ? " (" + currentUser.branche + ")" : ""}`
    : "Responsable Obion";
  const plan = {
    id: uid("camp_comm"),
    createdAt: new Date().toLocaleString("fr-FR"),
    createdAtIso: new Date().toISOString(),
    author,
    motif: motif || "Communication Groupe Obion",
    communicationType,
    activityId: activityObj.id,
    activityTitle: activityObj.titre || activityObj.nom || "Activité",
    activityDateAtCreation: activityObj.date_debut || activityObj.date || "",
    status: getActivityPlanStatus(activityObj.id),
    statusUpdatedAt: new Date().toISOString(),
    manualHold: false,
    isPreparationPlan: true,
    preparedAt: "",
    recipientSpec: cloneSafe(recipientSpec),
    templateText: templateText || "",
    invalidCount: 0,
    invalidContacts: [],
    items: []
  };
  db.communicationCampaigns = [plan, ...(db.communicationCampaigns || [])];
  return plan;
}

function preparePlannedActivityCampaign(campaignId) {
  const campaign = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!campaign || !campaign.isPreparationPlan) return false;
  if (campaign.manualHold) {
    alert("Cette campagne est en attente manuelle. Réactivez-la avant de préparer les messages.");
    return false;
  }
  const built = buildRecipientEntries(campaign.recipientSpec || {});
  if (!built.validEntries.length) {
    alert("Aucun destinataire avec un numéro WhatsApp valide n'a été trouvé pour cette campagne.");
    return false;
  }
  campaign.items = built.validEntries.map((entry, idx) => {
    const personalizedMessage = renderDynamicMessage(campaign.templateText || "", entry.contextVars);
    const waLink = entry.phoneValid && entry.phoneNormalized
      ? `https://wa.me/${entry.phoneNormalized}?text=${encodeURIComponent(personalizedMessage)}`
      : "";
    return {
      id: uid("msg"), index: idx + 1, recipientId: entry.id,
      recipientType: entry.recipientType, recipientName: entry.recipientName,
      branche: entry.branche, scoutsNames: entry.scoutsNames,
      phoneRaw: entry.phoneRaw, phoneNormalized: entry.phoneNormalized,
      phoneValid: entry.phoneValid, phoneReason: entry.phoneReason,
      message: personalizedMessage, waLink, status: "pret",
      updatedAt: new Date().toLocaleString("fr-FR")
    };
  });
  campaign.invalidCount = built.invalidContacts.length;
  campaign.invalidContacts = built.invalidContacts;
  campaign.isPreparationPlan = false;
  campaign.preparedAt = new Date().toISOString();
  campaign.status = "active";
  campaign.statusUpdatedAt = campaign.preparedAt;
  campaign.scheduledFor = "";
  commState.activeCampaignId = campaign.id;
  commState.activeQueueIndex = 0;
  return true;
}

async function prepareActivityCampaign(campaignId) {
  if (!preparePlannedActivityCampaign(campaignId)) return;
  const campaign = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  await persistDb("Préparation manuelle campagne activité", `${campaign?.motif || campaignId} (${campaign?.items?.length || 0} destinataire(s))`);
}

async function setActivityCampaignHold(campaignId, hold) {
  const campaign = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!campaign || !campaign.activityId) return;
  campaign.manualHold = !!hold;
  campaign.status = hold
    ? "en_attente"
    : (campaign.isPreparationPlan ? getActivityPlanStatus(campaign.activityId) : "active");
  campaign.statusUpdatedAt = new Date().toISOString();
  await persistDb(hold ? "Mise en attente manuelle campagne" : "Réactivation manuelle campagne", campaign.motif);
  renderCommunicationHub();
}

function prepareConvocationsForSavedActivity(activityObj, { prepareNow = false, forceReady = false } = {}) {
  const resolved = resolveParticipantsForActivity(activityObj);
  const title = activityObj.titre || activityObj.nom || "Activité";
  const dateStr = activityObj.date_debut || activityObj.date || "";
  const createdPlans = [];

  if (resolved.scouts.length > 0) {
    const tplParent = activityObj.categorie === "camp"
      ? (db.messageTemplates || DEFAULT_MESSAGE_TEMPLATES).find((t) => t.id === "tpl_camp")
      : activityObj.categorie === "sortie"
        ? (db.messageTemplates || DEFAULT_MESSAGE_TEMPLATES).find((t) => t.id === "tpl_sortie")
        : (db.messageTemplates || DEFAULT_MESSAGE_TEMPLATES).find((t) => t.id === "tpl_convoc_act");
    const plan = createActivityCampaignPlan({
      activityObj, motif: `Convocation (Parents) — ${title}`,
      communicationType: "convocation",
      templateText: tplParent ? tplParent.contenu : DEFAULT_MESSAGE_TEMPLATES[2].contenu,
      recipientSpec: { mode: "selected_scouts", scoutIds: resolved.scouts.map((s) => s.id), dueDate: dateStr, activityContext: activityObj }
    });
    createdPlans.push(plan);
  }

  if (resolved.chefs.length > 0) {
    const tplChef = (db.messageTemplates || DEFAULT_MESSAGE_TEMPLATES).find((t) => t.id === "tpl_convoc_chef");
    const plan = createActivityCampaignPlan({
      activityObj, motif: `Convocation (Chefs) — ${title}`,
      communicationType: "convocation_chefs",
      templateText: tplChef ? tplChef.contenu : DEFAULT_MESSAGE_TEMPLATES[3].contenu,
      recipientSpec: { mode: "chefs_only", chefIds: resolved.chefs.map((c) => c.id), dueDate: dateStr, activityContext: activityObj }
    });
    createdPlans.push(plan);
  }

  if (prepareNow) {
    createdPlans.forEach((plan) => {
      if (plan.isPreparationPlan && !plan.manualHold) preparePlannedActivityCampaign(plan.id);
    });
  }
  return createdPlans;
}

async function triggerConvocationsForItem(itemId) {
  if (isAumonier()) return;
  const found = findProgrammeItemAnyStore(itemId);
  if (!found) return;
  prepareConvocationsForSavedActivity(found.raw);
  await persistDb("Mise à disposition convocations activité", found.raw.titre || found.raw.nom || itemId);
  switchTab("annonces");
}

function syncCommInputsFromDom() {
  const modeEl = document.getElementById("commRecipientMode");
  if (modeEl) commState.recipientMode = modeEl.value;

  const tplEl = document.getElementById("commTemplateSelect");
  if (tplEl) commState.selectedTemplateId = tplEl.value;

  const msgEl = document.getElementById("commMessageEditor");
  if (msgEl) commState.customMessage = msgEl.value;

  const motifEl = document.getElementById("commMotifInput");
  if (motifEl) commState.motif = motifEl.value;

  const debtEl = document.getElementById("commDebtType");
  if (debtEl) commState.debtType = debtEl.value;

  const dueEl = document.getElementById("commDueDate");
  if (dueEl) commState.dueDate = dueEl.value;

  const schedEl = document.getElementById("commScheduleDate");
  if (schedEl) commState.scheduleDate = schedEl.value;

  const actEl = document.getElementById("commActivitySelect");
  if (actEl) commState.selectedActivityId = actEl.value;

  const singleParentEl = document.getElementById("commSingleParentSelect");
  if (singleParentEl) commState.selectedSingleParentKey = singleParentEl.value;

  const brChecks = Array.from(document.querySelectorAll(".comm-branch-chk:checked"));
  if (brChecks.length || document.querySelector(".comm-branch-chk")) {
    commState.selectedBranches = brChecks.map((cb) => cb.value);
  }

  const scChecks = Array.from(document.querySelectorAll(".comm-scout-chk:checked"));
  if (scChecks.length || document.querySelector(".comm-scout-chk")) {
    commState.selectedScoutIds = scChecks.map((cb) => cb.value);
  }

  const chChecks = Array.from(document.querySelectorAll(".comm-chef-chk:checked"));
  if (chChecks.length || document.querySelector(".comm-chef-chk")) {
    commState.selectedChefIds = chChecks.map((cb) => cb.value);
  }
}

function updateCommunicationPreview() {
  const preview = document.getElementById("commMessagePreview");
  if (!preview) return;
  const spec = buildRecipientEntries({
    mode: commState.recipientMode,
    branches: commState.selectedBranches,
    scoutIds: commState.selectedScoutIds,
    chefIds: commState.selectedChefIds,
    activityId: commState.selectedActivityId,
    singleParentKey: commState.selectedSingleParentKey,
    debtType: commState.debtType,
    dueDate: commState.dueDate
  });
  const vars = spec.validEntries.length ? spec.validEntries[0].contextVars : {
    nom_parent: "Parent", nom_jeune: "Jeune", branche: "Groupe", date_limite: commState.dueDate || ""
  };
  preview.textContent = renderDynamicMessage(commState.customMessage, vars);
}

async function prepareCommunicationCampaign() {
  syncCommInputsFromDom();
  const tpl = (db.messageTemplates || []).find((t) => t.id === commState.selectedTemplateId);
  const rawTemplate =
    (commState.customMessage && commState.customMessage.trim()) ||
    (tpl ? tpl.contenu : "");

  if (!rawTemplate.trim()) {
    alert("Veuillez saisir ou sélectionner un modèle de message.");
    return;
  }

  const preCheck = buildRecipientEntries({
    mode: commState.recipientMode,
    branches: commState.selectedBranches,
    scoutIds: commState.selectedScoutIds,
    chefIds: commState.selectedChefIds,
    activityId: commState.selectedActivityId,
    singleParentKey: commState.selectedSingleParentKey,
    debtType: commState.debtType,
    dueDate: commState.dueDate
  });
  if (!preCheck.validEntries.length) {
    alert("Aucun destinataire avec un numéro WhatsApp valide n'a été trouvé pour cette sélection.");
    return;
  }

  const motifInput = document.getElementById("commMotifInput")?.value.trim();
  const motif = motifInput || commState.motif || (tpl ? tpl.titre : "Communication");
  commState.motif = motif;
  const isReminder = commState.recipientMode === "debtors";

  const campaign = createCampaignFromSpec({
    motif,
    communicationType: isReminder ? `rappel_${commState.debtType}` : (tpl ? tpl.type : "general"),
    templateText: rawTemplate,
    recipientSpec: {
      mode: commState.recipientMode,
      branches: commState.selectedBranches,
      scoutIds: commState.selectedScoutIds,
      chefIds: commState.selectedChefIds,
      activityId: commState.selectedActivityId,
      singleParentKey: commState.selectedSingleParentKey,
      debtType: commState.debtType,
      dueDate: commState.dueDate
    },
    activityId: commState.recipientMode === "activity_linked" ? commState.selectedActivityId : "",
    scheduledFor: commState.scheduleDate
  });

  if (commState.scheduleDate) {
    db.reminderSchedules = [
      {
        id: uid("sched"),
        campaignId: campaign.id,
        createdAt: new Date().toLocaleString("fr-FR"),
        dueDate: commState.dueDate || "",
        scheduledFor: commState.scheduleDate,
        debtType: commState.debtType,
        motif,
        recipientsCount: campaign.items.length
      },
      ...(db.reminderSchedules || [])
    ];
  }

  await persistDb(
    isReminder ? "Préparation rappels cotisation" : "Préparation campagne WhatsApp",
    `${motif} (${campaign.items.length} destinataire(s))`
  );
}

async function openSingleWhatsAppMessage(campaignId, itemId) {
  const camp = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!camp || camp.isPreparationPlan || camp.status === "en_attente") return;
  const item = camp.items.find((m) => m.id === itemId);
  if (!item) return;

  if (!item.phoneValid || !item.waLink) {
    alert(`Numéro indisponible pour ${item.recipientName} (${item.phoneReason || "manquant"}).`);
    return;
  }

  item.status = "ouvert_wa";
  item.updatedAt = new Date().toLocaleString("fr-FR");
  commState.activeCampaignId = camp.id;
  const currentIdx = camp.items.findIndex((m) => m.id === itemId);
  const nextReadyIdx = camp.items.findIndex((m, i) => i > currentIdx && m.status === "pret" && m.phoneValid && m.waLink);
  const fallbackReadyIdx = camp.items.findIndex((m) => m.status === "pret" && m.phoneValid && m.waLink);
  commState.activeQueueIndex = nextReadyIdx >= 0 ? nextReadyIdx : (fallbackReadyIdx >= 0 ? fallbackReadyIdx : Math.max(0, currentIdx));

  window.open(item.waLink, "_blank", "noopener,noreferrer");
  await persistDb("Ouverture lien WhatsApp", `${camp.motif} → ${item.recipientName}`);
}

async function openNextReadyWhatsAppMessage(campaignId) {
  const camp = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!camp || camp.status === "en_attente" || !camp.items.length) return;
  const current = camp.items[commState.activeQueueIndex];
  const target = (current && current.status === "pret" && current.phoneValid && current.waLink)
    ? current
    : camp.items.find((m) => m.status === "pret" && m.phoneValid && m.waLink);
  if (!target) {
    alert("Tous les messages prêts de cette campagne ont déjà été ouverts ou traités.");
    return;
  }
  await openSingleWhatsAppMessage(campaignId, target.id);
}

async function confirmAllOpenedWhatsAppMessages(campaignId) {
  const camp = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!camp || camp.status === "en_attente") return;
  let updated = 0;
  const nowStr = new Date().toLocaleString("fr-FR");
  camp.items.forEach((m) => {
    if (m.status === "ouvert_wa") {
      m.status = "confirme_manuel";
      m.updatedAt = nowStr;
      updated += 1;
    }
  });
  if (!updated) {
    alert("Aucun message à l'état « Ouvert dans WhatsApp » à confirmer.");
    return;
  }
  await persistDb("Confirmation groupée WhatsApp", `${camp.motif} (${updated} message(s))`);
}

async function setCampaignItemStatus(campaignId, itemId, nextStatus) {
  const camp = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!camp) return;
  const item = camp.items.find((m) => m.id === itemId);
  if (!item) return;

  item.status = nextStatus;
  item.updatedAt = new Date().toLocaleString("fr-FR");
  await persistDb("Mise à jour état message WhatsApp", `${item.recipientName} → ${nextStatus}`);
}

function stepActiveCampaignQueue(delta) {
  const camp = getActiveCampaign();
  if (!camp || !camp.items.length) return;
  const nextIdx = Math.max(0, Math.min(camp.items.length - 1, commState.activeQueueIndex + delta));
  commState.activeQueueIndex = nextIdx;
  renderCommunicationHub();
}

function resumeUnfinishedCampaign(campaignId) {
  const camp = (db.communicationCampaigns || []).find((c) => c.id === campaignId);
  if (!camp || camp.isPreparationPlan || camp.status === "en_attente") return;
  commState.activeCampaignId = camp.id;
  const firstPendingIdx = camp.items.findIndex(
    (m) => m.status !== "confirme_manuel" && m.status !== "annule"
  );
  commState.activeQueueIndex = firstPendingIdx >= 0 ? firstPendingIdx : 0;
  renderCommunicationHub();
}

function getActiveCampaign() {
  const list = db.communicationCampaigns || [];
  if (!commState.activeCampaignId) return null;
  const active = list.find((c) => c.id === commState.activeCampaignId) || null;
  return active && active.status !== "en_attente" && !active.isPreparationPlan ? active : null;
}

function closeActiveCampaign() {
  commState.activeCampaignId = null;
  commState.activeQueueIndex = 0;
  renderCommunicationHub();
}

function getUniqueParentsList() {
  const map = new Map();
  getScopedScouts().forEach((s) => {
    const parentName = String(s.parent_nom || "").trim() || `Parent de ${s.prenom} ${s.nom}`;
    const telRaw = String(s.parent_tel || "").trim();
    const key = `${telRaw}__${parentName}`;
    if (!map.has(key)) {
      map.set(key, {
        key,
        label: `${parentName} (${telRaw || "sans tél"}) — ${s.prenom} ${s.nom}`
      });
    }
  });
  return Array.from(map.values());
}

function renderCommunicationHub() {
  if (isAumonier()) return;
  const annoncesTab = document.getElementById("tab-annonces");
  if (!annoncesTab) return;

  let hub = document.getElementById("scoutManagerCommHub");
  if (!hub) {
    hub = document.createElement("div");
    hub.id = "scoutManagerCommHub";
    hub.style.marginTop = "14px";
    annoncesTab.appendChild(hub);
  }

  const branches = getAllBranchesForSelection();
  const templates = db.messageTemplates || DEFAULT_MESSAGE_TEMPLATES;
  const activeTpl = templates.find((t) => t.id === commState.selectedTemplateId) || templates[0];
  if (!commState.motif && activeTpl) commState.motif = activeTpl.titre;
  if (!commState.customMessage && activeTpl) {
    commState.customMessage = activeTpl.contenu;
  }

  const allActivities = getProgrammeAnnuelItems("all", "all");
  const uniqueParents = getUniqueParentsList();
  if (!commState.selectedSingleParentKey && uniqueParents.length) {
    commState.selectedSingleParentKey = uniqueParents[0].key;
  }
  if (!commState.selectedActivityId && allActivities.length) {
    commState.selectedActivityId = allActivities[0].id;
  }

  const previewSpec = buildRecipientEntries({
    mode: commState.recipientMode,
    branches: commState.selectedBranches,
    scoutIds: commState.selectedScoutIds,
    chefIds: commState.selectedChefIds,
    activityId: commState.selectedActivityId,
    singleParentKey: commState.selectedSingleParentKey,
    debtType: commState.debtType,
    dueDate: commState.dueDate
  });

  const sampleRendered = previewSpec.validEntries.length
    ? renderDynamicMessage(commState.customMessage, previewSpec.validEntries[0].contextVars)
    : renderDynamicMessage(commState.customMessage, {
        nom_parent: "Parent",
        nom_jeune: "Jeune",
        branche: "Groupe",
        date_limite: commState.dueDate || ""
      });

  const activeCamp = getActiveCampaign();
  const queueItems = activeCamp ? activeCamp.items : [];
  const safeIdx = queueItems.length
    ? Math.max(0, Math.min(queueItems.length - 1, commState.activeQueueIndex))
    : 0;
  const currentQueueItem = queueItems[safeIdx] || null;

  const filteredCampaigns = (db.communicationCampaigns || []).filter((c) => {
    if (commState.historyFilterDate && !String(c.createdAtIso || c.createdAt || "").includes(commState.historyFilterDate)) {
      return false;
    }
    if (commState.historyFilterType !== "all" && c.communicationType !== commState.historyFilterType) {
      return false;
    }
    if (commState.historyFilterBranch !== "all") {
      const hasBr = (c.items || []).some((m) =>
        String(m.branche || "").toLowerCase().includes(commState.historyFilterBranch.toLowerCase())
      );
      if (!hasBr) return false;
    }
    if (commState.historyFilterRecipient && commState.historyFilterRecipient.trim()) {
      const q = commState.historyFilterRecipient.trim().toLowerCase();
      const matchRec = (c.items || []).some(
        (m) =>
          String(m.recipientName || "").toLowerCase().includes(q) ||
          String(m.scoutsNames || "").toLowerCase().includes(q) ||
          String(c.motif || "").toLowerCase().includes(q)
      );
      if (!matchRec) return false;
    }
    return true;
  });

  hub.innerHTML = `
    <div class="card" style="border:1px solid #cbd5e1; border-radius:10px; padding:16px; background:#ffffff;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
        <div>
          <h3 style="margin:0; color:#1b4332;">📣 Centre de Communication & Rappels WhatsApp</h3>
          <small style="color:#475569;">Pour les activités : suivi créé en attente, passage automatique à « À préparer » à J-28, puis préparation manuelle des messages. Aucun message n'est généré ni envoyé automatiquement. Les campagnes mises en attente manuellement restent bloquées jusqu'à réactivation.</small>
        </div>
        <button type="button" class="btn btn-sm btn-secondary" onclick="openTemplateManagerModal()">📚 Gérer les modèles (${templates.length})</button>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>1. Cible des destinataires</label>
          <select id="commRecipientMode" onchange="commState.recipientMode = this.value; renderCommunicationHub();">
            <option value="all_parents" ${commState.recipientMode === "all_parents" ? "selected" : ""}>Tous les parents</option>
            <option value="one_branch" ${commState.recipientMode === "one_branch" ? "selected" : ""}>Parents d'une branche précise</option>
            <option value="multi_branch" ${commState.recipientMode === "multi_branch" ? "selected" : ""}>Parents de plusieurs branches</option>
            <option value="selected_scouts" ${commState.recipientMode === "selected_scouts" ? "selected" : ""}>Parents de jeunes sélectionnés</option>
            <option value="single_parent" ${commState.recipientMode === "single_parent" ? "selected" : ""}>Un parent précis</option>
            <option value="debtors" ${commState.recipientMode === "debtors" ? "selected" : ""}>Parents de jeunes avec cotisation impayée / partielle</option>
            <option value="chefs_only" ${commState.recipientMode === "chefs_only" ? "selected" : ""}>Chefs uniquement</option>
            <option value="activity_linked" ${commState.recipientMode === "activity_linked" ? "selected" : ""}>Destinataires liés à une activité / camp</option>
          </select>
        </div>

        <div class="form-group">
          <label>2. Modèle de message</label>
          <select id="commTemplateSelect" onchange="commState.selectedTemplateId = this.value; const t = (db.messageTemplates||[]).find(x=>x.id===this.value); if(t){ commState.customMessage = t.contenu; commState.motif = t.titre; } renderCommunicationHub();">
            ${templates.map((t) => `<option value="${escapeHtml(t.id)}" ${t.id === activeTpl.id ? "selected" : ""}>${escapeHtml(t.titre)}</option>`).join("")}
          </select>
        </div>

        <div class="form-group">
          <label>Motif / Objet</label>
          <input type="text" id="commMotifInput" value="${escapeHtml(commState.motif || (activeTpl ? activeTpl.titre : "Communication"))}" oninput="commState.motif = this.value">
        </div>
      </div>

      ${
        commState.recipientMode === "one_branch"
          ? `<div class="form-group">
              <label>Branche ciblée</label>
              <select onchange="commState.selectedBranches = this.value ? [this.value] : []; renderCommunicationHub();">
                ${branches.map((b) => `<option value="${escapeHtml(b)}" ${commState.selectedBranches[0] === b ? "selected" : ""}>${escapeHtml(b)}</option>`).join("")}
              </select>
            </div>`
          : ""
      }

      ${
        commState.recipientMode === "multi_branch"
          ? `<div class="form-group">
              <label>Branches sélectionnées</label>
              <div style="display:flex; flex-wrap:wrap; gap:10px; padding:8px; background:#f8fafc; border-radius:6px;">
                ${branches.map((b) => {
                  const checked = commState.selectedBranches.includes(b);
                  return `<label style="display:inline-flex; align-items:center; gap:5px; cursor:pointer;">
                    <input type="checkbox" class="comm-branch-chk" value="${escapeHtml(b)}" ${checked ? "checked" : ""} onchange="syncCommInputsFromDom(); renderCommunicationHub();">
                    ${escapeHtml(b)}
                  </label>`;
                }).join("")}
              </div>
            </div>`
          : ""
      }

      ${
        commState.recipientMode === "selected_scouts"
          ? `<div class="form-group">
              <label>Sélectionner les jeunes concernés</label>
              <div style="max-height:150px; overflow-y:auto; display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:6px; padding:8px; border:1px solid #e2e8f0; border-radius:6px;">
                ${getScopedScouts().map((s) => {
                  const checked = commState.selectedScoutIds.includes(s.id);
                  return `<label style="display:flex; align-items:center; gap:6px; font-size:0.84rem; cursor:pointer;">
                    <input type="checkbox" class="comm-scout-chk" value="${escapeHtml(s.id)}" ${checked ? "checked" : ""} onchange="syncCommInputsFromDom(); renderCommunicationHub();">
                    <span>${escapeHtml(s.nom)} ${escapeHtml(s.prenom)} <small>(${escapeHtml(s.branche)})</small></span>
                  </label>`;
                }).join("")}
              </div>
            </div>`
          : ""
      }

      ${
        commState.recipientMode === "chefs_only"
          ? `<div class="form-group">
              <label>Chefs à convoquer (laisser vide = tous les chefs)</label>
              <div style="max-height:130px; overflow-y:auto; display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:6px; padding:8px; border:1px solid #e2e8f0; border-radius:6px;">
                ${getScopedChefs().map((c) => {
                  const checked = commState.selectedChefIds.includes(c.id);
                  return `<label style="display:flex; align-items:center; gap:6px; font-size:0.84rem; cursor:pointer;">
                    <input type="checkbox" class="comm-chef-chk" value="${escapeHtml(c.id)}" ${checked ? "checked" : ""} onchange="syncCommInputsFromDom(); renderCommunicationHub();">
                    <span>${escapeHtml(c.nom)} <small>(${escapeHtml(c.branche || "Groupe")})</small></span>
                  </label>`;
                }).join("")}
              </div>
            </div>`
          : ""
      }

      ${
        commState.recipientMode === "single_parent"
          ? `<div class="form-group">
              <label>Parent précis</label>
              <select id="commSingleParentSelect" onchange="commState.selectedSingleParentKey = this.value; renderCommunicationHub();">
                ${uniqueParents.map((p) => `<option value="${escapeHtml(p.key)}" ${commState.selectedSingleParentKey === p.key ? "selected" : ""}>${escapeHtml(p.label)}</option>`).join("")}
              </select>
            </div>`
          : ""
      }

      ${
        commState.recipientMode === "activity_linked"
          ? `<div class="form-group">
              <label>Activité ou camp lié</label>
              <select id="commActivitySelect" onchange="commState.selectedActivityId = this.value; renderCommunicationHub();">
                ${allActivities.map((a) => `<option value="${escapeHtml(a.id)}" ${commState.selectedActivityId === a.id ? "selected" : ""}>${escapeHtml(a.titre || a.nom || "")} (${escapeHtml(a.date_debut || a.date || "")})</option>`).join("")}
              </select>
            </div>`
          : ""
      }

      ${
        commState.recipientMode === "debtors"
          ? `<div class="form-row" style="background:#fffbeb; border:1px solid #fcd34d; padding:10px; border-radius:8px; margin-bottom:10px;">
              <div class="form-group">
                <label>Type de cotisation impayée / partielle</label>
                <select id="commDebtType" onchange="commState.debtType = this.value; renderCommunicationHub();">
                  <option value="all" ${commState.debtType === "all" ? "selected" : ""}>Toutes cotisations (Nationale + Mensuelle + Activités)</option>
                  <option value="nationale" ${commState.debtType === "nationale" ? "selected" : ""}>Cotisation nationale uniquement</option>
                  <option value="mensuelle" ${commState.debtType === "mensuelle" ? "selected" : ""}>Cotisation mensuelle uniquement</option>
                  <option value="activite" ${commState.debtType === "activite" ? "selected" : ""}>Participations activités / camps</option>
                </select>
              </div>
              <div class="form-group">
                <label>Date limite / échéance ({{date_limite}})</label>
                <input type="date" id="commDueDate" value="${escapeHtml(commState.dueDate)}" onchange="commState.dueDate = this.value; renderCommunicationHub();">
              </div>
              <div class="form-group">
                <label>Programmer une préparation / rappel (optionnel)</label>
                <input type="datetime-local" id="commScheduleDate" value="${escapeHtml(commState.scheduleDate)}" onchange="commState.scheduleDate = this.value;">
              </div>
            </div>`
          : `<div class="form-row">
              <div class="form-group">
                <label>Date / Échéance ({{date_limite}})</label>
                <input type="date" id="commDueDate" value="${escapeHtml(commState.dueDate)}" onchange="commState.dueDate = this.value; renderCommunicationHub();">
              </div>
              <div class="form-group">
                <label>Planification / Échéance mémo (optionnel)</label>
                <input type="datetime-local" id="commScheduleDate" value="${escapeHtml(commState.scheduleDate)}" onchange="commState.scheduleDate = this.value;">
              </div>
            </div>`
      }

      <div class="form-group">
        <label>Message (champs dynamiques : {{nom_parent}}, {{nom_jeune}}, {{branche}}, {{montant_du}}, {{date_limite}}, {{nom_activite}}, {{lieu}}, {{heure}})</label>
        <textarea id="commMessageEditor" rows="3" oninput="commState.customMessage = this.value; updateCommunicationPreview();">${escapeHtml(commState.customMessage)}</textarea>
      </div>

      <div style="padding:10px; background:#f1f5f9; border-radius:8px; margin-bottom:12px; font-size:0.86rem;">
        <div>
          <strong>Destinataires uniques prêts :</strong> <span class="badge badge-green">${previewSpec.validEntries.length}</span>
          (Cibles brutes : <strong>${previewSpec.totalRawTargets}</strong> · Parents dédoublonnés par foyer/téléphone avec jeunes regroupés)
        </div>
        ${
          previewSpec.invalidContacts.length
            ? `<div style="margin-top:6px; color:#991b1b; background:#fef2f2; border:1px solid #fecaca; padding:6px 8px; border-radius:6px;">
                ⚠️ <strong>${previewSpec.invalidContacts.length} contact(s) sans numéro ou invalide(s) :</strong>
                ${previewSpec.invalidContacts.map((ic) => `${escapeHtml(ic.name)} (${escapeHtml(ic.reason)})`).join(" · ")}
              </div>`
            : `<div style="margin-top:4px; color:#166534;">✅ Tous les destinataires ciblés ont un numéro exploitable.</div>`
        }
        <div style="margin-top:8px; padding:8px; background:#ffffff; border:1px dashed #94a3b8; border-radius:6px;">
          <small style="color:#475569; font-weight:700;">Aperçu du 1er message personnalisé :</small>
          <div id="commMessagePreview" style="margin-top:3px; color:#0f172a;">${escapeHtml(sampleRendered)}</div>
        </div>
      </div>

      <div class="actions-row" style="margin-bottom:18px;">
        <button type="button" class="btn btn-success" onclick="prepareCommunicationCampaign()">
          🚀 Préparer la campagne WhatsApp (${previewSpec.validEntries.length} destinataire(s))
        </button>
      </div>

      ${activeCamp ? renderActiveCampaignQueueHtml(activeCamp, currentQueueItem, safeIdx) : ""}
      ${renderCommunicationHistoryHtml(filteredCampaigns)}
    </div>
  `;
}

function renderActiveCampaignQueueHtml(camp, currentItem, idx) {
  const counts = {
    pret: camp.items.filter((i) => i.status === "pret").length,
    ouvert_wa: camp.items.filter((i) => i.status === "ouvert_wa").length,
    confirme_manuel: camp.items.filter((i) => i.status === "confirme_manuel").length,
    annule: camp.items.filter((i) => i.status === "annule").length
  };

  const statusBadge = (st) => {
    const meta = WHATSAPP_ITEM_STATES.find((s) => s.id === st) || WHATSAPP_ITEM_STATES[0];
    return `<span class="badge ${meta.badge}">${escapeHtml(meta.label)}</span>`;
  };

  return `
    <div style="border:1px solid #86efac; background:#f0fdf4; border-radius:10px; padding:12px; margin-bottom:16px;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
        <div>
          <strong>📱 Campagne active : ${escapeHtml(camp.motif)}</strong>
          <div style="font-size:0.78rem; color:#334155;">
            Préparée le ${escapeHtml(camp.createdAt)} par ${escapeHtml(camp.author)} ·
            Prêts : <strong>${counts.pret}</strong> · Ouverts WA : <strong>${counts.ouvert_wa}</strong> ·
            Confirmés manuellement : <strong>${counts.confirme_manuel}</strong> · Annulés : <strong>${counts.annule}</strong>
          </div>
        </div>
        <div class="actions-row">
          ${counts.pret > 0 ? `<button type="button" class="btn btn-sm btn-success" onclick="openNextReadyWhatsAppMessage('${camp.id}')">⚡ Ouvrir le suivant prêt (${counts.pret})</button>` : ""}
          ${counts.ouvert_wa > 0 ? `<button type="button" class="btn btn-sm btn-accent" onclick="confirmAllOpenedWhatsAppMessages('${camp.id}')">✓ Confirmer tous les ouverts (${counts.ouvert_wa})</button>` : ""}
          <button type="button" class="btn btn-sm btn-secondary" onclick="closeActiveCampaign()">Fermer cette campagne</button>
          <button type="button" class="btn btn-sm btn-secondary" onclick="stepActiveCampaignQueue(-1)" ${idx <= 0 ? "disabled" : ""}>◀ Précédent</button>
          <span class="badge badge-blue">${idx + 1} / ${camp.items.length}</span>
          <button type="button" class="btn btn-sm btn-secondary" onclick="stepActiveCampaignQueue(1)" ${idx >= camp.items.length - 1 ? "disabled" : ""}>Suivant ▶</button>
        </div>
      </div>

      ${
        currentItem
          ? `<div style="background:#ffffff; border:1px solid #cbd5e1; border-radius:8px; padding:10px; margin-bottom:10px;">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:6px;">
                <div>
                  <strong>${escapeHtml(currentItem.recipientName)}</strong>
                  ${currentItem.scoutsNames ? `<small style="color:#475569;">(Jeunes : ${escapeHtml(currentItem.scoutsNames)} · ${escapeHtml(currentItem.branche)})</small>` : `<small style="color:#475569;">(${escapeHtml(currentItem.branche)})</small>`}
                  · <small>${escapeHtml(currentItem.phoneRaw || "Numéro manquant")}</small>
                </div>
                ${statusBadge(currentItem.status)}
              </div>
              <div style="margin:8px 0; padding:8px; background:#f8fafc; border-radius:6px; font-size:0.86rem;">
                ${escapeHtml(currentItem.message)}
              </div>
              <div class="actions-row">
                ${
                  currentItem.phoneValid && currentItem.waLink
                    ? `<button type="button" class="btn btn-sm btn-success" onclick="openSingleWhatsAppMessage('${camp.id}', '${currentItem.id}')">💬 Ouvrir dans WhatsApp</button>`
                    : `<span class="badge badge-red">Numéro invalide/absent</span>`
                }
                <button type="button" class="btn btn-sm btn-accent" onclick="setCampaignItemStatus('${camp.id}', '${currentItem.id}', 'confirme_manuel')">✓ Confirmer envoi manuellement</button>
                <button type="button" class="btn btn-sm btn-secondary" onclick="setCampaignItemStatus('${camp.id}', '${currentItem.id}', 'pret')">Marquer non envoyé (Prêt)</button>
                <button type="button" class="btn btn-sm btn-danger" onclick="setCampaignItemStatus('${camp.id}', '${currentItem.id}', 'annule')">Annuler</button>
              </div>
            </div>`
          : ""
      }

      <div style="max-height:220px; overflow-y:auto;">
        <table class="obion-responsive-table" style="width:100%; border-collapse:collapse; font-size:0.82rem; background:#fff;">
          <thead>
            <tr>
              <th>Destinataire</th>
              <th>Jeunes / Branche</th>
              <th>État</th>
              <th>Actions rapides</th>
            </tr>
          </thead>
          <tbody>
            ${camp.items.map((m, mIdx) => `
              <tr>
                <td data-label="Destinataire"><strong>${escapeHtml(m.recipientName)}</strong><br><small>${escapeHtml(m.phoneRaw || "-")}</small></td>
                <td data-label="Jeunes / Branche">${escapeHtml(m.scoutsNames || m.branche || "-")}</td>
                <td data-label="État">${statusBadge(m.status)}</td>
                <td data-label="Actions">
                  <div class="actions-row">
                    <button type="button" class="btn btn-sm btn-secondary" onclick="commState.activeCampaignId='${camp.id}'; commState.activeQueueIndex=${mIdx}; renderCommunicationHub();">Voir</button>
                    ${m.phoneValid && m.waLink ? `<button type="button" class="btn btn-sm btn-success" onclick="openSingleWhatsAppMessage('${camp.id}', '${m.id}')">WA</button>` : ""}
                    <button type="button" class="btn btn-sm btn-accent" onclick="setCampaignItemStatus('${camp.id}', '${m.id}', 'confirme_manuel')">Confirmé</button>
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderCommunicationHistoryHtml(campaigns) {
  const branches = getAllBranchesForSelection();
  return `
    <div style="border-top:1px solid #e2e8f0; padding-top:14px;">
      <h4 style="margin:0 0 10px;">🗂️ Historique et suivi des communications (${campaigns.length})</h4>
      <div class="obion-toolbar">
        <input type="date" value="${escapeHtml(commState.historyFilterDate)}" onchange="commState.historyFilterDate = this.value; renderCommunicationHub();" title="Filtrer par date">
        <select onchange="commState.historyFilterBranch = this.value; renderCommunicationHub();" style="width:auto;">
          <option value="all">Toutes branches</option>
          ${branches.map((b) => `<option value="${escapeHtml(b)}" ${commState.historyFilterBranch === b ? "selected" : ""}>${escapeHtml(b)}</option>`).join("")}
        </select>
        <select onchange="commState.historyFilterType = this.value; renderCommunicationHub();" style="width:auto;">
          <option value="all">Tous types</option>
          <option value="rappel_all">Rappels (toutes cotisations)</option>
          <option value="rappel_nationale">Rappel cotisation nationale</option>
          <option value="rappel_mensuelle">Rappel cotisation mensuelle</option>
          <option value="convocation">Convocation activité</option>
          <option value="convocation_chefs">Convocation chefs</option>
          <option value="general">Information générale</option>
        </select>
        <input type="text" placeholder="Filtrer par destinataire / motif..." value="${escapeHtml(commState.historyFilterRecipient)}" oninput="commState.historyFilterRecipient = this.value; renderCommunicationHub();" style="width:190px;">
      </div>

      ${
        campaigns.length
          ? campaigns.slice(0, 20).map((c) => {
              const confirmed = (c.items || []).filter((i) => i.status === "confirme_manuel").length;
              const cancelled = (c.items || []).filter((i) => i.status === "annule").length;
              const hasPending = (c.items || []).some((i) => i.status !== "confirme_manuel" && i.status !== "annule");
              return `
                <div style="border:1px solid #e2e8f0; border-radius:8px; padding:10px; margin-bottom:8px; background:#f8fafc;">
                  <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px;">
                    <div>
                      <strong>${escapeHtml(c.motif)}</strong>
                      <span class="badge badge-blue" style="margin-left:6px;">${escapeHtml(c.communicationType)}</span>
                      <div style="font-size:0.78rem; color:#475569; margin-top:2px;">
                        Date : <strong>${escapeHtml(c.createdAt)}</strong> ·
                        Responsable : <strong>${escapeHtml(c.author)}</strong> ·
                        ${c.activityId ? `Activité : <strong>${escapeHtml(c.activityTitle || "Liée à une activité")}</strong> · ` : ""}
                        Statut : <strong>${c.manualHold ? "En attente — pause manuelle" : c.isPreparationPlan ? (c.status === "a_preparer" ? "À préparer" : c.status === "terminee" ? "Activité passée" : "En attente de J-28") : "Messages préparés"}</strong> ·
                        Destinataires : <strong>${(c.items || []).length}</strong> ·
                        Confirmés manuellement : <strong style="color:#166534;">${confirmed}</strong> ·
                        Annulés : <strong style="color:#991b1b;">${cancelled}</strong>
                      </div>
                    </div>
                    <div class="actions-row">
                      ${c.activityId ? `
                        ${c.manualHold
                          ? `<button type="button" class="btn btn-sm btn-success" onclick="setActivityCampaignHold('${c.id}', false)">↻ Réactiver</button>`
                          : `<button type="button" class="btn btn-sm btn-secondary" onclick="setActivityCampaignHold('${c.id}', true)">⏸ Mettre en attente</button>`}
                        ${c.isPreparationPlan && c.status === "a_preparer" && !c.manualHold ? `<button type="button" class="btn btn-sm btn-success" onclick="prepareActivityCampaign('${c.id}')">✉ Préparer les messages</button>` : ""}
                      ` : (hasPending ? `<button type="button" class="btn btn-sm btn-success" onclick="resumeUnfinishedCampaign('${c.id}')">▶ Reprendre la campagne</button>` : `<button type="button" class="btn btn-sm btn-secondary" onclick="resumeUnfinishedCampaign('${c.id}')">Inspecter</button>`)}
                    </div>
                  </div>
                </div>
              `;
            }).join("")
          : `<p style="color:var(--muted); font-size:0.86rem;">Aucune communication correspondante dans l'historique.</p>`
      }
    </div>
  `;
}

/* Compatibilité avec les anciens sélecteurs d'annonces */
function applyAnnonceTemplate() {
  const tplEl = document.getElementById("annonceTemplateSelect");
  const msgEl = document.getElementById("annonceMessageInput");
  if (!tplEl || !msgEl) return;
  const tpl = tplEl.value;
  if (tpl === "convocation") {
    msgEl.value = "Bonjour chers parents (Groupe OBION), votre enfant est convoqué à la réunion scoute ce samedi. Tenue complète exigée.";
  } else if (tpl === "cotisation") {
    msgEl.value = "Bonjour chers parents (Groupe OBION), merci de régulariser la cotisation scoute de votre enfant auprès de la trésorerie.";
  } else if (tpl === "tenue") {
    msgEl.value = "Bonjour chers parents (Groupe OBION), nous vous rappelons de compléter la tenue scoute de votre enfant pour les prochaines sorties.";
  }
  renderAnnonceRecipients();
}

function renderAnnonceRecipients() {
  if (isAumonier()) return;
  const targetEl = document.getElementById("annonceTargetSelect");
  const body = document.getElementById("annonceRecipientsBody");
  if (!targetEl || !body) return;

  const target = targetEl.value;
  const msg = (document.getElementById("annonceMessageInput")?.value || "").trim();
  const baseScouts = getScopedScouts();
  let rows = [];

  if (target === "chefs") {
    rows = getScopedChefs().map((c) => ({
      nom: c.nom,
      sub: c.fonction || "Chef",
      contact: c.nom,
      tel: c.tel
    }));
  } else {
    const filtered = target === "tous_parents" ? baseScouts : baseScouts.filter((s) => s.branche === target);
    rows = filtered.map((s) => ({
      nom: `${s.nom} ${s.prenom}`,
      sub: s.branche,
      contact: s.parent_nom || "Parent",
      tel: s.parent_tel
    }));
  }

  body.innerHTML = rows.length ? rows.map((r) => {
    const waPhone = normalizeWaPhone(r.tel);
    const waHref = waPhone ? `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}` : "";
    return `
      <tr>
        <td><strong>${escapeHtml(r.nom)}</strong></td>
        <td>${escapeHtml(r.sub)}</td>
        <td>${escapeHtml(r.contact)} — ${escapeHtml(r.tel || "Absent")}</td>
        <td>${waHref ? `<a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-success">WhatsApp</a>` : `<span class="badge badge-gray">Sans numéro</span>`}</td>
      </tr>
    `;
  }).join("") : `<tr><td colspan="4" style="text-align:center; color:var(--muted);">Aucun destinataire.</td></tr>`;

  enhanceCollapsibleTable("annonceRecipientsBody", "Envoi rapide direct (ancien tableau)", `${rows.length} destinataire(s)`);
}

function copyAnnonceMessage() {
  const txt = document.getElementById("annonceMessageInput").value || "";
  if (!txt.trim()) return;
  navigator.clipboard?.writeText(txt);
  alert("Message copié !");
}

/* 10. PARAMÈTRES (CG UNIQUEMENT) */
function setValIfExists(id, value) {
  const el = document.getElementById(id);
  // Certains champs peuvent être absents selon la version HTML.
  // Ne jamais affecter .value à une référence DOM inexistante.
  if (!el || !("value" in el)) return false;
  el.value = value == null ? "" : String(value);
  return true;
}

function getValIfExists(id, fallback = "") {
  const el = document.getElementById(id);
  return el && ("value" in el) ? el.value : fallback;
}

function renderSettingsInputs() {
  if (!isCG()) return;

  // Évite une erreur si un ancien HTML en cache ne contient pas le formulaire.
  const settingsForm = document.getElementById("settingsForm");
  if (!settingsForm) {
    console.warn("Formulaire settingsForm absent : paramètres non préremplis pour ce rendu.");
    return;
  }

  const s = db.settings || {};
  const pins = s.pins || {};

  setValIfExists("cfg_cg_nom", s.cg_nom || "");
  setValIfExists("cfg_cg_tel", s.cg_tel || "");
  setValIfExists("cfg_paroisse", s.paroisse || "");
  setValIfExists("cfg_wave_url", s.wave_url || "");
  setValIfExists("cfg_logo_app", s.logo_app || "logo-app.jpg");
  setValIfExists("cfg_logo_district", s.logo_district || "logo-district.jpg");
  setValIfExists("cfg_logo_groupe", s.logo_groupe || "logo.jpg");

  setValIfExists("cfg_cot_j_total", Number(s.cot_j_total ?? 2500));
  setValIfExists("cfg_cot_j_ascci", Number(s.cot_j_ascci ?? 2085));
  setValIfExists("cfg_cot_j_groupe", Number(s.cot_j_groupe ?? 415));
  setValIfExists("cfg_cot_mens_j", Number(s.cot_mens_j ?? 1000));
  setValIfExists("cfg_cot_mens_chef", Number(s.cot_mens_chef ?? 2000));

  setValIfExists("cfg_pin_cg", pins.cg || "1111");
  setValIfExists("cfg_pin_fin", pins.financier || "2222");
  setValIfExists("cfg_pin_cu", pins.cu || "3333");
  setValIfExists("cfg_cachet_actif", String(s.cachet_actif ?? true));

  const pinCuEl = document.getElementById("cfg_pin_cu");
  if (!document.getElementById("cfg_aumonier_nom") && pinCuEl && pinCuEl.closest(".form-row")) {
    const extraRow = document.createElement("div");
    extraRow.className = "form-row";
    extraRow.innerHTML = `
      <div class="form-group"><label for="cfg_aumonier_nom">Nom de l'Aumônier</label><input type="text" id="cfg_aumonier_nom"></div>
      <div class="form-group"><label for="cfg_pin_aumonier">Code PIN Aumônier</label><input type="text" id="cfg_pin_aumonier"></div>
      <div class="form-group"><label for="cfg_cot_mens_chef">Cotisation mensuelle Chefs (FCFA)</label><input type="number" id="cfg_cot_mens_chef" min="0"></div>
    `;
    pinCuEl.closest(".form-row").after(extraRow);
  }

  setValIfExists("cfg_aumonier_nom", s.aumonier_nom || "Aumônier du Groupe Obion");
  setValIfExists("cfg_pin_aumonier", pins.aumonier || "4444");
  setValIfExists("cfg_cot_mens_chef", Number(s.cot_mens_chef ?? 2000));
}

async function saveSettings(e) {
  e.preventDefault();
  if (!isCG()) return;
  const prev = db.settings || {};
  db.settings = {
    ...prev,
    cg_nom: getValIfExists("cfg_cg_nom", prev.cg_nom || "").trim(),
    cg_tel: getValIfExists("cfg_cg_tel", prev.cg_tel || "").trim(),
    aumonier_nom: getValIfExists("cfg_aumonier_nom", prev.aumonier_nom || "Aumônier du Groupe Obion").trim(),
    paroisse: getValIfExists("cfg_paroisse", prev.paroisse || "").trim(),
    wave_url: getValIfExists("cfg_wave_url", prev.wave_url || "").trim(),
    logo_app: getValIfExists("cfg_logo_app", prev.logo_app || "logo-app.jpg").trim() || "logo-app.jpg",
    logo_district: getValIfExists("cfg_logo_district", prev.logo_district || "logo-district.jpg").trim() || "logo-district.jpg",
    logo_groupe: getValIfExists("cfg_logo_groupe", prev.logo_groupe || "logo.jpg").trim() || "logo.jpg",
    cot_j_total: Number(getValIfExists("cfg_cot_j_total", prev.cot_j_total ?? 2500) || 0),
    cot_j_ascci: Number(getValIfExists("cfg_cot_j_ascci", prev.cot_j_ascci ?? 2085) || 0),
    cot_j_groupe: Number(getValIfExists("cfg_cot_j_groupe", prev.cot_j_groupe ?? 415) || 0),
    cot_mens_j: Number(getValIfExists("cfg_cot_mens_j", prev.cot_mens_j ?? 1000) || 0),
    cot_mens_chef: Number(getValIfExists("cfg_cot_mens_chef", prev.cot_mens_chef ?? 2000) || 0),
    cachet_actif: getValIfExists("cfg_cachet_actif", String(prev.cachet_actif ?? true)) === "true",
    pins: {
      ...(prev.pins || {}),
      cg: getValIfExists("cfg_pin_cg", prev.pins?.cg || "1111").trim() || "1111",
      financier: getValIfExists("cfg_pin_fin", prev.pins?.financier || "2222").trim() || "2222",
      cu: getValIfExists("cfg_pin_cu", prev.pins?.cu || "3333").trim() || "3333",
      aumonier: getValIfExists("cfg_pin_aumonier", prev.pins?.aumonier || "4444").trim() || "4444"
    }
  };
  await persistDb("Mise à jour paramètres", "Configuration du groupe");
  alert("Paramètres enregistrés !");
}

function exportJsonBackup() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `sauvegarde_obion_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
}

async function importJsonBackup(event) {
  if (!isCG()) return;
  const file = event.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    db = normalizeDb(JSON.parse(text));
    await persistDb("Import sauvegarde JSON", file.name);
    alert("Sauvegarde importée !");
  } catch (err) {
    alert("Fichier JSON invalide.");
  }
}

/* MODALE */
function getModalElement() {
  let modal = document.getElementById("genericModal") || document.getElementById("modalBackdrop");

  // Si une ancienne version de index.html ne contient pas la modale,
  // la recréer pour éviter toute erreur sur modal.style.
  if (!modal && document.body) {
    modal = document.createElement("div");
    modal.id = "genericModal";
    modal.className = "modal-backdrop no-print";
    modal.style.display = "none";
    modal.style.position = "fixed";
    modal.style.inset = "0";
    modal.style.zIndex = "200";
    modal.style.alignItems = "center";
    modal.style.justifyContent = "center";
    modal.style.padding = "16px";
    modal.style.background = "rgba(15, 23, 42, 0.55)";
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
    document.body.appendChild(modal);
  }
  return modal;
}

function ensureModalParts(modal) {
  if (!modal) return { titleEl: null, bodyEl: null };

  let card = modal.querySelector(".modal-card");
  if (!card) {
    card = document.createElement("div");
    card.className = "modal-card";
    card.style.background = "#fff";
    card.style.borderRadius = "14px";
    card.style.width = "100%";
    card.style.maxWidth = "720px";
    card.style.maxHeight = "90vh";
    card.style.overflowY = "auto";
    card.style.padding = "22px";
    modal.appendChild(card);
  }

  let header = card.querySelector(".modal-header");
  if (!header) {
    header = document.createElement("div");
    header.className = "modal-header";
    header.style.display = "flex";
    header.style.alignItems = "center";
    header.style.justifyContent = "space-between";
    header.style.marginBottom = "14px";
    card.appendChild(header);
  }

  let titleEl = document.getElementById("modalTitle");
  if (!titleEl || !card.contains(titleEl)) {
    titleEl = document.createElement("h3");
    titleEl.id = "modalTitle";
    titleEl.textContent = "Fenêtre";
    header.appendChild(titleEl);
  }

  if (!header.querySelector("button")) {
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "btn btn-sm btn-secondary";
    closeButton.textContent = "✕";
    closeButton.addEventListener("click", closeModal);
    header.appendChild(closeButton);
  }

  let bodyEl = document.getElementById("modalBody");
  if (!bodyEl || !card.contains(bodyEl)) {
    bodyEl = document.createElement("div");
    bodyEl.id = "modalBody";
    card.appendChild(bodyEl);
  }

  return { titleEl, bodyEl };
}

function openModal(title, htmlContent) {
  const modal = getModalElement();
  if (!modal) {
    console.error("Impossible de créer ou retrouver la fenêtre modale.");
    return false;
  }

  const { titleEl, bodyEl } = ensureModalParts(modal);
  if (!titleEl || !bodyEl) {
    console.error("Structure interne de la fenêtre modale indisponible.");
    return false;
  }

  titleEl.textContent = title || "Fenêtre";
  bodyEl.innerHTML = htmlContent || "";
  modal.style.display = "flex";
  modal.classList.add("open");
  return true;
}

function closeModal() {
  const modal = getModalElement();
  if (!modal) return;
  modal.classList.remove("open");
  modal.style.display = "none";
}



/* ============================================================================
   SCOUT MANAGER — OBJECTIFS, RAPPORTS, MISSIONS ET DÉLÉGATIONS
   Extension non destructive du document Firestore erp_obion/groupe_principal.
   ============================================================================ */

function isCGAdjoint() { return Boolean(currentUser && currentUser.role === "cg_adjoint"); }
function getCurrentChefRecord() {
  if (!currentUser || !currentUser.chefId) return null;
  return (db.chefs || []).find((c) => c.id === currentUser.chefId) || null;
}
function getCurrentUnitFunction() {
  return String((currentUser && currentUser.chefFonction) || (getCurrentChefRecord() || {}).fonction || "Chef d'Unité").trim();
}
function isChefUnite() { return Boolean(isCU() && getCurrentUnitFunction() === "Chef d'Unité"); }
function isChefUniteAdjoint() { return Boolean(isCU() && getCurrentUnitFunction() === "Chef d'Unité Adjoint"); }
function isChefUniteAssistant() { return Boolean(isCU() && getCurrentUnitFunction() === "Chef d'Unité Assistant"); }
function canViewFinances() { return Boolean(isCG() || isCGAdjoint() || isFinancier()); }
function isUnitStaff() { return Boolean(isCU()); }
function currentStaffName() {
  return currentUser?.chefNom || (getCurrentChefRecord() || {}).nom || (isCG() ? (db.settings.cg_nom || "Chef de Groupe") : "Responsable");
}
function currentStaffId() { return currentUser?.chefId || (isCG() ? "cg" : isCGAdjoint() ? "cg_adjoint" : ""); }
function unitBranchForUser() { return currentUser?.branche || (getCurrentChefRecord() || {}).branche || ""; }
function getSaturdayDates(startIso, endIso) {
  const out = [];
  if (!startIso || !endIso) return out;
  const d = new Date(`${startIso}T12:00:00`);
  const end = new Date(`${endIso}T12:00:00`);
  while (d <= end) {
    if (d.getDay() === 6) out.push(d.toISOString().slice(0, 10));
    d.setDate(d.getDate() + 1);
  }
  return out;
}
function localIsoDate() {
  const d = new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
function getObjectiveCotisationOptions() {
  const month = localIsoDate().slice(0, 7);
  return [
    { id: "annuelle", label: "Cotisation annuelle ASCCI" },
    { id: `mens_${month}`, label: `Cotisation mensuelle (${month})` },
    ...(db.cotisationsCustom || []).map((c) => ({ id: c.id, label: c.titre || "Cotisation spéciale" }))
  ];
}
function getObjectivePaidCount(obj, scouts) {
  const key = obj.cotisationKey || "annuelle";
  return scouts.filter((s) => key === "annuelle"
    ? s.cotisation_annuelle === "paye"
    : Boolean((db.cotisationPayments || {})[`${key}__${s.id}`])).length;
}
function normalizeTextKey(s) { return String(s || "").trim().toLocaleLowerCase("fr-FR").replace(/\s+/g, " "); }
function getActivityAttendanceMetric(activity, branch) {
  const resolved = resolveParticipantsForActivity(activity);
  let targetScouts = resolved.scouts || [];
  if (branch) targetScouts = targetScouts.filter((s) => s.branche === branch);
  const targetIds = new Set(targetScouts.map((s) => s.id));
  const start = activity.date_debut || activity.date || "";
  const titleKey = normalizeTextKey(activity.titre || activity.nom || activity.intitule || "");
  const matched = (db.presences || []).filter((p) => {
    // Si la feuille est explicitement liée à une activité, ne jamais la rapprocher d'une autre.
    if (p.activityId) return p.activityId === activity.id;
    // Compatibilité avec les anciennes feuilles qui n'avaient pas d'identifiant d'activité.
    const pTitle = normalizeTextKey(p.theme || "");
    const pDate = String(p.date || "");
    return Boolean(start && pDate === start && titleKey && pTitle === titleKey && (!branch || p.branche === branch || p.branche === "Toutes"));
  });
  const presentIds = new Set();
  matched.forEach((p) => (p.presents || []).forEach((id) => { if (targetIds.has(id)) presentIds.add(id); }));
  return {
    activityId: activity.id,
    title: activity.titre || activity.nom || activity.intitule || "Activité",
    date: start,
    target: targetIds.size,
    present: presentIds.size,
    rate: targetIds.size ? Math.round((presentIds.size / targetIds.size) * 100) : 0,
    hasAttendance: matched.length > 0
  };
}
function getObjectiveActivityMetrics(obj) {
  return [...(db.activites || []), ...(db.camps || [])]
    .filter((a) => {
      const date = a.date_debut || a.date || "";
      if (!date || date < obj.dateDebut || date > obj.dateFin) return false;
      const resolved = resolveParticipantsForActivity(a);
      return (resolved.scouts || []).some((s) => s.branche === obj.branche);
    })
    .map((a) => getActivityAttendanceMetric(a, obj.branche));
}
function getObjectiveProgress(obj) {
  const scouts = (db.scouts || []).filter((s) => s.branche === obj.branche);
  if (obj.type === "cotisation") {
    const paid = getObjectivePaidCount(obj, scouts);
    const target = Math.max(1, Number(obj.cibleNombre || scouts.length || 1));
    return { paid, target, pct: Math.min(100, Math.round((paid / target) * 100)), remaining: Math.max(0, target - paid), total: scouts.length };
  }
  const metrics = getObjectiveActivityMetrics(obj);
  const withAttendance = metrics.filter((m) => m.hasAttendance && m.target > 0);
  const average = withAttendance.length ? Math.round(withAttendance.reduce((sum, m) => sum + m.rate, 0) / withAttendance.length) : 0;
  return { metrics, average, targetRate: Number(obj.tauxCible || 75), activities: metrics.length, recorded: withAttendance.length };
}
function canManageObjectives() { return Boolean(isCG()); }
function canViewUnitReports() { return Boolean(isCG() || isCGAdjoint() || isCU()); }
function canReviewReports() { return Boolean(isCG() || isCGAdjoint()); }
function canValidateReports() { return Boolean(isCG()); }
function getVisibleWeeklyReports() {
  if (isCG() || isCGAdjoint()) return db.rapportsHebdomadaires || [];
  if (isCU()) return (db.rapportsHebdomadaires || []).filter((r) => r.branche === unitBranchForUser());
  return [];
}
function getVisibleActivityReports() {
  if (isCG() || isCGAdjoint()) return db.rapportsActivites || [];
  if (isCU()) return (db.rapportsActivites || []).filter((r) => r.branche === unitBranchForUser());
  return [];
}
function getAttendanceForWeeklyReport(date, branch) {
  const sameDay = (db.presences || []).filter((p) => p.date === date);
  const exact = sameDay.filter((p) => p.branche === branch);
  if (exact.length === 1) return exact[0];
  if (exact.length > 1) return null;
  const allGroup = sameDay.filter((p) => p.branche === "Toutes");
  return allGroup.length === 1 ? allGroup[0] : null;
}
function toggleObjectifFields() {
  const isParticipation = document.getElementById("obj_type")?.value === "participation";
  const cot = document.getElementById("obj_cotisation_wrap");
  const count = document.getElementById("obj_cible_nombre_wrap");
  const rate = document.getElementById("obj_taux_wrap");
  if (cot) cot.style.display = isParticipation ? "none" : "block";
  if (count) count.style.display = isParticipation ? "none" : "block";
  if (rate) rate.style.display = isParticipation ? "block" : "none";
}
function toggleRapportHebdoFields() {
  const situation = document.getElementById("rh_situation")?.value || "tenue";
  const fields = document.getElementById("rh_reunion_fields");
  const motif = document.getElementById("rh_motif_wrap");
  if (fields) fields.style.display = situation === "tenue" ? "block" : "none";
  if (motif) motif.style.display = situation === "tenue" ? "none" : "block";
  renderWeeklyPresencePreview();
}
function renderWeeklyPresencePreview() {
  const target = document.getElementById("rh_presence_preview");
  if (!target || !isCU()) return;
  const date = document.getElementById("rh_date")?.value || "";
  const p = getAttendanceForWeeklyReport(date, unitBranchForUser());
  if (!p) {
    target.textContent = "Aucune feuille de présence enregistrée pour cette date et cette unité. Si la réunion a eu lieu, enregistre d'abord l'appel dans Appels & Présences.";
    return;
  }
  const exc = p.excuses || [];
  target.textContent = `Présences reprises automatiquement : ${(p.presents || []).length} présent(s), ${(p.absents || []).length} absent(s), ${exc.length} excusé(s).`;
}
async function saveObjectifResponsable(e) {
  e.preventDefault();
  if (!canManageObjectives()) return;
  const type = document.getElementById("obj_type").value;
  const branche = document.getElementById("obj_branche").value;
  const dateDebut = document.getElementById("obj_debut").value;
  const dateFin = document.getElementById("obj_fin").value;
  if (!branche || !dateDebut || !dateFin || dateFin < dateDebut) return alert("Vérifie l'unité et les dates de l'objectif.");
  const obj = {
    id: uid("obj"), type, branche,
    periode: document.getElementById("obj_periode").value,
    dateDebut, dateFin,
    cotisationKey: type === "cotisation" ? document.getElementById("obj_cotisation").value : "",
    cibleNombre: type === "cotisation" ? Number(document.getElementById("obj_cible_nombre").value || 0) : 0,
    tauxCible: type === "participation" ? Number(document.getElementById("obj_taux").value || 75) : 0,
    createdAt: new Date().toISOString(), createdBy: currentStaffName(), actif: true
  };
  if (type === "cotisation" && obj.cibleNombre < 1) return alert("L'objectif de cotisation doit être supérieur à zéro.");
  if (type === "participation" && (obj.tauxCible < 1 || obj.tauxCible > 100)) return alert("Le taux doit être compris entre 1 et 100 %.");
  db.objectifsResponsables.unshift(obj);
  await persistDb("Création objectif CU", `${branche} — ${type}`);
  e.target.reset();
  initFeatureControls();
}
function renderObjectifsResponsables() {
  const host = document.getElementById("objectifsResponsablesView");
  if (!host) return;
  const objectives = (db.objectifsResponsables || []).filter((o) => isCG() || isCGAdjoint() || (isCU() && o.branche === unitBranchForUser()));
  if (!objectives.length) { host.innerHTML = '<p class="kpi-sub">Aucun objectif enregistré pour le moment.</p>'; return; }
  host.innerHTML = objectives.map((o) => {
    const p = getObjectiveProgress(o);
    const title = o.type === "cotisation" ? "Objectif de cotisation" : "Participation aux activités";
    const progressHtml = o.type === "cotisation"
      ? `<strong>${p.paid} / ${p.target}</strong> jeune(s) cotisant(s) · ${p.pct}% · reste ${p.remaining}`
      : `<strong>${p.average}%</strong> de participation moyenne · cible ${p.targetRate}% · ${p.recorded}/${p.activities} activité(s) avec appel rapproché`;
    const activityRows = o.type === "participation" ? `<div class="table-wrap" style="margin-top:10px;"><table><thead><tr><th>Activité</th><th>Date</th><th>Présents / concernés</th><th>Taux</th><th>Objectif</th></tr></thead><tbody>${p.metrics.map((m) => `<tr><td>${escapeHtml(m.title)}</td><td>${escapeHtml(m.date || "-")}</td><td>${m.hasAttendance ? `${m.present} / ${m.target}` : `Appel non rapproché (${m.target} concernés)`}</td><td>${m.hasAttendance ? `${m.rate}%` : "-"}</td><td>${m.hasAttendance ? (m.rate >= p.targetRate ? '<span class="badge badge-green">Atteint</span>' : '<span class="badge badge-amber">Non atteint</span>') : '<span class="badge badge-gray">À renseigner</span>'}</td></tr>`).join("")}</tbody></table></div>` : "";
    return `<div class="kpi-box" style="margin-bottom:12px;"><div class="actions-row" style="justify-content:space-between;"><strong>${escapeHtml(title)} — ${escapeHtml(o.branche)}</strong><span class="badge badge-blue">${escapeHtml(o.periode || "Période")}</span></div><div class="kpi-sub">${escapeHtml(o.dateDebut)} au ${escapeHtml(o.dateFin)}</div><div style="margin-top:8px;">${progressHtml}</div>${activityRows}${isCG() ? `<div class="actions-row" style="margin-top:8px;"><button class="btn btn-sm btn-danger" onclick="deleteObjectifResponsable('${o.id}')">Supprimer l'objectif</button></div>` : ""}</div>`;
  }).join("");
}
async function deleteObjectifResponsable(id) {
  if (!isCG() || !confirm("Supprimer cet objectif ? L'historique des présences et paiements ne sera pas supprimé.")) return;
  db.objectifsResponsables = (db.objectifsResponsables || []).filter((o) => o.id !== id);
  await persistDb("Suppression objectif", id);
}
async function saveRapportHebdomadaire(e) {
  e.preventDefault();
  if (!isChefUnite()) return;
  const date = document.getElementById("rh_date").value;
  const branche = unitBranchForUser();
  const situation = document.getElementById("rh_situation").value;
  if (!date || !branche || new Date(`${date}T12:00:00`).getDay() !== 6) return alert("Le rapport hebdomadaire doit concerner un samedi.");
  const existing = (db.rapportsHebdomadaires || []).find((r) => r.date === date && r.branche === branche);
  if (existing && existing.statut !== "a_corriger") return alert("Un rapport existe déjà pour ce samedi. S'il doit être modifié, attendez une demande de correction du Chef de Groupe.");
  const attendance = situation === "tenue" ? getAttendanceForWeeklyReport(date, branche) : null;
  if (situation === "tenue" && !attendance) return alert("Enregistre d'abord la feuille de présence de cette réunion dans Appels & Présences. Les noms seront repris automatiquement.");
  const report = {
    ...(existing || {}), id: existing?.id || uid("rheb"), date, branche, situation,
    lieu: document.getElementById("rh_lieu").value.trim(),
    heureDebut: document.getElementById("rh_heure_debut").value,
    heureFin: document.getElementById("rh_heure_fin").value,
    theme: document.getElementById("rh_theme").value.trim(),
    deroulement: document.getElementById("rh_deroulement").value.trim(),
    enseignements: document.getElementById("rh_enseignements").value.trim(),
    jeux: document.getElementById("rh_jeux").value.trim(),
    motif: document.getElementById("rh_motif").value.trim(),
    difficultes: document.getElementById("rh_difficultes").value.trim(),
    observations: document.getElementById("rh_observations").value.trim(),
    prochaine: document.getElementById("rh_prochaine").value.trim(),
    presenceSnapshot: attendance ? { presents: [...(attendance.presents || [])], absents: [...(attendance.absents || [])], excuses: [...(attendance.excuses || [])] } : { presents: [], absents: [], excuses: [] },
    auteurId: currentStaffId(), auteurNom: currentStaffName(),
    statut: "soumis", soumisAt: new Date().toISOString(),
    historique: [...(existing?.historique || []), { date: new Date().toISOString(), action: existing ? "Correction soumise" : "Rapport soumis", auteur: currentStaffName() }]
  };
  if (situation !== "tenue" && !report.motif.trim()) return alert("Indique le motif ou la raison pour laquelle aucune réunion n'a eu lieu.");
  if (situation === "tenue" && !report.deroulement.trim()) return alert("Décris brièvement le déroulement de la réunion.");
  if (existing) db.rapportsHebdomadaires = db.rapportsHebdomadaires.map((r) => r.id === existing.id ? report : r);
  else db.rapportsHebdomadaires.unshift(report);
  await persistDb("Soumission rapport hebdomadaire", `${branche} — ${date}`);
  e.target.reset();
  initFeatureControls();
}
async function saveRapportActivite(e) {
  e.preventDefault();
  if (!isChefUnite()) return;
  const activityId = document.getElementById("ra_activite").value;
  const linked = [...(db.activites || []), ...(db.camps || [])].find((a) => a.id === activityId);
  const title = document.getElementById("ra_titre").value.trim() || linked?.titre || "Activité";
  const attendanceMetric = linked ? getActivityAttendanceMetric(linked, unitBranchForUser()) : null;
  const report = {
    id: uid("ract"), activityId: activityId || "", titre: title,
    date: document.getElementById("ra_date").value,
    lieu: document.getElementById("ra_lieu").value.trim(),
    objectifs: document.getElementById("ra_objectifs").value.trim(),
    deroulement: document.getElementById("ra_deroulement").value.trim(),
    difficultes: document.getElementById("ra_difficultes").value.trim(),
    observations: document.getElementById("ra_observations").value.trim(),
    branche: unitBranchForUser(), auteurId: currentStaffId(), auteurNom: currentStaffName(),
    attendanceSnapshot: attendanceMetric ? { cible: attendanceMetric.target, presents: attendanceMetric.present, taux: attendanceMetric.rate, appelEnregistre: attendanceMetric.hasAttendance } : null,
    statut: "soumis", soumisAt: new Date().toISOString(), historique: [{ date: new Date().toISOString(), action: "Rapport soumis", auteur: currentStaffName() }]
  };
  if (!report.date || !report.deroulement) return alert("La date et le déroulement de l'activité sont obligatoires.");
  db.rapportsActivites.unshift(report);
  await persistDb("Soumission rapport activité", `${report.branche} — ${title}`);
  e.target.reset();
  initFeatureControls();
}
function reportStatusBadge(status) {
  const map = { brouillon: "badge-gray", soumis: "badge-blue", a_corriger: "badge-amber", valide: "badge-green" };
  const labels = { brouillon: "Brouillon", soumis: "Soumis", a_corriger: "À corriger", valide: "Validé" };
  return `<span class="badge ${map[status] || "badge-gray"}">${labels[status] || escapeHtml(status || "Inconnu")}</span>`;
}
function reportReviewButtons(report, kind) {
  if (!canReviewReports()) return "";
  const validate = canValidateReports() && report.statut !== "valide" ? `<button class="btn btn-sm btn-success" onclick="reviewReport('${kind}','${report.id}','valide')">Valider</button>` : "";
  const correct = isCG() && report.statut !== "valide" ? `<button class="btn btn-sm btn-warning" onclick="reviewReport('${kind}','${report.id}','a_corriger')">Demander correction</button>` : "";
  const observe = `<button class="btn btn-sm btn-secondary" onclick="addReportObservation('${kind}','${report.id}')">Observation</button>`;
  return `<div class="actions-row">${observe}${correct}${validate}</div>`;
}
async function addReportObservation(kind, id) {
  if (!canReviewReports()) return;
  const list = kind === "hebdo" ? db.rapportsHebdomadaires : db.rapportsActivites;
  const report = (list || []).find((r) => r.id === id);
  if (!report) return;
  const note = prompt("Observation à transmettre au responsable :");
  if (!note || !note.trim()) return;
  report.observationsHistorique = report.observationsHistorique || [];
  report.observationsHistorique.push({ date: new Date().toISOString(), auteur: currentStaffName(), texte: note.trim() });
  report.historique = report.historique || [];
  report.historique.push({ date: new Date().toISOString(), action: "Observation ajoutée", auteur: currentStaffName() });
  await persistDb("Observation rapport", `${kind} — ${id}`);
}
async function reviewReport(kind, id, status) {
  const list = kind === "hebdo" ? db.rapportsHebdomadaires : db.rapportsActivites;
  const report = (list || []).find((r) => r.id === id);
  if (!report || (status === "valide" && !canValidateReports()) || (status === "a_corriger" && !isCG())) return;
  const note = prompt(status === "valide" ? "Observation de validation (facultatif) :" : "Précise les corrections attendues :");
  if (status === "a_corriger" && (!note || !note.trim())) return alert("Précise les corrections attendues.");
  report.statut = status;
  report.revuPar = currentStaffName();
  report.revuAt = new Date().toISOString();
  report.historique = report.historique || [];
  report.historique.push({ date: new Date().toISOString(), action: status === "valide" ? "Rapport validé" : "Correction demandée", auteur: currentStaffName(), note: note || "" });
  if (note && note.trim()) {
    report.observationsHistorique = report.observationsHistorique || [];
    report.observationsHistorique.push({ date: new Date().toISOString(), auteur: currentStaffName(), texte: note.trim() });
  }
  await persistDb(status === "valide" ? "Validation rapport" : "Correction rapport", `${kind} — ${id}`);
}
function getUnitBranches() {
  const fromUnitLeaders = (db.chefs || []).filter((c) => c.fonction === "Chef d'Unité" && c.branche && c.branche !== "Groupe").map((c) => c.branche);
  const fromScouts = (db.scouts || []).map((s) => s.branche).filter((b) => b && b !== "Groupe");
  const unique = Array.from(new Set(fromUnitLeaders.length ? fromUnitLeaders : fromScouts));
  return unique.length ? unique : [...BRANCHES];
}
function getWeeklyExpectedRows() {
  const now = localIsoDate();
  const monthStart = `${now.slice(0,7)}-01`;
  const branches = isCU() ? [unitBranchForUser()] : getUnitBranches();
  const sats = getSaturdayDates(monthStart, now);
  return branches.flatMap((b) => sats.map((d) => ({ branche: b, date: d, report: (db.rapportsHebdomadaires || []).find((r) => r.branche === b && r.date === d) || null })));
}
function getScoutNamesByIds(ids) {
  const set = new Set(ids || []);
  return (db.scouts || []).filter((s) => set.has(s.id)).map((s) => `${s.prenom || ""} ${s.nom || ""}`.trim());
}
function loadWeeklyReportForCorrection(id) {
  if (!isChefUnite()) return;
  const r = (db.rapportsHebdomadaires || []).find((x) => x.id === id && x.branche === unitBranchForUser() && x.statut === "a_corriger");
  if (!r) return;
  const values = {rh_date:r.date,rh_situation:r.situation,rh_lieu:r.lieu,rh_heure_debut:r.heureDebut,rh_heure_fin:r.heureFin,rh_theme:r.theme,rh_deroulement:r.deroulement,rh_enseignements:r.enseignements,rh_jeux:r.jeux,rh_motif:r.motif,rh_difficultes:r.difficultes,rh_observations:r.observations,rh_prochaine:r.prochaine};
  Object.entries(values).forEach(([id,value]) => { const el=document.getElementById(id); if(el) el.value=value || ""; });
  toggleRapportHebdoFields();
  document.getElementById("rapportHebdoFormCard")?.scrollIntoView({behavior:"smooth",block:"start"});
}
function renderRapportsResponsables() {
  const host = document.getElementById("rapportsResponsablesView");
  if (!host) return;
  const weekly = getVisibleWeeklyReports().slice().sort((a,b) => String(b.date).localeCompare(String(a.date)));
  const activities = getVisibleActivityReports().slice().sort((a,b) => String(b.date).localeCompare(String(a.date)));
  const expected = (isCG() || isCGAdjoint()) ? getWeeklyExpectedRows() : [];
  const expectedHtml = expected.length ? `<h3 style="margin:10px 0;">Samedis attendus ce mois-ci</h3><div class="table-wrap"><table><thead><tr><th>Unité</th><th>Samedi</th><th>État</th></tr></thead><tbody>${expected.map((x) => `<tr><td>${escapeHtml(x.branche)}</td><td>${escapeHtml(x.date)}</td><td>${x.report ? reportStatusBadge(x.report.statut) : '<span class="badge badge-red">Manquant</span>'}</td></tr>`).join("")}</tbody></table></div>` : "";
  const weeklyHtml = weekly.length ? weekly.map((r) => `<div class="kpi-box" style="margin:8px 0;"><div class="actions-row" style="justify-content:space-between;"><strong>Rapport du ${escapeHtml(r.date)} — ${escapeHtml(r.branche)}</strong>${reportStatusBadge(r.statut)}</div><div class="kpi-sub">${escapeHtml(r.auteurNom || "CU")} · ${r.situation === "tenue" ? "Réunion tenue" : r.situation === "annulee" ? "Réunion annulée" : "Aucune réunion programmée"}</div><p style="margin-top:6px;">${escapeHtml(r.situation === "tenue" ? (r.deroulement || "") : (r.motif || ""))}</p>${r.situation === "tenue" ? `<div class="kpi-sub">Présents : ${(r.presenceSnapshot?.presents || []).length} · Absents : ${(r.presenceSnapshot?.absents || []).length} · Excusés : ${(r.presenceSnapshot?.excuses || []).length}</div><div class="kpi-sub">Jeunes présents : ${escapeHtml(getScoutNamesByIds(r.presenceSnapshot?.presents).join(", "))}</div>` : ""}${isChefUnite() && r.statut === "a_corriger" ? `<button class="btn btn-sm btn-warning" onclick="loadWeeklyReportForCorrection('${r.id}')">Corriger et renvoyer</button>` : ""}${r.observationsHistorique?.length ? `<div class="kpi-sub">${r.observationsHistorique.map((o) => `${escapeHtml(o.auteur)} : ${escapeHtml(o.texte)}`).join(" · ")}</div>` : ""}${reportReviewButtons(r,"hebdo")}</div>`).join("") : '<p class="kpi-sub">Aucun rapport hebdomadaire transmis.</p>';
  const activityHtml = activities.length ? activities.map((r) => `<div class="kpi-box" style="margin:8px 0;"><div class="actions-row" style="justify-content:space-between;"><strong>${escapeHtml(r.titre)} — ${escapeHtml(r.branche)}</strong>${reportStatusBadge(r.statut)}</div><div class="kpi-sub">${escapeHtml(r.date)} · ${escapeHtml(r.auteurNom || "Responsable")}</div><p>${escapeHtml(r.deroulement || "")}</p>${r.attendanceSnapshot ? `<div class="kpi-sub">Participation : ${r.attendanceSnapshot.appelEnregistre ? `${r.attendanceSnapshot.presents}/${r.attendanceSnapshot.cible} (${r.attendanceSnapshot.taux}%)` : "Feuille de présence non rapprochée"}</div>` : ""}${reportReviewButtons(r,"activite")}</div>`).join("") : '<p class="kpi-sub">Aucun rapport d’activité facultatif transmis.</p>';
  host.innerHTML = `${expectedHtml}<h3 style="margin:14px 0 8px;">Rapports hebdomadaires</h3>${weeklyHtml}<h3 style="margin:14px 0 8px;">Rapports d'activités</h3>${activityHtml}`;
}
function getMissionAssigneesForCurrentUser() {
  if (isCG()) return (db.chefs || []).filter((c) => ["Chef de Groupe Adjoint", "Chef d'Unité"].includes(c.fonction));
  if (isChefUnite()) return (db.chefs || []).filter((c) => c.branche === unitBranchForUser() && ["Chef d'Unité Adjoint", "Chef d'Unité Assistant"].includes(c.fonction));
  return [];
}
function canCreateMission() { return Boolean(isCG() || isChefUnite()); }
function canSeeMission(m) {
  if (isCG() || isCGAdjoint()) return true;
  if (!isCU()) return false;
  return m.branche === unitBranchForUser() && (m.assigneeId === currentStaffId() || m.createdById === currentStaffId() || m.createdByRole === "cg" || (m.assigneeRole === "Chef d'Unité" && isChefUnite()));
}
function canUpdateMission(m) { return Boolean(m && (isCU() || isCGAdjoint()) && m.assigneeId === currentStaffId()); }
function canReviewMission(m) {
  if (isCG()) return true;
  return Boolean(isChefUnite() && m && m.createdById === currentStaffId());
}
function renderMissionCreateForm() {
  const host = document.getElementById("missionCreateArea");
  if (!host) return;
  if (!canCreateMission()) { host.innerHTML = "<p class=\"kpi-sub\">Aucune attribution de mission n'est autorisée pour ce profil. Les missions qui te sont confiées apparaissent ci-dessous.</p>"; return; }
  const assignees = getMissionAssigneesForCurrentUser();
  if (!assignees.length) { host.innerHTML = '<p class="kpi-sub">Aucun responsable admissible enregistré. Vérifie les fonctions et les PIN dans la rubrique Effectifs / Maîtrise.</p>'; return; }
  host.innerHTML = `<form onsubmit="createMissionResponsable(event)"><div class="form-group"><label>Responsable(s) *</label><div class="kpi-box" style="max-height:180px;overflow:auto;">${assignees.map((c) => `<label style="display:flex;align-items:center;gap:8px;margin:6px 0;font-weight:500;"><input type="checkbox" name="mission_assignee" value="${escapeHtml(c.id)}" style="width:auto;min-height:0;">${escapeHtml(c.nom)} — ${escapeHtml(c.fonction)}${c.branche && c.branche !== "Groupe" ? ` (${escapeHtml(c.branche)})` : ""}</label>`).join("")}</div><small class="kpi-sub">Tu peux sélectionner plusieurs responsables. Une mission distincte sera créée pour chacun.</small></div><div class="form-row"><div class="form-group"><label>Date limite *</label><input type="date" id="mission_due" required></div><div class="form-group"><label>Priorité</label><select id="mission_priority"><option value="normale">Normale</option><option value="importante">Importante</option><option value="urgente">Urgente</option></select></div></div><div class="form-group"><label>Intitulé *</label><input type="text" id="mission_title" required></div><div class="form-group"><label>Description de la tâche *</label><textarea id="mission_description" required rows="3"></textarea></div><div class="form-group"><label>Résultat attendu *</label><textarea id="mission_result" required rows="2"></textarea></div><button class="btn btn-success" type="submit">Attribuer la mission</button></form>`;
}
async function createMissionResponsable(e) {
  e.preventDefault();
  if (!canCreateMission()) return;
  const selectedIds = Array.from(document.querySelectorAll('input[name="mission_assignee"]:checked')).map((el) => el.value);
  if (!selectedIds.length) return alert("Sélectionne au moins un responsable.");
  const dueDate = document.getElementById("mission_due").value;
  if (!dueDate) return alert("La date limite est obligatoire.");
  const title = document.getElementById("mission_title").value.trim();
  const description = document.getElementById("mission_description").value.trim();
  const result = document.getElementById("mission_result").value.trim();
  if (!title || !description || !result) return alert("Complète l'intitulé, la description et le résultat attendu.");
  const batchId = uid("mission_batch");
  const records = [];
  for (const id of selectedIds) {
    const assignee = (db.chefs || []).find((c) => c.id === id);
    if (!assignee) continue;
    const allowed = isCG() ? ["Chef de Groupe Adjoint", "Chef d'Unité"].includes(assignee.fonction) : assignee.branche === unitBranchForUser() && ["Chef d'Unité Adjoint", "Chef d'Unité Assistant"].includes(assignee.fonction);
    if (!allowed) continue;
    records.push({
      id: uid("mission"), batchId, titre: title, description, resultatAttendu: result,
      assigneeId: assignee.id, assigneeNom: assignee.nom, assigneeRole: assignee.fonction, branche: assignee.branche || "Groupe",
      dueDate, priorite: document.getElementById("mission_priority").value,
      createdById: currentStaffId(), createdByName: currentStaffName(), createdByRole: isCG() ? "cg" : "cu",
      createdAt: new Date().toISOString(), statut: "a_faire", historique: [{ date: new Date().toISOString(), action: "Mission attribuée", auteur: currentStaffName() }]
    });
  }
  if (!records.length) return alert("Aucun destinataire ne correspond aux règles hiérarchiques autorisées.");
  db.missionsResponsables.unshift(...records);
  await persistDb("Attribution mission", `${title} — ${records.map((m) => m.assigneeNom).join(", ")}`);
}

async function updateMissionProgress(id) {
  const m = (db.missionsResponsables || []).find((x) => x.id === id);
  if (!m || !canUpdateMission(m)) return;
  const choice = prompt("Nouveau statut : 1 = À faire, 2 = En cours, 3 = En attente, 4 = Terminée", m.statut === "en_cours" ? "2" : m.statut === "en_attente" ? "3" : m.statut === "terminee" ? "4" : "1");
  if (!choice) return;
  const status = ({"1":"a_faire","2":"en_cours","3":"en_attente","4":"terminee"})[choice.trim()];
  if (!status) return alert("Choix non reconnu. Saisis 1, 2, 3 ou 4.");
  const note = prompt("Compte rendu / avancement de la mission :", m.compteRendu || "");
  if (!note || !note.trim()) return alert("Un compte rendu est requis pour mettre à jour la mission.");
  m.statut = status;
  m.compteRendu = note.trim();
  m.updatedAt = new Date().toISOString();
  m.historique = m.historique || [];
  m.historique.push({ date: new Date().toISOString(), action: `Statut : ${status}`, auteur: currentStaffName(), note: note.trim() });
  await persistDb("Mise à jour mission", m.titre);
}
async function reviewMissionResponsable(id, status) {
  const m = (db.missionsResponsables || []).find((x) => x.id === id);
  if (!m || !canReviewMission(m)) return;
  if (status === "validee" && m.statut !== "terminee") return alert("Le responsable doit d'abord marquer la mission comme terminée.");
  const note = prompt(status === "validee" ? "Observation de validation (facultatif) :" : "Précise les corrections attendues :");
  if (status === "a_corriger" && (!note || !note.trim())) return;
  m.statut = status;
  m.reviewNote = note || "";
  m.reviewedBy = currentStaffName();
  m.historique = m.historique || [];
  m.historique.push({ date: new Date().toISOString(), action: status === "validee" ? "Mission validée" : "Correction demandée", auteur: currentStaffName(), note: note || "" });
  await persistDb(status === "validee" ? "Validation mission" : "Correction mission", m.titre);
}
function missionStatusBadge(status) {
  const map = { a_faire: "badge-gray", en_cours: "badge-blue", en_attente: "badge-amber", terminee: "badge-purple", a_corriger: "badge-amber", validee: "badge-green", annulee: "badge-red" };
  const label = { a_faire: "À faire", en_cours: "En cours", en_attente: "En attente", terminee: "Terminée · à vérifier", a_corriger: "À corriger", validee: "Validée", annulee: "Annulée" };
  return `<span class="badge ${map[status] || "badge-gray"}">${label[status] || escapeHtml(status || "-")}</span>`;
}
function renderMissionsResponsables() {
  const host = document.getElementById("missionsResponsablesView");
  if (!host) return;
  const list = (db.missionsResponsables || []).filter(canSeeMission).sort((a,b) => String(a.dueDate || "").localeCompare(String(b.dueDate || "")));
  if (!list.length) { host.innerHTML = '<p class="kpi-sub">Aucune mission à afficher.</p>'; return; }
  host.innerHTML = list.map((m) => {
    const late = m.dueDate && m.dueDate < localIsoDate() && !["validee","annulee"].includes(m.statut);
    return `<div class="kpi-box" style="margin:8px 0;"><div class="actions-row" style="justify-content:space-between;"><strong>${escapeHtml(m.titre)}</strong>${missionStatusBadge(m.statut)}</div><div class="kpi-sub">Responsable : ${escapeHtml(m.assigneeNom)} · ${escapeHtml(m.assigneeRole)} · Échéance : ${escapeHtml(m.dueDate)} ${late ? '<span class="badge badge-red">En retard</span>' : ""}</div><p style="margin-top:6px;">${escapeHtml(m.description)}</p><div class="kpi-sub">Résultat attendu : ${escapeHtml(m.resultatAttendu)}</div>${m.compteRendu ? `<div style="margin-top:6px;"><strong>Compte rendu :</strong> ${escapeHtml(m.compteRendu)}</div>` : ""}${m.reviewNote ? `<div class="kpi-sub">Observation : ${escapeHtml(m.reviewNote)}</div>` : ""}<div class="actions-row" style="margin-top:8px;">${canUpdateMission(m) ? `<button class="btn btn-sm btn-info" onclick="updateMissionProgress('${m.id}')">Actualiser / rendre compte</button>` : ""}${canReviewMission(m) && m.statut === "terminee" ? `<button class="btn btn-sm btn-success" onclick="reviewMissionResponsable('${m.id}','validee')">Valider</button>` : ""}${canReviewMission(m) && m.statut !== "validee" ? `<button class="btn btn-sm btn-warning" onclick="reviewMissionResponsable('${m.id}','a_corriger')">Demander correction</button>` : ""}</div></div>`;
  }).join("");
}
function renderDelegationCreateForm() {
  const host = document.getElementById("delegationCreateArea");
  const card = document.getElementById("delegationCreateCard");
  if (!host || !card) return;
  if (!isCG()) { card.style.display = "none"; host.innerHTML = ""; return; }
  card.style.display = "block";
  const recipients = (db.chefs || []).filter((c) => ["Chef de Groupe Adjoint", "Chef d'Unité"].includes(c.fonction));
  host.innerHTML = `<form onsubmit="createDelegationResponsable(event)"><div class="form-row"><div class="form-group"><label>Responsable désigné *</label><select id="del_assignee" required>${recipients.map((c) => `<option value="${c.id}">${escapeHtml(c.nom)} — ${escapeHtml(c.fonction)}${c.branche && c.branche !== "Groupe" ? ` (${escapeHtml(c.branche)})` : ""}</option>`).join("")}</select></div><div class="form-group"><label>Début *</label><input type="date" id="del_start" required></div><div class="form-group"><label>Fin *</label><input type="date" id="del_end" required></div></div><div class="form-group"><label>Responsabilité confiée *</label><input id="del_title" required></div><div class="form-group"><label>Pouvoirs expressément autorisés *</label><textarea id="del_powers" required rows="2"></textarea></div><div class="form-group"><label>Limites et décisions nécessitant ton accord *</label><textarea id="del_limits" required rows="2"></textarea></div><div class="form-group"><label>Périmètre et compte rendu attendu</label><textarea id="del_scope" rows="2"></textarea></div><button class="btn btn-success" type="submit">Enregistrer la délégation</button></form>`;
}
async function createDelegationResponsable(e) {
  e.preventDefault();
  if (!isCG()) return;
  const chef = (db.chefs || []).find((c) => c.id === document.getElementById("del_assignee").value);
  const start = document.getElementById("del_start").value;
  const end = document.getElementById("del_end").value;
  if (!chef || !["Chef de Groupe Adjoint", "Chef d'Unité"].includes(chef.fonction)) return alert("Seuls le Chef de Groupe Adjoint ou un Chef d'Unité peuvent recevoir une délégation de ce niveau.");
  if (!start || !end || end < start) return alert("Vérifie les dates de la délégation.");
  const del = { id: uid("deleg"), assigneeId: chef.id, assigneeNom: chef.nom, assigneeRole: chef.fonction, branche: chef.branche || "Groupe", dateDebut: start, dateFin: end, titre: document.getElementById("del_title").value.trim(), pouvoirs: document.getElementById("del_powers").value.trim(), limites: document.getElementById("del_limits").value.trim(), perimetre: document.getElementById("del_scope").value.trim(), createdBy: currentStaffName(), createdAt: new Date().toISOString(), statut: "active", historique: [{ date: new Date().toISOString(), action: "Délégation accordée", auteur: currentStaffName() }] };
  db.delegationsResponsabilite.unshift(del);
  await persistDb("Délégation de responsabilité", `${del.titre} — ${chef.nom}`);
}
async function closeDelegationResponsable(id) {
  if (!isCG()) return;
  const d = (db.delegationsResponsabilite || []).find((x) => x.id === id);
  if (!d) return;
  d.statut = "cloturee";
  d.historique = d.historique || [];
  d.historique.push({ date: new Date().toISOString(), action: "Délégation clôturée", auteur: currentStaffName() });
  await persistDb("Clôture délégation", d.titre);
}
function renderDelegationsResponsables() {
  const host = document.getElementById("delegationsResponsablesView");
  if (!host) return;
  const list = (db.delegationsResponsabilite || []).filter((d) => isCG() || isCGAdjoint() || (isCU() && d.assigneeId === currentStaffId()));
  if (!list.length) { host.innerHTML = '<p class="kpi-sub">Aucune délégation enregistrée.</p>'; return; }
  host.innerHTML = list.map((d) => {
    const expired = d.dateFin < localIsoDate() && d.statut === "active";
    return `<div class="kpi-box" style="margin:8px 0;"><div class="actions-row" style="justify-content:space-between;"><strong>${escapeHtml(d.titre)}</strong><span class="badge ${expired ? "badge-red" : d.statut === "active" ? "badge-green" : "badge-gray"}">${expired ? "Expirée" : d.statut === "active" ? "Active" : "Clôturée"}</span></div><div class="kpi-sub">${escapeHtml(d.assigneeNom)} — ${escapeHtml(d.assigneeRole)} · ${escapeHtml(d.dateDebut)} au ${escapeHtml(d.dateFin)}</div><p><strong>Pouvoirs :</strong> ${escapeHtml(d.pouvoirs)}</p><p><strong>Limites :</strong> ${escapeHtml(d.limites)}</p><p><strong>Périmètre :</strong> ${escapeHtml(d.perimetre || "Non précisé")}</p>${isCG() && d.statut === "active" ? `<button class="btn btn-sm btn-danger" onclick="closeDelegationResponsable('${d.id}')">Clôturer</button>` : ""}</div>`;
  }).join("");
}
function initFeatureControls() {
  const branchSel = document.getElementById("obj_branche");
  if (branchSel) {
    const prior = branchSel.value;
    branchSel.innerHTML = getUnitBranches().map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(b)}</option>`).join("");
    if (isCU()) { branchSel.value = unitBranchForUser(); branchSel.disabled = true; }
    else if (prior && BRANCHES.includes(prior)) branchSel.value = prior;
  }
  const cotSel = document.getElementById("obj_cotisation");
  if (cotSel) cotSel.innerHTML = getObjectiveCotisationOptions().map((x) => `<option value="${escapeHtml(x.id)}">${escapeHtml(x.label)}</option>`).join("");
  const actSel = document.getElementById("ra_activite");
  const reportActivities = [...(db.activites || []), ...(db.camps || [])];
  if (actSel) actSel.innerHTML = `<option value="">Activité non liée au programme</option>` + reportActivities.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.titre || a.nom || "Activité")} — ${escapeHtml(a.date_debut || a.date || "")}</option>`).join("");
  const appelActSel = document.getElementById("appelActivitySelect");
  if (appelActSel) {
    const priorActivity = appelActSel.value;
    const allActivities = [...(db.activites || []), ...(db.camps || [])];
    appelActSel.innerHTML = `<option value="">Appel non lié à une activité</option>` + allActivities.map((a) => `<option value="${escapeHtml(a.id)}">${escapeHtml(a.titre || a.nom || "Activité")} — ${escapeHtml(a.date_debut || a.date || "")}</option>`).join("");
    if (priorActivity && allActivities.some((a) => a.id === priorActivity)) appelActSel.value = priorActivity;
  }
  const today = localIsoDate();
  const saturday = new Date(`${today}T12:00:00`);
  saturday.setDate(saturday.getDate() - ((saturday.getDay() + 1) % 7));
  const satIso = saturday.toISOString().slice(0,10);
  const rhDate = document.getElementById("rh_date"); if (rhDate && !rhDate.value) rhDate.value = satIso;
  const objStart = document.getElementById("obj_debut"); if (objStart && !objStart.value) objStart.value = `${today.slice(0,7)}-01`;
  const objEnd = document.getElementById("obj_fin"); if (objEnd && !objEnd.value) objEnd.value = `${today.slice(0,7)}-${new Date(Number(today.slice(0,4)), Number(today.slice(5,7)), 0).getDate()}`;
  const raDate = document.getElementById("ra_date"); if (raDate && !raDate.value) raDate.value = today;
  const objectiveCard = document.getElementById("objectifsAdminCard"); if (objectiveCard) objectiveCard.style.display = isCG() ? "block" : "none";
  const hebdoCard = document.getElementById("rapportHebdoFormCard"); if (hebdoCard) hebdoCard.style.display = isChefUnite() ? "block" : "none";
  const activityCard = document.getElementById("rapportActiviteFormCard"); if (activityCard) activityCard.style.display = isChefUnite() ? "block" : "none";
  toggleObjectifFields(); toggleRapportHebdoFields();
}
function renderResponsablesModules() {
  initFeatureControls();
  renderObjectifsResponsables();
  renderRapportsResponsables();
  renderMissionCreateForm();
  renderMissionsResponsables();
  renderDelegationCreateForm();
  renderDelegationsResponsables();
}

// Login addition : le CG Adjoint est authentifié par son PIN individuel dans la fiche Maîtrise.
function handleLogin(e) {
  e.preventDefault();
  if (!cloudReady) { alert("Connexion en cours. Attends quelques secondes puis réessaie."); return; }
  const role = document.getElementById("loginRole").value;
  const pin = document.getElementById("loginPin").value.trim();
  if (role === "cu") {
    const branche = document.getElementById("loginBranch").value;
    const unitChefs = (db.chefs || []).filter((c) => c.branche === branche && ["Chef d'Unité", "Chef d'Unité Adjoint", "Chef d'Unité Assistant"].includes(c.fonction));
    const individualMatch = unitChefs.find((c) => c.pin && String(c.pin).trim() === pin);
    const hasAnyIndividualPin = unitChefs.some((c) => c.pin && String(c.pin).trim().length > 0);
    const fallbackPin = (db.settings.pins && db.settings.pins.cu) || "3333";
    if (individualMatch) {
      currentUser = { role: "cu", branche, chefId: individualMatch.id, chefNom: individualMatch.nom, chefFonction: individualMatch.fonction || "Chef d'Unité", loginAt: Date.now() };
    } else if (!hasAnyIndividualPin && pin === fallbackPin) {
      currentUser = { role: "cu", branche, chefId: null, chefNom: `CU ${branche}`, chefFonction: "Chef d'Unité", loginAt: Date.now() };
    } else { alert("PIN individuel ou branche incorrect pour ce responsable d'unité."); return; }
  } else if (role === "cg_adjoint") {
    const deputy = (db.chefs || []).find((c) => c.fonction === "Chef de Groupe Adjoint" && c.pin && String(c.pin).trim() === pin);
    if (!deputy) { alert("Aucun Chef de Groupe Adjoint correspondant à ce PIN. Vérifie sa fiche dans la maîtrise."); return; }
    currentUser = { role: "cg_adjoint", branche: "Groupe", chefId: deputy.id, chefNom: deputy.nom, chefFonction: deputy.fonction, loginAt: Date.now() };
  } else {
    const defaults = { cg: "1111", financier: "2222", aumonier: "4444" };
    const expectedPin = (db.settings.pins && db.settings.pins[role]) || defaults[role];
    if (!expectedPin || pin !== expectedPin) { alert("Code PIN incorrect pour ce rôle."); return; }
    currentUser = { role, branche: null, loginAt: Date.now() };
  }
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(currentUser)); } catch (err) {}
  showAppShell();
}
function showAppShell() {
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("appShell").style.display = "block";
  const labels = { cg: db.settings.cg_nom || "Chef de Groupe", cg_adjoint: currentUser.chefNom || "Chef de Groupe Adjoint", financier: "Financier / Trésorier", cu: currentUser.chefNom || "Responsable d'unité", aumonier: db.settings.aumonier_nom || "Aumônier du Groupe" };
  document.getElementById("activeUserLabel").textContent = labels[currentUser.role] || "Utilisateur";
  document.getElementById("activeRoleBadge").textContent = currentUser.chefFonction || labels[currentUser.role] || currentUser.role;
  const scope = document.getElementById("activeScopeBadge");
  if (isCU()) { scope.textContent = `Unité : ${unitBranchForUser()}`; scope.className = "badge badge-amber"; }
  else if (isAumonier()) { scope.textContent = `Pastoral · ${db.settings.paroisse || "Paroisse"}`; scope.className = "badge badge-purple"; }
  else { scope.textContent = "Périmètre : Groupe OBION"; scope.className = "badge badge-blue"; }
  applyRoleVisibility(); initDefaultControls(); renderAllViews();
}

// Keep the original renderers and extend them with the new modules.
function applyRoleVisibility() {
  _obionOriginalApplyRoleVisibility();
  const restricted = isAumonier() || isFinancier();
  document.querySelectorAll('.nav-tab[data-tab="suivi"], .nav-tab[data-tab="missions"]').forEach((b) => { b.style.display = restricted ? "none" : "inline-flex"; });
  const addScoutBtn = document.getElementById("btnAddScout");
  if (addScoutBtn && isCGAdjoint()) addScoutBtn.style.display = "none";
  const financeTab = document.querySelector('.nav-tab[data-tab="finances"]');
  if (financeTab && isCGAdjoint()) financeTab.style.display = "inline-flex";
  const settingsTab = document.querySelector('.nav-tab[data-tab="parametres"]');
  if (settingsTab && !isCG()) settingsTab.style.display = "none";
  if (isCGAdjoint()) {
    const attendancePanel = document.getElementById("tab-presences");
    if (attendancePanel) {
      attendancePanel.querySelectorAll('#quickAppelList button, button[onclick*="saveQuickAppel"], button[onclick*="markAllAppel"]').forEach((el) => { el.disabled = true; el.style.display = "none"; });
    }
    const financePanel = document.getElementById("tab-finances");
    if (financePanel) {
      financePanel.querySelectorAll("button, input, select, textarea, a.btn").forEach((el) => {
        if (el.id === "financeMonthPicker" || el.id === "finSearchInput" || el.id === "finTypeFilter") return;
        el.disabled = true;
        if (el.tagName === "BUTTON" || el.classList.contains("btn")) el.style.display = "none";
      });
      const wave = document.getElementById("waveTresorerieBox"); if (wave) wave.style.display = "none";
    }
  }
}
function switchTab(tabName) {
  if ((isAumonier() || isFinancier()) && ["suivi", "missions"].includes(tabName)) tabName = "dashboard";
  if (isCU() && ["finances", "parametres"].includes(tabName)) tabName = "dashboard";
  if (isCGAdjoint() && tabName === "parametres") tabName = "dashboard";
  _obionOriginalSwitchTab(tabName);
}
function renderAllViews() {
  _obionOriginalRenderAllViews();
  if (currentUser && !isAumonier() && refreshActivityCampaignPlanStatuses() && !campaignLifecycleSavePending) {
    campaignLifecycleSavePending = true;
    Promise.resolve().then(async () => {
      try { await persistDb("Actualisation automatique échéance campagnes", "Recalcul J-28 selon la date des activités"); }
      finally { campaignLifecycleSavePending = false; }
    });
  }
  if (canViewFinances() && !canManageFinances()) renderFinances();
  if (currentUser && !isAumonier() && !isFinancier()) renderResponsablesModules();
  applyRoleVisibility();
}



/* ============================================================================
   EXTENSION : EXPORT CSV EFFECTIFS & SYSTÈME DE DÉLÉGATIONS ACTIVES
   ============================================================================ */

function exportEffectifsCsv() {
  if (isAumonier()) {
    alert("Export non disponible pour ce profil.");
    return;
  }
  const scouts = getScopedScouts();
  const headers = [
    "Matricule",
    "Nom",
    "Prenoms",
    "Branche",
    "Sexe",
    "Date_Naissance",
    "Progression",
    "Tenue_Complete",
    "Cotisation_Annuelle",
    "Parent_Nom",
    "Parent_Telephone",
    "Allergies_Medical"
  ];
  const csvEscape = (v) => `"${String(v ?? "").replaceAll('"', '""')}"`;
  const rows = scouts.map((s) => [
    s.matricule || "",
    s.nom || "",
    s.prenom || "",
    s.branche || "",
    s.sexe || "",
    s.date_naissance || "",
    s.progression || "",
    s.tenue_complete ? "Oui" : "Non",
    s.cotisation_annuelle === "paye" ? "Payee" : "En attente",
    s.parent_nom || "",
    s.parent_tel || "",
    s.allergies || ""
  ].map(csvEscape).join(";"));

  const csvContent = "\uFEFF" + [headers.join(";"), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `effectifs_obion_${localIsoDate()}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function getActiveDelegationsForCurrentUser() {
  if (!currentUser || isCG()) return [];
  const staffId = currentStaffId();
  if (!staffId) return [];
  const today = localIsoDate();
  return (db.delegationsResponsabilite || []).filter(
    (d) =>
      d.statut === "active" &&
      d.assigneeId === staffId &&
      (!d.dateDebut || d.dateDebut <= today) &&
      (!d.dateFin || d.dateFin >= today)
  );
}

function hasActiveDelegation(requiredScope = "any") {
  const active = getActiveDelegationsForCurrentUser();
  if (!active.length) return false;
  if (requiredScope === "any") return true;
  return active.some((d) => {
    const scope = d.scopeCode || "interim_cg";
    if (scope === "interim_cg") return true;
    return scope === requiredScope;
  });
}

function canManageStructure() {
  return Boolean(isCG() || hasActiveDelegation("interim_cg") || hasActiveDelegation("effectifs_maitrise"));
}

function canCreateProgrammeItem() {
  return Boolean(isCG() || isAumonier() || hasActiveDelegation("interim_cg") || hasActiveDelegation("programme_camps"));
}

function canEditProgrammeItem(item) {
  if (isCG() || hasActiveDelegation("interim_cg") || hasActiveDelegation("programme_camps")) return true;
  if (isAumonier()) return item && item.categorie === "spirituelle";
  return false;
}

function canManageObjectives() {
  return Boolean(isCG() || hasActiveDelegation("interim_cg") || hasActiveDelegation("suivi_rapports"));
}

function canReviewReports() {
  return Boolean(isCG() || isCGAdjoint() || hasActiveDelegation("interim_cg") || hasActiveDelegation("suivi_rapports"));
}

function canValidateReports() {
  return Boolean(isCG() || hasActiveDelegation("interim_cg") || hasActiveDelegation("suivi_rapports"));
}

function canCreateMission() {
  return Boolean(isCG() || isChefUnite() || hasActiveDelegation("interim_cg") || hasActiveDelegation("missions_equipe"));
}

function getMissionAssigneesForCurrentUser() {
  if (isCG() || hasActiveDelegation("interim_cg") || hasActiveDelegation("missions_equipe")) {
    return (db.chefs || []).filter((c) => ["Chef de Groupe Adjoint", "Chef d'Unité"].includes(c.fonction));
  }
  if (isChefUnite()) {
    return (db.chefs || []).filter(
      (c) => c.branche === unitBranchForUser() && ["Chef d'Unité Adjoint", "Chef d'Unité Assistant"].includes(c.fonction)
    );
  }
  return [];
}

function renderActiveDelegationBanner() {
  const banner = document.getElementById("activeDelegationBanner");
  if (!banner) return;
  const active = getActiveDelegationsForCurrentUser();
  if (!active.length) {
    banner.style.display = "none";
    banner.innerHTML = "";
    return;
  }
  const scopeLabels = {
    interim_cg: "Intérim Chef de Groupe (Programme, Camps, Effectifs, Suivi, Missions)",
    programme_camps: "Gestion du Programme & des Camps",
    effectifs_maitrise: "Gestion des Effectifs & de la Maîtrise",
    suivi_rapports: "Objectifs & Validation des Rapports",
    missions_equipe: "Attribution & Suivi des Missions"
  };
  banner.style.display = "block";
  banner.innerHTML = `
    <div style="background:#eff6ff; border:1px solid #93c5fd; border-left:5px solid #1d4ed8; border-radius:8px; padding:10px 14px; font-size:0.86rem; color:#1e3a8a;">
      <strong>🛡️ Délégation officielle active (${active.length}) :</strong>
      ${active.map((d) => `
        <div style="margin-top:4px;">
          • <strong>${escapeHtml(d.titre)}</strong> (${escapeHtml(scopeLabels[d.scopeCode || "interim_cg"] || "Mandat spécial")}) — valable du <strong>${escapeHtml(d.dateDebut)}</strong> au <strong>${escapeHtml(d.dateFin)}</strong><br>
          <small style="color:#334155;">Pouvoirs : ${escapeHtml(d.pouvoirs)} · Limites : ${escapeHtml(d.limites)}</small>
        </div>
      `).join("")}
    </div>
  `;
}

// Surcharge enrichie du formulaire et de l'enregistrement de delegation avec perimetre fonctionnel explicite
function renderDelegationCreateForm() {
  const host = document.getElementById("delegationCreateArea");
  const card = document.getElementById("delegationCreateCard");
  if (!host || !card) return;
  if (!isCG()) {
    card.style.display = "none";
    host.innerHTML = "";
    return;
  }
  card.style.display = "block";
  const recipients = (db.chefs || []).filter((c) => ["Chef de Groupe Adjoint", "Chef d'Unité"].includes(c.fonction));
  if (!recipients.length) {
    host.innerHTML = '<p class="kpi-sub">Aucun Chef de Groupe Adjoint ou Chef d\'Unité enregistré dans la maîtrise.</p>';
    return;
  }
  const today = localIsoDate();
  host.innerHTML = `
    <form onsubmit="createDelegationResponsable(event)">
      <div class="form-row">
        <div class="form-group">
          <label>Responsable désigné *</label>
          <select id="del_assignee" required>
            ${recipients.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.nom)} — ${escapeHtml(c.fonction)}${c.branche && c.branche !== "Groupe" ? ` (${escapeHtml(c.branche)})` : ""}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label>Droits débloqués dans l'application *</label>
          <select id="del_scope_code" required>
            <option value="interim_cg">Intérim complet du Chef de Groupe (hors Finances & PIN)</option>
            <option value="programme_camps">Programme annuel & Camps uniquement</option>
            <option value="effectifs_maitrise">Effectifs Jeunes & Maîtrise uniquement</option>
            <option value="suivi_rapports">Objectifs & Validation des Rapports</option>
            <option value="missions_equipe">Attribution & Suivi des Missions</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Début *</label><input type="date" id="del_start" value="${today}" required></div>
        <div class="form-group"><label>Fin *</label><input type="date" id="del_end" value="${today}" required></div>
        <div class="form-group"><label>Intitulé du mandat *</label><input id="del_title" placeholder="Ex: Intérim Chef de Groupe" required></div>
      </div>
      <div class="form-group"><label>Pouvoirs expressément autorisés *</label><textarea id="del_powers" required rows="2" placeholder="Ex: Valider les rapports hebdomadaires, planifier les activités..."></textarea></div>
      <div class="form-group"><label>Limites et décisions nécessitant l'accord du CG *</label><textarea id="del_limits" required rows="2" placeholder="Ex: Aucune dépense > 25 000 FCFA sans validation préalable..."></textarea></div>
      <div class="form-group"><label>Périmètre et compte rendu attendu</label><textarea id="del_scope" rows="2"></textarea></div>
      <button class="btn btn-success" type="submit">🛡️ Enregistrer la délégation officielle</button>
    </form>
  `;
}

async function createDelegationResponsable(e) {
  e.preventDefault();
  if (!isCG()) return;
  const chef = (db.chefs || []).find((c) => c.id === document.getElementById("del_assignee").value);
  const start = document.getElementById("del_start").value;
  const end = document.getElementById("del_end").value;
  const scopeCode = document.getElementById("del_scope_code")?.value || "interim_cg";
  if (!chef || !["Chef de Groupe Adjoint", "Chef d'Unité"].includes(chef.fonction)) {
    return alert("Seuls le Chef de Groupe Adjoint ou un Chef d'Unité peuvent recevoir une délégation de ce niveau.");
  }
  if (!start || !end || end < start) return alert("Vérifie les dates de la délégation.");
  const del = {
    id: uid("deleg"),
    assigneeId: chef.id,
    assigneeNom: chef.nom,
    assigneeRole: chef.fonction,
    branche: chef.branche || "Groupe",
    scopeCode,
    dateDebut: start,
    dateFin: end,
    titre: document.getElementById("del_title").value.trim(),
    pouvoirs: document.getElementById("del_powers").value.trim(),
    limites: document.getElementById("del_limits").value.trim(),
    perimetre: document.getElementById("del_scope").value.trim(),
    createdBy: currentStaffName(),
    createdAt: new Date().toISOString(),
    statut: "active",
    historique: [{ date: new Date().toISOString(), action: "Délégation accordée", auteur: currentStaffName() }]
  };
  db.delegationsResponsabilite.unshift(del);
  await persistDb("Délégation de responsabilité", `${del.titre} — ${chef.nom} (${scopeCode})`);
}

const _prevCreateMissionResponsable = createMissionResponsable;
createMissionResponsable = async function(e) {
  e.preventDefault();
  if (!canCreateMission()) return;
  const selectedIds = Array.from(document.querySelectorAll('input[name="mission_assignee"]:checked')).map((el) => el.value);
  if (!selectedIds.length) return alert("Sélectionne au moins un responsable.");
  const dueDate = document.getElementById("mission_due").value;
  if (!dueDate) return alert("La date limite est obligatoire.");
  const title = document.getElementById("mission_title").value.trim();
  const description = document.getElementById("mission_description").value.trim();
  const result = document.getElementById("mission_result").value.trim();
  if (!title || !description || !result) return alert("Complète l'intitulé, la description et le résultat attendu.");
  const batchId = uid("mission_batch");
  const records = [];
  const hasGroupDeleg = isCG() || hasActiveDelegation("interim_cg") || hasActiveDelegation("missions_equipe");
  for (const id of selectedIds) {
    const assignee = (db.chefs || []).find((c) => c.id === id);
    if (!assignee) continue;
    const allowed = hasGroupDeleg
      ? ["Chef de Groupe Adjoint", "Chef d'Unité"].includes(assignee.fonction)
      : assignee.branche === unitBranchForUser() && ["Chef d'Unité Adjoint", "Chef d'Unité Assistant"].includes(assignee.fonction);
    if (!allowed) continue;
    records.push({
      id: uid("mission"),
      batchId,
      titre: title,
      description,
      resultatAttendu: result,
      assigneeId: assignee.id,
      assigneeNom: assignee.nom,
      assigneeRole: assignee.fonction,
      branche: assignee.branche || "Groupe",
      dueDate,
      priorite: document.getElementById("mission_priority").value,
      createdById: currentStaffId(),
      createdByName: currentStaffName(),
      createdByRole: hasGroupDeleg ? "cg" : "cu",
      createdAt: new Date().toISOString(),
      statut: "a_faire",
      historique: [{ date: new Date().toISOString(), action: "Mission attribuée", auteur: currentStaffName() }]
    });
  }
  if (!records.length) return alert("Aucun destinataire ne correspond aux règles hiérarchiques autorisées.");
  db.missionsResponsables.unshift(...records);
  await persistDb("Attribution mission", `${title} — ${records.map((m) => m.assigneeNom).join(", ")}`);
};

const _prevApplyRoleVisibility = applyRoleVisibility;
applyRoleVisibility = function() {
  _prevApplyRoleVisibility();
  renderActiveDelegationBanner();

  const btnAddScout = document.getElementById("btnAddScout");
  if (btnAddScout && canManageStructure()) {
    btnAddScout.style.display = "inline-flex";
  }
  const btnAddChef = document.getElementById("btnAddChef");
  if (btnAddChef && canManageStructure()) {
    btnAddChef.style.display = "inline-flex";
  }
  const btnAddAct = document.getElementById("btnAddActivite");
  if (btnAddAct && canCreateProgrammeItem()) {
    btnAddAct.style.display = "inline-flex";
  }
  const btnAddCamp = document.getElementById("btnAddCamp");
  if (btnAddCamp && canManageStructure()) {
    btnAddCamp.style.display = "inline-flex";
  }
  const objectiveCard = document.getElementById("objectifsAdminCard");
  if (objectiveCard && canManageObjectives()) {
    objectiveCard.style.display = "block";
  }
};


/* DÉMARRAGE DE LA SYNCHRONISATION FIRESTORE */
// Le script est chargé à la fin du document HTML : les éléments de la page sont disponibles.
// Sans cet appel, cloudReady reste à false et la connexion par PIN est toujours refusée.
try {
  startRealtimeSync();
} catch (err) {
  console.error("Impossible de démarrer la synchronisation Firestore :", err);
  cloudReady = true;
  cloudAvailable = false;
  setSyncStatus("⚠️ Connexion cloud impossible", false);
}

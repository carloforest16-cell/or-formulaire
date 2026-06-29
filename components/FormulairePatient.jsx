import React, { useState, useEffect } from "react";

// ── Palette Opto-Réseau Ste-Thérèse ──
const C = {
  terracotta: "#ee681e",
  terracottaLight: "#ff751f",
  creme: "#f3eee7",
  beige: "#efe6da",
  olive: "#6b9f50",
  noir: "#030101",
  blanc: "#ffffff",
};

const serif = "'Playfair Display', Georgia, serif";
const sans = "'Montserrat', system-ui, sans-serif";

// ── Logo Opto-Réseau Ste-Thérèse (marques foncées, fond transparent) ──
const LOGO_DARK = "data:image/png;base64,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";

// ── Icônes SVG (hand-drawn, pas d'emojis) ──
const Icon = ({ name, size = 26, color = C.terracotta }) => {
  const s = { width: size, height: size, stroke: color, fill: "none", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    velo: <><circle cx="6" cy="17" r="3.5" /><circle cx="18" cy="17" r="3.5" /><path d="M6 17l4-7h5l3 7M10 10l-1.5-3H6.5M13 7l-3 3" /></>,
    course: <><circle cx="13" cy="5" r="2" /><path d="M9 21l2-5 3-2-1-4-3 2-2 3M13 12l3 2 1 4" /></>,
    marche: <><circle cx="13" cy="4" r="2" /><path d="M11 21l1-6 2-2 1 4M12 13l-2-3 2-3 3 1M10 21l1-4" /></>,
    ski: <><path d="M5 19l13-13M5 18l5 1M15 5l1 1M8 15l8-8" /></>,
    moto: <><circle cx="5" cy="16" r="3" /><circle cx="19" cy="16" r="3" /><path d="M5 16h6l3-5h4M11 11l2 5M9 9h3" /></>,
    gym: <><path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" /></>,
    aucun: <><circle cx="12" cy="12" r="8" /><path d="M7 17L17 7" /></>,
    bureau: <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></>,
    manuel: <><path d="M14 3l7 7-3 3-7-7zM11 6L4 13l3 3 7-7M7 16l-2 5 5-2" /></>,
    conduite: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3" /><path d="M12 3v6M5.5 18l4-4M18.5 18l-4-4" /></>,
    mixte: <><circle cx="7" cy="7" r="3.5" /><circle cx="17" cy="17" r="3.5" /><path d="M7 14v3h3M17 10V7h-3" /></>,
    etudiant: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c0 1.5 3 2.5 6 2.5s6-1 6-2.5v-5M22 9v5" /></>,
    retraite: <><circle cx="12" cy="7" r="3" /><path d="M6 21c0-3.5 2.5-6 6-6s6 2.5 6 6M19 11l2 2-2 2M21 13h-5" /></>,
    lecture: <><path d="M4 5v14h7M20 5v14h-7M11 5l1 1.5L13 5M11 19V6.5M13 19V6.5" /></>,
    nuit: <><path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" /></>,
    exterieur: <><circle cx="12" cy="9" r="3" /><path d="M12 2v1.5M12 14.5V16M5 9h1.5M17.5 9H19M7 4l1 1M16 4l-1 1M5 18c0-3 3-5 7-5s7 2 7 5" /></>,
    plus: <><circle cx="12" cy="12" r="8" /><path d="M8 12h8M12 8v8" /></>,
  };
  return <svg viewBox="0 0 24 24" style={s}>{paths[name] || paths.mixte}</svg>;
};

// ── Générateurs de valeurs RX ──
const genSphere = () => {
  const vals = [];
  for (let v = 8.0; v >= -15.0; v -= 0.25) {
    const r = Math.round(v * 100) / 100;
    vals.push((r > 0 ? "+" : r < 0 ? "" : "") + r.toFixed(2));
  }
  return vals; // +8.00 ... 0.00 ... -15.00
};
const genCyl = () => {
  const vals = [];
  for (let v = 0.0; v >= -8.0; v -= 0.25) {
    const r = Math.round(v * 100) / 100;
    vals.push(r === 0 ? "0.00" : r.toFixed(2));
  }
  return vals; // 0.00 ... -8.00
};
const genAxe = () => {
  const vals = ["—"];
  for (let a = 1; a <= 180; a++) vals.push(String(a).padStart(3, "0"));
  return vals; // — , 001 ... 180
};
const genAdd = () => {
  const vals = ["Sans addition"];
  for (let v = 0.25; v <= 5.0; v += 0.25) vals.push("+" + (Math.round(v * 100) / 100).toFixed(2));
  return vals; // Sans addition, +0.25 ... +5.00
};
const SPH = genSphere(), CYL = genCyl(), AXE = genAxe(), ADD = genAdd();

// ── Menu déroulant RX (select natif stylé) ──
function RxSelect({ values, value, onChange, disabled, placeholder }) {
  return (
    <div style={{ position: "relative", width: "100%", opacity: disabled ? 0.5 : 1 }}>
      <select
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%", appearance: "none", WebkitAppearance: "none", MozAppearance: "none",
          padding: "9px 26px 9px 10px", borderRadius: 9, border: "1.5px solid #e0d6c8",
          background: disabled ? "#f4f0ea" : "#fff", color: "#030101",
          fontFamily: "'Montserrat', sans-serif", fontSize: 13.5, fontWeight: 600,
          fontVariantNumeric: "tabular-nums", cursor: disabled ? "not-allowed" : "pointer",
          outline: "none", textAlign: "center", textAlignLast: "center",
        }}
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {values.map((v) => <option key={v} value={v}>{v}</option>)}
      </select>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#ee681e" strokeWidth="2.5"
        style={{ position: "absolute", right: 9, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

// ── Définition des questions (avec conditions dynamiques) ──
// showIf reçoit (answers, rx) pour pouvoir filtrer selon la RX
const QUESTIONS = [
  // Q1 : masquée si le patient ne porte pas de lunettes
  { id: "duree", q: "Depuis combien de temps avez-vous vos lunettes actuelles?", type: "single",
    options: ["Moins d'un an", "1 à 2 ans", "3 ans et plus", "Je n'en porte pas"],
    showIf: (a, rx) => !rx.noGlasses },

  { id: "contacts", q: "Portez-vous des verres de contact?", type: "single",
    options: ["Oui, régulièrement", "Oui, occasionnellement", "Non, mais ça m'intéresse", "Non"] },

  { id: "contacts_type", q: "Quel type de verres de contact portez-vous?", type: "single",
    options: ["Journaliers", "Bi-hebdomadaires ou bimensuels", "Mensuels", "Je ne suis pas certain(e)"],
    showIf: (a) => ["Oui, régulièrement", "Oui, occasionnellement"].includes(a.contacts) },

  { id: "contacts_pourquoi", q: "Saviez-vous qu'avec les nouvelles technologies, presque toutes les prescriptions peuvent être ajustées en verres de contact? Pourquoi n'en portez-vous pas?", type: "single",
    options: ["Ça ne m'intéresse pas", "Je ne savais pas que c'était possible pour ma prescription", "Autre raison"],
    textOnOption: "Autre raison", textOnOptionPrompt: "Précisez la raison",
    showIf: (a) => a.contacts === "Non" },

  // Confort / épaisseur : masquée si pas de lunettes, visible si RX forte
  { id: "epaisseur", q: "Êtes-vous satisfait(e) du confort et de l'épaisseur de vos verres actuels?", type: "single",
    options: ["Oui, très satisfait(e)", "Ils sont un peu épais / lourds", "Non, c'est un problème pour moi", "Je n'ai pas fait attention"],
    showIf: (a, rx) => {
      if (rx.noGlasses) return false;
      const sphOD = parseFloat(rx.od.sph) || 0;
      const sphOG = parseFloat(rx.og.sph) || 0;
      return Math.max(Math.abs(sphOD), Math.abs(sphOG)) >= 4.0;
    } },

  { id: "quotidien", q: "Qu'est-ce qui décrit votre quotidien? (sélectionnez tout ce qui s'applique)", type: "icon-multi",
    options: [
      { label: "Travail de bureau / écrans", icon: "bureau" },
      { label: "Travail manuel ou physique", icon: "manuel" },
      { label: "Beaucoup de conduite", icon: "conduite" },
      { label: "Travail de nuit", icon: "nuit" },
      { label: "Beaucoup de lecture", icon: "lecture" },
      { label: "Travail à l'extérieur", icon: "exterieur" },
      { label: "Étudiant", icon: "etudiant" },
      { label: "Retraité", icon: "retraite" },
    ] },

  { id: "ecran_heures", q: "Combien d'heures par jour passez-vous devant un écran?", type: "slider",
    min: 0, max: 14, step: 1, unit: "h", suffix: "par jour", default: 7,
    showIf: (a) => Array.isArray(a.quotidien) && a.quotidien.some((x) => ["Travail de bureau / écrans", "Étudiant", "Travail de nuit", "Beaucoup de lecture"].includes(x)) },

  { id: "sports", q: "Pratiquez-vous des sports ou des activités physiques? (sélectionnez tout ce qui s'applique)", type: "icon-multi-other",
    options: [
      { label: "Marche", icon: "marche" },
      { label: "Vélo", icon: "velo" },
      { label: "Course", icon: "course" },
      { label: "Ski ou planche", icon: "ski" },
      { label: "Moto", icon: "moto" },
      { label: "Entraînement / gym", icon: "gym" },
      { label: "Autre", icon: "plus" },
      { label: "Aucun", icon: "aucun" },
    ],
    otherPrompt: "Quel autre sport ou activité?" },

  { id: "soleil", q: "Comment protégez-vous vos yeux du soleil?", type: "single",
    options: ["Lunettes solaires avec prescription", "Lunettes solaires sans prescription", "Clip solaire", "Verres Transitions", "Je ne me protège pas vraiment"] },

  { id: "sensible", q: "À quel point êtes-vous sensible à la lumière ou au soleil?", type: "scale",
    labels: ["Pas du tout", "Un peu", "Modérément", "Beaucoup", "Énormément"] },

  { id: "fatigue", q: "Ressentez-vous de la fatigue oculaire ou des maux de tête?", type: "single",
    options: ["Souvent", "Parfois", "Rarement ou jamais"] },

  { id: "ecrans_soir", q: "Passez-vous beaucoup de temps sur les écrans en soirée?", type: "single",
    options: ["Oui, presque chaque soir", "Parfois", "Non"] },

  { id: "secheresse", q: "Vivez-vous un ou plusieurs de ces inconforts au quotidien?", type: "multi",
    options: [
      "Sensation de sable ou de corps étranger dans l'œil",
      "Yeux rouges",
      "Brûlement ou sensation de chaleur",
      "Larmoiement excessif",
      "Vision floue qui s'améliore en clignant des yeux",
      "Picotements ou démangeaisons",
      "Aucun de ces inconforts",
    ] },

  { id: "secheresse_quand", q: "Dans quelles situations ressentez-vous le plus cet inconfort?", type: "multi-dynamic",
    optionsFor: (a) => {
      const base = ["Devant les écrans", "Au réveil", "En fin de journée", "Avec le vent ou le froid"];
      if (["Oui, régulièrement", "Oui, occasionnellement"].includes(a.contacts)) base.push("Avec mes verres de contact");
      return base;
    },
    showIf: (a) => Array.isArray(a.secheresse) && a.secheresse.length > 0 && !a.secheresse.includes("Aucun de ces inconforts") },

  // Q limites : masquée si pas de lunettes; texte adapté si lunettes de lecture seulement
  { id: "limites", q: "Vos lunettes actuelles vous limitent-elles dans certaines activités?", type: "single-text-dynamic",
    qFor: (a, rx) => rx.typeVerre === "Lecture seulement"
      ? "Vos lunettes de lecture vous limitent-elles dans certaines situations?"
      : "Vos lunettes actuelles vous limitent-elles dans certaines activités?",
    options: ["Oui", "Non"], textPrompt: "Dans quelles situations? En 1-2 phrases",
    showIf: (a, rx) => !rx.noGlasses },

  { id: "recherche", q: "Que recherchez-vous dans votre prochaine paire de lunettes?", type: "multi",
    options: ["Confort", "Style", "Durabilité", "Polyvalence", "Légèreté"] },
];

const fontImport = "@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap');";

export default function FormulairePatient() {
  const [stage, setStage] = useState("intake");
  const [patient, setPatient] = useState({ nom: "", age: "", dossier: "" });
  const [rx, setRx] = useState({
    noGlasses: false,
    typeVerre: "",
    od: { sph: "0.00", cyl: "0.00", axe: "—", add: "Sans addition" },
    og: { sph: "0.00", cyl: "0.00", axe: "—", add: "Sans addition" },
  });
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [limitText, setLimitText] = useState("");
  const [sportsOther, setSportsOther] = useState("");
  const [pourquoiOther, setPourquoiOther] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [anim, setAnim] = useState("in");
  const [direction, setDirection] = useState("fwd");

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = fontImport + " @keyframes spin { to { transform: rotate(360deg); } } @keyframes floatIn { from { opacity:0; transform: translateY(14px); } to { opacity:1; transform: translateY(0); } }";
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const visibleQuestions = QUESTIONS.filter((q) => !q.showIf || q.showIf(answers, rx));
  const currentQ = visibleQuestions[step]
    ? { ...visibleQuestions[step], q: visibleQuestions[step].qFor ? visibleQuestions[step].qFor(answers, rx) : visibleQuestions[step].q }
    : null;
  const total = visibleQuestions.length;

  // Pré-sélectionner la valeur par défaut du slider quand il devient visible
  useEffect(() => {
    if (currentQ && currentQ.type === "slider" && answers[currentQ.id] === undefined) {
      const def = currentQ.default !== undefined ? currentQ.default : Math.round((currentQ.min + currentQ.max) / 2);
      setAnswers((a) => ({ ...a, [currentQ.id]: def }));
    }
  }, [currentQ]);

  const setAnswer = (qid, val) => setAnswers((a) => ({ ...a, [qid]: val }));

  const toggleMulti = (qid, opt) => {
    setAnswers((a) => {
      const cur = a[qid] || [];
      const isNone = (s) => typeof s === "string" && s.startsWith("Aucun");
      if (isNone(opt)) return { ...a, [qid]: cur.includes(opt) ? [] : [opt] };
      const without = cur.filter((x) => !isNone(x));
      return { ...a, [qid]: without.includes(opt) ? without.filter((x) => x !== opt) : [...without, opt] };
    });
  };

  const isAnswered = () => {
    const q = currentQ;
    if (!q) return false;
    const a = answers[q.id];
    if (q.type === "multi" || q.type === "icon-multi" || q.type === "icon-multi-other" || q.type === "multi-dynamic") return Array.isArray(a) && a.length > 0;
    if (q.type === "slider" || q.type === "scale") return a !== undefined;
    return a !== undefined && a !== "";
  };
  const goNext = () => {
    if (step < total - 1) {
      setDirection("fwd"); setAnim("out");
      setTimeout(() => { setStep(step + 1); setAnim("in"); }, 220);
    } else { analyze(); }
  };
  const goBack = () => {
    if (step > 0) {
      setDirection("back"); setAnim("out");
      setTimeout(() => { setStep(step - 1); setAnim("in"); }, 220);
    }
  };

  const displayAnswer = (q) => {
    let a = answers[q.id];
    if (Array.isArray(a)) a = a.join(", ");
    if (q.type === "slider") a = a !== undefined ? a + " " + q.unit + " " + q.suffix : a;
    if (q.type === "scale") a = a !== undefined ? q.labels[a] : a;
    if (q.id === "limites" && a === "Oui" && limitText) a = "Oui — " + limitText;
    if (q.id === "sports" && a && (answers.sports || []).includes("Autre") && sportsOther.trim()) {
      a = a.replace("Autre", "Autre (" + sportsOther.trim() + ")");
    }
    if (q.textOnOption && a === q.textOnOption && pourquoiOther.trim()) {
      a = a + " — " + pourquoiOther.trim();
    }
    return a != null ? a : "Sans réponse";
  };

  const buildSummary = () =>
    visibleQuestions.map((q) => {
      const qText = q.qFor ? q.qFor(answers, rx) : q.q;
      return qText + " → " + displayAnswer(q);
    }).join("\n");

  const rxSummary = () => {
    if (rx.noGlasses) return "Le patient ne porte pas de lunettes actuellement.";
    const eye = (e) => {
      const o = rx[e];
      let s = "Sph " + o.sph + ", Cyl " + o.cyl + (o.cyl !== "0.00" ? " x " + o.axe : "") + (o.add !== "Sans addition" ? ", Add " + o.add : "");
      return s;
    };
    const filled = rx.od.sph !== "0.00" || rx.od.cyl !== "0.00" || rx.og.sph !== "0.00" || rx.og.cyl !== "0.00" || rx.od.add !== "Sans addition" || rx.og.add !== "Sans addition" || rx.typeVerre;
    if (!filled) return "";
    return "RX actuelle — OD: " + eye("od") + " | OG: " + eye("og") + (rx.typeVerre ? " | Type de verre: " + rx.typeVerre : "");
  };

  const analyze = async () => {
    setStage("loading"); setError("");
    const summary = buildSummary();
    const age = parseInt(patient.age) || 0;
    const ton =
      age >= 60 ? "chaleureux et respectueux, vouvoiement, rassurant"
      : age >= 45 ? "professionnel et accessible, vouvoiement"
      : "chaleureux, accessible et moderne, vouvoiement poli mais détendu";

    const catalogue = "CATALOGUE OPTO-RÉSEAU STE-THÉRÈSE — LUNETTES, VERRES ET LENTILLES UNIQUEMENT:\n- Verres: simple vision, progressif, dégressif, anti-fatigue (antireflet + résistant rayures inclus partout), amincissement, protection lumière bleue, Transitions (Gen S, XTRActive, Color Touch), teintes UV400 (régulières, dégradées, cosmétiques), verres polarisés.\n- Lunettes spécialisées: sport (vélo, course), adaptateurs masques (ski, moto), lunettes de sécurité, clips solaires sur mesure (polarisés ou non).\n- Solaires: verres solaires Essilor disponibles sur N'IMPORTE QUELLE monture en magasin (option polyvalente par défaut); solaires Maui Jim (verres de leur laboratoire propriétaire, monture Maui Jim uniquement); solaires Oakley (verres de leur laboratoire propriétaire, monture Oakley uniquement).\n- Enfants: montures régulières + modèles branches incassables (Nano).\n- Verres de contact souples: journaliers, hebdomadaires (Precision 7), bimensuels (Acuvue), mensuels; simple vision, toriques, multifocaux.";

    const prompt = "Tu es un conseiller expert en optique pour la clinique Opto-Réseau Sainte-Thérèse. Un patient a rempli un questionnaire avant son examen.\n\nPATIENT: " + (patient.nom || "Patient") + ", " + age + " ans.\n" + (rxSummary() ? "\n" + rxSummary() + "\n" : "") + "\nRÉPONSES:\n" + summary + "\n\n" + catalogue + "\n\nGénère un objet JSON STRICT (aucun texte avant/après, pas de markdown) avec cette structure:\n{\n  \"resume_client\": \"Un court paragraphe de 2-3 phrases qui s'adresse directement au patient (ton " + ton + "). Résume sa réalité visuelle de façon humaine et personnalisée à partir de ses réponses, pour qu'il se sente écouté. AUCUNE recommandation de produit, AUCUNE vente. Juste un reflet bienveillant de son profil.\",\n  \"note_clinique\": {\n    \"profil\": \"3-4 points saillants du profil patient, style télégraphique. Format: phrases courtes séparées par des points-virgules. Strictement basé sur les réponses et la RX actuelle fournies — n'invente jamais d'historique d'examens antérieurs, de durée de stabilité, ou de progression dans le temps, puisque cette information n'est pas disponible.\",\n    \"points_attention\": [\"Liste de 2 à 4 faits saillants du profil seulement (constats factuels tirés DIRECTEMENT des réponses au questionnaire ou de la RX fournie, ex: 'Aucune protection solaire actuelle'). N'invente JAMAIS un historique, une durée, une évolution ou une stabilité que les réponses ne permettent pas de connaître (ex: ne JAMAIS écrire 'stable depuis X ans' ou 'en progression' si aucun examen antérieur n'est mentionné dans les réponses — on ne connaît que la RX actuelle, pas son historique). PAS de directive clinique, PAS de 'évaluer/vérifier/examiner X'. Juste des constats courts et strictement fondés sur les données fournies.\"]\n  },\n  \"recommandations\": [\n    { \"produit\": \"Nom court d'un produit de LUNETTES, VERRES ou LENTILLES uniquement\", \"raison\": \"Justification rapide basée sur les réponses, style aide-mémoire (max 1 phrase).\" }\n  ]\n}\n\nRègles: 2 à 5 recommandations max, les plus pertinentes. UNIQUEMENT des lunettes, verres ophtalmiques ou verres de contact — JAMAIS de gouttes, de soins de sécheresse, de masques ou de produits d'hygiène. Utilise UNIQUEMENT le catalogue. N'invente rien. Le terme \"intelligence artificielle\" ou \"AI\" ne doit jamais apparaître. Les recommandations sont un aide-mémoire pour le professionnel, formulées comme des pistes, jamais comme des directives.\n\nLOGIQUE DE PISTES (raisonne avec, ne récite pas de formule):\n1. VERRES DÉGRESSIFS: si le patient a environ 40 ans ou plus ET passe plus de 4h/jour devant un écran, les verres dégressifs (confort de profondeur intermédiaire/rapprochée) sont une excellente piste — priorise-la dans ce cas.\n2. SOLAIRE — CHOIX DU FOURNISSEUR: la clinique pousse peu les XTRActive — quand un besoin de protection solaire ressort (sensibilité à la lumière, conduite, sports extérieurs, aucune protection actuelle), privilégie une 2e paire solaire plutôt que des Transitions/XTRActive (Transitions seulement si rien d'autre ne convient). Pour CHOISIR le fournisseur solaire, suis cette hiérarchie selon l'intensité du besoin:\n   - Sensibilité à la lumière ÉNORME/très élevée spécifiquement → Maui Jim (technologie de verre spécialisée pour la sensibilité).\n   - Profil sportif/actif prononcé (plusieurs sports, sports extérieurs fréquents, conduite/vélo/course intense) → Oakley (monture sport).\n   - Besoin de protection solaire sans intensité particulière (juste \"je ne me protège pas\" ou conduite occasionnelle, sans sensibilité extrême ni profil sportif marqué) → verres solaires Essilor sur la monture de son choix (option par défaut, la plus polyvalente).\n   - RABAIS MULTI-PAIRE: la clinique offre 50% de rabais sur une 2e paire de verres si elle est aussi Essilor (même fournisseur que ses verres principaux), mais seulement 25% si la 2e paire est Maui Jim ou Oakley (fournisseur différent). Quand le besoin n'est pas assez intense pour justifier spécifiquement Maui Jim ou Oakley, mentionne l'avantage du rabais Essilor dans la raison. Ne bascule vers Maui Jim/Oakley que si la sensibilité ou le profil sportif est vraiment marqué — sinon Essilor reste le choix le plus avantageux économiquement pour le patient.\n3. PROGRESSIFS — ÉVIDENCE: ne suggère PAS de verres progressifs à un patient qui en porte déjà de toute évidence (typiquement 60 ans et plus qui porte des lunettes depuis longtemps). Une piste doit apporter une valeur NOUVELLE, pas répéter ce qu'il a déjà. Pour ces patients, oriente plutôt vers une 2e paire (solaire, écran/dégressif), un renouvellement si lunettes de 3 ans et plus, ou un amincissement/confort.\n4. RX ACTUELLE: si la prescription actuelle est fournie ci-dessus, exploite-la pleinement. Le type de verre actuel indique ce que le patient porte déjà — ne le re-suggère pas, propose la valeur ajoutée. Une RX forte (sphère élevée) rend l'amincissement pertinent. Une addition présente confirme la presbytie (progressif/dégressif déjà en jeu). Un cylindre notable oriente les lentilles vers toriques. Reflète aussi la RX dans le profil clinique.\nIMPORTANT — LUNETTES DE LECTURE: si le type de verre est 'Lecture seulement', OU si la sphère est positive (signe +) sans addition chez un patient de 45 ans et plus, il s'agit très probablement de lunettes de lecture (vision de près) et NON d'une correction de loin. Dans ce cas: ne traite pas cette RX comme une correction de loin, et considère que le patient n'a peut-être PAS de correction de loin actuelle. Une piste pertinente devient alors une solution pour voir de loin/intermédiaire (ex: progressif, ou une paire dédiée) plutôt que de répéter la lecture qu'il a déjà.\n5. De façon générale: chaque piste doit répondre à un besoin réel et non déjà comblé selon les réponses. Si un produit est presque certainement déjà porté, ce n'est pas une piste valable.\n6. SPORTS — TEXTE LIBRE: si la réponse aux sports contient 'Autre (...)', interprète le texte libre du patient avec bienveillance même s'il contient des fautes d'orthographe, des abréviations ou un français approximatif (ex: 'hocket' = hockey, 'tennit' = tennis, 'peche' = pêche, 'chass' = chasse, 'snowbord' = snowboard). Reconnais le sport/activité réel et intègre-le dans le profil et les pistes appropriées (lunettes de sport, solaires polarisées, protection, etc.).\n7. CONTACTS — INTÉRÊT POTENTIEL: si le patient a répondu 'Je ne savais pas que c'était possible pour ma prescription' à propos des verres de contact, c'est un signal fort d'intérêt latent. Inclus une piste de verres de contact adaptée à sa prescription (toriques si cylindre notable, multifocaux si presbytie, etc.) à mentionner pendant la consultation. À l'inverse, si la réponse est 'Ça ne m'intéresse pas', ne suggère PAS de verres de contact.\n8. ÉPAISSEUR / AMINCISSEMENT: si le patient a répondu que ses verres sont épais, lourds ou que c'est un problème, la piste d'amincissement des verres est hautement prioritaire — mets-la en premier. Si la RX est forte (sphère ≥ +4.00 ou ≤ -5.00) et que la question n'a pas été posée (non visible dans les réponses), signale quand même l'amincissement comme piste pertinente dans la note clinique.\n9. NE JAMAIS INVENTER D'HISTORIQUE: le questionnaire ne demande JAMAIS la date ou le résultat d'un examen antérieur — on ne connaît que la RX actuelle (si fournie) et les réponses du jour. N'écris donc jamais qu'une prescription est 'stable depuis X ans', 'en progression', 'inchangée' ou toute autre référence à une évolution dans le temps. Si la durée des lunettes actuelles est connue (ex: '3 ans et plus'), tu peux la mentionner telle quelle, mais sans en déduire la stabilité ou l'évolution de la prescription elle-même.";

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error("HTTP " + response.status + " — " + (errBody.error || "erreur serveur"));
      }
      const data = await response.json();
      if (data.error) throw new Error("API: " + data.error);
      let text = data.text || "";
      if (!text) throw new Error("Réponse vide du serveur.");
      text = text.replace(/```json/gi, "").replace(/```/g, "").trim();
      // Extraire l'objet JSON même s'il y a du texte autour
      const first = text.indexOf("{");
      const last = text.lastIndexOf("}");
      if (first !== -1 && last !== -1 && last > first) text = text.slice(first, last + 1);
      const parsed = JSON.parse(text);

      // Normaliser la forme pour que l'affichage ne plante jamais
      const nc = parsed.note_clinique || {};
      let pts = nc.points_attention;
      if (typeof pts === "string") pts = pts.split(/\n|;/).map((s) => s.replace(/^[-•\s]+/, "").trim()).filter(Boolean);
      if (!Array.isArray(pts)) pts = [];
      let recos = Array.isArray(parsed.recommandations) ? parsed.recommandations : [];
      recos = recos.filter((r) => r && (r.produit || r.raison)).map((r) => ({ produit: r.produit || "—", raison: r.raison || "" }));

      setResult({
        resume_client: parsed.resume_client || "Merci d'avoir complété le questionnaire. Vos réponses ont bien été enregistrées.",
        note_clinique: { profil: nc.profil || "—", points_attention: pts },
        recommandations: recos,
      });
      setStage("results");
    } catch (e) {
      setError("Détail erreur : " + (e && e.message ? e.message : String(e)));
      setStage("quiz");
    }
  };

  // ── Envoi du formulaire au dossier : le serveur génère le PDF et l'envoie
  //    par courriel à la clinique, avec le PDF en pièce jointe. ──
  const sendToDossier = async () => {
    const qPairs = visibleQuestions.map((q) => ({
      id: q.id,
      q: q.qFor ? q.qFor(answers, rx) : q.q,
      a: displayAnswer(q),
    }));
    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-CA") + " " + now.toLocaleTimeString("fr-CA", { hour: "2-digit", minute: "2-digit" });

    setStage("sending");
    try {
      const response = await fetch("/api/send-to-dossier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pat: patient, dateStr, rxStr: rxSummary(), qPairs, result }),
      });
      if (!response.ok) {
        const errBody = await response.json().catch(() => ({}));
        throw new Error(errBody.error || "Échec de l'envoi");
      }
      setStage("thanks");
    } catch (e) {
      setError("Erreur lors de l'envoi : " + (e && e.message ? e.message : String(e)));
      setStage("results");
    }
  };

  const reset = () => {
    setStage("intake"); setPatient({ nom: "", age: "", dossier: "" }); setStep(0);
    setRx({ noGlasses: false, typeVerre: "", od: { sph: "0.00", cyl: "0.00", axe: "—", add: "Sans addition" }, og: { sph: "0.00", cyl: "0.00", axe: "—", add: "Sans addition" } });
    setAnswers({}); setLimitText(""); setSportsOther(""); setPourquoiOther(""); setResult(null); setError(""); setAnim("in");
  };

  const wrap = { fontFamily: sans, minHeight: "100vh", background: C.creme, color: C.noir, display: "flex", flexDirection: "column", alignItems: "center", padding: "32px 20px", boxSizing: "border-box" };
  const card = { background: C.blanc, width: "100%", maxWidth: 540, borderRadius: 18, padding: "40px 36px", boxShadow: "0 2px 24px rgba(3,1,1,0.06)", boxSizing: "border-box" };
  const eyebrow = { fontFamily: sans, fontSize: 11, letterSpacing: "2.5px", textTransform: "uppercase", color: C.terracotta, fontWeight: 600, marginBottom: 14 };

  const Brand = () => (
    <div style={{ textAlign: "center", marginBottom: 28 }}>
      <img src={LOGO_DARK} alt="Opto-Réseau Sainte-Thérèse" style={{ height: 58, width: "auto", display: "inline-block" }} />
    </div>
  );

  if (stage === "intake") {
    const ok = patient.nom.trim() && patient.age.trim();
    return (
      <div style={wrap}>
        <div style={{ ...card, animation: "floatIn 0.5s ease" }}>
          <Brand />
          <div style={eyebrow}>Espace conseiller</div>
          <h1 style={{ fontFamily: serif, fontSize: 27, fontWeight: 600, margin: "0 0 10px", lineHeight: 1.2 }}>Profil visuel personnalisé</h1>
          <p style={{ fontSize: 14, lineHeight: 1.6, opacity: 0.7, marginBottom: 28 }}>
            Entrez les informations du patient, puis remettez-lui l'appareil pour compléter son questionnaire avant l'examen.
          </p>
          <label style={lbl}>NOM DU PATIENT</label>
          <input value={patient.nom} onChange={(e) => setPatient({ ...patient, nom: e.target.value })} placeholder="Prénom et nom" style={inputStyle} />
          <label style={{ ...lbl, marginTop: 18 }}>ÂGE</label>
          <input value={patient.age} onChange={(e) => setPatient({ ...patient, age: e.target.value.replace(/\D/g, "") })} placeholder="Âge" inputMode="numeric" style={inputStyle} />
          <label style={{ ...lbl, marginTop: 18 }}>NUMÉRO DE DOSSIER <span style={{ fontWeight: 400, opacity: 0.5, textTransform: "none" }}>(facultatif)</span></label>
          <input value={patient.dossier} onChange={(e) => setPatient({ ...patient, dossier: e.target.value })} placeholder="Numéro de dossier" style={inputStyle} />

          {/* ── Section RX facultative ── */}
          <div style={{ marginTop: 26, border: "1px solid " + C.beige, borderRadius: 14, padding: "20px 18px", background: "#faf8f4" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 4 }}>
              <span style={{ ...lbl, marginBottom: 0 }}>LUNETTES ACTUELLES</span>
              <span style={{ fontSize: 10.5, opacity: 0.5, fontStyle: "italic" }}>Facultatif</span>
            </div>
            <p style={{ fontSize: 12, opacity: 0.6, lineHeight: 1.5, margin: "0 0 14px" }}>
              Remplir la prescription actuelle affine le profil et les pistes générées.
            </p>

            {/* Ne porte pas de lunettes */}
            <button
              onClick={() => setRx({ ...rx, noGlasses: !rx.noGlasses })}
              style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: "none", cursor: "pointer", padding: "2px 0", marginBottom: rx.noGlasses ? 0 : 16, fontFamily: sans }}
            >
              <span style={{ width: 19, height: 19, borderRadius: 5, border: "1.5px solid " + (rx.noGlasses ? C.terracotta : "#cbbfb0"), background: rx.noGlasses ? C.terracotta : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {rx.noGlasses && <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </span>
              <span style={{ fontSize: 13.5, fontWeight: 500, color: C.noir }}>Ne porte pas de lunettes</span>
            </button>

            {!rx.noGlasses && (
              <div style={{ animation: "floatIn 0.3s ease" }}>
                {/* En-têtes colonnes */}
                <div style={{ display: "grid", gridTemplateColumns: "34px 1fr 1fr 0.8fr 1fr", gap: 7, alignItems: "center", marginBottom: 7 }}>
                  <span />
                  <span style={rxHead}>SPH</span>
                  <span style={rxHead}>CYL</span>
                  <span style={rxHead}>AXE</span>
                  <span style={rxHead}>ADD</span>
                </div>
                {["od", "og"].map((eye) => {
                  const cylZero = rx[eye].cyl === "0.00";
                  return (
                    <div key={eye} style={{ display: "grid", gridTemplateColumns: "34px 1fr 1fr 0.8fr 1fr", gap: 7, alignItems: "center", marginBottom: 9 }}>
                      <span style={{ fontFamily: serif, fontSize: 14, fontWeight: 700, color: C.terracotta }}>{eye.toUpperCase()}</span>
                      <RxSelect values={SPH} value={rx[eye].sph} onChange={(v) => setRx({ ...rx, [eye]: { ...rx[eye], sph: v } })} />
                      <RxSelect values={CYL} value={rx[eye].cyl} onChange={(v) => {
                        const newAxe = v === "0.00" ? "—" : (rx[eye].axe === "—" ? "090" : rx[eye].axe);
                        setRx({ ...rx, [eye]: { ...rx[eye], cyl: v, axe: newAxe } });
                      }} />
                      <RxSelect values={AXE} value={rx[eye].axe} disabled={cylZero} onChange={(v) => setRx({ ...rx, [eye]: { ...rx[eye], axe: v } })} />
                      <RxSelect values={ADD} value={rx[eye].add} onChange={(v) => setRx({ ...rx, [eye]: { ...rx[eye], add: v } })} />
                    </div>
                  );
                })}

                {/* Type de verre */}
                <label style={{ ...lbl, marginTop: 14 }}>TYPE DE VERRE ACTUEL</label>
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {[["SV", "Simple vision"], ["Lecture", "Lecture seulement"], ["AF", "Anti-fatigue"], ["Prog", "Progressif"], ["Dégr", "Dégressif"]].map(([code, full]) => {
                    const sel = rx.typeVerre === full;
                    return (
                      <button key={code} onClick={() => setRx({ ...rx, typeVerre: sel ? "" : full })}
                        style={{ flex: "1 1 0", minWidth: 64, padding: "10px 6px", borderRadius: 9, border: "1.5px solid " + (sel ? C.terracotta : C.beige), background: sel ? "rgba(238,104,30,0.06)" : "#fff", color: C.noir, fontFamily: sans, fontSize: 12.5, fontWeight: sel ? 600 : 500, cursor: "pointer", transition: "all 0.18s ease" }}>
                        {code}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button onClick={() => ok && setStage("consent")} disabled={!ok} style={{ ...btnPrimary, marginTop: 24, opacity: ok ? 1 : 0.4, cursor: ok ? "pointer" : "not-allowed" }}>
            Démarrer le questionnaire
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  if (stage === "consent") {
    return (
      <div style={wrap}>
        <div style={{ ...card, animation: "floatIn 0.5s ease", textAlign: "center" }}>
          <Brand />
          <div style={{ width: 52, height: 52, margin: "0 auto 20px", borderRadius: "50%", background: "rgba(107,159,80,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={C.olive} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="9" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" />
            </svg>
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 25, fontWeight: 600, margin: "0 0 12px", lineHeight: 1.25 }}>
            {patient.nom ? patient.nom.split(" ")[0] + ", b" : "B"}ienvenue!
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#2a2624", marginBottom: 8 }}>
            Avant de commencer, on veut être transparent avec vous.
          </p>
          <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#4a4440", marginBottom: 8 }}>
            Vos réponses nous aident à mieux comprendre vos besoins visuels et à vous offrir un service personnalisé. Elles seront ajoutées à votre dossier patient et restent <strong style={{ color: C.noir }}>strictement confidentielles</strong> — seule notre équipe de professionnels y a accès.
          </p>
          <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "#4a4440", marginBottom: 28 }}>
            Vos informations ne sont jamais partagées ni vendues à qui que ce soit.
          </p>
          <button onClick={() => setStage("quiz")} style={{ ...btnPrimary, background: C.olive }}>
            J'accepte, on commence!
          </button>
          <button onClick={() => setStage("intake")} style={{ ...btnGhost, width: "100%", marginTop: 10, fontSize: 13, color: "#9a8e84" }}>
            Retour
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  if (stage === "quiz" && currentQ) {
    const q = currentQ;
    const progress = ((step + 1) / total) * 100;
    const animStyle = {
      animation: anim === "in"
        ? (direction === "fwd" ? "slideInR" : "slideInL") + " 0.34s cubic-bezier(0.22,1,0.36,1)"
        : "fadeOut 0.2s ease forwards",
    };
    return (
      <div style={wrap}>
        <style>{
          "@keyframes slideInR { from { opacity:0; transform: translateX(28px);} to {opacity:1; transform:translateX(0);} }" +
          "@keyframes slideInL { from { opacity:0; transform: translateX(-28px);} to {opacity:1; transform:translateX(0);} }" +
          "@keyframes fadeOut { to { opacity:0; transform: translateX(" + (direction === "fwd" ? "-" : "") + "18px);} }"
        }</style>
        <div style={card}>
          <Brand />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 11, letterSpacing: "1.5px", fontWeight: 600, color: C.terracotta }}>QUESTION {step + 1} / {total}</span>
            <span style={{ fontSize: 11, opacity: 0.5 }}>{patient.nom}</span>
          </div>
          <div style={{ height: 4, background: C.beige, borderRadius: 4, marginBottom: 28, overflow: "hidden" }}>
            <div style={{ height: "100%", width: progress + "%", background: C.terracotta, borderRadius: 4, transition: "width 0.45s cubic-bezier(0.22,1,0.36,1)" }} />
          </div>

          <div style={animStyle} key={q.id}>
            <h2 style={{ fontFamily: serif, fontSize: 23, fontWeight: 600, lineHeight: 1.3, margin: "0 0 24px" }}>{q.q}</h2>
            {renderInput(q, answers, setAnswer, toggleMulti, limitText, setLimitText, sportsOther, setSportsOther, pourquoiOther, setPourquoiOther)}
          </div>

          {error && <p style={{ color: C.terracotta, fontSize: 13, marginTop: 16 }}>{error}</p>}

          <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
            {step > 0 && <button onClick={goBack} style={btnGhost}>Retour</button>}
            <button onClick={() => isAnswered() && goNext()} disabled={!isAnswered()}
              style={{ ...btnPrimary, flex: 1, background: step === total - 1 ? C.olive : C.terracotta, opacity: isAnswered() ? 1 : 0.4, cursor: isAnswered() ? "pointer" : "not-allowed" }}>
              {step === total - 1 ? "Terminer" : "Continuer"}
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (stage === "loading") {
    return (
      <div style={wrap}>
        <div style={{ ...card, textAlign: "center", padding: "60px 36px", animation: "floatIn 0.4s ease" }}>
          <Brand />
          <div style={{ margin: "30px auto 24px", width: 48, height: 48 }}>
            <div style={{ width: 48, height: 48, border: "3px solid " + C.beige, borderTopColor: C.terracotta, borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
          </div>
          <p style={{ fontFamily: serif, fontSize: 19, fontWeight: 500, margin: "0 0 6px" }}>Analyse de votre profil</p>
          <p style={{ fontSize: 13.5, opacity: 0.6 }}>Nous préparons votre résumé personnalisé…</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (stage === "sending") {
    return (
      <div style={wrap}>
        <div style={{ ...card, textAlign: "center", padding: "60px 36px", animation: "floatIn 0.4s ease" }}>
          <Brand />
          <div style={{ margin: "30px auto 24px", width: 48, height: 48 }}>
            <div style={{ width: 48, height: 48, border: "3px solid " + C.beige, borderTopColor: C.olive, borderRadius: "50%", animation: "spin 0.9s linear infinite" }} />
          </div>
          <p style={{ fontFamily: serif, fontSize: 19, fontWeight: 500, margin: "0 0 6px" }}>Envoi en cours</p>
          <p style={{ fontSize: 13.5, opacity: 0.6 }}>On transmet votre formulaire à notre équipe…</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (stage === "results" && result) {
    return (
      <div style={wrap}>
        <div style={{ ...card, animation: "floatIn 0.55s ease" }}>
          <Brand />

          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ width: 56, height: 56, margin: "0 auto 18px", borderRadius: "50%", background: "rgba(107,159,80,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={C.olive} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l4 4L19 7" />
              </svg>
            </div>
            <h1 style={{ fontFamily: serif, fontSize: 25, fontWeight: 600, margin: "0 0 4px", lineHeight: 1.25 }}>
              Merci{patient.nom ? ", " + patient.nom.split(" ")[0] : ""}!
            </h1>
            <p style={{ fontSize: 12, letterSpacing: "1px", textTransform: "uppercase", color: C.terracotta, fontWeight: 600 }}>Questionnaire complété</p>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#2a2624", marginBottom: 26, textAlign: "center" }}>{result.resume_client}</p>

          <div style={{ background: "rgba(107,159,80,0.1)", borderRadius: 12, padding: "18px 20px", fontSize: 13.5, lineHeight: 1.6, color: "#3d5a2e", display: "flex", gap: 12, alignItems: "flex-start" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.olive} strokeWidth="1.8" style={{ flexShrink: 0, marginTop: 1 }}>
              <rect x="4" y="11" width="16" height="9" rx="2" /><path d="M8 11V7a4 4 0 018 0v4" />
            </svg>
            <span>Vos réponses sont transmises de façon confidentielle à nos professionnels. Notre équipe en discutera avec vous lors de votre examen pour vous guider vers les meilleurs choix.</span>
          </div>

          <button onClick={sendToDossier} style={{ ...btnPrimary, width: "100%", marginTop: 22, background: C.olive, display: "flex", alignItems: "center", justifyContent: "center", gap: 9 }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
            Envoyer le formulaire dans mon dossier
          </button>
          {error && <p style={{ color: C.terracotta, fontSize: 13, marginTop: 12, textAlign: "center" }}>{error}</p>}
        </div>
        <Footer />
      </div>
    );
  }

  if (stage === "thanks") {
    return (
      <div style={wrap}>
        <div style={{ ...card, animation: "floatIn 0.55s ease", textAlign: "center" }}>
          <Brand />
          <div style={{ width: 64, height: 64, margin: "0 auto 22px", borderRadius: "50%", background: "rgba(238,104,30,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={C.terracotta} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 10-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
            </svg>
          </div>
          <h1 style={{ fontFamily: serif, fontSize: 26, fontWeight: 600, margin: "0 0 12px", lineHeight: 1.3 }}>
            Merci de votre participation!
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.7, color: "#2a2624", marginBottom: 28 }}>
            Votre formulaire a été transmis à notre équipe. On vous voit bientôt pour votre examen!
          </p>
          <button onClick={reset} style={{ ...btnPrimary }}>
            Nouveau patient
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return null;
}


function renderInput(q, answers, setAnswer, toggleMulti, limitText, setLimitText, sportsOther, setSportsOther, pourquoiOther, setPourquoiOther) {
  if (q.type === "slider") {
    const val = answers[q.id] != null ? answers[q.id] : (q.default !== undefined ? q.default : Math.round((q.min + q.max) / 2));
    const pct = ((val - q.min) / (q.max - q.min)) * 100;
    return (
      <div style={{ padding: "8px 0 4px" }}>
        <div style={{ textAlign: "center", marginBottom: 22 }}>
          <span style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: C.terracotta }}>{val}</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: C.terracotta, marginLeft: 4 }}>{q.unit}</span>
          <div style={{ fontSize: 12.5, opacity: 0.55, marginTop: 2 }}>{q.suffix}</div>
        </div>
        <input type="range" min={q.min} max={q.max} step={q.step} value={val}
          onChange={(e) => setAnswer(q.id, parseInt(e.target.value))}
          style={{ width: "100%", height: 6, borderRadius: 6, appearance: "none", WebkitAppearance: "none", outline: "none", background: "linear-gradient(to right, " + C.terracotta + " " + pct + "%, " + C.beige + " " + pct + "%)" }} />
        <style>{
          "input[type=range]::-webkit-slider-thumb { -webkit-appearance:none; width:24px; height:24px; border-radius:50%; background:" + C.terracotta + "; cursor:pointer; box-shadow:0 2px 8px rgba(238,104,30,0.4); border:3px solid #fff; }" +
          "input[type=range]::-moz-range-thumb { width:22px; height:22px; border-radius:50%; background:" + C.terracotta + "; cursor:pointer; border:3px solid #fff; }"
        }</style>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.4, marginTop: 8 }}>
          <span>{q.min}{q.unit}</span><span>{q.max}{q.unit}+</span>
        </div>
      </div>
    );
  }

  if (q.type === "scale") {
    const val = answers[q.id];
    return (
      <div>
        <div style={{ display: "flex", gap: 8, justifyContent: "space-between" }}>
          {q.labels.map((_, i) => {
            const sel = val === i;
            const size = 34 + i * 7;
            return (
              <button key={i} onClick={() => setAnswer(q.id, i)}
                style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer", padding: "6px 0" }}>
                <span style={{ width: size, height: size, borderRadius: "50%", border: "2px solid " + (sel ? C.terracotta : "#d8ccbc"), background: sel ? C.terracotta : "transparent", transition: "all 0.25s cubic-bezier(0.22,1,0.36,1)", transform: sel ? "scale(1.08)" : "scale(1)" }} />
              </button>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
          <span style={{ fontSize: 11.5, opacity: 0.6 }}>{q.labels[0]}</span>
          <span style={{ fontSize: 11.5, opacity: 0.6 }}>{q.labels[q.labels.length - 1]}</span>
        </div>
        {val !== undefined && (
          <div style={{ textAlign: "center", marginTop: 16, fontFamily: serif, fontSize: 17, fontWeight: 600, color: C.terracotta, animation: "floatIn 0.3s ease" }}>
            {q.labels[val]}
          </div>
        )}
      </div>
    );
  }

  if (q.type === "icon-single" || q.type === "icon-multi" || q.type === "icon-multi-other") {
    const multi = q.type === "icon-multi" || q.type === "icon-multi-other";
    const hasOther = q.type === "icon-multi-other";
    const otherSelected = hasOther && (answers[q.id] || []).includes("Autre");
    return (
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
          {q.options.map((opt) => {
            const label = opt.label, ic = opt.icon;
            const sel = multi ? (answers[q.id] || []).includes(label) : answers[q.id] === label;
            return (
              <button key={label} onClick={() => (multi ? toggleMulti(q.id, label) : setAnswer(q.id, label))}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "20px 12px", borderRadius: 14, border: "1.5px solid " + (sel ? C.terracotta : C.beige), background: sel ? "rgba(238,104,30,0.06)" : C.blanc, cursor: "pointer", transition: "all 0.2s cubic-bezier(0.22,1,0.36,1)", transform: sel ? "translateY(-2px)" : "none", boxShadow: sel ? "0 4px 14px rgba(238,104,30,0.15)" : "none" }}>
                <Icon name={ic} color={sel ? C.terracotta : "#9a8c7a"} />
                <span style={{ fontSize: 12.5, fontWeight: sel ? 600 : 500, textAlign: "center", lineHeight: 1.3, color: C.noir }}>{label}</span>
              </button>
            );
          })}
        </div>
        {otherSelected && (
          <input value={sportsOther} onChange={(e) => setSportsOther(e.target.value)} placeholder={q.otherPrompt || "Précisez"} style={{ ...inputStyle, marginTop: 12, animation: "floatIn 0.3s ease" }} />
        )}
      </div>
    );
  }

  const multi = q.type === "multi" || q.type === "multi-dynamic";
  const options = q.type === "multi-dynamic" ? q.optionsFor(answers) : q.options;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {options.map((opt) => {
        const sel = multi ? (answers[q.id] || []).includes(opt) : answers[q.id] === opt;
        return (
          <button key={opt} onClick={() => (multi ? toggleMulti(q.id, opt) : setAnswer(q.id, opt))}
            style={{ textAlign: "left", padding: "15px 18px", borderRadius: 12, border: "1.5px solid " + (sel ? C.terracotta : C.beige), background: sel ? "rgba(238,104,30,0.06)" : C.blanc, color: C.noir, fontFamily: sans, fontSize: 14.5, fontWeight: sel ? 600 : 400, cursor: "pointer", transition: "all 0.18s ease", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 18, height: 18, borderRadius: multi ? 5 : "50%", border: "1.5px solid " + (sel ? C.terracotta : "#cbbfb0"), background: sel ? C.terracotta : "transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {sel && <svg width="11" height="11" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2L4.8 8.5L9.5 3.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </span>
            {opt}
          </button>
        );
      })}
      {(q.type === "single-text" || q.type === "single-text-dynamic") && answers[q.id] === "Oui" && (
        <input value={limitText} onChange={(e) => setLimitText(e.target.value)} placeholder={q.textPrompt} style={{ ...inputStyle, marginTop: 4 }} />
      )}
      {q.textOnOption && answers[q.id] === q.textOnOption && (
        <input value={pourquoiOther} onChange={(e) => setPourquoiOther(e.target.value)} placeholder={q.textOnOptionPrompt || "Précisez"} style={{ ...inputStyle, marginTop: 4, animation: "floatIn 0.3s ease" }} />
      )}
    </div>
  );
}

const lbl = { fontSize: 12, fontWeight: 600, letterSpacing: "0.5px", display: "block", marginBottom: 6 };
const rxHead = { fontSize: 10, fontWeight: 700, letterSpacing: "0.5px", color: "#030101", opacity: 0.45, textAlign: "center" };

const inputStyle = { width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e0d6c8", fontFamily: sans, fontSize: 15, color: C.noir, background: "#fff", boxSizing: "border-box", outline: "none" };
const btnPrimary = { width: "100%", padding: "15px 20px", borderRadius: 11, border: "none", background: C.terracotta, color: "#fff", fontFamily: sans, fontSize: 14.5, fontWeight: 600, letterSpacing: "0.3px", cursor: "pointer" };
const btnGhost = { padding: "15px 24px", borderRadius: 11, border: "1.5px solid #e0d6c8", background: "transparent", color: C.noir, fontFamily: sans, fontSize: 14.5, fontWeight: 600, cursor: "pointer" };

function Footer() {
  return <div style={{ marginTop: 24, fontSize: 11, opacity: 0.4, fontFamily: sans, letterSpacing: "0.5px" }}>Opto-Réseau Sainte-Thérèse · 234 rue Saint-Charles</div>;
}

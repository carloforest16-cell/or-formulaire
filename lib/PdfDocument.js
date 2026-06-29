// lib/PdfDocument.js
// Génère le PDF du dossier patient côté serveur, avec le même design
// que le prototype : header doux, RX, 2 colonnes (quotidien/profil),
// pistes en cartes, bande synthèse, puis page 2 avec les réponses.

import React from "react";
import { Document, Page, Text, View, Image, StyleSheet, Font } from "@react-pdf/renderer";
import path from "path";

// Polices Montserrat (Regular, Medium, SemiBold, Bold) — Next.js sert /public en statique
// On utilise les fichiers locaux pour un rendu fiable et identique sur le serveur.
Font.register({
  family: "Montserrat",
  fonts: [
    { src: path.join(process.cwd(), "public/fonts/Montserrat-Regular.woff"), fontWeight: 400 },
    { src: path.join(process.cwd(), "public/fonts/Montserrat-Medium.woff"), fontWeight: 500 },
    { src: path.join(process.cwd(), "public/fonts/Montserrat-SemiBold.woff"), fontWeight: 600 },
    { src: path.join(process.cwd(), "public/fonts/Montserrat-Bold.woff"), fontWeight: 700 },
  ],
});

const C = {
  terracotta: "#ee681e",
  creme: "#f3eee7",
  beige: "#efe6da",
  olive: "#6b9f50",
  noir: "#030101",
  ink: "#2a2624",
  grey: "#6e645c",
  lgrey: "#9a8e84",
  reason: "#5a5350",
};

const s = StyleSheet.create({
  page: { fontFamily: "Montserrat", fontSize: 10, color: C.noir, backgroundColor: "#fff" },

  // Header
  header: { backgroundColor: C.creme, paddingHorizontal: 36, paddingTop: 16, paddingBottom: 12, position: "relative" },
  oliveStrip: { height: 5, backgroundColor: C.olive },
  terraStrip: { height: 3, backgroundColor: C.terracotta },
  headerRow: { flexDirection: "row", alignItems: "center" },
  logo: { width: 80, height: 52, marginRight: 20, objectFit: "contain" },
  nom: { fontSize: 24, fontWeight: 700, color: C.noir },
  metaRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  metaText: { fontSize: 9, color: C.grey },
  badge: { backgroundColor: C.terracotta, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 7, position: "absolute", top: 16, right: 36 },
  badgeText: { color: "#fff", fontSize: 12, fontWeight: 700 },

  // RX band
  rxBand: { backgroundColor: C.beige, paddingHorizontal: 36, paddingVertical: 8, borderLeftWidth: 5, borderLeftColor: C.terracotta },
  rxLabel: { fontSize: 8, fontWeight: 700, color: C.terracotta, marginBottom: 3 },
  rxText: { fontSize: 9.5, color: C.ink },

  body: { paddingHorizontal: 36, paddingTop: 14, paddingBottom: 36 },

  sectionLabel: { fontSize: 9, fontWeight: 700, color: C.terracotta, marginBottom: 4, textTransform: "uppercase" },
  sectionRule: { height: 1.5, backgroundColor: C.terracotta, marginBottom: 10, width: "100%" },

  cols: { flexDirection: "row", gap: 24 },
  col1: { width: "44%" },
  col2: { width: "56%" },

  subLabel: { fontSize: 8.5, fontWeight: 600, color: C.grey, marginBottom: 6, marginTop: 8 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 4 },
  tagDark: { backgroundColor: C.noir, color: "#fff", borderRadius: 5, paddingHorizontal: 9, paddingVertical: 5, fontSize: 9, fontWeight: 600 },
  tagOlive: { backgroundColor: C.olive, color: "#fff", borderRadius: 5, paddingHorizontal: 9, paddingVertical: 5, fontSize: 9, fontWeight: 600 },
  noneText: { fontSize: 9.5, color: C.lgrey },

  statGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 6 },
  statCard: { width: "47%", backgroundColor: "#fff", borderWidth: 1.2, borderColor: "#e8e0d6", borderLeftWidth: 3, borderLeftColor: C.terracotta, borderRadius: 6, padding: 8 },
  statLabel: { fontSize: 7, fontWeight: 700, color: C.terracotta, marginBottom: 3 },
  statVal: { fontSize: 11, fontWeight: 600, color: C.noir },

  profilText: { fontSize: 10, color: C.ink, lineHeight: 1.5, marginBottom: 8 },
  ptRow: { flexDirection: "row", marginBottom: 6 },
  ptDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: C.terracotta, marginTop: 4, marginRight: 8 },
  ptText: { fontSize: 9.5, color: C.ink, lineHeight: 1.4, flex: 1 },

  divider: { height: 1, backgroundColor: C.beige, marginVertical: 10 },

  pistesHeader: { flexDirection: "row", alignItems: "baseline", marginBottom: 8 },
  pistesBar: { width: 4, height: 16, backgroundColor: C.terracotta, marginRight: 10 },
  pistesTitle: { fontSize: 15, fontWeight: 700, color: C.noir },
  pistesSub: { fontSize: 9, color: C.lgrey, marginLeft: 8 },

  cardsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  card: { width: "48%", backgroundColor: "#fff", borderWidth: 1.2, borderColor: "#e6ded4", borderRadius: 7, padding: 9, marginBottom: 10 },
  cardTopBar: { height: 4, backgroundColor: C.terracotta, borderRadius: 2, marginBottom: 6, marginHorizontal: -9, marginTop: -9 },
  cardTitle: { fontSize: 11.5, fontWeight: 700, color: C.noir, marginBottom: 3 },
  cardReason: { fontSize: 9, color: C.reason, lineHeight: 1.35 },

  disclaimer: { fontSize: 8, color: C.lgrey, marginTop: 2, marginBottom: 10 },

  synthBox: { backgroundColor: C.creme, borderLeftWidth: 5, borderLeftColor: C.olive, borderRadius: 8, padding: 13 },
  synthTitle: { fontSize: 10, fontWeight: 700, color: C.olive, marginBottom: 8 },
  synthRow: { flexDirection: "row", alignItems: "flex-start", marginBottom: 6 },
  synthTag: { backgroundColor: C.olive, color: "#fff", fontSize: 8, fontWeight: 700, borderRadius: 5, paddingHorizontal: 8, paddingVertical: 4, marginRight: 10, minWidth: 62, textAlign: "center" },
  synthText: { fontSize: 9.5, color: C.ink, flex: 1, lineHeight: 1.35 },

  // Page 2
  p2Header: { backgroundColor: C.creme, paddingHorizontal: 36, paddingVertical: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  p2Title: { fontSize: 13, fontWeight: 700, color: C.noir },
  p2Meta: { fontSize: 8.5, color: C.lgrey },
  qaBlock: { marginBottom: 10 },
  qText: { fontSize: 10, fontWeight: 700, color: C.noir, marginBottom: 2 },
  aText: { fontSize: 10, color: C.terracotta, marginLeft: 12 },

  footer: { position: "absolute", bottom: 20, left: 36, right: 36, flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: "#ddd6cc", paddingTop: 6 },
  footerText: { fontSize: 8, color: C.lgrey },
});

function Header({ pat, dateStr, rxStr }) {
  return (
    <View>
      <View style={s.oliveStrip} />
      <View style={s.header}>
        <View style={s.headerRow}>
          <Image style={s.logo} src={path.join(process.cwd(), "public/assets/logo-opto.png")} />
          <View>
            <Text style={s.nom}>{pat.nom || "—"}</Text>
            <View style={s.metaRow}>
              <Text style={s.metaText}>
                {pat.dossier ? "Dossier #" + pat.dossier + " · " : ""}Complété le {dateStr} · Document confidentiel
              </Text>
            </View>
          </View>
        </View>
        <View style={s.badge}>
          <Text style={s.badgeText}>{pat.age || "—"} ans</Text>
        </View>
      </View>
      <View style={s.terraStrip} />
      {rxStr ? (
        <View style={s.rxBand}>
          <Text style={s.rxLabel}>RX ACTUELLE</Text>
          <Text style={s.rxText}>{rxStr}</Text>
        </View>
      ) : null}
    </View>
  );
}

function findById(qPairs, id) {
  return qPairs.find((qp) => qp.id === id);
}

function tagsFromId(qPairs, id, excludeWord) {
  const f = findById(qPairs, id);
  if (!f || !f.a) return [];
  return f.a.split(",").map((s) => s.trim()).filter((t) => t && (!excludeWord || !t.includes(excludeWord)));
}

function answerById(qPairs, id, fallback) {
  const f = findById(qPairs, id);
  return f && f.a ? f.a : (fallback || "—");
}

export default function PdfDocument({ pat, dateStr, rxStr, qPairs, result }) {
  const quotidienTags = tagsFromId(qPairs, "quotidien");
  const ecr = findById(qPairs, "ecran_heures");
  if (ecr && ecr.a) quotidienTags.push("Écrans : " + ecr.a);
  const sportsTags = tagsFromId(qPairs, "sports", "Aucun");

  const soleilA = answerById(qPairs, "soleil")
    .replace("Lunettes solaires sans prescription", "Sans Rx")
    .replace("Lunettes solaires avec prescription", "Avec Rx")
    .replace("Je ne me protège pas vraiment", "Aucune protection");

  // Sécheresse est maintenant une question à choix multiples (symptômes) —
  // on résume en "Aucun symptôme" ou le nombre de symptômes cochés.
  const secheresseRaw = answerById(qPairs, "secheresse", "");
  const secheresseVal = !secheresseRaw || secheresseRaw === "Sans réponse" || secheresseRaw.includes("Aucun de ces inconforts")
    ? "Aucun symptôme"
    : secheresseRaw.split(",").length + " symptôme(s)";

  const stats = [
    { label: "SOLEIL", val: soleilA },
    { label: "LUMIÈRE", val: answerById(qPairs, "sensible") },
    { label: "SÉCHERESSE", val: secheresseVal },
    { label: "FATIGUE", val: answerById(qPairs, "fatigue") },
  ];

  const pts = (result && result.note_clinique && result.note_clinique.points_attention) || [];
  const recos = (result && result.recommandations) || [];
  const synth = (result && result.synthese) || [];

  return (
    <Document>
      {/* ════ PAGE 1 — DASHBOARD ════ */}
      <Page size="A4" style={s.page}>
        <Header pat={pat} dateStr={dateStr} rxStr={rxStr} />

        <View style={s.body}>
          <View style={s.cols}>
            {/* Colonne 1 : Quotidien & activités */}
            <View style={s.col1}>
              <Text style={s.sectionLabel}>Quotidien & activités</Text>
              <View style={s.sectionRule} />

              <Text style={s.subLabel}>Vie professionnelle</Text>
              {quotidienTags.length ? (
                <View style={s.tagRow}>
                  {quotidienTags.map((t, i) => (
                    <Text key={i} style={s.tagDark}>{t}</Text>
                  ))}
                </View>
              ) : (
                <Text style={s.noneText}>Non précisé</Text>
              )}

              <Text style={s.subLabel}>Sports & activités</Text>
              {sportsTags.length ? (
                <View style={s.tagRow}>
                  {sportsTags.map((t, i) => (
                    <Text key={i} style={s.tagOlive}>{t}</Text>
                  ))}
                </View>
              ) : (
                <Text style={s.noneText}>Aucun sport déclaré</Text>
              )}

              <Text style={s.subLabel}>Indicateurs clés</Text>
              <View style={s.statGrid}>
                {stats.map((st, i) => (
                  <View key={i} style={s.statCard}>
                    <Text style={s.statLabel}>{st.label}</Text>
                    <Text style={s.statVal}>{st.val}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Colonne 2 : Profil clinique */}
            <View style={s.col2}>
              <Text style={s.sectionLabel}>Profil clinique</Text>
              <View style={s.sectionRule} />
              <Text style={s.profilText}>
                {(result && result.note_clinique && result.note_clinique.profil) || "—"}
              </Text>

              <Text style={[s.subLabel, { marginTop: 4 }]}>Points d'attention</Text>
              {pts.map((p, i) => (
                <View key={i} style={s.ptRow} wrap={false}>
                  <View style={s.ptDot} />
                  <Text style={s.ptText}>{p}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={s.divider} />

          {/* Pistes à considérer */}
          <View style={s.pistesHeader}>
            <View style={s.pistesBar} />
            <Text style={s.pistesTitle}>PISTES À CONSIDÉRER</Text>
            <Text style={s.pistesSub}>lunettes / verres / lentilles</Text>
          </View>

          <View style={s.cardsGrid}>
            {recos.map((r, i) => (
              <View key={i} style={s.card} wrap={false}>
                <View style={s.cardTopBar} />
                <Text style={s.cardTitle}>{r.produit}</Text>
                <Text style={s.cardReason}>{r.raison}</Text>
              </View>
            ))}
          </View>

          <Text style={s.disclaimer}>
            Pistes générées à titre d'aide-mémoire. Le jugement professionnel demeure la référence.
          </Text>
        </View>

        <View style={s.footer} fixed>
          <Text style={s.footerText}>Opto-Réseau Sainte-Thérèse — Document confidentiel</Text>
          <Text style={s.footerText} render={({ pageNumber, totalPages }) => `Page ${pageNumber} / ${totalPages}`} />
        </View>
      </Page>

      {/* ════ PAGE 2 — SYNTHÈSE + RÉPONSES ════ */}
      <Page size="A4" style={s.page}>
        <View style={s.p2Header}>
          <Text style={s.p2Title}>RÉPONSES AU QUESTIONNAIRE</Text>
          <Text style={s.p2Meta}>{pat.nom} · {dateStr}</Text>
        </View>
        <View style={s.terraStrip} />

        <View style={[s.body, { paddingTop: 20 }]}>
          {/* Bande synthèse en haut de la page 2, juste avant le détail des réponses */}
          {synth.length ? (
            <View style={[s.synthBox, { marginBottom: 22 }]}>
              <Text style={s.synthTitle}>EN BREF — CE QU'ON RETIENT</Text>
              {synth.map((b, i) => (
                <View key={i} style={s.synthRow}>
                  <Text style={s.synthTag}>{b.tag}</Text>
                  <Text style={s.synthText}>{b.txt}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {qPairs.map((qp, i) => (
            <View key={i} style={s.qaBlock} wrap={false}>
              <Text style={s.qText}>{i + 1}. {qp.q}</Text>
              <Text style={s.aText}>{qp.a || "Sans réponse"}</Text>
            </View>
          ))}
        </View>

        <View style={s.footer} fixed>
          <Text style={s.footerText}>Opto-Réseau Sainte-Thérèse — Document confidentiel</Text>
          <Text style={s.footerText} render={({ pageNumber, totalPages }) => `Page ${pageNumber} / ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}

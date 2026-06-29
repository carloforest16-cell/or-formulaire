// pages/api/send-to-dossier.js
// Reçoit les données complètes du questionnaire, génère le PDF côté serveur
// (mise en page identique au prototype), et l'envoie par courriel à la
// boîte de la clinique via Resend, avec le PDF en pièce jointe.

import React from "react";
import { renderToBuffer } from "@react-pdf/renderer";
import { Resend } from "resend";
import PdfDocument from "../../lib/PdfDocument";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const { pat, dateStr, rxStr, qPairs, result } = req.body;

  if (!pat || !qPairs || !result) {
    return res.status(400).json({ error: "Données manquantes (pat, qPairs, result requis)" });
  }

  try {
    // 1. Générer le PDF en mémoire (buffer), même mise en page que le prototype
    const pdfBuffer = await renderToBuffer(
      <PdfDocument pat={pat} dateStr={dateStr} rxStr={rxStr} qPairs={qPairs} result={result} />
    );

    // 2. Construire le nom de fichier
    const safeName = (pat.nom || "patient").replace(/[^a-zA-Z0-9]/g, "_");
    const today = new Date().toISOString().slice(0, 10);
    const filename = `Questionnaire_${safeName}_${today}.pdf`;

    // 3. Envoyer le courriel avec le PDF en pièce jointe via Resend
    const { data, error } = await resend.emails.send({
      from: process.env.FROM_EMAIL || "onboarding@resend.dev",
      to: process.env.CLINIC_EMAIL,
      subject: `Questionnaire pré-examen — ${pat.nom || "Patient"}`,
      html: `
        <div style="font-family: sans-serif; color: #2a2624; line-height: 1.6;">
          <p>Bonjour,</p>
          <p>Le formulaire pré-examen de <strong>${pat.nom || "Patient"}</strong> (${pat.age || "—"} ans) vient d'être complété.</p>
          <p>Le résumé clinique et les pistes à considérer se trouvent dans le PDF en pièce jointe, prêt à être numérisé dans le dossier patient.</p>
          <p style="color: #9a8e84; font-size: 13px;">Opto-Réseau Sainte-Thérèse — Document confidentiel</p>
        </div>
      `,
      attachments: [
        {
          filename,
          content: pdfBuffer.toString("base64"),
        },
      ],
    });

    if (error) {
      console.error("Erreur Resend:", error);
      return res.status(500).json({ error: error.message || "Échec de l'envoi du courriel" });
    }

    return res.status(200).json({ success: true, id: data?.id });
  } catch (err) {
    console.error("Erreur génération/envoi PDF:", err);
    return res.status(500).json({ error: err.message || "Erreur serveur" });
  }
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "2mb",
    },
  },
};

// pages/api/analyze.js
// Reçoit le prompt construit côté client, appelle Claude avec la clé secrète
// gardée côté serveur, et renvoie le JSON parsé au client.

import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const { prompt } = req.body;
  if (!prompt || typeof prompt !== "string") {
    return res.status(400).json({ error: "Le champ 'prompt' est requis" });
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("\n");

    return res.status(200).json({ text, usage: message.usage });
  } catch (err) {
    console.error("Erreur Anthropic API:", err);
    return res.status(500).json({ error: err.message || "Erreur lors de l'analyse" });
  }
}

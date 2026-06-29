# Formulaire pré-examen — Opto-Réseau Sainte-Thérèse

Application web pour la tablette en clinique : questionnaire patient avant
l'examen, analyse personnalisée, et envoi automatique du dossier (PDF) par
courriel à la clinique.

## Ce que contient ce projet

```
pages/
  index.js              ← page principale (le formulaire)
  _app.js
  api/
    analyze.js           ← appelle Claude (clé secrète gardée côté serveur)
    send-to-dossier.js    ← génère le PDF et l'envoie par courriel (Resend)
components/
  FormulairePatient.jsx  ← tout le questionnaire (UI, logique, écrans)
lib/
  PdfDocument.js          ← mise en page du PDF généré côté serveur
public/
  assets/logo-opto.png    ← logo de la clinique
  fonts/                  ← polices Montserrat (pour un rendu PDF fidèle)
```

## Étape 1 — Créer un compte Resend (envoi de courriel)

Resend envoie le courriel avec le PDF en pièce jointe à la clinique.
Gratuit jusqu'à 100 courriels/jour — largement suffisant pour démarrer.

1. Aller sur https://resend.com et créer un compte (avec ton courriel clinique)
2. Dans le tableau de bord → **API Keys** → créer une nouvelle clé → copier la valeur (commence par `re_...`)
3. Pour l'instant, sans configurer de domaine, les courriels partiront de
   `onboarding@resend.dev` — ça fonctionne pour tester, mais arrive parfois
   dans les pourriels. **Pour une vraie adresse `@optoreseau-stetherese.com`**,
   il faut vérifier ton domaine dans Resend (Domains → Add Domain → suivre les
   instructions pour ajouter des enregistrements DNS). Si tu n'es pas
   familier avec les DNS, dis-le moi et je te guide étape par étape une fois
   que tu as accès à la gestion de ton nom de domaine.

## Étape 2 — Mettre le code sur GitHub

```bash
cd opto-formulaire
git init
git add .
git commit -m "Premier déploiement du formulaire"
```

Crée un nouveau repository (vide, sans README) sur https://github.com/new,
puis :

```bash
git remote add origin https://github.com/TON-USERNAME/opto-formulaire.git
git branch -M main
git push -u origin main
```

## Étape 3 — Déployer sur Vercel

1. Va sur https://vercel.com/new
2. Choisis **Import Git Repository** et sélectionne le repo que tu viens de créer
3. Vercel détecte automatiquement Next.js — ne change rien aux réglages de build
4. **Avant de cliquer Deploy**, ouvre la section **Environment Variables** et ajoute :

   | Nom | Valeur |
   |---|---|
   | `ANTHROPIC_API_KEY` | ta clé API Anthropic existante |
   | `RESEND_API_KEY` | la clé créée à l'étape 1 (commence par `re_`) |
   | `CLINIC_EMAIL` | ton courriel clinique habituel |
   | `FROM_EMAIL` | `onboarding@resend.dev` (à changer plus tard si domaine vérifié) |

5. Clique **Deploy**. Après 1-2 minutes, Vercel te donne une URL du type
   `https://opto-formulaire.vercel.app`

C'est cette URL que tu utiliseras sur l'iPad.

## Étape 4 — Tester avant de mettre sur l'iPad

Ouvre l'URL Vercel sur ton ordi d'abord :
- Remplis un faux profil patient au complet
- Vérifie que l'analyse se génère (écran "résumé")
- Clique "Envoyer le formulaire dans mon dossier"
- Vérifie que le courriel arrive bien à `CLINIC_EMAIL` avec le PDF en pièce jointe

Si quelque chose ne fonctionne pas, va sur ton tableau de bord Vercel →
ton projet → **Deployments** → clique le déploiement actif → **Functions** /
**Logs** pour voir l'erreur exacte.

## Étape 5 — Installer sur l'iPad

1. Ouvre l'URL Vercel dans **Safari** sur l'iPad (pas Chrome — l'ajout à
   l'écran d'accueil en mode plein écran fonctionne mieux avec Safari)
2. Appuie sur le bouton de partage (carré avec flèche vers le haut)
3. Choisis **Sur l'écran d'accueil**
4. Donne-lui un nom court, genre "Profil visuel"
5. L'icône apparaît sur l'écran d'accueil avec le logo de la clinique —
   en touchant l'icône, l'app s'ouvre en plein écran sans la barre Safari

## Mises à jour futures

Chaque fois que tu (ou moi) modifies le code et que tu fais un `git push`,
Vercel redéploie automatiquement en 1-2 minutes — rien à refaire sur l'iPad,
l'app se mettra à jour seule au prochain chargement de page.

## Notes techniques importantes

- **La clé Anthropic ne quitte jamais le serveur.** Le navigateur (l'iPad)
  appelle `/api/analyze` sur ton propre domaine Vercel, qui lui-même appelle
  Claude avec la clé gardée en variable d'environnement. La clé n'est jamais
  visible dans le code que le patient voit.
- **Le PDF est généré sur le serveur**, pas sur l'iPad — donc le rendu est
  identique peu importe l'appareil, et c'est plus robuste qu'un rendu côté
  navigateur.
- **Le modèle utilisé est Claude Sonnet** (voir la discussion sur Sonnet vs
  Haiku — le ton plus chaleureux de Sonnet a été jugé important pour le
  texte que le patient voit).

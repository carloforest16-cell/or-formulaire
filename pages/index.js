// pages/index.js
import Head from "next/head";
import FormulairePatient from "../components/FormulairePatient";

export default function Home() {
  return (
    <>
      <Head>
        <title>Opto-Réseau Sainte-Thérèse — Profil visuel</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <meta name="description" content="Questionnaire pré-examen — Opto-Réseau Sainte-Thérèse" />
        <link rel="apple-touch-icon" href="/assets/logo-opto.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Opto-Réseau" />
      </Head>
      <FormulairePatient />
    </>
  );
}

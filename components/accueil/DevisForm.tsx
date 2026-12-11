"use client";

import { useEffect, useRef, useState } from "react";
import { BESOINS, QUAND, SECTEURS } from "@/lib/accueil";
import { CONTACT_EMAIL, DEVIS_DELAI } from "@/lib/site";

/*
   Demande de devis en quatre petites étapes : une question à la fois, des
   choix en un clic, les coordonnées à la fin. Pot de miel et délai minimal
   contre les robots, consentement RGPD. Envoi via /api/contact (Supabase si
   configuré, sinon e-mail prérempli). Un clic sur une carte secteur ou sur
   le bloc Alpe d'Huez préremplit la première étape.
*/
const ACTIVITES = [...SECTEURS.map((s) => s.nom), "Autre activité"];
const ETAPES = ["Votre activité", "Vos besoins", "Où et quand", "Vos coordonnées"];

type Data = { secteur: string; besoins: string[]; localisation: string; quand: string; nom: string; email: string; etablissement: string; telephone: string; message: string; rgpd: boolean };
const VIDE: Data = { secteur: "", besoins: [], localisation: "", quand: "", nom: "", email: "", etablissement: "", telephone: "", message: "", rgpd: false };

function Chip({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" className={on ? "dv__chip is-on" : "dv__chip"} aria-pressed={on} onClick={onClick}>
      {label}
    </button>
  );
}

export default function DevisForm() {
  const [step, setStep] = useState(0);
  const [d, setD] = useState<Data>(VIDE);
  const [err, setErr] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const started = useRef(0);
  const legend = useRef<HTMLHeadingElement>(null);
  const touched = useRef(false);
  const hp = useRef<HTMLInputElement>(null);

  useEffect(() => {
    started.current = Date.now();
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-secteur],[data-lieu]");
      if (!el) return;
      const secteur = el.dataset.secteur;
      const lieu = el.dataset.lieu;
      setD((v) => ({ ...v, ...(secteur ? { secteur } : {}), ...(lieu ? { localisation: lieu } : {}) }));
      if (secteur) setStep((s) => (s === 0 ? 1 : s));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Au changement d'étape, on place le focus sur la question (lecteurs d'écran, clavier).
  useEffect(() => {
    if (touched.current) legend.current?.focus({ preventScroll: true });
  }, [step]);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => setD((x) => ({ ...x, [k]: v }));
  const go = (n: number) => {
    touched.current = true;
    setErr(null);
    setStep(n);
  };

  function check(n: number): string | null {
    if (n === 0 && !d.secteur) return "Choisissez votre activité.";
    if (n === 1 && !d.besoins.length) return "Choisissez au moins une option.";
    if (n === 2 && !d.localisation.trim()) return "Indiquez où se trouve votre lieu ou votre activité.";
    if (n === 3) {
      if (!d.nom.trim()) return "Indiquez votre nom.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) return "Indiquez un email valide pour recevoir votre devis.";
      if (!d.rgpd) return "Merci d'accepter que ces informations servent à vous répondre.";
    }
    return null;
  }
  const next = () => {
    const e = check(step);
    if (e) return setErr(e);
    go(step + 1);
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step < 3) return next();
    const e = check(3);
    if (e) return setErr(e);
    const payload = {
      nom: d.nom.trim(),
      email: d.email.trim(),
      etablissement: d.etablissement.trim(),
      telephone: d.telephone.trim(),
      secteur: d.secteur,
      prestation: d.besoins.join(", "),
      localisation: d.localisation.trim(),
      quand: d.quand,
      message: d.message.trim(),
      website: hp.current?.value ?? "",
      elapsed: Date.now() - started.current,
    };
    setStatus("sending");
    setErr(null);
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error ?? "");
      if (data.fallback === "mailto") {
        const subject = encodeURIComponent(`Demande de devis : ${payload.etablissement || payload.nom}`);
        const body = encodeURIComponent(
          `Activité : ${payload.secteur}\nBesoins : ${payload.prestation}\nLieu : ${payload.localisation}\nQuand : ${payload.quand || "non précisé"}\n\nNom : ${payload.nom}\nEmail : ${payload.email}\nÉtablissement : ${payload.etablissement || "non précisé"}\nTéléphone : ${payload.telephone || "non précisé"}\n\n${payload.message}`
        );
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      }
      setStatus("sent");
    } catch (x) {
      setStatus("error");
      setErr(x instanceof Error && x.message ? x.message : "L'envoi n'a pas fonctionné. Réessayez, ou écrivez-moi directement par email.");
    }
  }

  if (status === "sent") {
    return (
      <div className="dv dv--done" role="status">
        <p className="dv__star" aria-hidden="true">✦</p>
        <p className="d dv__q">Merci, c&apos;est bien reçu.</p>
        <p className="dv__hint">Je regarde votre univers et je vous envoie votre devis sous {DEVIS_DELAI}.</p>
      </div>
    );
  }

  return (
    <form className="dv" onSubmit={submit} noValidate>
      <input ref={hp} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cf__hp" defaultValue="" />
      <div className="dv__top">
        <p className="dv__count">
          Étape {step + 1} sur {ETAPES.length} · {ETAPES[step]}
        </p>
        <div className="dv__bar" role="progressbar" aria-valuemin={1} aria-valuemax={ETAPES.length} aria-valuenow={step + 1} aria-label="Progression">
          <span style={{ width: `${((step + 1) / ETAPES.length) * 100}%` }} />
        </div>
      </div>

      <fieldset className="dv__step" key={step}>
        {step === 0 && (
          <>
            <legend>
              <h3 className="d dv__q" tabIndex={-1} ref={legend}>
                Quelle est votre activité ?
              </h3>
            </legend>
            <div className="dv__chips">
              {ACTIVITES.map((a) => (
                <Chip
                  key={a}
                  label={a}
                  on={d.secteur === a}
                  onClick={() => {
                    set("secteur", a);
                    go(1);
                  }}
                />
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <legend>
              <h3 className="d dv__q" tabIndex={-1} ref={legend}>
                De quoi avez-vous besoin ?
              </h3>
            </legend>
            <p className="dv__hint">Plusieurs choix possibles.</p>
            <div className="dv__chips">
              {BESOINS.map((b) => (
                <Chip key={b} label={b} on={d.besoins.includes(b)} onClick={() => set("besoins", d.besoins.includes(b) ? d.besoins.filter((x) => x !== b) : [...d.besoins, b])} />
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <legend>
              <h3 className="d dv__q" tabIndex={-1} ref={legend}>
                Où, et pour quand ?
              </h3>
            </legend>
            <label className="dv__field">
              <span>Ville ou région de votre lieu</span>
              <input type="text" autoComplete="address-level2" placeholder="Ex. Alpe d'Huez, Montpellier…" value={d.localisation} onChange={(e) => set("localisation", e.target.value)} />
            </label>
            <p className="dv__hint">Quand aimeriez-vous vos contenus ? (facultatif)</p>
            <div className="dv__chips">
              {QUAND.map((q) => (
                <Chip key={q} label={q} on={d.quand === q} onClick={() => set("quand", d.quand === q ? "" : q)} />
              ))}
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <legend>
              <h3 className="d dv__q" tabIndex={-1} ref={legend}>
                Où vous envoyer votre devis ?
              </h3>
            </legend>
            <div className="dv__row">
              <label className="dv__field">
                <span>Nom et prénom</span>
                <input type="text" autoComplete="name" value={d.nom} onChange={(e) => set("nom", e.target.value)} />
              </label>
              <label className="dv__field">
                <span>Email</span>
                <input type="email" autoComplete="email" value={d.email} onChange={(e) => set("email", e.target.value)} />
              </label>
            </div>
            <div className="dv__row">
              <label className="dv__field">
                <span>
                  Établissement <i>facultatif</i>
                </span>
                <input type="text" autoComplete="organization" value={d.etablissement} onChange={(e) => set("etablissement", e.target.value)} />
              </label>
              <label className="dv__field">
                <span>
                  Téléphone <i>facultatif</i>
                </span>
                <input type="tel" autoComplete="tel" value={d.telephone} onChange={(e) => set("telephone", e.target.value)} />
              </label>
            </div>
            <label className="dv__field">
              <span>
                Un mot sur votre projet <i>facultatif</i>
              </span>
              <textarea rows={3} value={d.message} onChange={(e) => set("message", e.target.value)} placeholder="Ce que vos clients viennent vivre chez vous, ce que vous aimeriez montrer." />
            </label>
            <label className="dv__check">
              <input type="checkbox" checked={d.rgpd} onChange={(e) => set("rgpd", e.target.checked)} />
              <span>
                J&apos;accepte que ces informations servent à répondre à ma demande.{" "}
                <a href="/confidentialite">Confidentialité</a>
              </span>
            </label>
          </>
        )}
      </fieldset>

      {err && (
        <p className="dv__err" role="alert">
          {err}
        </p>
      )}

      <div className="dv__nav">
        {step > 0 ? (
          <button type="button" className="dv__back" onClick={() => go(step - 1)}>
            ← Retour
          </button>
        ) : (
          <span />
        )}
        {step > 0 && step < 3 && (
          <button type="button" className="btn btn--fill" onClick={next}>
            Continuer
          </button>
        )}
        {step === 3 && (
          <button type="submit" className="btn btn--fill" disabled={status === "sending"}>
            {status === "sending" ? "Envoi…" : `Recevoir mon devis sous ${DEVIS_DELAI}`}
          </button>
        )}
      </div>
    </form>
  );
}

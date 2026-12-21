import { NAV } from "@/lib/site";

/*
   Hero « Tirages sur cuir » (maquette F, choisie par Robin le 2026-12-21) :
   les vraies photos de June posées comme des tirages sur un bureau en cuir,
   une pince en laiton, la carte June. Texte à gauche, un seul bouton.
*/
const TIRAGES = [
  { src: "/portfolio/domaine-du-castellet/DbBSCS8iJ_6_2.jpg", alt: "L'entrée du Domaine du Castellet", href: "/realisations#domaine-du-castellet", cap: "Domaine du Castellet" },
  { src: "/portfolio/ivory-courchevel/DSu-XHtiJjv_0.jpg", alt: "Soirée au restaurant Ivory, Courchevel", href: "/realisations#ivory-courchevel", cap: "Ivory · Courchevel" },
  { src: "/portfolio/domaine-du-castellet/DbBSCS8iJ_6_7.jpg", alt: "La piscine intérieure du Domaine du Castellet", href: "/realisations#domaine-du-castellet", cap: "Castellet · Piscine" },
  { src: "/portfolio/harmonie-yacht/DasUCeeiM1E_1.jpg", alt: "À bord d'Harmonie Yacht, Carnon", href: "/realisations#harmonie-yacht", cap: "Harmonie Yacht · Carnon" },
];

export default function HeroTirages() {
  return (
    <section className="hx hx-t" data-dark aria-labelledby="hx-t-t">
      <header className="hx-t__top">
        <a className="hx-t__logo" href="/" aria-label="June Content Studio, accueil">
          June<small>Content studio</small>
        </a>
        <nav aria-label="Principal" className="hx-t__nav">
          {NAV.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </header>

      <div className="hx-t__txt">
        <p className="hx-t__kick">Portfolio · Sélection hiver</p>
        <h1 className="hx-ttl hx-t__t" id="hx-t-t">
          La sélection
          <br />
          de <em>June</em>
        </h1>
        <a className="hx-cta hx-t__cta" href="/realisations">
          Ouvrir le portfolio
        </a>
      </div>

      <div className="hx-t__desk">
        {TIRAGES.map((t, i) => (
          <a className={`hx-t__pr hx-t__pr--${i + 1}`} href={t.href} key={t.src} style={{ ["--d" as string]: `${0.15 + i * 0.12}s` }}>
            <img src={t.src} alt={t.alt} />
            <span className="hx-t__cap">{t.cap}</span>
          </a>
        ))}
        <span className="hx-t__card" aria-hidden="true">
          June<i>✦</i>
        </span>
        <img className="hx-t__clip" src="/accueil/pince-laiton.png" alt="" aria-hidden="true" />
      </div>
    </section>
  );
}

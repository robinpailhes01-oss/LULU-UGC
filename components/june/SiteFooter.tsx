import { BARRE, CONTACT_EMAIL, CTA, CTA_HREF, DEVIS_DELAI, INSTAGRAM_URL, LIEUX, LINKEDIN_URL, NAV_MOBILE, SIGNATURE, TIKTOK_URL } from "@/lib/site";

/** Pied de page commun, espresso. Contact direct visible. */
export default function SiteFooter() {
  const socials = [
    ["Instagram", INSTAGRAM_URL],
    ["TikTok", TIKTOK_URL],
    ["LinkedIn", LINKEDIN_URL],
  ].filter(([, url]) => url);
  return (
    <>
    {/* Barre en verre, fixée en bas de l'écran sur tout le site. */}
    <nav className="glass" aria-label="Raccourcis">
      <a className="glass__mark" href="/" aria-label="June Content Studio, accueil">
        JUNE<span aria-hidden="true">✦</span>
      </a>
      <span className="glass__links">
        {BARRE.map(([label, h]) => (
          <a key={h} href={h}>
            {label}
          </a>
        ))}
      </span>
      <a className="glass__cta" href={CTA_HREF}>
        {CTA}
        <small> · sous {DEVIS_DELAI}</small>
      </a>
    </nav>
    <footer className="foot night" data-dark>
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <a className="mark" href="/" aria-label="June Content Studio">
            <b>June</b>
            <small>Content Studio</small>
          </a>
          <p className="foot__sig">{SIGNATURE}</p>
        </div>
        <nav className="foot__nav" aria-label="Plan du site">
          {NAV_MOBILE.map(([label, h]) => (
            <a key={h} href={h} className="lnk">
              <span data-text={label}>{label}</span>
            </a>
          ))}
        </nav>
        <nav className="foot__social" aria-label="Contact direct">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          {socials.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ))}
        </nav>
        <p className="foot__place">
          <span>{LIEUX}</span>
          <a href="/confidentialite">Politique de confidentialité</a>
        </p>
      </div>
    </footer>
    </>
  );
}

import Image from "next/image";

// Logos officiels des éditeurs (public/assets/), affichés sans modification.
// Firma.dev demande un lien vers son site dans ses consignes de marque.

export function Solutions() {
  return (
    <section id="solutions" className="band band-soft">
      <div className="container section-pad-80 center">
        <p className="eyebrow">Solutions que nous intégrons</p>
        <h2 className="h2 h2-solutions">
          Nous travaillons avec plusieurs éditeurs et recommandons celui qui correspond à votre besoin
        </h2>
        <div className="logos-grid">
          <a className="logo-tile" href="https://firma.dev/fr/" target="_blank" rel="noopener">
            <Image src="/assets/firma-dev.svg" alt="Firma.dev" width={140} height={24} />
          </a>
          <div className="logo-tile logo-tile-wide">
            <Image src="/assets/youtrust.svg" alt="Youtrust, anciennement Yousign" width={170} height={25} />
          </div>
          <div className="logo-tile">
            <Image src="/assets/docusign.svg" alt="Docusign" width={140} height={28} />
          </div>
          <div className="logo-tile">
            <Image src="/assets/pandadoc.svg" alt="PandaDoc" width={129} height={30} />
          </div>
          <div className="logo-tile logo-tile-adobe">
            <Image src="/assets/adobe.svg" alt="Adobe" width={84} height={22} />
            <span>Acrobat Sign</span>
          </div>
        </div>
        <p className="logos-note d-only">Logos affichés dans leurs proportions d&apos;origine, sans modification.</p>
      </div>
    </section>
  );
}

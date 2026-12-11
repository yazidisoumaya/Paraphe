// Illustration du hero : un appel API, le document signé et le webhook de retour.
// Deux variantes comme dans la maquette : textes plus grands et moins de détails sur mobile.

const MONO = "ui-monospace, Menlo, monospace";
const SANS = "Inter, sans-serif";

function SignatureCheck() {
  return (
    <path d="M376 146l5 5 9-10" stroke="#0B6B4A" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
}

function WindowDots() {
  return (
    <>
      <circle cx="62" cy="74" r="4" fill="#F28B6B" />
      <circle cx="76" cy="74" r="4" fill="#F2C46B" />
      <circle cx="90" cy="74" r="4" fill="#6BD3A2" />
    </>
  );
}

function WebhookCard() {
  return (
    <>
      <rect x="40" y="306" width="178" height="70" rx="16" fill="#FFFFFF" stroke="#E2E6EF" strokeWidth="1.5" />
      <circle cx="68" cy="341" r="13" fill="#E3F4EC" />
      <path d="M62 341l4 4 8-8" stroke="#0B6B4A" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

const SIGNATURE_PATH = "M270 352c12-28 24-34 22-14s-8 26 5 10 18-32 25-14-6 22 8 9 18-20 28-7 12 7 26-2";

export function HeroIllustration() {
  return (
    <div className="hero-visual">
      {/* Illustration desktop */}
      <svg className="hero-svg d-only" viewBox="0 0 520 440" aria-hidden="true">
        <rect x="10" y="10" width="500" height="420" rx="32" fill="#F4F6FB" />
        <g fill="#D5DBEA">
          <circle cx="60" cy="230" r="2" />
          <circle cx="90" cy="230" r="2" />
          <circle cx="120" cy="230" r="2" />
          <circle cx="60" cy="260" r="2" />
          <circle cx="90" cy="260" r="2" />
          <circle cx="120" cy="260" r="2" />
          <circle cx="440" cy="400" r="2" />
          <circle cx="470" cy="400" r="2" />
        </g>
        <rect x="40" y="50" width="220" height="120" rx="16" fill="#0B1530" />
        <WindowDots />
        <text x="60" y="104" fill="#A9B5FF" fontFamily={MONO} fontSize="14" fontWeight="600">
          POST /envelopes
        </text>
        <text x="60" y="126" fill="#C9D1E6" fontFamily={MONO} fontSize="12">
          template: &quot;contrat&quot;
        </text>
        <text x="60" y="146" fill="#C9D1E6" fontFamily={MONO} fontSize="12">
          signers: 2 · order: on
        </text>
        <path d="M150 170 V 250 H 238" stroke="#2F3FD0" strokeWidth="2" strokeDasharray="5 6" fill="none" />
        <circle cx="150" cy="170" r="5" fill="#2F3FD0" />
        <rect x="238" y="110" width="236" height="286" rx="18" fill="#FFFFFF" stroke="#E2E6EF" strokeWidth="1.5" />
        <rect x="262" y="138" width="90" height="10" rx="5" fill="#0B1530" />
        <rect x="362" y="132" width="90" height="28" rx="14" fill="#E3F4EC" />
        <SignatureCheck />
        <text x="396" y="151" fill="#0B6B4A" fontFamily={SANS} fontSize="12" fontWeight="700">
          Signé
        </text>
        <g fill="#E2E6EF">
          <rect x="262" y="180" width="188" height="8" rx="4" />
          <rect x="262" y="198" width="170" height="8" rx="4" />
          <rect x="262" y="216" width="182" height="8" rx="4" />
          <rect x="262" y="234" width="120" height="8" rx="4" />
          <rect x="262" y="262" width="176" height="8" rx="4" />
          <rect x="262" y="280" width="140" height="8" rx="4" />
        </g>
        <path d={SIGNATURE_PATH} stroke="#2F3FD0" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="262" y1="368" x2="450" y2="368" stroke="#C9D1E6" strokeWidth="1.5" />
        <WebhookCard />
        <text x="90" y="336" fill="#0B1530" fontFamily={MONO} fontSize="12" fontWeight="700">
          document.signed
        </text>
        <text x="90" y="356" fill="#5B6478" fontFamily={SANS} fontSize="12">
          webhook → votre outil
        </text>
        <path d="M218 341 H 238" stroke="#0B7A55" strokeWidth="2" strokeDasharray="4 5" />
      </svg>
      {/* Illustration mobile */}
      <svg className="hero-svg m-only" viewBox="0 0 520 440" aria-hidden="true">
        <rect x="10" y="10" width="500" height="420" rx="32" fill="#F4F6FB" />
        <rect x="40" y="50" width="220" height="120" rx="16" fill="#0B1530" />
        <WindowDots />
        <text x="60" y="106" fill="#A9B5FF" fontFamily={MONO} fontSize="16" fontWeight="600">
          POST /envelopes
        </text>
        <text x="60" y="132" fill="#C9D1E6" fontFamily={MONO} fontSize="14">
          template: &quot;contrat&quot;
        </text>
        <path d="M150 170 V 250 H 238" stroke="#2F3FD0" strokeWidth="2.5" strokeDasharray="5 6" fill="none" />
        <rect x="238" y="110" width="236" height="286" rx="18" fill="#FFFFFF" stroke="#E2E6EF" strokeWidth="1.5" />
        <rect x="262" y="138" width="90" height="10" rx="5" fill="#0B1530" />
        <rect x="362" y="132" width="90" height="28" rx="14" fill="#E3F4EC" />
        <SignatureCheck />
        <text x="396" y="152" fill="#0B6B4A" fontFamily={SANS} fontSize="14" fontWeight="700">
          Signé
        </text>
        <g fill="#E2E6EF">
          <rect x="262" y="180" width="188" height="8" rx="4" />
          <rect x="262" y="198" width="170" height="8" rx="4" />
          <rect x="262" y="216" width="182" height="8" rx="4" />
          <rect x="262" y="244" width="140" height="8" rx="4" />
        </g>
        <path d={SIGNATURE_PATH} stroke="#2F3FD0" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="262" y1="368" x2="450" y2="368" stroke="#C9D1E6" strokeWidth="1.5" />
        <WebhookCard />
        <text x="90" y="346" fill="#0B1530" fontFamily={MONO} fontSize="14" fontWeight="700">
          signed
        </text>
        <path d="M218 341 H 238" stroke="#0B7A55" strokeWidth="2" strokeDasharray="4 5" />
      </svg>
    </div>
  );
}

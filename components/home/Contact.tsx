import { CalendarIcon } from "@/components/icons";
import { CAL_URL, CONTACT_MAILTO } from "@/lib/site";

// Deux moyens de contact uniquement : un créneau sur Cal.com ou un email.

export function Contact() {
  return (
    <section id="contact" className="band band-soft band-contact">
      <div className="container contact-inner">
        <div className="call-card">
          <CalendarIcon className="d-only" />
          <h3>Réservez un appel de 30 min</h3>
          <p>
            <span className="d-only">Un premier échange sans engagement pour cadrer votre besoin.</span>
            <span className="m-only">Un premier échange sans engagement.</span>
          </p>
          <div className="call-ctas">
            <a href={CAL_URL} target="_blank" rel="noopener" className="btn btn-white">
              Choisir un créneau
            </a>
            <a href={CONTACT_MAILTO} className="btn btn-outline-light">
              Contactez-moi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

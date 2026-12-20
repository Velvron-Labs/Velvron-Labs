import { site } from '@/data/site';
import ContactForm from './ContactForm';

export default function ContactSection({ heading: Heading = 'h2' }) {
  return (
    <>
      <section className="beat" data-stage="contact" data-tone="light">
        <div className="sheet">
          <Heading className="display" data-reveal="">Bring us the pieces.</Heading>
          <p className="lede" data-reveal="">
            A finished brief or a rough idea, either is fine. Tell us what you are trying to make.
          </p>
          <p className="contact-ways" data-reveal="">
            <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="text-link" href={site.phoneHref}>{site.phone}</a>
          </p>
        </div>
        <div className="grab-zone" data-grab="" aria-hidden="true" />
      </section>
      <section className="form-section" data-stage="away" aria-label="Contact form">
        <ContactForm />
      </section>
    </>
  );
}

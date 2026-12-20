import Link from 'next/link';
import { services } from '@/data/site';
import { featured } from '@/data/projects';
import ContactSection from '@/components/ContactSection';
import { LogoMark } from '@/components/Logo';
import Magnetic from '@/components/Magnetic';
import TeamPicker from '@/components/TeamPicker';
import Terminal from '@/components/Terminal';
import WorkCard from '@/components/WorkCard';

// The story: an idea starts in pieces, we find how they fit, and make it hold.
// The 3D logo acts it out (data-stage) while the words tell it.
export default function Home() {
  return (
    <>
      <section className="beat" data-stage="hero" data-tone="dark">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className="hero-flat"><LogoMark /></div>
        <div className="sheet">
          <h1 className="display" data-reveal="">Scattered ideas, made solid.</h1>
          <p className="lede" data-reveal="">
            Velvron Labs is four people in Accra who design, build and launch web products.
          </p>
          <div className="actions" data-reveal="">
            <Magnetic><Link href="/contact" className="btn">Start a project</Link></Magnetic>
            <Magnetic><Link href="/work" className="btn btn-quiet">See our work</Link></Magnetic>
          </div>
          <p className="hint" data-reveal="">Go on, grab a piece of the logo and throw it.</p>
        </div>
      </section>

      <section className="beat" data-stage="crack">
        <div className="sheet">
          <h2 className="display" data-reveal="">It starts in pieces.</h2>
          <p className="lede" data-reveal="">
            A sketch, a voice note, half a spreadsheet. Most ideas turn up like that, and that is fine.
          </p>
        </div>
      </section>

      <section className="beat beat-center" data-stage="scatter">
        <div className="sheet">
          <h2 className="display" data-reveal="">We find how they fit.</h2>
          <p className="lede" data-reveal="">
            Design and engineering sit at the same table from the first day, so nothing gets lost in between.
          </p>
        </div>
      </section>

      <section className="beat beat-right" data-stage="solid">
        <div className="sheet">
          <h2 className="display" data-reveal="">Then we make it hold.</h2>
          <p className="lede" data-reveal="">
            Fast, tested and live, on the phones your customers already have.
          </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.id} className={`beat ${i % 2 ? 'beat-right' : ''}`} data-stage={s.id}>
          <div className="sheet">
            <h2 className="display" data-reveal="">{s.title}</h2>
            <p className="service-line" data-reveal="">{s.line}</p>
            <p className="lede" data-reveal="">{s.body}</p>
            <ul className="ticks" data-reveal="">{s.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>
      ))}

      <section className="block" data-stage="away">
        <div className="block-head">
          <h2 className="title" data-reveal="">Things we have made</h2>
          <p className="lede" data-reveal="">Four products, and the people behind each one.</p>
        </div>
        <div className="cards cards-stack">
          {featured.map((p, i) => (
            <div key={p.slug} className={i % 2 ? 'card-flip' : ''} style={{ '--i': i }}>
              <WorkCard project={p} />
            </div>
          ))}
        </div>
      </section>

      <section className="team" data-stage="team">
        <div className="team-head">
          <h2 className="title" data-reveal="">Four people, four ways of making it</h2>
          <p className="lede" data-reveal="">Everyone here has their own page, built their own way. Pick a name.</p>
        </div>
        <TeamPicker />
      </section>

      <section className="ask" data-stage="terminal">
        <div>
          <h2 className="title" data-reveal="">Ask us anything</h2>
          <p className="lede" data-reveal="">Type a question, or tap one of the words below.</p>
          <Terminal />
        </div>
      </section>

      <ContactSection />
    </>
  );
}

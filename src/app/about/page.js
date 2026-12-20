import Link from 'next/link';
import TeamPicker from '@/components/TeamPicker';
import Magnetic from '@/components/Magnetic';

export const metadata = {
  title: 'About',
  description: 'Who Velvron Labs is, how we work, and the four people behind it.',
  alternates: { canonical: '/about' },
};

const principles = [
  ['Show it early', 'You see something you can click before you see a long document. It is easier to fix a thing than to imagine one.'],
  ['One table', 'The person designing it and the person building it are in the same conversation, all the way through.'],
  ['Small phones first', 'If it works on a small screen with a weak signal, it will work everywhere else too.'],
  ['Say it plainly', 'What we are doing, what it costs and what went wrong, in words that do not need translating.'],
];

export default function About() {
  return (
    <>
      <section className="beat" data-stage="solid" data-tone="dark">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className="sheet" style={{ justifySelf: 'end' }}>
          <h1 className="display" data-reveal="">Three pieces, four people.</h1>
          <p className="lede" data-reveal="">
            Our logo is three separate shapes that only read as a V when they line up. That is more or less the job.
            People bring us parts of an idea, and we work out how they go together.
          </p>
          <p className="lede" data-reveal="">
            We are based in Accra and work with people in Ghana and beyond.
          </p>
        </div>
      </section>

      <section className="block" data-stage="away">
        <div className="block-head"><h2 className="title" data-reveal="">How we work</h2></div>
        <ul className="principles">
          {principles.map(([name, text]) => (
            <li key={name} data-reveal="">
              <h3>{name}</h3>
              <p className="lede">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="team" id="team" data-stage="team">
        <div className="team-head">
          <h2 className="title" data-reveal="">The four of us</h2>
          <p className="lede" data-reveal="">Each page is a portfolio in its own right. Pick a name.</p>
        </div>
        <TeamPicker />
      </section>

      <section className="beat" data-stage="contact" data-tone="light">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className="sheet">
          <h2 className="display" data-reveal="">Got a piece of something?</h2>
          <div className="actions" data-reveal="">
            <Magnetic><Link href="/contact" className="btn">Tell us about it</Link></Magnetic>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from 'next/link';
import Magnetic from '@/components/Magnetic';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <section className="beat beat-center" data-stage="scatter" data-tone="dark">
      <div className="grab-zone" data-grab="" aria-hidden="true" />
      <div className="sheet">
        <h1 className="display">This piece is missing.</h1>
        <p className="lede">The page you were after has moved, or was never here.</p>
        <div className="actions">
          <Magnetic><Link href="/" className="btn">Go home</Link></Magnetic>
          <Magnetic><Link href="/work" className="btn btn-quiet">See our work</Link></Magnetic>
        </div>
      </div>
    </section>
  );
}

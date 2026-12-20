import WorkList from '@/components/WorkList';

export const metadata = {
  title: 'Work',
  description: 'Products designed, built and launched by Velvron Labs, and who worked on each one.',
  alternates: { canonical: '/work' },
};

export default function Work() {
  return (
    <>
      <section className="beat page-hero" data-stage="page" data-tone="dark">
        <div className="grab-zone" data-grab="" aria-hidden="true" />
        <div className="sheet">
          <h1 className="display" data-reveal="">Our work</h1>
          <p className="lede" data-reveal="">Some of these took all four of us. Some were one person and a good idea.</p>
        </div>
      </section>
      <section className="block" data-stage="away">
        <WorkList />
      </section>
    </>
  );
}

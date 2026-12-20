import { site } from '@/data/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Velvron Labs looks after your personal data.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <article className="legal" data-stage="away" data-tone="dark" data-still="">
      <header>
        <h1 className="title">Privacy Policy</h1>
        <p className="hint">Last updated: 3 May 2026</p>
      </header>

      <section>
        <h2>Introduction</h2>
        <p>
          Welcome to Velvron Labs. We respect your privacy and are committed to protecting your personal data. This
          privacy policy will inform you about how we look after your personal data when you visit our website and tell
          you about your privacy rights and how the law protects you.
        </p>
      </section>

      <section>
        <h2>Information We Collect</h2>
        <ul>
          <li><strong>Identity Data:</strong> First name, last name, username, or similar identifiers used to verify your identity.</li>
          <li><strong>Contact Data:</strong> Email address, telephone numbers, and billing addresses for communication.</li>
          <li><strong>Technical Data:</strong> IP address, browser type/version, time zone setting, operating system, and platform.</li>
          <li><strong>Usage Data:</strong> Information about how you use our website, products, and services.</li>
        </ul>
      </section>

      <section>
        <h2>How We Use Your Data</h2>
        <p>
          We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in
          the following circumstances:
        </p>
        <ul>
          <li>To provide and maintain our service</li>
          <li>To notify you about changes to our service</li>
          <li>To allow you to participate in interactive features</li>
          <li>To provide customer support</li>
          <li>To gather analysis to improve our service</li>
        </ul>
      </section>

      <section>
        <h2>Data Security</h2>
        <p>
          We have implemented appropriate security measures to prevent your personal data from being accidentally lost,
          used, or accessed in an unauthorized way. We limit access to your personal data to those employees, agents,
          contractors, and other third parties who have a business need to know.
        </p>
      </section>

      <section>
        <h2>Your Legal Rights</h2>
        <ul>
          <li>Request access to your personal data</li>
          <li>Request correction of your data</li>
          <li>Request erasure of your data</li>
          <li>Object to processing</li>
          <li>Request restriction of processing</li>
          <li>Request transfer of your data</li>
          <li>Right to withdraw consent</li>
        </ul>
      </section>

      <section>
        <h2>Still have questions?</h2>
        <p>If you have any questions about this Privacy Policy, our team is ready to help you understand your rights.</p>
        <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p>Phone: <a href={site.phoneHref}>{site.phone}</a></p>
        <p>Address: {site.location}</p>
      </section>
    </article>
  );
}

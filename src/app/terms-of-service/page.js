import { site } from '@/data/site';

export const metadata = {
  title: 'Terms of Service',
  description: 'The terms for using the Velvron Labs website and services.',
  alternates: { canonical: '/terms-of-service' },
};

export default function TermsOfService() {
  return (
    <article className="legal" data-stage="away" data-tone="dark" data-still="">
      <header>
        <h1 className="title">Terms of Service</h1>
        <p className="hint">Last updated: 3 May 2026</p>
      </header>

      <section>
        <h2>Introduction</h2>
        <p>
          Welcome to Velvron Labs. These Terms of Service (&quot;Terms&quot;) govern your access to and use of our website
          and services. By accessing or using our services, you agree to be bound by these Terms.
        </p>
      </section>

      <section>
        <h2>Intellectual Property Rights</h2>
        <p>
          The content, features, and functionality of our services are owned by <strong>Velvron Labs</strong> and are
          protected by international copyright, trademark, patent, trade secret, and other intellectual property or
          proprietary rights laws.
        </p>
        <p>
          You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform,
          republish, download, store, or transmit any of the material on our website without our prior written consent.
        </p>
      </section>

      <section>
        <h2>User Responsibilities</h2>
        <p>As a user of our services, you agree to adhere to the following guidelines:</p>
        <ul>
          <li>Provide accurate and complete information when using our services</li>
          <li>Maintain the security of your account credentials</li>
          <li>Not engage in any activity that interferes with or disrupts our services</li>
          <li>Comply with all applicable laws and regulations</li>
          <li>Not use our services for any illegal or unauthorized purpose</li>
        </ul>
      </section>

      <section>
        <h2>Limitation of Liability</h2>
        <p>
          In no event will Velvron Labs, its affiliates, or their licensors, service providers, employees, agents,
          officers, or directors be liable for damages of any kind, under any legal theory, arising out of or in
          connection with your use, or inability to use, our services, any websites linked to it, any content on the
          services, or such other websites, including any direct, indirect, special, incidental, consequential, or
          punitive damages.
        </p>
      </section>

      <section>
        <h2>Changes to Terms</h2>
        <p>
          We may revise and update these Terms from time to time in our sole discretion. All changes are effective
          immediately when we post them. Your continued use of our services following the posting of revised Terms means
          that you accept and agree to the changes.
        </p>
      </section>

      <section>
        <h2>Governing Law</h2>
        <p>
          These Terms shall be governed by and construed in accordance with the laws of <strong>Ghana</strong>, without
          giving effect to any choice or conflict of law provision or rule. Jurisdiction: Courts of Ghana.
        </p>
      </section>

      <section>
        <h2>Questions about the Terms?</h2>
        <p>If you have any legal questions regarding these terms, please reach out to our team.</p>
        <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p>
        <p>Phone: <a href={site.phoneHref}>{site.phone}</a></p>
        <p>Address: {site.location}</p>
      </section>
    </article>
  );
}

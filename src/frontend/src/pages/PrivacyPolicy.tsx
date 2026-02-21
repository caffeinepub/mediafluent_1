import { useEffect } from 'react';

export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = 'Privacy Policy - MEDIAFLUENT';
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="container max-w-4xl py-12 md:py-20">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Privacy <span className="text-gold">Policy</span>
        </h1>
        <p className="text-muted-foreground">Last updated: February 21, 2026</p>
      </header>

      <div className="prose prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">1. Introduction</h2>
          <p className="text-muted-foreground leading-relaxed">
            Welcome to MEDIAFLUENT. We are committed to protecting your personal information and your right to
            privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when
            you use our digital services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">2. Information We Collect</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            We collect information that you provide directly to us, including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
            <li>Name and contact information (email, phone number)</li>
            <li>YouTube channel information</li>
            <li>Payment and billing information</li>
            <li>Communication preferences</li>
            <li>Any other information you choose to provide</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">3. How We Use Your Information</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">We use the information we collect to:</p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
            <li>Provide, maintain, and improve our services</li>
            <li>Process your transactions and send related information</li>
            <li>Send you technical notices and support messages</li>
            <li>Respond to your comments and questions</li>
            <li>Communicate with you about services, offers, and events</li>
            <li>Monitor and analyze trends and usage</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">4. Information Sharing</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not sell, trade, or rent your personal information to third parties. We may share your information
            with trusted service providers who assist us in operating our business, conducting our services, or
            servicing you, as long as those parties agree to keep this information confidential.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">5. Data Security</h2>
          <p className="text-muted-foreground leading-relaxed">
            We implement appropriate technical and organizational security measures to protect your personal
            information. However, no method of transmission over the Internet or electronic storage is 100% secure,
            and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">6. Your Rights</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">You have the right to:</p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
            <li>Access your personal information</li>
            <li>Correct inaccurate or incomplete information</li>
            <li>Request deletion of your information</li>
            <li>Object to or restrict processing of your information</li>
            <li>Withdraw consent at any time</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">7. Third-Party Services</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our services may contain links to third-party websites or services. We are not responsible for the
            privacy practices of these third parties. We encourage you to read their privacy policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">8. Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new
            Privacy Policy on this page and updating the "Last updated" date.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">9. Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            If you have any questions about this Privacy Policy, please contact us:
          </p>
          <div className="space-y-2 text-muted-foreground">
            <p>
              <strong className="text-foreground">MEDIAFLUENT</strong>
            </p>
            <p>Contact: RAUNAK SINGH CHAUHAN</p>
            <p>Email: bs5452631@gmail.com</p>
            <p>Phone: +91 9580170632</p>
          </div>
        </section>
      </div>
    </article>
  );
}

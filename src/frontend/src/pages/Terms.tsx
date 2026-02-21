import { useEffect } from 'react';

export default function Terms() {
  useEffect(() => {
    document.title = 'Terms & Conditions - MEDIAFLUENT';
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="container max-w-4xl py-12 md:py-20">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Terms & <span className="text-gold">Conditions</span>
        </h1>
        <p className="text-muted-foreground">Last updated: February 21, 2026</p>
      </header>

      <div className="prose prose-invert max-w-none space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">1. Acceptance of Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            By accessing and using MEDIAFLUENT's services, you accept and agree to be bound by the terms and
            provisions of this agreement. If you do not agree to these terms, please do not use our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">2. Service Description</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            MEDIAFLUENT provides digital services including:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
            <li>YouTube revenue optimization services</li>
            <li>Content ID claim resolution services</li>
            <li>Monetization support and consultation</li>
            <li>Channel growth and SEO strategies</li>
            <li>Copyright dispute assistance</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">3. User Responsibilities</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">As a user of our services, you agree to:</p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
            <li>Provide accurate and complete information</li>
            <li>Maintain the confidentiality of your account</li>
            <li>Comply with all applicable laws and regulations</li>
            <li>Not use our services for any illegal or unauthorized purpose</li>
            <li>Not interfere with or disrupt our services</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">4. Payment Terms</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Payment for services must be made in accordance with the pricing and payment terms presented at the time
            of purchase. We accept payments through secure payment processors. All fees are non-refundable unless
            otherwise stated or required by law.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">5. Service Delivery</h2>
          <p className="text-muted-foreground leading-relaxed">
            We will make reasonable efforts to deliver services within the timeframes discussed. However, delivery
            times are estimates and not guarantees. We are not liable for delays caused by circumstances beyond our
            reasonable control.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">6. Intellectual Property</h2>
          <p className="text-muted-foreground leading-relaxed">
            All content, trademarks, and data on this website, including but not limited to software, databases,
            text, graphics, icons, and hyperlinks, are the property of or licensed to MEDIAFLUENT and are protected
            by applicable intellectual property laws.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">7. Limitation of Liability</h2>
          <p className="text-muted-foreground leading-relaxed">
            MEDIAFLUENT shall not be liable for any indirect, incidental, special, consequential, or punitive
            damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of
            data, use, goodwill, or other intangible losses resulting from your use of our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">8. Disclaimer of Warranties</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our services are provided "as is" and "as available" without any warranties of any kind, either express
            or implied. We do not guarantee that our services will be uninterrupted, timely, secure, or error-free.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">9. Termination</h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to terminate or suspend your access to our services immediately, without prior
            notice or liability, for any reason, including breach of these Terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">10. Dispute Resolution</h2>
          <p className="text-muted-foreground leading-relaxed">
            Any disputes arising from these Terms or your use of our services shall be resolved through good faith
            negotiations. If negotiations fail, disputes shall be resolved in accordance with the laws of India.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">11. Changes to Terms</h2>
          <p className="text-muted-foreground leading-relaxed">
            We reserve the right to modify these Terms at any time. We will notify users of any material changes by
            posting the new Terms on this page. Your continued use of our services after such modifications
            constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gold">12. Contact Information</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            For any questions regarding these Terms & Conditions, please contact us:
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

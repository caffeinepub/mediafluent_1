import { Phone, Mail, MessageCircle } from 'lucide-react';
import LeadForm from './LeadForm';

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-card/50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-gold">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ready to grow your revenue? Contact us today for a free consultation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gold">MEDIAFLUENT</h3>
              <p className="text-lg text-muted-foreground mb-8">
                Professional digital services for content creators and businesses
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border/40 hover:border-gold/50 transition-colors">
                <div className="p-2 rounded-lg bg-gold/10 border border-gold/20">
                  <Phone className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold mb-1">RAUNAK SINGH CHAUHAN</p>
                  <a
                    href="tel:+919580170632"
                    className="text-muted-foreground hover:text-gold transition-colors"
                  >
                    +91 9580170632
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border/40 hover:border-gold/50 transition-colors">
                <div className="p-2 rounded-lg bg-gold/10 border border-gold/20">
                  <Mail className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold mb-1">Email Us</p>
                  <a
                    href="mailto:bs5452631@gmail.com"
                    className="text-muted-foreground hover:text-gold transition-colors"
                  >
                    bs5452631@gmail.com
                  </a>
                </div>
              </div>

              <a
                href="https://wa.me/919580170632"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-lg bg-gold/10 border border-gold/20 hover:bg-gold/20 transition-all group"
              >
                <div className="p-2 rounded-lg bg-gold/20 border border-gold/30 group-hover:scale-110 transition-transform">
                  <MessageCircle className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <p className="font-semibold text-gold">WhatsApp Support</p>
                  <p className="text-sm text-muted-foreground">Get instant assistance</p>
                </div>
              </a>
            </div>
          </div>

          {/* Lead Form */}
          <div>
            <LeadForm />
          </div>
        </div>
      </div>
    </section>
  );
}

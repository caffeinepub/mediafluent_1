import { TrendingUp, Shield, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function ServicesSection() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Revenue Increasing Work',
      description: 'Maximize your YouTube earnings with our proven strategies',
      features: [
        'YouTube revenue optimization',
        'Monetization approval help',
        'SEO & growth strategy',
        'Channel audit',
        'CPM & RPM boosting strategy',
      ],
    },
    {
      icon: Shield,
      title: 'Content ID Claim Work',
      description: 'Protect your content and resolve copyright issues',
      features: [
        'Content ID removal',
        'Copyright claim dispute help',
        'Copyright strike guidance',
        'Monetization recovery',
        'Fair use consultation',
      ],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-32 bg-card/50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-gold">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive solutions to grow your digital presence and protect your content
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="border-border/40 bg-card hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-gold/10 border border-gold/20">
                      <Icon className="h-8 w-8 text-gold" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                  </div>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-gold flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/90">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

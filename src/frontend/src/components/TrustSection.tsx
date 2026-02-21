import { Shield, Zap, Award, Heart } from 'lucide-react';

export default function TrustSection() {
  const trustElements = [
    {
      icon: '/assets/generated/security-badge.dim_128x128.png',
      title: '100% Secure Payment',
      description: 'Your transactions are protected',
      fallbackIcon: Shield,
    },
    {
      icon: '/assets/generated/fast-response-icon.dim_128x128.png',
      title: 'Fast Response Support',
      description: '24/7 customer assistance',
      fallbackIcon: Zap,
    },
    {
      icon: '/assets/generated/professional-icon.dim_128x128.png',
      title: 'Professional & Confidential',
      description: 'Expert service you can trust',
      fallbackIcon: Award,
    },
    {
      icon: '/assets/generated/satisfaction-icon.dim_128x128.png',
      title: 'Customer Satisfaction Focus',
      description: 'Your success is our priority',
      fallbackIcon: Heart,
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="text-gold">MEDIAFLUENT</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Trusted by content creators and businesses worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
          {trustElements.map((element, index) => {
            const FallbackIcon = element.fallbackIcon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-lg bg-card border border-border/40 hover:border-gold/50 transition-all duration-300 hover:shadow-lg hover:shadow-gold/10"
              >
                <div className="mb-4 p-4 rounded-full bg-gold/10 border border-gold/20">
                  <img
                    src={element.icon}
                    alt={element.title}
                    className="h-12 w-12 object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        const iconElement = document.createElement('div');
                        iconElement.className = 'text-gold';
                        parent.appendChild(iconElement);
                      }
                    }}
                  />
                  <FallbackIcon className="h-12 w-12 text-gold hidden" />
                </div>
                <h3 className="font-semibold text-sm md:text-base mb-2">{element.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{element.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

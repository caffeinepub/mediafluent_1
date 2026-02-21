import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function PaymentSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Payment Successful - MEDIAFLUENT';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container max-w-2xl py-20 md:py-32">
      <Card className="border-gold/50 bg-card">
        <CardContent className="pt-12 pb-12">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 border-2 border-gold/20 mb-4">
              <CheckCircle className="h-12 w-12 text-gold" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">Payment Successful!</h1>
              <p className="text-xl text-muted-foreground max-w-md mx-auto">
                Thank you for your payment. Our team will contact you shortly.
              </p>
            </div>

            <div className="pt-6 space-y-4">
              <div className="p-4 rounded-lg bg-gold/5 border border-gold/20">
                <p className="text-sm text-muted-foreground mb-2">What happens next?</p>
                <ul className="text-sm space-y-2 text-left max-w-md mx-auto">
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-0.5">•</span>
                    <span>Our team will review your request within 24 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-0.5">•</span>
                    <span>You'll receive a confirmation email with next steps</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-gold mt-0.5">•</span>
                    <span>We'll contact you via phone or WhatsApp to discuss your project</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <Button
                  onClick={() => navigate({ to: '/' })}
                  className="bg-gold hover:bg-gold/90 text-dark-primary"
                >
                  Return to Home
                </Button>
                <Button
                  onClick={() => window.open('https://wa.me/919580170632', '_blank')}
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold/10"
                >
                  Contact on WhatsApp
                </Button>
              </div>
            </div>

            <div className="pt-6 border-t border-border/40">
              <p className="text-sm text-muted-foreground">
                Need immediate assistance?
                <br />
                <a href="mailto:bs5452631@gmail.com" className="text-gold hover:underline">
                  bs5452631@gmail.com
                </a>{' '}
                |{' '}
                <a href="tel:+919580170632" className="text-gold hover:underline">
                  +91 9580170632
                </a>
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

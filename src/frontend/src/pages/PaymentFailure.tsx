import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { XCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export default function PaymentFailure() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Payment Failed - MEDIAFLUENT';
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container max-w-2xl py-20 md:py-32">
      <Card className="border-destructive/50 bg-card">
        <CardContent className="pt-12 pb-12">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-destructive/10 border-2 border-destructive/20 mb-4">
              <XCircle className="h-12 w-12 text-destructive" />
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold">Payment Not Completed</h1>
              <p className="text-xl text-muted-foreground max-w-md mx-auto">
                Your payment was not processed. No charges have been made to your account.
              </p>
            </div>

            <div className="pt-6 space-y-4">
              <div className="p-4 rounded-lg bg-muted/50 border border-border/40">
                <p className="text-sm text-muted-foreground mb-2">Common reasons for payment failure:</p>
                <ul className="text-sm space-y-2 text-left max-w-md mx-auto">
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Payment was cancelled by user</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Insufficient funds or card declined</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Network or connection issues</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-muted-foreground mt-0.5">•</span>
                    <span>Incorrect payment details</span>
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
                  Contact Support
                </Button>
              </div>
            </div>

            <div className="pt-6 border-t border-border/40">
              <p className="text-sm text-muted-foreground">
                Need help with payment?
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

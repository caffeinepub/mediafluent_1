import { useState } from 'react';
import { useActor } from '../hooks/useActor';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { Loader2, CheckCircle } from 'lucide-react';
import type { StripeConfiguration } from '../backend';

export default function PaymentSetup() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [secretKey, setSecretKey] = useState('');
  const [countries, setCountries] = useState('US,CA,GB,AU');

  const { data: isConfigured, isLoading } = useQuery({
    queryKey: ['stripeConfigured'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor,
  });

  const configureMutation = useMutation({
    mutationFn: async (config: StripeConfiguration) => {
      if (!actor) throw new Error('Actor not available');
      await actor.setStripeConfiguration(config);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stripeConfigured'] });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allowedCountries = countries.split(',').map((c) => c.trim());
    await configureMutation.mutateAsync({
      secretKey,
      allowedCountries,
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-gold" />
      </div>
    );
  }

  if (isConfigured) {
    return (
      <Alert className="border-gold/50 bg-gold/10">
        <CheckCircle className="h-4 w-4 text-gold" />
        <AlertDescription className="text-foreground">
          Stripe payment is configured and ready to accept payments.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="border-border/40">
      <CardHeader>
        <CardTitle>Configure Stripe Payment</CardTitle>
        <CardDescription>Set up your Stripe account to accept payments</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="secretKey">Stripe Secret Key *</Label>
            <Input
              id="secretKey"
              type="password"
              placeholder="sk_test_..."
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="countries">Allowed Countries (comma-separated) *</Label>
            <Input
              id="countries"
              type="text"
              placeholder="US,CA,GB,AU"
              value={countries}
              onChange={(e) => setCountries(e.target.value)}
              required
            />
            <p className="text-xs text-muted-foreground">
              Enter country codes separated by commas (e.g., US, CA, GB)
            </p>
          </div>

          <Button
            type="submit"
            className="w-full bg-gold hover:bg-gold/90 text-dark-primary"
            disabled={configureMutation.isPending}
          >
            {configureMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Configuring...
              </>
            ) : (
              'Configure Stripe'
            )}
          </Button>

          {configureMutation.isError && (
            <Alert variant="destructive">
              <AlertDescription>
                Failed to configure Stripe. Please check your credentials and try again.
              </AlertDescription>
            </Alert>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

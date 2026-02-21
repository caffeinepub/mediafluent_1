import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useSubmitLead } from '../hooks/useQueries';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { CheckCircle, Loader2 } from 'lucide-react';
import type { Lead } from '../backend';

type LeadFormData = {
  name: string;
  phone: string;
  email: string;
  channel: string;
};

export default function LeadForm() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const submitLead = useSubmitLead();
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LeadFormData>();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const onSubmit = async (data: LeadFormData) => {
    if (!isAuthenticated) {
      await login();
      return;
    }

    try {
      const lead: Lead = {
        name: data.name,
        phone: data.phone,
        email: data.email,
        channel: data.channel,
      };

      await submitLead.mutateAsync(lead);
      setSubmitted(true);
      reset();

      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting lead:', error);
    }
  };

  if (submitted) {
    return (
      <Card className="border-gold/50 bg-card">
        <CardContent className="pt-6">
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/20 mb-4">
              <CheckCircle className="h-8 w-8 text-gold" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
            <p className="text-muted-foreground">
              We've received your information. Our team will contact you shortly.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border/40 bg-card">
      <CardHeader>
        <CardTitle className="text-2xl">Start Your Journey</CardTitle>
        <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Enter your name"
              {...register('name', { required: 'Name is required' })}
              className={errors.name ? 'border-destructive' : ''}
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 9876543210"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9+\s-]{10,15}$/,
                  message: 'Please enter a valid phone number',
                },
              })}
              className={errors.phone ? 'border-destructive' : ''}
            />
            {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Please enter a valid email address',
                },
              })}
              className={errors.email ? 'border-destructive' : ''}
            />
            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="channel">YouTube Channel Link *</Label>
            <Input
              id="channel"
              type="url"
              placeholder="https://youtube.com/@yourchannel"
              {...register('channel', { required: 'Channel link is required' })}
              className={errors.channel ? 'border-destructive' : ''}
            />
            {errors.channel && <p className="text-sm text-destructive">{errors.channel.message}</p>}
          </div>

          <Button
            type="submit"
            className="w-full bg-gold hover:bg-gold/90 text-dark-primary font-semibold"
            disabled={submitLead.isPending || isLoggingIn}
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Logging in...
              </>
            ) : submitLead.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : !isAuthenticated ? (
              'Login to Submit'
            ) : (
              'Submit Request'
            )}
          </Button>

          {!isAuthenticated && (
            <p className="text-xs text-center text-muted-foreground">
              You'll be asked to login before submitting the form
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

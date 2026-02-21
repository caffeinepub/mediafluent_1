import { useNavigate } from '@tanstack/react-router';
import { Heart } from 'lucide-react';

export default function Footer() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(window.location.hostname || 'mediafluent');

  return (
    <footer className="border-t border-border/40 bg-card">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <img
              src="/assets/generated/mediafluent-logo.dim_400x400.png"
              alt="MEDIAFLUENT Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-sm text-muted-foreground">
              © {currentYear} MEDIAFLUENT. All Rights Reserved.
            </span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={() => navigate({ to: '/privacy-policy' })}
              className="text-sm text-muted-foreground hover:text-gold transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate({ to: '/terms' })}
              className="text-sm text-muted-foreground hover:text-gold transition-colors"
            >
              Terms & Conditions
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border/40 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            Built with <Heart className="h-4 w-4 text-gold fill-gold" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

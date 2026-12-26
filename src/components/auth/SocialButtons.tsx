import { useEffect, useState } from 'react';
import {
  fetchSocialProviders,
  startSocialAuth,
  type SocialProvider,
  type SocialProviders,
} from '../../services/auth';

export const GoogleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M21.35 12.27c0-.71-.06-1.24-.2-1.79H12v3.39h5.36a4.58 4.58 0 0 1-1.99 3.01v2.5h3.22c1.89-1.74 2.76-4.3 2.76-7.11Z" />
    <path fill="#34A853" d="M12 21.75c2.7 0 4.97-.89 6.63-2.41l-3.22-2.5c-.9.6-2.04.96-3.41.96-2.61 0-4.83-1.76-5.62-4.13H3.05v2.58A10 10 0 0 0 12 21.75Z" />
    <path fill="#FBBC05" d="M6.38 13.67a6 6 0 0 1 0-3.34V7.75H3.05a10 10 0 0 0 0 8.5l3.33-2.58Z" />
    <path fill="#EA4335" d="M12 6.2c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.97 3.25 14.7 2.25 12 2.25a10 10 0 0 0-8.95 5.5l3.33 2.58C7.17 7.96 9.39 6.2 12 6.2Z" />
  </svg>
);

export const AppleMark = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.05 12.54c-.02-2.08 1.7-3.08 1.78-3.13a3.83 3.83 0 0 0-3.02-1.63c-1.27-.13-2.5.76-3.15.76-.66 0-1.67-.75-2.74-.73a4.04 4.04 0 0 0-3.4 2.07c-1.46 2.53-.37 6.26 1.04 8.3.7 1 1.5 2.1 2.57 2.06 1.03-.04 1.42-.67 2.66-.67 1.24 0 1.6.67 2.68.65 1.11-.02 1.8-1 2.49-2 .79-1.14 1.11-2.25 1.13-2.3-.03-.02-2.01-.77-2.04-3.38ZM14.98 6.43c.57-.69.95-1.65.84-2.61-.82.03-1.81.55-2.4 1.23-.52.6-.98 1.57-.86 2.5.91.07 1.84-.46 2.42-1.12Z" />
  </svg>
);

/**
 * Friendly copy for the `social_error` codes that WordPress appends to the
 * /login redirect when an OAuth flow cannot be completed.
 */
const SOCIAL_ERROR_MESSAGES: Record<string, string> = {
  cancelled: 'Sign-in was cancelled. You can try again or continue with email.',
  not_configured: 'This sign-in option is not available right now. Please continue with email.',
  invalid_request: 'The sign-in response was incomplete. Please try again.',
  invalid_state: 'Your sign-in session expired or was already used. Please try again.',
  unverified: 'We could not verify your sign-in response. Please try again.',
  unverified_email:
    'Your email address is not verified with this provider, so we could not create your account. Please use email sign-up instead.',
  admin_account: 'This email belongs to a store administrator. Please sign in with your password.',
  provider_unreachable: 'The sign-in provider could not be reached. Please try again in a moment.',
  provider_error: 'The sign-in provider returned an error. Please try again.',
  account_failed: 'We could not create your account. Please try again or contact support.',
};

export function socialErrorMessage(code: string | null | undefined): string {
  if (!code) return '';
  return SOCIAL_ERROR_MESSAGES[code] || 'Sign-in could not be completed. Please try again.';
}

interface ProvidersState {
  providers: SocialProviders | null;
  loading: boolean;
}

/** Load which social providers WordPress has credentials for. */
export function useSocialProviders(): ProvidersState {
  const [state, setState] = useState<ProvidersState>({ providers: null, loading: true });

  useEffect(() => {
    let active = true;
    fetchSocialProviders()
      .then((providers) => {
        if (active) setState({ providers, loading: false });
      })
      .catch(() => {
        if (active) setState({ providers: null, loading: false });
      });
    return () => {
      active = false;
    };
  }, []);

  return state;
}

interface SocialButtonsProps {
  /** `page` renders full-width stacked buttons for Login/Register; `modal` uses the Navbar modal's two-column style. */
  variant?: 'page' | 'modal';
  /** Only changes the button wording (sign in vs sign up). */
  intent?: 'signin' | 'signup';
  /** Called with a friendly message when a provider is unavailable or not configured. */
  onError?: (message: string) => void;
}

/**
 * "Continue with Google" / "Continue with Apple" buttons. Clicking an enabled
 * provider navigates to WordPress, which owns the OAuth redirect flow and
 * returns the customer to /auth/callback on the storefront.
 */
export function SocialButtons({ variant = 'page', intent = 'signin', onError }: SocialButtonsProps) {
  const { providers, loading } = useSocialProviders();
  const [redirecting, setRedirecting] = useState<SocialProvider | null>(null);

  const handleClick = (provider: SocialProvider) => {
    const name = provider === 'google' ? 'Google' : 'Apple';
    const enabled = !!providers?.[provider]?.enabled;

    if (!enabled) {
      if (providers) {
        onError?.(
          `${name} sign-in isn't configured yet. Please use email ${intent === 'signup' ? 'sign-up' : 'sign-in'} for now.`,
        );
      } else {
        onError?.(`Unable to reach the sign-in service. Please check your connection and try again.`);
      }
      return;
    }

    setRedirecting(provider);
    startSocialAuth(provider);
  };

  const busy = loading || redirecting !== null;
  const pageLabels = intent === 'signup'
    ? { google: 'Sign up with Google', apple: 'Sign up with Apple' }
    : { google: 'Continue with Google', apple: 'Continue with Apple' };
  const modalLabels = { google: 'Google', apple: 'Apple ID' };
  const labels = variant === 'modal' ? modalLabels : pageLabels;

  const buttonClass = (provider: SocialProvider) =>
    variant === 'modal'
      ? `account-modal-social account-modal-${provider}`
      : `social-auth-btn social-auth-${provider}`;

  return (
    <div className={variant === 'modal' ? 'account-modal-socials' : 'social-auth-grid'}>
      <button
        type="button"
        className={buttonClass('google')}
        onClick={() => handleClick('google')}
        disabled={busy}
        aria-label={labels.google}
      >
        <GoogleMark />
        <span>{redirecting === 'google' ? 'Redirecting...' : labels.google}</span>
      </button>
      <button
        type="button"
        className={buttonClass('apple')}
        onClick={() => handleClick('apple')}
        disabled={busy}
        aria-label={labels.apple}
      >
        <AppleMark />
        <span>{redirecting === 'apple' ? 'Redirecting...' : labels.apple}</span>
      </button>
    </div>
  );
}

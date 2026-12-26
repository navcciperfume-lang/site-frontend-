import type { RazorpaySession } from './orders';

interface RazorpayPaymentSuccess {
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (event: string, handler: (response: { error?: { description?: string; reason?: string } }) => void) => void;
}

interface RazorpayConstructor {
  new (options: Record<string, unknown>): RazorpayInstance;
}

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

const RAZORPAY_CHECKOUT_SCRIPT = 'https://checkout.razorpay.com/v1/checkout.js';
const RAZORPAY_EMBEDDED_URL = 'https://api.razorpay.com/v1/checkout/embedded';

let scriptPromise: Promise<void> | null = null;

/** Load Razorpay's Checkout.js once and reuse the same promise afterwards. */
export function loadRazorpayCheckout(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Razorpay Checkout is only available in the browser.'));
  }
  if (window.Razorpay) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay-checkout]');
    const script = existing || document.createElement('script');
    let settled = false;

    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      if (error) {
        script.remove();
        scriptPromise = null;
        reject(error);
      } else if (window.Razorpay) {
        resolve();
      } else {
        script.remove();
        scriptPromise = null;
        reject(new Error('Razorpay Checkout failed to initialise.'));
      }
    };

    script.addEventListener('load', () => finish());
    script.addEventListener('error', () => finish(new Error('Unable to load Razorpay Checkout. Check your connection and try again.')));

    if (!existing) {
      script.src = RAZORPAY_CHECKOUT_SCRIPT;
      script.async = true;
      script.setAttribute('data-razorpay-checkout', 'true');
      document.head.appendChild(script);
    }

    // In case the script tag was already present and finished loading before
    // these listeners were attached.
    if (existing && window.Razorpay) finish();
  });

  return scriptPromise;
}

/**
 * Pull the WooCommerce order id + key out of the Store API's
 * `payment_result.redirect_url` (…/checkout/order-pay/{id}/?key=wc_order_…).
 * Returns null for any other URL.
 */
export function parseOrderPayUrl(redirectUrl: string): { orderId: number; orderKey: string } | null {
  try {
    const url = new URL(redirectUrl, typeof window !== 'undefined' ? window.location.origin : 'https://navcci.com');
    const match = url.pathname.match(/\/order-pay\/(\d+)\/?$/);
    const key = url.searchParams.get('key') || '';
    if (!match || !key) return null;
    const orderId = Number(match[1]);
    if (!Number.isInteger(orderId) || orderId <= 0) return null;
    return { orderId, orderKey: key };
  } catch {
    return null;
  }
}

export interface OpenRazorpayHandlers {
  /** The shopper closed the Razorpay window without paying. */
  onDismiss?: () => void;
  /** Razorpay reported a failed payment attempt inside the modal. */
  onFailure?: (message: string) => void;
}

/**
 * Open Razorpay's payment UI for a session returned by
 * POST /navcci/v1/razorpay/session.
 *
 * Success does not need a client-side handler: `callback_url` points at the
 * WooCommerce Razorpay plugin's `wc-api=razorpay` endpoint, so Razorpay POSTs
 * the signed payment result there, the plugin verifies it, marks the order as
 * processing/paid, and redirects the browser to the storefront's
 * `/order-received` page.
 *
 * @returns 'opened' for the in-page modal, or 'redirecting' when the account
 *          uses Razorpay's embedded checkout redirect mode.
 */
export async function openRazorpayCheckout(
  session: RazorpaySession,
  handlers: OpenRazorpayHandlers = {},
): Promise<'opened' | 'redirecting'> {
  if (!session.checkout || !session.checkout.order_id || !session.checkout.key) {
    throw new Error('Payment details are incomplete. Please try again.');
  }

  // Hosted/embedded redirect mode: post the signed checkout context to
  // Razorpay's embedded page, mirroring the WooCommerce plugin's own flow.
  if (session.mode === 'redirect' && session.embedded_url && session.embedded_fields) {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = session.embedded_url || RAZORPAY_EMBEDDED_URL;
    form.style.display = 'none';
    Object.entries(session.embedded_fields).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = String(value ?? '');
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
    return 'redirecting';
  }

  await loadRazorpayCheckout();
  if (!window.Razorpay) {
    throw new Error('Razorpay Checkout is unavailable right now. Please try again.');
  }

  const c = session.checkout;
  const options: Record<string, unknown> = {
    key: c.key,
    order_id: c.order_id,
    currency: c.currency,
    name: c.name,
    description: c.description,
    prefill: c.prefill || {},
    notes: c.notes || {},
    callback_url: c.callback_url,
    cancel_url: c.cancel_url,
    theme: { color: '#987000' },
    modal: {
      escape: true,
      backdropclose: false,
      ondismiss: () => handlers.onDismiss?.(),
    },
  };

  const instance = new window.Razorpay(options);
  instance.on('payment.failed', (response) => {
    const description = response?.error?.description || 'The payment could not be completed. Please try again.';
    handlers.onFailure?.(description);
  });
  instance.open();
  return 'opened';
}

export type { RazorpayPaymentSuccess };

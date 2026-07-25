// Minimal helper to load and execute Google reCAPTCHA v3 in the browser.
// Usage:
// import { loadReCaptcha, executeReCaptcha } from '@/lib/recaptcha'
// await loadReCaptcha();
// const token = await executeReCaptcha('action_name');

const SITE_KEY = typeof window !== 'undefined' ? (import.meta.env.VITE_RECAPTCHA_SITE_KEY as string) : '';
let scriptLoaded = false;
let grecaptchaReady = false;

export function loadReCaptcha(): Promise<void> {
  if (!SITE_KEY) return Promise.resolve();
  if (grecaptchaReady) return Promise.resolve();
  if (scriptLoaded) {
    // wait until grecaptcha ready
    return new Promise((res) => {
      const interval = setInterval(() => {
        // @ts-ignore
        if (window.grecaptcha && window.grecaptcha.ready) {
          clearInterval(interval);
          grecaptchaReady = true;
          res();
        }
      }, 50);
    });
  }

  scriptLoaded = true;

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    script.async = true;
    script.defer = true;
    script.onload = () => {
      // @ts-ignore
      if (window.grecaptcha && window.grecaptcha.ready) {
        // @ts-ignore
        window.grecaptcha.ready(() => {
          grecaptchaReady = true;
          resolve();
        });
      } else {
        // small fallback wait
        setTimeout(() => {
          grecaptchaReady = true;
          resolve();
        }, 300);
      }
    };
    script.onerror = (e) => reject(e);
    document.head.appendChild(script);
  });
}

export function executeReCaptcha(action = 'submit'): Promise<string> {
  // If no site key configured, resolve with empty token to avoid blocking local dev
  if (!SITE_KEY) return Promise.resolve('');

  return new Promise((resolve, reject) => {
    // @ts-ignore
    if (!window.grecaptcha || !window.grecaptcha.execute) {
      return reject(new Error('grecaptcha not available'));
    }
    try {
      // @ts-ignore
      window.grecaptcha.execute(SITE_KEY, { action }).then((token: string) => {
        resolve(token);
      }).catch(reject);
    } catch (err) {
      reject(err);
    }
  });
}

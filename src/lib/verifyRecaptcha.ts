// Server-side helper to verify a reCAPTCHA v3 token with Google's API.
// Use this in your server routes / serverless function to validate tokens.

import fetch from 'node-fetch';

const SECRET = process.env.RECAPTCHA_SECRET || process.env.VITE_RECAPTCHA_SECRET || '';

export async function verifyRecaptcha(token: string) {
  if (!SECRET) {
    return { success: false, error: 'No reCAPTCHA secret configured' };
  }

  const params = new URLSearchParams();
  params.append('secret', SECRET);
  params.append('response', token);

  const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
    method: 'POST',
    body: params,
  });

  const data = await res.json();
  // data has: success, score (v3), action, challenge_ts, hostname
  return data;
}

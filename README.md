 is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development
 
Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).
 
```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
 
Security: anti-bot (reCAPTCHA)

This project includes a client-side helper for Google reCAPTCHA v3 and a server-side verification helper. To enable it:

1. Copy `.env.example` to `.env.local` and fill in your keys:
   - VITE_RECAPTCHA_SITE_KEY
   - RECAPTCHA_SECRET

2. On the client the helper is at `src/lib/recaptcha.ts` and components (e.g., QuickOrderModal) obtain a token before submission.

3. On the server, verify tokens using the helper `src/lib/verifyRecaptcha.ts` (or call `https://www.google.com/recaptcha/api/siteverify` directly). Only accept actions when `success: true` and (for v3) `score` is above your threshold (e.g., 0.5).

4. For best results combine reCAPTCHA with honeypot fields and server-side rate limiting.

```sh
# example env file
cp .env.example .env.local
# fill keys in .env.local
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

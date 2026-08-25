# Sami Bukhsh Portfolio

A production-ready multi-page personal brand website for Sami Bukhsh - Life Coach, English Language Educator, Trainer, and Public Speaker. The site is built from the supplied professional sources while keeping uncertain or historical claims out of published content.

## Stack

- Next.js App Router and React
- TypeScript with strict checking
- Tailwind CSS
- Zod form validation
- Lucide icons
- Server Components by default

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation and production build

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local` and configure:

- `CONTACT_TO_EMAIL`: verified recipient for form enquiries
- `CONTACT_FROM_EMAIL`: verified sender accepted by Resend
- `RESEND_API_KEY`: Resend API key used only by the server route
- `NEXT_PUBLIC_SITE_URL`: canonical production origin, including `https://`
- `NEXT_PUBLIC_GA_ID`: optional Google Analytics measurement ID

Without the email variables, the enquiry form reports that email delivery is not configured; it never shows a fake success state.

## Content management

- Contact details and site-wide identity: `src/content/site.ts`
- Navigation: `src/content/navigation.ts`
- Biography and mission: `src/content/profile.ts`
- Services: `src/content/services.ts`
- Programmes and availability: `src/content/programmes.ts`
- Experience and education: `src/content/experience.ts`
- Certificates: `src/content/certifications.ts`
- Gallery items: `src/content/gallery.ts`

Changing the primary email requires editing one value in `src/content/site.ts`. Add programmes, certificates, and gallery items by extending the relevant typed arrays; unknown optional fields should be omitted rather than left empty.

Source assets live in `public/images/sami`, `public/images/gallery`, and `public/images/certificates`. Use meaningful filenames and add accurate alt text and dimensions in content data.

## Content review

Review `CONTENT_REVIEW.md` with the client before launch. It records source conflicts, historical material, unverified claims, and missing assets.

## Deployment

The project is optimized for Vercel. Import the repository, configure the environment variables in the Vercel project, and deploy. The application builds without email or analytics credentials; only their associated features remain disabled.

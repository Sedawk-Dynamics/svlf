# SVL Finance website

Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, Motion, Embla Carousel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Where to edit

| What | File |
| --- | --- |
| Contact details, branches, team, insight placeholders | `src/lib/site.ts` |
| Expertise, approach, values and services copy | `src/lib/content.ts` |
| Brand colours and type | `src/app/globals.css` |
| Homepage sections | `src/components/sections/` |

## Contact form

Enquiries are emailed through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and
fill in `RESEND_API_KEY` and `CONTACT_FROM`. Until then the form tells visitors the message was not
sent, and offers it ready-written by WhatsApp or email.

## Careers form

Candidate registrations are sent from the browser to [Web3Forms](https://web3forms.com), which emails
them to the address the access key belongs to. Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (see
`.env.example`) and rebuild. Without a key the form says the registration was not sent and offers
email instead.

PDF attachments are a paid Web3Forms feature (one file, up to 5 MB). Set
`NEXT_PUBLIC_WEB3FORMS_FILE_UPLOADS=true` only once the plan includes them; until then the form asks
for a Google Drive link and never offers an upload that would not arrive.

Photos in `public/images` are from Unsplash. Team photos and the logo belong to SVL Finance.

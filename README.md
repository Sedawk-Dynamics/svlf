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
| Expertise, approach and values copy | `src/lib/content.ts` |
| Brand colours and type | `src/app/globals.css` |
| Homepage sections | `src/components/sections/` |

## Contact form

Enquiries are emailed through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and
fill in `RESEND_API_KEY` and `CONTACT_FROM`. Until then the form tells visitors the message was not
sent, and offers it ready-written by WhatsApp or email.

Photos in `public/images` are from Unsplash. Team photos and the logo belong to SVL Finance.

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
| Web3Forms access key (contact and careers forms) | `src/lib/web3forms.ts` |

## Contact and careers forms

Both forms send from the browser to [Web3Forms](https://web3forms.com), which emails each submission
to the address the access key belongs to. The key is set in `src/lib/web3forms.ts`; no environment
variables are needed. If a submission fails, the form offers the same message ready-written by
WhatsApp or email.

PDF resume attachments are a paid Web3Forms feature (one file, up to 5 MB). Set `RESUME_UPLOADS` to
`true` in `src/lib/web3forms.ts` only once the plan includes them; until then the careers form asks
for a Google Drive link and never offers an upload that would not arrive.

Photos in `public/images` are from Unsplash. Team photos and the logo belong to SVL Finance.

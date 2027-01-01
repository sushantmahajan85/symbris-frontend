# symbris-frontend

Symbris Global website, in Next.js (App Router), TypeScript and Tailwind.

```bash
npm install
npm run dev     # http://localhost:5191
npm run build && npm start
```

## The landing page and Dilli Queens are live

All other pages are commented out in `app/<page>/page.tsx` and answer 404. To turn one on, delete the `PageOff` export line in its file and uncomment the rest. Then restore what points to it:

- Menu and footer: the full lists are commented out in `lib/nav.ts`
- Banner and service cards: `components/Hero.tsx`, `app/page.tsx`
- Event cards and buttons (they open the interest form for now): `components/Events.tsx`
- Redirects from the old `.html` addresses: `next.config.ts`

## Where things are

| To change | Open |
|---|---|
| Landing page text | `app/page.tsx`, `components/Hero.tsx` |
| Events | `public/assets/js/store.js` |
| Dilli Queens page | `app/dilli-queens/page.tsx`, passes and lists in `lib/queens.ts` |
| Dilli Queens payment page | `paymentLink` of `ev-queens` in `public/assets/js/store.js` |
| Form address, chat ID, social links, client quotes | `public/assets/js/site-config.js` |
| Interest form | `components/Interest.tsx` |
| Colours | `tailwind.config.ts` |
| Animations and shared styles | `app/symbris.css` |

**Before going live:** set `formEndpoint` in `public/assets/js/site-config.js`. Until then, forms on the live site say that they are not connected yet.

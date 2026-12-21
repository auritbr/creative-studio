<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Routing is TanStack Router file routes (the stack does not support React Router); every page in the brief has its own route file under `src/routes`.
- All editable institutional content lives in `src/content/*.ts` (site info, projects, news, albums, team, documents, images); pages read from there and never hard-code it. Why: the institution will replace placeholders with official data.
- Colors are tokens in `src/styles.css` (`--navy`, `--gold`, …); components use the token classes only. Why: an official brand palette must be swappable in one place.
- Buttons, filters and nav controls use the `glass()` helper from `src/components/site/ui.tsx` (Liquid Glass variants), not shadcn `Button`.
- Instrument-shaped masks are SVG clip paths defined once in `ShapeDefs` (`src/components/music/Shapes.tsx`) and referenced as `url(#clip-…)`.
- The contact form saves to `contact_submissions` through `src/lib/contact.functions.ts` and notifies the project owner with `notifyOwner`; never simulate sending.
- Legal documents (privacy policy, terms of use) are structured data in `src/content/legal/*.ts` rendered by `LegalDocument` (`src/components/site/LegalDocument.tsx`); the index is derived from the sections. Why: the official text must stay verbatim and both pages must share one layout.
- Cookie consent goes through `src/lib/consent.ts`; optional tags must check `canTrack` before loading. The banner and the preferences modal save only through `src/lib/cookie-preferences.ts` (versioned record on top of `consent.ts`); bump `VERSAO_CONSENTIMENTO` when categories change. Why: one consent system, re-asked when purposes change.
- Donation data (Pix key, Copia e Cola code, QR Code, bank account) lives only in `src/content/doacao.ts`, and brand files (logo, QR Code) are referenced through `marca` in `src/content/images.ts`; components never hard-code them. Why: financial data must be reviewed and updated in one place, verbatim.

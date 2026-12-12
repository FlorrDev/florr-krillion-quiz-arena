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

## Florr Krillion
- Keep the five public game tabs on the home route with URL search state so everyone can access and share them without sign-in.
- All quiz writes, mod verification, answer checking, timed runs, and ranking submission go through the kr_game database RPC; clients never receive playable answer keys or choose their own scores.
- Keep private creator/browser identity hashes in Cloud, with bearer tokens on the originating browser only, so ownership and duplicate daily submissions can be verified.
- Use protected theme-upload tickets and signed image URLs because workspace policy blocks public buckets; published image read access is limited to published theme paths.
- Use CSS flower artwork and semantic garden/rarity tokens in styles.css to keep the arcade garden appearance consistent.

- Normalize optional rarity inputs before publishing; the kr_game RPC independently validates at least one accepted answer per question to prevent client bypasses.
- Filter mod quiz cards to the current daily and future releases, and refresh while the dashboard is open so replaced editions disappear.

- Keep leaderboard previews in ScoreView with accessible dialog controls; expose only ordered rarities from submitted runs through kr_game to protect answers and browser identity.

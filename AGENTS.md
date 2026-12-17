<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep resource metadata and original editorial entries in `src/content/resources`, shared presentation in `src/components/resources`, and thin page routes under `src/routes/resources`; this keeps the fixed resource library editable without duplicating metadata.
- Resource builders use only browser-session state and pure formatters; no network, browser persistence or account actions, to preserve visitor privacy.

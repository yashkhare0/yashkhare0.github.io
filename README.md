# Yash Khare

[Portfolio](https://yashkhare.space) and blog in English, German and French. The site uses Next.js, TypeScript, Tailwind, GSAP and Velite.

## Development

Run `pnpm install --frozen-lockfile` and `pnpm dev`. Restart after adding a Markdown post so Velite indexes it. Run `pnpm build` and `pnpm typecheck` before shipping.

For AI replies set `OPENROUTER_API_KEY` in an untracked `.env.local`. Keep it server-only. With no key or an unavailable provider, the chat identifies replies drawn from local portfolio text.

## Publishing

Vercel builds production from `gh-pages` and hosts the Next.js routes for chat and GitHub activity. Configure the key as a sensitive production variable. The chat endpoint uses free models and a per-instance burst limit. No conversation history is stored by this app on the server.

Edit profile data in `config/content.ts`, localized copy in `messages/`, the public text profile in `public/llms.txt`, and articles in `content/posts/`.

## License

MIT

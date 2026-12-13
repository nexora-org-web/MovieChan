# MovieChan

A dark, neon-styled, mobile-responsive movie discovery and public review website built with **HTML, CSS and vanilla JavaScript**. Designed for GitHub Pages.

## What is included

- Automatically loads trending, popular, upcoming and top-rated movies from TMDB.
- Movie search, genre filters, movie detail dialog, cast and director information.
- Public review form with optional display name or anonymous posting.
- Supabase database integration for sharing reviews across visitors.
- Automatic translation attempt into English, with original review retained in the database.
- Responsive layout and no-account review flow.

## Important: one-time setup is required

GitHub Pages only hosts static files. It cannot securely run a backend, store shared reviews by itself, or protect private API secrets. Before the site can work end-to-end, configure the external services below. After that, routine movie discovery and review loading/submission run automatically, subject to the providers' availability and limits.

### 1. Configure TMDB

1. Create a TMDB account and request an API key from the TMDB developer settings.
2. Open `js/config.js`.
3. Replace `PASTE_TMDB_API_KEY_HERE` with your TMDB API key.
4. Read and follow TMDB's current attribution and usage requirements. This project displays a TMDB attribution link in the footer.

The TMDB key used in a browser is visible to visitors. Use the public API key intended for client-side use, follow TMDB's restrictions, and never put a private token or account credential here.

### 2. Configure Supabase reviews

1. Create a Supabase project.
2. Open **Project Settings → API** and copy the Project URL and anon/publishable key.
3. Replace the Supabase placeholders in `js/config.js`.
4. Open Supabase **SQL Editor**.
5. Run the complete contents of `supabase/schema.sql`.
6. Reload the site and test publishing a review.

The anon/publishable key is expected to be public in a browser app. The SQL enables Row Level Security and only grants public read and insert. Never use the `service_role` key in this project.

**Abuse prevention:** the included SQL is a starter policy, not a complete anti-spam system. Before sharing the site widely, add CAPTCHA or Turnstile verification, rate limiting (for example through a serverless/Edge Function), and a moderation workflow. Anonymous public submissions can otherwise be spammed. No-account posting means you cannot reliably identify or ban repeat abusers from frontend code alone.

### 3. Translation

The starter uses the MyMemory public translation endpoint without an API key. It attempts to translate review text to English and keeps the original text. Public endpoints have quotas, availability limits and may not reliably identify every language. Translation failure does not block a review; the original text is saved.

For reliable American-English translation at scale, connect a paid translation API through a serverless function or Supabase Edge Function. Do not expose its private key in `js/config.js`. "American English" is an editorial target; machine translation may not consistently reproduce US spelling or phrasing.

### 4. Publish on GitHub Pages

1. Create a GitHub repository named `MovieChan` (or another name).
2. Upload all files and folders from this ZIP to the repository root. Keep `index.html` at the root.
3. Commit and push.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then Save.
7. Wait for the Pages deployment and open the URL shown there.

No build step is required. The included `.github/workflows/pages.yml` can also deploy the static site using GitHub Actions if you select GitHub Actions as the Pages source.

## Project structure

```text
MovieChan/
├── index.html
├── README.md
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── config.js
│   ├── app.js
│   ├── movies.js
│   ├── reviews.js
│   └── translation.js
├── assets/
│   └── favicon.svg
├── supabase/
│   └── schema.sql
└── .github/workflows/
    └── pages.yml
```

## Data and content notes

- Movie posters, ratings, release dates, genres, plot summaries and cast data are retrieved from TMDB at runtime. TMDB coverage varies by title and region.
- A Wikipedia link is provided from the movie detail view, but the movie metadata is not guaranteed to originate from Wikipedia. TMDB is the primary live data source in this starter.
- The movie catalogue is fetched as users browse; this project does not copy the entire world's movie catalogue into your repository.
- The review feed stores and displays user-submitted text. It does not host user images or videos.
- Add a privacy notice, community rules, reporting contact and moderation process before public launch.
- Review content is user-generated. Do not assume every submitted review is accurate or appropriate.

## Troubleshooting

- **Movie list does not load:** check the TMDB API key, browser console, network access and TMDB status.
- **Reviews do not load or publish:** check Supabase URL/key, confirm `schema.sql` ran successfully, and inspect Supabase logs.
- **Translation does not appear:** the free translation provider may be rate-limited or unavailable. The original text remains the fallback.
- **GitHub Pages shows a 404:** ensure `index.html` is at the repository root and Pages is configured to deploy the correct branch/folder.

## Credits

Movie data powered by [The Movie Database (TMDB)](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.

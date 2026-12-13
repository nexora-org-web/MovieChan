# 🎬 MovieChan

**Discover. Watch. Review. Share.**

MovieChan is a community-driven movie discovery and review website. Explore films from around the world, learn about their cast and crew, and share your thoughts with other movie lovers.

The project features a responsive, dark-themed interface with neon-inspired details. It is built with HTML, CSS, and vanilla JavaScript and can be hosted on GitHub Pages.

## Features

- **Movie discovery:** Browse trending, popular, top-rated, upcoming, and now-playing movies.
- **Movie search:** Find films by title.
- **Movie details:** View available information such as posters, overviews, release dates, genres, cast, and directors.
- **Community reviews:** Read and submit text-based movie reviews.
- **Anonymous reviews:** Submit a review with a display name or anonymously.
- **Review translation:** Non-English reviews can be translated into English, with an option to view the original text.
- **Responsive design:** Use MovieChan on desktop, tablet, or mobile.
- **No user accounts:** Visitors do not need to register to submit a review.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Styling and responsive layout |
| Vanilla JavaScript | Application logic |
| [TMDB API](https://developer.themoviedb.org/docs) | Movie information, search, and posters |
| [Supabase](https://supabase.com/docs) | Review database |
| [MyMemory](https://mymemory.translated.net/doc/spec.php) | Review translation |
| [GitHub Pages](https://docs.github.com/en/pages) | Static website hosting |

## Project Structure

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
└── .github/
    └── workflows/
        └── pages.yml
```

## Setup

MovieChan is a static frontend, but movie data and community reviews rely on external services. Complete the setup below before deploying.

### 1. Get a TMDB API key

1. Create an account at [TMDB](https://www.themoviedb.org/).
2. Open your account settings and find the API section.
3. Request an API key.
4. Keep the key ready for the configuration step.

MovieChan uses TMDB to retrieve movie information and artwork. Follow TMDB's API terms and attribution requirements.

### 2. Create a Supabase project

1. Create a project at [Supabase](https://supabase.com/).
2. Open the project's SQL Editor.
3. Run the SQL in `supabase/schema.sql` to create the reviews table and its initial access policies.
4. Find your project URL and public anon/publishable key in the project's API settings.

The included SQL provides a basic starting configuration. Review the access policies before making the site public.

### 3. Configure MovieChan

Open `js/config.js` and replace the placeholder values with your own credentials. The configuration should follow this structure:

```javascript
window.MOVIECHAN_CONFIG = {
  TMDB_API_KEY: "YOUR_TMDB_API_KEY",
  SUPABASE_URL: "YOUR_SUPABASE_PROJECT_URL",
  SUPABASE_ANON_KEY: "YOUR_SUPABASE_PUBLIC_ANON_KEY",
  TRANSLATION_PROVIDER: "mymemory"
};
```

Keep the Supabase **service-role key** private. Never put it in `config.js` or any other browser-accessible file. The public anon/publishable key is intended for frontend use only when Row Level Security (RLS) is correctly configured.

### 4. Deploy with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of the project folder to the repository root. Make sure `index.html` is at the root.
3. Open **Settings → Pages**.
4. Select **GitHub Actions** as the build and deployment source to use the included workflow.
5. Wait for the deployment workflow to finish.
6. Open the Pages URL shown in the repository settings.

The included workflow is located at `.github/workflows/pages.yml`.

## Configuration Notes

- MovieChan does not include its own backend server. GitHub Pages hosts the static frontend.
- TMDB and Supabase credentials must be configured before their features can work.
- The translation service is external and may have usage limits, delays, or outages. If translation fails, the original review may be stored instead.
- Translation quality and language detection depend on the translation provider.
- Movie information, posters, and API availability are controlled by external services.

## Security and Moderation

Because visitors can submit reviews without accounts, a public deployment should include protections against spam and abusive content.

Before opening submissions to the public, consider adding:

- CAPTCHA or another bot-protection service.
- Rate limiting for review submissions.
- Server-side validation through a trusted serverless or edge function.
- Review moderation and a clear community policy.
- A privacy notice explaining what information is collected and how reviews are stored.

Do not rely on frontend validation alone to protect a public database. Review and test the Supabase Row Level Security policies for your intended use.

## Contributing

Suggestions, bug reports, and improvements are welcome. Open an issue to describe a proposed change or submit a pull request.

## Credits

- Movie metadata and images are provided through **TMDB**. MovieChan is an independent project and is not endorsed or certified by TMDB. Follow TMDB's required attribution guidelines.
- Review storage is powered by **Supabase**.
- Translation is provided by **MyMemory**.

## License

No license has been specified yet. Unless a license is added to this repository, the default copyright rules apply and reuse is not automatically permitted.

---

**MovieChan**  
*Every movie has a story. What's yours?*

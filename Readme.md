🎬 MovieChan

Discover. Watch. Review. Share.

MovieChan is a modern, community-driven movie review platform where movie lovers can discover films from around the world, explore movie details, and share their opinions with others.

Built with a futuristic dark interface, neon-inspired visuals, and a simple user experience, MovieChan brings movie discovery and community reviews together in one place.

✨ Features

- 🌍 Global Movie Discovery: Explore movies from different countries, languages, and genres.
- 🔎 Smart Movie Search: Search for movies and discover new favourites.
- 🎞️ Detailed Movie Information: View posters, storylines, directors, cast, release years, and more.
- ⭐ Community Reviews: Share your thoughts without creating an account.
- 👤 Anonymous Reviews: Post reviews using your name or anonymously.
- 🌐 Automatic Translation: Non-English reviews can be translated into English, with an option to view the original text.
- 🔥 Trending Movies: Discover popular and trending titles.
- 📱 Responsive Design: Enjoy MovieChan on desktop, tablet, and mobile devices.

🛠️ Built With

- HTML5
- CSS3
- Vanilla JavaScript
- "TMDB API" (https://www.themoviedb.org/documentation/api) for movie information and posters
- "Supabase" (https://supabase.com/) for community reviews and database storage
- MyMemory Translation API for automatic translation
- GitHub Pages for hosting

🚀 Getting Started

To run your own MovieChan instance:

1. Fork or clone this repository.
2. Create a TMDB API key.
3. Create a Supabase project.
4. Run the SQL script inside "supabase/schema.sql" in your Supabase SQL Editor.
5. Open "js/config.js" and add your API credentials.
6. Deploy the repository using GitHub Pages.

See the "README setup instructions" (README.md) for configuration details.

📁 Project Structure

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

🔐 Configuration & Security

MovieChan uses external services for movie information, reviews, and translation.

- Never expose private service-role keys in frontend code.
- Configure Supabase Row Level Security before accepting public reviews.
- Public review submissions should have appropriate spam protection and moderation before production use.
- External APIs may have usage limits or temporary outages.

🌟 Our Goal

Our goal is to make movie discovery and reviewing simple, accessible, and enjoyable for everyone, regardless of language or location.

Whether you love Hollywood blockbusters, Bengali cinema, Korean dramas, or independent films, MovieChan is a place to explore and share your perspective.

---

MovieChan
Every movie has a story. What's yours?

(() => {
  const API = "https://api.themoviedb.org/3";
  const IMG = "https://image.tmdb.org/t/p/";
  let page = 1, activeGenre = null, currentMode = "popular";
  const $ = MC.$;
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  async function api(path, params={}) {
    if (!MC.configured("TMDB_API_KEY")) throw new Error("Add your TMDB API key in js/config.js");
    const u = new URL(API + path); u.searchParams.set("api_key", MC.config.TMDB_API_KEY);
    Object.entries(params).forEach(([k,v]) => { if (v !== undefined && v !== null && v !== "") u.searchParams.set(k,v); });
    const r = await fetch(u); if (!r.ok) throw new Error(`Movie service error (${r.status})`); return r.json();
  }
  function card(m) {
    const poster = m.poster_path ? IMG + "w500" + m.poster_path : "";
    return `<article class="movie-card" tabindex="0" role="button" data-id="${m.id}" aria-label="View ${esc(m.title || m.name)}">
      <div class="movie-poster">${poster ? `<img loading="lazy" src="${poster}" alt="${esc(m.title || m.name)} poster">` : `<div class="poster-placeholder">MOVIECHAN</div>`}
      <span class="poster-rating">★ ${Number(m.vote_average || 0).toFixed(1)}</span></div>
      <div class="movie-card-info"><h3>${esc(m.title || m.name)}</h3><span>${(m.release_date || m.first_air_date || "").slice(0,4) || "Year unknown"} <i>·</i> ${esc((m.original_language || "").toUpperCase())}</span></div>
    </article>`;
  }
  function renderGrid(el, results) {
    el.innerHTML = results?.length ? results.map(card).join("") : `<div class="empty-state">No movies found. Try another search.</div>`;
    el.querySelectorAll(".movie-card").forEach(c => {
      const open = () => openMovie(c.dataset.id);
      c.addEventListener("click", open); c.addEventListener("keydown", e => { if (e.key === "Enter") open(); });
    });
  }
  async function init() {
    try {
      const [trending, genres] = await Promise.all([api("/trending/movie/week"), api("/genre/movie/list")]);
      renderGrid($("#trendingGrid"), trending.results.slice(0,6));
      $("#genreList").innerHTML = genres.genres.map(g => `<button class="genre-chip" data-id="${g.id}">${esc(g.name)} <span>↗</span></button>`).join("");
      $("#genreList").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
        activeGenre = b.dataset.id; $("#genreList").querySelectorAll("button").forEach(x => x.classList.toggle("selected", x===b));
        loadDiscover(true); document.querySelector("#all-movies").scrollIntoView({behavior:"smooth"});
      }));
      await loadDiscover(true);
    } catch(e) {
      $("#trendingGrid").innerHTML = `<div class="empty-state">${esc(e.message)}<br>Movie discovery will start after setup.</div>`;
      $("#discoverGrid").innerHTML = `<div class="empty-state">Configure TMDB in <code>js/config.js</code> to load movie data automatically.</div>`;
      $("#genreList").innerHTML = `<span class="muted">TMDB setup required</span>`;
    }
  }
  async function loadDiscover(reset) {
    if (reset) page = 1; else page++;
    currentMode = $("#sortMovies").value;
    const grid = $("#discoverGrid");
    if (reset) grid.innerHTML = `<div class="loading-state">Finding your next film...</div>`;
    $("#loadMore").disabled = true;
    try {
      const path = currentMode === "popular" ? "/movie/popular" : `/movie/${currentMode}`;
      const data = await api(path, {page, with_genres:activeGenre});
      if (reset) renderGrid(grid, data.results); else {
        const temp = document.createElement("div"); renderGrid(temp, data.results);
        grid.insertAdjacentHTML("beforeend", temp.innerHTML);
        grid.querySelectorAll(".movie-card:not([data-bound])").forEach(c => {
          c.dataset.bound="1"; const open=()=>openMovie(c.dataset.id); c.addEventListener("click",open); c.addEventListener("keydown",e=>{if(e.key==="Enter")open();});
        });
      }
    } catch(e) { if(reset) grid.innerHTML = `<div class="empty-state">${esc(e.message)}</div>`; MC.toast(e.message); }
    $("#loadMore").disabled = false;
  }
  async function search(q) {
    $("#discoverGrid").innerHTML = `<div class="loading-state">Searching for “${esc(q)}”...</div>`;
    document.querySelector("#all-movies").scrollIntoView({behavior:"smooth"});
    try { const data = await api("/search/movie",{query:q,include_adult:"false",page:1}); renderGrid($("#discoverGrid"),data.results); }
    catch(e) { $("#discoverGrid").innerHTML=`<div class="empty-state">${esc(e.message)}</div>`; }
  }
  async function openMovie(id) {
    const dialog=$("#movieDialog"), target=$("#movieDetails");
    target.innerHTML=`<div class="loading-state">Opening movie details...</div>`; dialog.showModal();
    try {
      const [m, credits] = await Promise.all([api(`/movie/${id}`,{language:"en-US"}),api(`/movie/${id}/credits`)]);
      const director=credits.crew?.find(x=>x.job==="Director")?.name || "Not listed";
      const cast=(credits.cast||[]).slice(0,8).map(x=>x.name).join(", ") || "Not listed";
      const poster=m.poster_path?IMG+"w500"+m.poster_path:"";
      const genres=(m.genres||[]).map(g=>g.name).join(" · ");
      target.innerHTML=`<div class="detail-layout">${poster?`<img class="detail-poster" src="${poster}" alt="${esc(m.title)} poster">`:""}
        <div class="detail-copy"><div class="eyebrow">MOVIE PROFILE</div><h2>${esc(m.title)}</h2><div class="detail-meta">${(m.release_date||"").slice(0,4)} · ${esc(m.original_language?.toUpperCase())} · ★ ${Number(m.vote_average||0).toFixed(1)}</div>
        <p class="detail-genres">${esc(genres)}</p><h3>Storyline</h3><p>${esc(m.overview||"No storyline is available for this title.")}</p>
        <div class="detail-credit"><b>Director</b><span>${esc(director)}</span></div><div class="detail-credit"><b>Cast</b><span>${esc(cast)}</span></div>
        <a class="text-link" href="https://en.wikipedia.org/wiki/${encodeURIComponent(m.title.replaceAll(" ","_"))}" target="_blank" rel="noreferrer">Check Wikipedia ↗</a>
        <button class="primary-button detail-review" data-title="${esc(m.title)}">Write a review <span>↗</span></button></div></div>`;
      target.querySelector(".detail-review").addEventListener("click",e=>{ $("#reviewMovie").value=e.currentTarget.dataset.title; dialog.close(); $("#reviewComposer").scrollIntoView({behavior:"smooth"}); $("#reviewTitle").focus(); });
    } catch(e) { target.innerHTML=`<div class="empty-state">${esc(e.message)}</div>`; }
  }
  window.MovieApp={init,loadDiscover,search,openMovie};
})();
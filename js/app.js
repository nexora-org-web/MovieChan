(() => {
  const $ = (s) => document.querySelector(s);
  window.MC = {
    $,
    config: window.MOVIECHAN_CONFIG || {},
    supabase: null,
    toast(message) {
      const el = $("#toast"); if (!el) return;
      el.textContent = message; el.classList.add("show");
      clearTimeout(this.toastTimer); this.toastTimer = setTimeout(() => el.classList.remove("show"), 3400);
    },
    configured(name) {
      const v = this.config[name];
      return !!v && !String(v).includes("PASTE_") && !String(v).includes("YOUR-PROJECT");
    },
    async init() {
      $("#year").textContent = new Date().getFullYear();
      if (this.configured("SUPABASE_URL") && this.configured("SUPABASE_ANON_KEY") && window.supabase) {
        this.supabase = window.supabase.createClient(this.config.SUPABASE_URL, this.config.SUPABASE_ANON_KEY);
      }
      $("#searchForm").addEventListener("submit", e => {
        e.preventDefault(); const q = $("#movieSearch").value.trim();
        if (q) window.MovieApp.search(q);
      });
      $("#mobileSearch").addEventListener("click", () => {
        $("#movieSearch").focus(); window.scrollTo({top: 0, behavior: "smooth"});
      });
      $("#closeDialog").addEventListener("click", () => $("#movieDialog").close());
      $("#movieDialog").addEventListener("click", e => { if (e.target.id === "movieDialog") $("#movieDialog").close(); });
      $("#sortMovies").addEventListener("change", () => window.MovieApp.loadDiscover(true));
      $("#loadMore").addEventListener("click", () => window.MovieApp.loadDiscover(false));
      $("#reviewBody").addEventListener("input", () => $("#charCount").textContent = `${$("#reviewBody").value.length} / 4000`);
      $("#anonymousToggle").addEventListener("change", e => {
        $("#reviewName").disabled = e.target.checked;
        if (e.target.checked) $("#reviewName").value = "";
      });
      $("#reviewForm").addEventListener("submit", window.ReviewApp.submit);
      if (!this.configured("TMDB_API_KEY")) this.toast("Setup needed: add your TMDB API key in js/config.js.");
      await Promise.allSettled([window.MovieApp.init(), window.ReviewApp.loadLatest()]);
    }
  };
  document.addEventListener("DOMContentLoaded", () => MC.init());
})();
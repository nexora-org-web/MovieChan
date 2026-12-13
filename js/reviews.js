(() => {
  const $=MC.$;
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function dateLabel(d){const dt=new Date(d);return Number.isNaN(dt.getTime())?"Recently":dt.toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});}
  async function loadLatest(){
    const el=$("#latestReviews");
    if(!MC.supabase){el.innerHTML=`<div class="empty-state">Connect Supabase to show community reviews here.</div>`;return;}
    try{
      const {data,error}=await MC.supabase.from("reviews").select("id,movie_title,display_name,review_title,review_body,created_at,original_language,translated_body").order("created_at",{ascending:false}).limit(6);
      if(error) throw error;
      el.innerHTML=data.length?data.map(r=>{const shown=r.translated_body||r.review_body;return `<article class="review-card"><div class="review-card-top"><span class="review-tag">COMMUNITY REVIEW</span><span>${dateLabel(r.created_at)}</span></div><h3>${esc(r.review_title)}</h3><div class="review-movie">ON ${esc(r.movie_title)}</div><p class="review-content">${esc(shown).slice(0,360)}${shown.length>360?"…":""}</p><div class="review-author">— ${esc(r.display_name||"Anonymous")}</div>${r.translated_body?`<button class="small-link" data-original="${esc(r.review_body)}" data-translated="${esc(r.translated_body)}">View original text</button>`:""}</article>`}).join(""):`<div class="empty-state">No reviews yet. Be the first to share one.</div>`;
      el.querySelectorAll("[data-original]").forEach(b=>b.addEventListener("click",()=>{const p=b.closest(".review-card").querySelector(".review-content");const showingOriginal=b.dataset.showing==="original";p.textContent=showingOriginal?b.dataset.translated:b.dataset.original;b.dataset.showing=showingOriginal?"translated":"original";b.textContent=showingOriginal?"View original text":"View English translation";}));
    }catch(e){el.innerHTML=`<div class="empty-state">Could not load reviews. Check your Supabase table and access policies.</div>`;console.error(e);}
  }
  async function submit(e){
    e.preventDefault();
    const status=$("#reviewStatus"), btn=$("#submitReview");
    if($("#websiteField").value) return;
    const movie=$("#reviewMovie").value.trim(), title=$("#reviewTitle").value.trim(), body=$("#reviewBody").value.trim();
    const anonymous=$("#anonymousToggle").checked;
    const name=anonymous?"Anonymous":($("#reviewName").value.trim()||"Anonymous");
    if(body.length<20){status.textContent="Please write at least 20 characters.";return;}
    if(!MC.supabase){status.textContent="Reviews are not connected yet. Complete the Supabase setup in README.md.";return;}
    btn.disabled=true;btn.textContent="Publishing...";
    status.textContent="Preparing your review...";
    try{
      const translation=await window.TranslationApp.translate(body);
      const payload={movie_title:movie,display_name:name,review_title:title,review_body:body,translated_body:translation.text,original_language:translation.language};
      const {error}=await MC.supabase.from("reviews").insert(payload);
      if(error) throw error;
      $("#reviewForm").reset();$("#reviewName").disabled=false;$("#charCount").textContent="0 / 4000";
      status.textContent="Your review has been published. Thanks for sharing your perspective!";
      MC.toast("Review published successfully.");await loadLatest();
    }catch(err){status.textContent="Could not publish. Please try again later.";MC.toast(err.message||"Publishing failed.");console.error(err);}
    finally{btn.disabled=false;btn.innerHTML='Publish review <span>↗</span>';}
  }
  window.ReviewApp={loadLatest,submit};
})();
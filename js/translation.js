(() => {
  async function translate(text){
    // MyMemory is a convenient starter endpoint, not a guaranteed production SLA.
    // It detects the source language when the source is set to "autodetect".
    try{
      const url=new URL("https://api.mymemory.translated.net/get");
      url.searchParams.set("q",text.slice(0,450));url.searchParams.set("langpair","autodetect|en-US");
      const response=await fetch(url);if(!response.ok) throw new Error("Translation unavailable");
      const data=await response.json();
      const translated=data?.responseData?.translatedText;
      if(!translated || data.responseStatus!==200) return {text,language:"unknown"};
      return {text:translated,language:"auto-detected"};
    }catch(e){console.warn("Translation fallback:",e);return {text,language:"translation-unavailable"};}
  }
  window.TranslationApp={translate};
})();
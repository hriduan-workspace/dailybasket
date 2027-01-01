(function(){
  var root=document.documentElement;
  var saved=null;
  try{saved=localStorage.getItem("dailybasket-theme");}catch(e){}
  if(saved==="dark"||saved==="light"){root.setAttribute("data-theme",saved);}
  else if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches){root.setAttribute("data-theme","dark");}
  function label(){
    var dark=root.getAttribute("data-theme")==="dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function(b){
      b.textContent=dark?"\u2600":"\u263E";
      b.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");
      b.setAttribute("aria-pressed",dark?"true":"false");
    });
  }
  document.addEventListener("DOMContentLoaded",function(){
    label();
    document.querySelectorAll("[data-theme-toggle]").forEach(function(b){
      b.addEventListener("click",function(){
        var next=root.getAttribute("data-theme")==="dark"?"light":"dark";
        root.setAttribute("data-theme",next);
        try{localStorage.setItem("dailybasket-theme",next);}catch(e){}
        label();
      });
    });
    var search=document.querySelector("[data-shop-search]");
    if(search){
      var cards=document.querySelectorAll("[data-shop-card]");
      var empty=document.querySelector("[data-shop-empty]");
      search.addEventListener("input",function(){
        var q=search.value.trim().toLowerCase();var shown=0;
        cards.forEach(function(c){
          var hit=c.textContent.toLowerCase().indexOf(q)>-1;
          c.style.display=hit?"":"none";if(hit)shown++;
        });
        if(empty)empty.hidden=shown>0;
      });
    }
  });
})();

/* Runtime base URL fallback: canonical and share URLs follow the live host,
   so a custom domain switch stays correct even before a rebuild lands. */
(function(){
  try{
    var here=window.location.origin+window.location.pathname;
    var canon=document.querySelector('link[rel="canonical"]');
    if(canon&&canon.href!==here){canon.href=here;}
    var og=document.querySelector('meta[property="og:url"]');
    if(og&&og.content!==here){og.content=here;}
  }catch(e){}
})();

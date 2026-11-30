"use strict";

/*
  Ridge Rock Safety Hub v1.3 — Training Video Library.
  The same search, categories, clear filters and responsive layout as
  Toolbox Talks / SDS, plus inline and popup YouTube playback.
*/
document.addEventListener("DOMContentLoaded", () => {
  if (typeof trainingVideoData === "undefined") return;
  const data=trainingVideoData;
  const $=id=>document.getElementById(id);
  const layout=$("videoLayout"), sidebar=$("videoSidebar"), grid=$("videoGrid");
  const categories=$("videoCategories"), search=$("videoSearch");
  const clearFilters=$("videoClearFilters"), clearSearch=$("videoClearSearch");
  const filterToggle=$("videoFilterToggle"), filterLabel=$("videoFilterLabel");
  const results=$("videoResults"), browse=$("videoBrowse"), backTop=$("videoBackTop");
  const empty=$("videoEmpty"), dialog=$("videoDialog");
  const dialogFrame=$("videoDialogFrame"), closeDialog=$("videoDialogClose");
  if (![layout,sidebar,grid,categories,search,clearFilters,clearSearch,
    filterToggle,filterLabel,results,browse,backTop,empty,dialog,dialogFrame,closeDialog].every(Boolean)) return;

  const safe=value=>String(value??"")
    .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
    .replaceAll('"',"&quot;").replaceAll("'","&#039;");
  const validId=id=>typeof id==="string" && /^[A-Za-z0-9_-]{11}$/.test(id);
  const videos=(data.videos||[])
    .filter(v=>v && v.active!==false && v.title && v.id && validId(v.youtubeId))
    .map(v=>({...v,category:v.category||"General Safety"}));
  const topics=[...new Set([...(data.categories||[]),...videos.map(v=>v.category)])];
  let category="all", query="",inlineId=null;
  let view="cards";
  try{const saved=localStorage.getItem("ridgeRock-v13-view-videos");if(["cards","compact"].includes(saved))view=saved;}catch(_){}
  const motionOK=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Keep the same scroll destinations as Toolbox Talk and SDS libraries.
  const isMobileLayout=()=>window.matchMedia("(max-width: 820px)").matches;
  const scrollTarget=()=>isMobileLayout()?sidebar:results;
  const targetScrollY=()=>{
    const header=document.querySelector(".site-header");
    const headerHeight=header?header.getBoundingClientRect().height:0;
    return Math.max(0,Math.round(
      window.scrollY+scrollTarget().getBoundingClientRect().top-headerHeight-12
    ));
  };
  let pendingScrollCleanup=null;
  const finishPreviousScroll=()=>{if(pendingScrollCleanup)pendingScrollCleanup();};
  const holdResultsIfNeeded=()=>{
    finishPreviousScroll();
    if(window.scrollY>targetScrollY()+40)
      results.style.minHeight=results.getBoundingClientRect().height+"px";
  };
  const scrollToLibraryTop=()=>{
    const y=targetScrollY();
    if(!motionOK||Math.abs(window.scrollY-y)<4){
      window.scrollTo({top:y,behavior:"auto"});
      results.style.minHeight="";
      return;
    }
    let done=false;
    let fallback;
    const cleanup=()=>{
      if(done)return;
      done=true;
      window.removeEventListener("scrollend",cleanup);
      window.clearTimeout(fallback);
      results.style.minHeight="";
      pendingScrollCleanup=null;
    };
    pendingScrollCleanup=cleanup;
    window.addEventListener("scrollend",cleanup,{once:true});
    fallback=window.setTimeout(cleanup,1200);
    window.scrollTo({top:y,behavior:"smooth"});
  };
  const thumb=id=>"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg";
  const embed=id=>"https://www.youtube-nocookie.com/embed/"+id+"?rel=0&playsinline=1&autoplay=1";
  const player=v=>'<iframe src="'+embed(v.youtubeId)+'" title="'+safe(v.title)+
    '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  const filtered=()=>{
    const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return videos.filter(v=>(category==="all"||v.category===category)&&
      terms.every(term=>[v.title,v.description,v.source,v.category,v.id].join(" ").toLowerCase().includes(term)));
  };
  const categoryFrame=$("videoCategoryFrame");
  const hint=categoryFrame?.querySelector(".v13-category-hint");
  const updateScrollHint=()=>{
    if(!hint)return;
    const hasMore=categories.scrollHeight>categories.clientHeight+3 &&
      categories.scrollTop+categories.clientHeight<categories.scrollHeight-4;
    hint.classList.toggle("is-hidden",!hasMore);
  };
  function updateCategories(){
    if(!categories.children.length){
      categories.innerHTML=["all",...topics].map(c=>{
        const count=c==="all"?videos.length:videos.filter(v=>v.category===c).length;
        return '<button class="v13-category-option" type="button" data-category="'+safe(c)+
          '"><span>'+safe(c==="all"?"All Videos":c)+
          '</span><span class="v13-category-count">'+count+'</span></button>';
      }).join("");
    }
    categories.querySelectorAll("button[data-category]").forEach(button=>{
      button.setAttribute("aria-pressed",String(button.dataset.category===category));
    });
    updateScrollHint();
    clearFilters.disabled=category==="all"&&!query.trim();
    clearSearch.hidden=!search.value;
    filterLabel.textContent=category==="all"?"All Video Categories":category;
  }
  function videoCard(v){
    const playing=inlineId===v.id;
    const display=playing
      ? '<div class="v13-video-inline">'+player(v)+'</div>'
      : '<button class="v13-video-thumb" type="button" data-action="inline" data-id="'+safe(v.id)+
        '" aria-label="Play '+safe(v.title)+' inline"><img src="'+thumb(v.youtubeId)+
        '" loading="lazy" alt=""><span class="v13-video-play" aria-hidden="true">▶</span></button>';
    return '<article class="v13-video-card'+(playing?' is-inline-playing':'')+'">'+display+
      '<div class="v13-video-info"><h3>'+safe(v.title)+'</h3>'+
      '<p>'+safe(v.description||"Instructional safety video.")+'</p>'+
      '<div class="v13-video-footer"><span class="v13-video-category">'+safe(v.category)+'</span>'+
      (playing?'<button class="v13-video-action" type="button" data-action="stop-inline">Close Preview</button>':'')+
      '<button class="v13-video-action" type="button" data-action="popup" data-id="'+safe(v.id)+
      '">Watch Video ⛶</button></div></div></article>';
  }
  function render(){
    updateCategories();
    layout.classList.toggle("is-compact",view==="compact");
    $("videoCards").setAttribute("aria-pressed",String(view==="cards"));
    $("videoCompact").setAttribute("aria-pressed",String(view==="compact"));
    $("videoTotal").textContent=String(videos.length);
    $("videoResultsTitle").textContent=category==="all"?"All Training Videos":category;
    const entries=filtered();
    $("videoResultsDescription").textContent=videos.length===0
      ? "Videos will be added as they are approved."
      : entries.length+" video"+(entries.length===1?"":"s")+" found"+(query?" for \""+query+"\"":"")+".";
    grid.innerHTML=entries.map(videoCard).join("");
    empty.hidden=entries.length>0;
    empty.querySelector("h3").textContent=videos.length===0?"Training Videos Coming Soon":"No Matching Videos";
    empty.querySelector("p").textContent=videos.length===0
      ? "This part of the Safety Hub is still being developed. Instructional videos, equipment demonstrations, and safe work procedures will be added as they become available and are reviewed by the Safety Department."
      : "Try another search or select All Video Categories.";
  }
  const closeFilters=()=>{
    sidebar.classList.remove("categories-open");
    filterToggle.setAttribute("aria-expanded","false");
  };
  function setCategory(next){
    holdResultsIfNeeded();
    category=next;
    inlineId=null;
    closeFilters();
    render();
    requestAnimationFrame(scrollToLibraryTop);
  }
  function resetFilters(){
    holdResultsIfNeeded();
    query="";category="all";search.value="";inlineId=null;
    closeFilters();
    render();
    requestAnimationFrame(scrollToLibraryTop);
  }
  categories.addEventListener("click",event=>{
    const btn=event.target.closest("button[data-category]");
    if(btn)setCategory(btn.dataset.category);
  });
  search.addEventListener("input",()=>{query=search.value;inlineId=null;render();});
  search.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&query){query="";search.value="";inlineId=null;render();}
    if(event.key==="Enter"){event.preventDefault();search.blur();scrollToLibraryTop();}
  });
  clearSearch.addEventListener("click",()=>{query="";search.value="";inlineId=null;render();search.focus();});
  clearFilters.addEventListener("click",resetFilters);
  filterToggle.addEventListener("click",()=>{
    const open=sidebar.classList.toggle("categories-open");
    filterToggle.setAttribute("aria-expanded",String(open));
  });

  function stopPlayer(){dialogFrame.replaceChildren();}
  function openPopup(v){
    inlineId=null;render();
    $("videoDialogTitle").textContent=v.title;
    $("videoDialogDescription").textContent=(v.description||"")+(v.source?" · Source: "+v.source:"");
    dialogFrame.innerHTML=player(v);
    if(typeof dialog.showModal==="function")dialog.showModal();
    else dialog.setAttribute("open","");
  }
  grid.addEventListener("click",event=>{
    const btn=event.target.closest("button[data-action]");
    if(!btn)return;
    const action=btn.dataset.action;
    if(action==="stop-inline"){inlineId=null;render();return;}
    const v=videos.find(item=>String(item.id)===btn.dataset.id);
    if(!v)return;
    if(action==="inline"){inlineId=inlineId===v.id?null:v.id;render();}
    if(action==="popup")openPopup(v);
  });
  closeDialog.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",stopPlayer);
  dialog.addEventListener("click",event=>{if(event.target===dialog)dialog.close();});

  function setView(next){
    view=next;inlineId=null;render();
    try{localStorage.setItem("ridgeRock-v13-view-videos",view);}catch(_){}
  }
  categories.addEventListener("scroll",updateScrollHint,{passive:true});
  categoryFrame.addEventListener("transitionend",event=>{
    if(event.target===categoryFrame)updateScrollHint();
  });
  filterToggle.addEventListener("click",()=>requestAnimationFrame(updateScrollHint));
  window.addEventListener("resize",updateScrollHint,{passive:true});
  $("videoCards").addEventListener("click",()=>setView("cards"));
  $("videoCompact").addEventListener("click",()=>setView("compact"));

  let scrolling=false;
  const refreshTop=()=>backTop.classList.toggle("is-visible",browse.getBoundingClientRect().top<-370);
  window.addEventListener("scroll",()=>{
    if(scrolling)return;
    scrolling=true;
    requestAnimationFrame(()=>{refreshTop();scrolling=false;});
  },{passive:true});
  window.addEventListener("resize",refreshTop);
  backTop.addEventListener("click",()=>{closeFilters();scrollToLibraryTop();});
  const updated=$("lastUpdated");
  if(updated)updated.textContent="Last updated: "+data.lastUpdated;
  render();refreshTop();
});

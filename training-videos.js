"use strict";

/*
  Ridge Rock Safety Hub v1.3 — Training Video Library.
  Data-driven YouTube embeds. Thumbnail click plays inline;
  Watch Video opens a large modal. Only one player is active.
*/
document.addEventListener("DOMContentLoaded", () => {
  if (typeof trainingVideoData === "undefined") return;
  const data = trainingVideoData;
  const $ = id => document.getElementById(id);
  const layout = $("videoLayout");
  const grid = $("videoGrid");
  const categories = $("videoCategories");
  const search = $("videoSearch");
  const empty = $("videoEmpty");
  const dialog = $("videoDialog");
  const dialogFrame = $("videoDialogFrame");
  const closeDialog = $("videoDialogClose");
  if (![layout,grid,categories,search,empty,dialog,dialogFrame,closeDialog].every(Boolean)) return;

  const escapeHTML = value => String(value ?? "")
    .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
    .replaceAll('"',"&quot;").replaceAll("'","&#039;");
  const validId = id => typeof id === "string" && /^[A-Za-z0-9_-]{11}$/.test(id);
  const allVideos = (data.videos || [])
    .filter(v => v && v.active !== false && validId(v.youtubeId) && v.title)
    .map(v=>({...v, category:v.category||"General Safety"}));
  const orderedCategories = [...new Set([...(data.categories || []), ...allVideos.map(v=>v.category)])];
  let category = "all";
  let query = "";
  let inlineId = null;
  let view = "cards";
  try {
    const saved = localStorage.getItem("ridgeRock-v13-view-videos");
    if (saved === "compact" || saved === "cards") view = saved;
  } catch (_) {}

  const thumb = id => "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
  const embed = (id, autoplay=false) =>
    "https://www.youtube-nocookie.com/embed/" + id +
    "?rel=0&playsinline=1" + (autoplay ? "&autoplay=1" : "");
  const player = (id, title) =>
    '<iframe src="' + embed(id,true) + '" title="' + escapeHTML(title) +
    '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';

  function filtered() {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return allVideos.filter(v =>
      (category === "all" || v.category === category) &&
      words.every(word => [v.title,v.description,v.category,v.source,v.id].join(" ").toLowerCase().includes(word))
    );
  }

  function renderCategories(){
    const cats = ["all",...orderedCategories];
    categories.innerHTML = cats.map(c=>{
      const active = c === category;
      const count = c === "all" ? allVideos.length : allVideos.filter(v=>v.category===c).length;
      return '<button class="category-card '+(active?'is-selected':'')+
        '" type="button" data-category="'+escapeHTML(c)+
        '" aria-pressed="'+active+'"><span class="category-card-name">'+
        escapeHTML(c === "all"?"All Videos":c)+'</span><span class="category-card-count"><strong>'+
        count+'</strong></span></button>';
    }).join("");
  }

  function renderVideos(){
    const rows = filtered();
    $("videoTotal").textContent = String(allVideos.length);
    $("videoResultsTitle").textContent = category==="all"?"All Training Videos":category;
    $("videoResultsDescription").textContent = allVideos.length===0
      ? "Videos will be added here as they are approved."
      : rows.length+" video"+(rows.length===1?"":"s")+" found.";
    grid.innerHTML=rows.map(v=>{
      const isInline = inlineId === v.id;
      const frame = isInline
        ? '<div class="v13-video-inline">'+player(v.youtubeId,v.title)+'</div>'
        : '<button class="v13-video-thumb" type="button" data-action="inline" data-video="'+escapeHTML(v.id)+'" aria-label="Play '+escapeHTML(v.title)+' inline"><img src="'+thumb(v.youtubeId)+'" alt="" loading="lazy"><span class="v13-video-play" aria-hidden="true">▶</span></button>';
      return '<article class="v13-video-card'+(isInline?' is-inline-playing':'')+'">'+frame+
        '<div class="v13-video-info"><h3>'+escapeHTML(v.title)+'</h3>'+
        '<p>'+escapeHTML(v.description||"Instructional safety training video.")+'</p>'+
        '<div class="v13-video-footer"><span class="v13-video-category">'+escapeHTML(v.category)+'</span>'+
        (isInline?'<button class="v13-video-action" type="button" data-action="close-inline">Close Preview</button>':'')+
        '<button class="v13-video-action" type="button" data-action="popup" data-video="'+escapeHTML(v.id)+'">Watch Video ⛶</button>'+
        '</div></div></article>';
    }).join("");
    empty.hidden=rows.length>0;
    const noVideos=allVideos.length===0;
    empty.querySelector("h3").textContent=noVideos?"Training Videos Coming Soon":"No Matching Videos";
    empty.querySelector("p").textContent=noVideos
      ? "This part of the Safety Hub is still being developed. Instructional videos, equipment demonstrations, and safe work procedures will be added as they become available and are reviewed by the Safety Department."
      : "Try another search or choose a different category.";
    layout.classList.toggle("is-compact",view==="compact");
    $("videoCards").setAttribute("aria-pressed",String(view==="cards"));
    $("videoCompact").setAttribute("aria-pressed",String(view==="compact"));
  }

  const stopPopup=()=>{dialogFrame.replaceChildren();};
  function openPopup(v) {
    inlineId=null;renderVideos(); // stop any existing inline video
    $("videoDialogTitle").textContent=v.title;
    $("videoDialogDescription").textContent=
      (v.description||"")+(v.source?" · Source: "+v.source:"");
    dialogFrame.innerHTML=player(v.youtubeId,v.title);
    if(typeof dialog.showModal==="function")dialog.showModal();
    else dialog.setAttribute("open","");
  }
  closeDialog.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",stopPopup);
  dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});

  grid.addEventListener("click",event=>{
    const btn=event.target.closest("button[data-action]");
    if(!btn)return;
    const action=btn.dataset.action;
    if(action==="close-inline"){inlineId=null;renderVideos();return;}
    const video=allVideos.find(v=>String(v.id)===btn.dataset.video);
    if(!video)return;
    if(action==="inline"){
      inlineId=video.id===inlineId?null:video.id;
      renderVideos();
    }else if(action==="popup")openPopup(video);
  });

  categories.addEventListener("click",event=>{
    const btn=event.target.closest("button[data-category]");
    if(!btn)return;
    category=btn.dataset.category;
    inlineId=null;
    renderCategories();renderVideos();
    const sidebar=$("videoSidebar");
    sidebar.classList.remove("categories-open");
    $("videoFilterToggle").setAttribute("aria-expanded","false");
  });
  search.addEventListener("input",()=>{
    query=search.value;inlineId=null;renderVideos();
  });

  const filterToggle=$("videoFilterToggle");
  filterToggle.addEventListener("click",()=>{
    const open=$("videoSidebar").classList.toggle("categories-open");
    filterToggle.setAttribute("aria-expanded",String(open));
  });
  $("videoCards").addEventListener("click",()=>changeView("cards"));
  $("videoCompact").addEventListener("click",()=>changeView("compact"));
  function changeView(next){
    view=next;inlineId=null;renderVideos();
    try{localStorage.setItem("ridgeRock-v13-view-videos",view);}catch(_){}
  }
  const updated=$("lastUpdated");
  if(updated)updated.textContent="Last updated: "+data.lastUpdated;
  renderCategories();renderVideos();
});

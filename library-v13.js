"use strict";

/*
  Ridge Rock Safety Hub — Library 1.3 usability controller
  Shared data-driven Toolbox Talk and SDS filters with a stable sidebar.
  No legacy autocomplete overlays or dynamic reset-button insertion.
*/
document.addEventListener("DOMContentLoaded", () => {
  const isTalks = document.title.includes("Toolbox Talk Library");
  const isSDS = document.title.includes("SDS Library");
  if (!isTalks && !isSDS) return;

  const data = isTalks ? window.safetyHubData : window.sdsLibraryData;
  // Top-level const variables in other classic scripts may not be window props.
  const actualData = isTalks
    ? (typeof safetyHubData !== "undefined" ? safetyHubData : data)
    : (typeof sdsLibraryData !== "undefined" ? sdsLibraryData : data);
  if (!actualData) return;

  const $ = id => document.getElementById(id);
  const layout = $("libraryLayout");
  const sidebar = $("librarySidebar");
  const search = $("librarySearch");
  const clearSearch = $("libraryClearSearch");
  const clearFilters = $("libraryClearFilters");
  const categoryList = $("libraryCategoryList");
  const filterToggle = $("libraryFilterToggle");
  const filterLabel = $("libraryFilterLabel");
  const items = $("libraryItems");
  const heading = $("libraryResults");
  const title = $("libraryResultsTitle");
  const count = $("libraryResultsCount");
  const backTop = $("libraryBackTop");
  const cardsButton = $("libraryCardsButton");
  const compactButton = $("libraryCompactButton");
  const total = $("libraryTotal");
  const librarySection = $("libraryBrowse");
  if (![layout,sidebar,search,clearSearch,clearFilters,categoryList,filterToggle,
         filterLabel,items,heading,title,count,backTop,cardsButton,compactButton,
         total,librarySection].every(Boolean)) return;

  const safe = value => String(value ?? "")
    .replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;")
    .replaceAll('"',"&quot;").replaceAll("'","&#039;");
  const code = n => String(n).padStart(3,"0");
  const pdf = file => (isTalks ? "toolbox-talks/" : "SDS/") + encodeURIComponent(file);
  const dataItems = (isTalks ? actualData.toolboxTalks : actualData.sheets)
    .filter(x => x && x.active !== false)
    .sort((a,b) => isTalks ? b.number-a.number : a.number-b.number);
  const currentNumber = isTalks ? Math.max(0,...dataItems.map(x=>x.number)) : null;
  const presetCategories = isTalks
    ? ["Vehicle Safety","Heavy Equipment","PPE","Distraction Awareness","Excavation",
       "Fall Prevention","Heat & Weather","Tools & Equipment","Environmental Safety",
       "Hazard Communication","Fire Prevention","Traffic Control","Lifting & Rigging",
       "Material Handling","Injury Prevention","Electrical Safety","Housekeeping",
       "Emergency Response","Health & Wellness","General Safety","Work Zone Safety",
       "Concrete & Asphalt","Utility Safety","Confined Space"]
    : actualData.categories || [];
  const categories = [...new Set([...presetCategories,...dataItems.map(x=>x.category)])]
    .filter(c=>dataItems.some(x=>x.category===c));
  let selectedCategory = "all";
  let query = "";
  const storageKey = "ridgeRock-v13-view-" + (isTalks?"library":"sds");
  let view = "cards";
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved==="cards" || saved==="compact") view=saved;
  } catch(_) {}
  total.textContent = String(dataItems.length);
  const lastUpdated = $("lastUpdated");
  if (lastUpdated && actualData.lastUpdated) lastUpdated.textContent = "Last updated: " + actualData.lastUpdated;
  const motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scrollToElement = element => {
    if (!element) return;
    element.scrollIntoView({behavior:motionOK ? "smooth" : "auto",block:"start"});
  };
  const closeFilters = () => {
    sidebar.classList.remove("categories-open");
    filterToggle.setAttribute("aria-expanded","false");
  };
  const filtered = () => {
    const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return dataItems.filter(x=>{
      if (selectedCategory!=="all" && x.category!==selectedCategory) return false;
      const haystack = isTalks
        ? [code(x.number),x.number,x.title,x.category,x.description,x.keywords].join(" ").toLowerCase()
        : [code(x.number),x.number,x.title,x.manufacturer,x.category,x.keywords].join(" ").toLowerCase();
      return terms.every(t=>haystack.includes(t));
    });
  };
  const anchor=(label,url,primary=false)=>
    '<a class="button '+(primary?'button-primary':'button-outline')+
    '" href="'+safe(url)+'" target="_blank" rel="noopener noreferrer">'+
    safe(label)+' <span aria-hidden="true">↗</span></a>';

  const talkCard=x=>{
    const current=x.number===currentNumber;
    return '<article class="talk-card'+(current?' is-current':'')+'">'+
      '<div class="talk-card-top"><span class="talk-number">'+code(x.number)+'</span>'+
      '<span class="talk-category">'+safe(x.category)+'</span></div>'+
      '<div><div class="title-row"><h3>'+safe(x.title)+'</h3>'+
      (current?'<span class="current-label">Current Talk</span>':'')+
      '</div><p>'+safe(x.description||"")+'</p></div>'+
      anchor("Open Talk",pdf(x.fileName))+'</article>';
  };
  const sdsCard=x=>'<article class="sds-card">'+
      '<div class="sds-card-top"><span class="sds-number">SDS '+code(x.number)+'</span>'+
      '<span class="sds-category">'+safe(x.category)+'</span></div>'+
      '<div><h3>'+safe(x.title)+'</h3><p class="sds-manufacturer">'+safe(x.manufacturer)+'</p></div>'+
      anchor("Open SDS",pdf(x.fileName))+'</article>';

  const compactRow=x=>{
    const current=isTalks && x.number===currentNumber;
    const label=isTalks ? "Open Talk":"Open SDS";
    const meta=!isTalks ? '<span class="v13-compact-manufacturer">'+safe(x.manufacturer)+'</span>' : "";
    return '<article class="v13-compact-row'+(current?' is-current':'')+'">'+
      '<span class="v13-compact-number">'+(isTalks?code(x.number):'SDS '+code(x.number))+'</span>'+
      '<div class="v13-compact-label"><span class="v13-compact-title" title="'+safe(x.title)+'">'+safe(x.title)+'</span>'+
      (current?'<span class="v13-current-tag">Current Talk</span>':'')+meta+'</div>'+
      '<span class="v13-compact-category">'+safe(x.category)+'</span>'+
      anchor(label,pdf(x.fileName))+'</article>';
  };
  const packageCard = () => {
    if (isTalks || selectedCategory!=="all" || query.trim() || !actualData.completePackage) return "";
    const p=actualData.completePackage;
    if (view==="compact"){
      return '<article class="v13-compact-row is-featured">'+
        '<span class="v13-compact-number">SDS</span>'+
        '<div class="v13-compact-label"><span class="v13-compact-title">'+safe(p.title)+'</span></div>'+
        anchor("Open Package",pdf(p.fileName),true)+'</article>';
    }
    return '<article class="v13-featured-card">'+
      '<div><p class="eyebrow">Complete Collection</p><h3>'+safe(p.title)+'</h3>'+
      '<p>'+safe(p.description)+'</p></div>'+
      anchor("Open Complete Package",pdf(p.fileName),true)+'</article>';
  };
  function renderCategories(){
    const categoryScroll = categoryList.scrollTop;
    categoryList.innerHTML=['all',...categories].map(c=>{
      const isAll=c==='all';
      const label=isAll?(isTalks?'All Talks':'All SDS'):c;
      const amount=isAll?dataItems.length:dataItems.filter(x=>x.category===c).length;
      return '<button type="button" class="v13-category-option" aria-pressed="'+
        String(c===selectedCategory)+'" data-category="'+safe(c)+'"><span>'+
        safe(label)+'</span><span class="v13-category-count">'+amount+'</span></button>';
    }).join("");
    categoryList.scrollTop = categoryScroll;
    const active=selectedCategory!=="all"||Boolean(query.trim());
    clearFilters.disabled=!active;
    filterLabel.textContent=selectedCategory==="all"
      ? (isTalks?"All Talk Categories":"All SDS Categories")
      : selectedCategory;
    clearSearch.hidden=!Boolean(search.value);
  }
  function render(){
    renderCategories();
    layout.classList.toggle("is-compact",view==="compact");
    cardsButton.setAttribute("aria-pressed",String(view==="cards"));
    compactButton.setAttribute("aria-pressed",String(view==="compact"));
    const entries=filtered();
    title.textContent=selectedCategory==="all"
      ? (isTalks?"All Toolbox Talks":"All Safety Data Sheets")
      : selectedCategory;
    count.textContent=entries.length+" "+(isTalks?(entries.length===1?"talk":"talks"):"SDS")+" found"+
      (query.trim()?" for \""+query.trim()+"\"":"")+".";
    const packageHTML=packageCard();
    if(view==="compact"){
      items.innerHTML=(packageHTML || entries.length)
        ? '<div class="v13-compact-list">'+packageHTML+entries.map(compactRow).join("")+'</div>'
        : noResults();
    } else {
      items.innerHTML=(packageHTML || entries.length)
        ? '<div class="'+(isTalks?"talk-grid":"sds-grid")+'">'+packageHTML+
          entries.map(isTalks?talkCard:sdsCard).join("")+'</div>'
        : noResults();
    }
  }
  function noResults(){
    return '<div class="v13-no-results"><h3>No matches found</h3>'+
      '<p>Try another search or select All Categories.</p></div>';
  }
  const categoryFrame = $("libraryCategories");
  function afterFilterChange(wasOpen) {
    // Retain the previous list height during the scroll animation,
    // preventing the page from suddenly snapping upward when a long
    // category is replaced with a much shorter one.
    const navigate = () => requestAnimationFrame(()=>scrollToElement(heading));
    if (wasOpen && motionOK && window.matchMedia("(max-width: 820px)").matches) {
      const completed = e => {
        if (e.target !== categoryFrame || e.propertyName !== "max-height") return;
        categoryFrame.removeEventListener("transitionend", completed);
        navigate();
      };
      categoryFrame.addEventListener("transitionend", completed);
    } else {
      navigate();
    }
    window.setTimeout(()=>{items.style.minHeight = "";}, motionOK ? 560 : 0);
  }
  function setCategory(category){
    const wasOpen=sidebar.classList.contains("categories-open");
    items.style.minHeight = items.getBoundingClientRect().height+"px";
    selectedCategory=category;
    closeFilters();
    render();
    afterFilterChange(wasOpen);
  }
  function resetAll(scroll=false){
    const wasOpen=sidebar.classList.contains("categories-open");
    if(scroll)items.style.minHeight = items.getBoundingClientRect().height+"px";
    selectedCategory="all";query="";search.value="";
    closeFilters();render();
    if(scroll)afterFilterChange(wasOpen);
  }

  categoryList.addEventListener("click",event=>{
    const button=event.target.closest("button[data-category]");
    if(button) setCategory(button.dataset.category);
  });
  search.addEventListener("input",()=>{
    query=search.value;render();
  });
  search.addEventListener("keydown",event=>{
    if(event.key==="Escape" && query){search.value="";query="";render();}
    if(event.key==="Enter"){event.preventDefault();search.blur();scrollToElement(heading);}
  });
  clearSearch.addEventListener("click",()=>{
    query="";search.value="";render();search.focus();
  });
  clearFilters.addEventListener("click",()=>resetAll(true));
  filterToggle.addEventListener("click",()=>{
    const open=sidebar.classList.toggle("categories-open");
    filterToggle.setAttribute("aria-expanded",String(open));
  });
  cardsButton.addEventListener("click",()=>setView("cards"));
  compactButton.addEventListener("click",()=>setView("compact"));
  function setView(next){
    view=next;render();
    try{localStorage.setItem(storageKey,view);}catch(_){}
  }

  let isScrolling=false;
  const refreshBackToTop=()=>{
    const anchorTop=librarySection.getBoundingClientRect().top;
    backTop.classList.toggle("is-visible",anchorTop<-370);
  };
  window.addEventListener("scroll",()=>{
    if(isScrolling)return;
    isScrolling=true;
    requestAnimationFrame(()=>{refreshBackToTop();isScrolling=false;});
  },{passive:true});
  window.addEventListener("resize",refreshBackToTop);
  backTop.addEventListener("click",()=>{
    closeFilters();scrollToElement(librarySection);
  });
  render();
  refreshBackToTop();
});

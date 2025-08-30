
(function(){
  const btn = document.getElementById('langToggle'); const html=document.documentElement;
  if(btn){ btn.addEventListener('click',()=>{ const next=html.lang==='vi'?'en':'vi'; html.lang=next; localStorage.setItem('lang',next); btn.textContent= next==='vi'?'EN':'VI'; }); const saved=localStorage.getItem('lang'); if(saved){ html.lang=saved; btn.textContent= saved==='vi'?'EN':'VI'; } }
})();

async function loadJSON(p){const r=await fetch(p); if(!r.ok) throw new Error(p); return r.json();}
async function renderBasics(){ try{ const d=await loadJSON('content/basics.json'); const wrap=document.getElementById('serviceCards'); if(wrap){ wrap.innerHTML=''; d.service_times.forEach(it=>{ wrap.innerHTML+=`
<div class="col-md-4"><div class="card h-100 shadow-sm"><div class="card-body">
<h5 class="card-title"><span class="vi">${it.when_vi}</span><span class="en">${it.when_en}</span></h5>
<p class="mb-1 vi">${it.details_vi}</p><p class="mb-1 en">${it.details_en}</p></div></div></div>`; }); } document.querySelectorAll('[data-bind="contact"]').forEach(el=> el.textContent=`✉ ${d.email} · ☎ ${d.phone}`); document.querySelectorAll('.brand-name').forEach(b=> b.textContent=d.church_name_vi); }catch(e){} }
async function renderEvents(){ try{ const d=await loadJSON('content/events.json'); const list=document.getElementById('eventsList'); if(list){ list.innerHTML=''; d.items.forEach(x=>{ list.innerHTML+=`
<a class="list-group-item list-group-item-action"><div class="d-flex w-100 justify-content-between">
<h5 class="mb-1 vi">${x.title_vi}</h5><h5 class="mb-1 en">${x.title_en}</h5><small>${x.date} ${x.time||''}</small></div>
<p class="mb-1 vi">${x.desc_vi||''}</p><p class="mb-1 en">${x.desc_en||''}</p></a>`; }); } const cards=document.getElementById('eventsCards'); if(cards){ cards.innerHTML=''; d.items.slice(0,2).forEach(ev=>{ cards.innerHTML+=`
<div class="col-md-6"><div class="card h-100 shadow-sm"><div class="card-body">
<h5 class="card-title vi">${ev.title_vi} · ${new Date(ev.date).toLocaleDateString()}</h5>
<h5 class="card-title en">${ev.title_en} · ${new Date(ev.date).toLocaleDateString()}</h5>
<p class="card-text vi">${ev.desc_vi||''}</p><p class="card-text en">${ev.desc_en||''}</p>
<a href="events.html" class="btn btn-accent">Xem tất cả / See all</a></div></div></div>`; }); } }catch(e){} }
async function renderSermons(){ try{ const d=await loadJSON('content/sermons.json'); const latest=d.items.sort((a,b)=> b.date.localeCompare(a.date))[0]; const yt=document.getElementById('latestYT'); const meta=document.getElementById('latestMeta'); if(latest&&yt&&meta){ yt.src= latest.youtube?`https://www.youtube.com/embed/${latest.youtube}`:''; meta.innerHTML=`<h3 class="mb-2 vi">${latest.title_vi}</h3><h3 class="mb-2 en">${latest.title_en}</h3><p class="vi">${latest.ref_vi||''}</p><p class="en">${latest.ref_en||''}</p>`; } const grid=document.getElementById('sermonGrid'); if(grid){ grid.innerHTML=''; d.items.forEach(s=>{ grid.innerHTML+=`
<div class="col-md-6"><div class="ratio ratio-16x9 rounded shadow"><iframe src="${s.youtube?`https://www.youtube.com/embed/${s.youtube}`:''}" title="Sermon video"></iframe></div><h5 class="mt-2 vi">${s.title_vi}</h5><h5 class="mt-2 en">${s.title_en}</h5><p class="small">${s.ref_vi||''} · ${s.date}</p></div>`; }); } }catch(e){} }
async function renderNews(){ try{ const d=await loadJSON('content/news.json'); const wrap=document.getElementById('newsList'); if(!wrap) return; wrap.innerHTML=''; d.items.sort((a,b)=>b.date.localeCompare(a.date)).forEach(it=>{ wrap.innerHTML+=`
<div class="col-md-6"><article class="card h-100 shadow-sm">${it.image?`<img src="${it.image}" class="card-img-top" alt="">`:''}
<div class="card-body"><h5 class="card-title"><span class="vi">${it.title_vi}</span><span class="en">${it.title_en}</span></h5>
<small class="text-muted">${new Date(it.date).toLocaleDateString()}</small>
<p class="mt-2 vi">${it.body_vi||''}</p><p class="mt-2 en">${it.body_en||''}</p></div></article></div>`; }); }catch(e){} }
async function renderGallery(){ try{ const d=await loadJSON('content/gallery.json'); const grid=document.getElementById('galleryGrid'); if(!grid) return; grid.innerHTML=''; d.items.forEach(p=>{ grid.innerHTML+=`
<div class="col-6 col-md-4 col-lg-3"><figure class="card shadow-sm h-100">
<img src="${p.image}" class="card-img-top" alt="${p.caption_en||''}"><figcaption class="card-body small">
<span class="vi">${p.caption_vi||''}</span><span class="en">${p.caption_en||''}</span></figcaption></figure></div>`; }); }catch(e){} }
document.addEventListener('DOMContentLoaded', ()=>{ renderBasics(); renderEvents(); renderSermons(); renderNews(); renderGallery(); });

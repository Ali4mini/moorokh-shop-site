'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s));
const icon=n=>`<svg aria-hidden="true"><use href="#${n}"/></svg>`;
const nf=new Intl.NumberFormat('fa-IR'), num=n=>nf.format(n);
const cats={all:'همه محصولات',keratin:'کراتین و پروتئین',shampoo:'شامپو',mask:'ماسک و مراقبت',oil:'روغن مو',color:'رنگ و دکلره'};
const products=[
{id:'keratin-gold',cat:'keratin',name:'کراتین نانو گلد مو',image:'keratin-gold.webp',desc:'محصول کراتین مو.',specs:['مناسب انواع مو','ادعای صافی ۱۰۰٪ و احیا بیش از ۹۰٪','ماندگاری: ۱۲ تا ۱۸ ماه','بدون بو و دود']},
{id:'protein-repair',cat:'keratin',name:'پروتئین مو — احیا و صافی',image:'protein-repair.webp',desc:'پروتئین مو برای موهای خشک، وز و آسیب‌دیده.',specs:['ادعای احیا ۸۰٪ و صافی ۵۰٪','ضد زردی؛ مناسب انواع مو','ماندگاری: ۴ تا ۶ ماه']},
{id:'botox',cat:'keratin',name:'بوتاکس مو',image:'botox.webp',desc:'بوتاکس مو برای مراقبت از مو.',specs:['ادعای صافی و احیا ۵۰٪','ماندگاری: ۶ تا ۸ ماه','مناسب انواع مو؛ برای موهای نازک با ادعای افزایش حجم','بدون بو، دود و فرمالین']},
{id:'protein-strong',cat:'keratin',name:'پروتئین مو — فرمول قوی',image:'protein-strong.webp',desc:'پروتئین مو برای موهای آسیب‌دیده.',specs:['ادعای صافی ۸۰٪ و احیا ۹۰٪','ماندگاری: ۸ تا ۱۰ ماه','بدون زردی، بو و گاز']},
{id:'argan-shampoo',cat:'shampoo',name:'شامپو آرگان ترمیم‌کننده',image:'argan-shampoo.webp',desc:'شامپوی آرگان برای مراقبت از مو، به‌ویژه پس از کراتین.',specs:['بدون سولفات؛ مناسب مصرف روزانه','مناسب انواع مو','غلظت بالای کراتین']},
{id:'daily-shampoo',cat:'shampoo',name:'شامپو روزانه ۱&۲',image:'daily-shampoo.webp',desc:'شامپوی روزانه برای پاک‌سازی و مراقبت از انواع مو.',specs:['بدون سولفات؛ مناسب مصرف روزانه','مناسب انواع مو','آبرسان و محافظ مو']},
{id:'care-shampoo',cat:'shampoo',name:'شامپو کر (Care)',image:'care-shampoo.webp',desc:'شامپوی مراقبتی مو.',specs:['بدون سولفات','مناسب انواع مو و مصرف روزانه','ضد شوره؛ دارای pH بالا']},
{id:'collagen-mask',cat:'mask',name:'ماسک داخل حمام کلاژن',image:'collagen-mask.webp',desc:'ماسک کلاژن داخل حمام برای موهای کراتین و پروتئین‌شده.',specs:['حاوی ویتامین‌ها','کمک به محافظت از کوتیکول مو','بدون نمک و پارابن']},
{id:'argan-mask',cat:'mask',name:'ماسک آرگان',image:'argan-mask.webp',desc:'ماسک آرگان داخل حمام برای موهای خشک و آسیب‌دیده.',specs:['مناسب موهای کراتین و پروتئین‌شده','بدون سولفات و فرمالین','ادعای کمک به ترمیم، درخشندگی و کاهش موخوره']},
{id:'silk-protein',cat:'mask',name:'پروتئین ابریشم — مناسب انواع مو',image:'silk-protein.webp',desc:'پروتئین ابریشم برای انواع مو.',specs:['دارای سرامید','آبرسان و ترمیم‌کننده؛ ادعای محافظت در برابر نور','فرمولاسیون غیرچرب؛ ادعای کمک به کاهش موخوره']},
{id:'argan-oil',cat:'oil',name:'روغن آرگان',image:'argan-oil.webp',desc:'روغن آرگان برای مراقبت و نرم‌کردن مو.',specs:['نرم‌کننده پس از حمام','ادعای محافظت در برابر حرارت و نور','قابل استفاده برای پوست سر و مراقبت از ریزش مو']},
{id:'bleaching-powder',cat:'color',name:'پودر دکلره',image:'bleaching-powder.webp',desc:'پودر دکلره؛ پیش از استفاده، دستور و هشدارهای روی بسته‌بندی را بررسی کنید.',specs:['بدون آمونیاک','در دو رنگ آبی و سفید','قابلیت رسیدن به پایه ۹ و ۱۰']},
{id:'instant-dye',cat:'color',name:'رنگ موی Strong Instant',image:'instant-dye-1.webp',images:['instant-dye-1.webp','instant-dye-2.webp','instant-dye-3.webp','instant-dye-4.webp','instant-dye-5.webp'],desc:'رنگ موی Strong Instant در چند نمونه رنگی.',specs:['بدون آمونیاک','ماندگاری: تا ۲ ماه','قابل استفاده به‌تنهایی یا ترکیب با ماسک و اکسیدان؛ دستور روی بسته‌بندی را ملاک قرار دهید']},
{id:'junior-supreme',cat:'keratin',name:'جونیور سوپریم',image:'junior-supreme.webp',desc:'محصول جونیور سوپریم.',specs:['صافی و درخشندگی','ضد زردی و ضد وز']}
];

const byId=id=>products.find(p=>p.id===id);
const productUrl=id=>`product.html?id=${encodeURIComponent(id)}`;
const image=(p,alt='',attr='')=>`<img src="assets/products/${p.image}" alt="${alt||p.name}" ${attr}>`;

// Optional server cart. Enabled by <meta name="shop-api" content="same"> (same
// origin) or an explicit API origin; absent/off means the page stays fully local.
const api=(()=>{
  const meta=document.querySelector('meta[name="shop-api"]');
  const value=((meta&&meta.content)||'').trim();
  if(!value||value==='off')return null;
  const root=value==='same'?'':value.replace(/\/+$/,'');
  const csrf=()=>{const match=document.cookie.match(/(?:^|;\s*)csrftoken=([^;]*)/);return match?decodeURIComponent(match[1]):''};
  const call=async(path,init)=>{
    const method=(init&&init.method)||'GET';
    const headers={Accept:'application/json'};
    if(method!=='GET'){headers['Content-Type']='application/json';headers['X-CSRFToken']=csrf();}
    const response=await fetch(root+path,{method,headers,credentials:'same-origin',body:init&&init.body});
    if(!response.ok){const error=new Error('HTTP '+response.status);error.status=response.status;throw error;}
    return response.json();
  };
  return {
    get:()=>call('/api/cart/'),
    add:(product,quantity)=>call('/api/cart/items/',{method:'POST',body:JSON.stringify({product,quantity})}),
    set:(product,quantity)=>call('/api/cart/items/'+encodeURIComponent(product)+'/',{method:'PATCH',body:JSON.stringify({quantity})}),
    remove:product=>call('/api/cart/items/'+encodeURIComponent(product)+'/',{method:'DELETE'}),
    clear:()=>call('/api/cart/',{method:'DELETE'})
  };
})();
let sync='local', queue=[], flushing=false;
const setSync=state=>{sync=state;document.documentElement.dataset.cartSync=state;};
setSync(api?'pending':'local');
const syncLabel=()=>api&&sync!=='offline'?'روی سرور':'فقط در این مرورگر';
function mirror(operation){if(!api||sync!=='server')return;queue.push(operation);flushMirror();}
async function flushMirror(){
  if(flushing||!api||!queue.length)return;
  flushing=true;
  const operation=queue.shift();
  try{await operation();setSync('server');}catch{setSync('offline');}
  flushing=false;
  if(queue.length)flushMirror();
  else if(cartRoot)renderCartPage();
}
function mirrorLine(id){
  mirror(async()=>{
    const line=cart.find(l=>l.id===id);
    if(!line){try{await api.remove(id);}catch(error){if(error.status!==404)throw error;}return;}
    try{await api.set(id,line.qty);}catch(error){if(error.status!==404&&error.status!==400)throw error;await api.add(id,line.qty);}
  });
}
async function bootCart(){
  if(!api)return;
  try{
    const snapshot=await api.get();
    const restored=(snapshot.lines||[]).map(line=>({id:line.product_slug,qty:line.quantity})).filter(line=>byId(line.id)&&Number.isSafeInteger(line.qty)&&line.qty>0);
    if(!cart.length&&restored.length){cart=restored;syncCart();}
    setSync('server');
    if(cart.length)cart.forEach(line=>mirrorLine(line.id));
  }catch{setSync('offline');}
  if(cartRoot)renderCartPage();
}

const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem('binux-demo:'+key))??fallback}catch{return fallback}};
let cart=Array.isArray(load('cart',[]))?load('cart',[]).filter(l=>l&&byId(l.id)&&Number.isSafeInteger(l.qty)&&l.qty>0):[];
let fav=new Set(Array.isArray(load('fav',[]))?load('fav',[]).filter(byId):[]);
let cat='all', q='', sort='default', slide=0, confirmingClear=false, toastTimer, autoTimer;

const pdpRoot=$('#product-page'), cartRoot=$('#cart-page'), favRoot=$('#favorites-page'), catsRoot=$('#categories-page');
const isHome=Boolean($('#products'));
const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const cartQuantity=()=>cart.reduce((sum,line)=>sum+line.qty,0);
const pulseEl=(el,cls)=>{if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);};

function persistLocalState(animateBadge=false){
  try{localStorage.setItem('binux-demo:cart',JSON.stringify(cart));localStorage.setItem('binux-demo:fav',JSON.stringify([...fav]));}catch{}
  const dot=$('#fav-dot');if(dot)dot.hidden=!fav.size;
  const count=cartQuantity();
  const countEl=$('#count');
  if(countEl){
    countEl.textContent=num(count);
    if(animateBadge)pulseEl(countEl,'pop');
  }
  $('#cart-button')?.setAttribute('aria-label',`سبد خرید، ${num(count)} کالا`);
}

function notify(text){
  const t=$('#toast');if(!t)return;
  t.textContent='';
  void t.offsetWidth;
  t.textContent=text;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{t.textContent=''},2500);
}

const normalize=s=>s.replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c\u200d-]+/g,'').toLowerCase();
const quantityControls=(p,qty,cls)=>`<div class="${cls}" role="group" aria-label="تعداد ${p.name}"><button type="button" data-act="dec" data-id="${p.id}" aria-label="کاهش تعداد ${p.name}">−</button><output aria-live="polite">${num(qty)}</output><button type="button" data-act="inc" data-id="${p.id}" aria-label="افزایش تعداد ${p.name}">+</button></div>`;
const cartAction=(p,cls='card-qty')=>{const line=cart.find(l=>l.id===p.id);return line?quantityControls(p,line.qty,cls):`<button type="button" class="primary card-add" data-act="add" data-id="${p.id}">${icon('plus')} افزودن به سبد خرید</button>`};
const markup=(p,badge,idx=0)=>`<article class="product" style="--i:${Math.min(idx,10)}">${badge?`<span class="badge ${badge[1]}">${badge[0]}</span>`:''}<a class="product-main" href="${productUrl(p.id)}"><span class="media">${image(p,'','loading="lazy"')}</span><h3>${p.name}</h3><span class="product-note">${p.specs[0]}</span></a><button class="favorite icon" type="button" aria-label="علاقه‌مندی: ${p.name}" aria-pressed="${fav.has(p.id)}" data-act="fav" data-id="${p.id}">${icon('heart')}</button><div class="prices"><span class="price">استعلام قیمت</span><span class="price-hint">از فروشنده</span></div><div class="card-action">${cartAction(p)}</div></article>`;

/* ——— Home Page: Categories, Featured, Catalog, Real Carousel, Inline Guide ——— */
const catImages={keratin:'keratin-gold',shampoo:'argan-shampoo',mask:'collagen-mask',oil:'argan-oil',color:'instant-dye-1'};
const catDescs={
  keratin:'کراتین نانو گلد، پروتئین‌های احیا و صافی، بوتاکس مو و جونیور سوپریم برای انواع مو.',
  shampoo:'شامپوهای بدون سولفات آرگان، روزانه ۱&۲ و کر مناسب مصرف روزانه و پس از کراتین.',
  mask:'ماسک‌های داخل حمام کلاژن و آرگان و پروتئین ابریشم برای تغذیه و محافظت از ساقه مو.',
  oil:'روغن آرگان برای نرم‌کنندگی، درخشش و محافظت در برابر حرارت پس از حمام.',
  color:'پودر دکلره و رنگ موی Strong Instant بدون آمونیاک در نمونه‌های متنوع.'
};
const categoryButtons=kind=>Object.entries(cats).filter(([id])=>kind!=='photo'||id!=='all').map(([id,label])=>kind==='photo'?`<button class="cat-item" type="button" data-cat="${id}"><span class="cat-ring"><img src="assets/products/${catImages[id]}.webp" alt=""></span><span>${label}</span></button>`:`<button type="button" ${kind==='chip'?'class="chip"':''} data-cat="${id}">${id==='all'?'همه':label}</button>`).join('');

const slides=[
  {title:'محصولات مراقبت مو',desc:'محصولات مراقبت مو سوئیت گرل را ببینید.',badge:'محصولات تخصصی سوئیت گرل',id:'keratin-gold',cat:'all',theme:'slide-amethyst'},
  {title:'مراقبت روزانه مو',desc:'شامپوها و ماسک‌های مراقبتی را ببینید.',badge:'فرمولاسیون بدون سولفات',id:'argan-shampoo',cat:'shampoo',theme:'slide-plum'},
  {title:'رنگ و دکلره',desc:'نمونه محصولات رنگ مو و دکلره.',badge:'بدون آمونیاک و ملایم',id:'instant-dye',cat:'color',theme:'slide-berry'}
];

function initCarousel(){
  const hero=$('#hero'), track=$('#hero-track'), viewport=$('#hero-viewport'), dots=$('#dots');
  if(!hero||!track)return;
  track.innerHTML=slides.map((s,i)=>{
    const p=byId(s.id);
    const Tag=i===0?'h1':'h2';
    return `<div class="hero-slide ${s.theme}${i===0?' is-active':''}" role="group" aria-roledescription="slide" aria-label="اسلاید ${num(i+1)} از ${num(slides.length)}" aria-hidden="${i!==0}"><a class="hero-art" href="${productUrl(p.id)}" aria-label="${p.name}"><img src="assets/products/${p.image}" alt="${s.title}" ${i===0?'fetchpriority="high"':'loading="lazy"'}></a><div class="hero-copy"><span class="hero-badge"><i aria-hidden="true"></i>${s.badge}</span><${Tag} class="hero-title">${s.title}</${Tag}><p>${s.desc}</p><div class="hero-actions"><button class="hero-cta" type="button" data-cat="${s.cat}">دیدن محصولات ${icon('arrow')}</button><a class="hero-ghost" href="guide.html">${icon('headset')} راهنمای انتخاب</a></div></div></div>`;
  }).join('');
  dots.innerHTML=slides.map((_,i)=>`<button type="button" data-act="slide" data-index="${i}" aria-label="اسلاید ${num(i+1)}" aria-pressed="${i===0}"></button>`).join('');

  let dragging=false, startX=0, deltaX=0;
  const endDrag=()=>{
    if(!dragging)return;
    dragging=false;
    viewport.classList.remove('is-dragging');
    hero.classList.remove('is-paused');
    if(Math.abs(deltaX)>42)showSlide(deltaX>0?slide+1:slide-1);
    else track.style.transform=`translateX(${slide*100}%)`;
    deltaX=0;
    startAuto();
  };
  viewport.addEventListener('pointerdown',e=>{
    if(e.target.closest('button,a'))return;
    dragging=true;startX=e.clientX;deltaX=0;
    viewport.classList.add('is-dragging');
    hero.classList.add('is-paused');
    stopAuto();
    viewport.setPointerCapture?.(e.pointerId);
  });
  viewport.addEventListener('pointermove',e=>{
    if(!dragging)return;
    deltaX=e.clientX-startX;
    const pct=(deltaX/viewport.clientWidth)*100;
    track.style.transform=`translateX(calc(${slide*100}% + ${pct}%))`;
  });
  viewport.addEventListener('pointerup',endDrag);
  viewport.addEventListener('pointercancel',endDrag);
  hero.addEventListener('mouseenter',()=>{hero.classList.add('is-paused');stopAuto()});
  hero.addEventListener('mouseleave',()=>{hero.classList.remove('is-paused');startAuto()});
  hero.addEventListener('focusin',()=>{hero.classList.add('is-paused');stopAuto()});
  hero.addEventListener('focusout',()=>{hero.classList.remove('is-paused');startAuto()});
  showSlide(0);
}

function stopAuto(){clearInterval(autoTimer);autoTimer=0;}
function startAuto(){
  stopAuto();
  const bar=$('#hero-progress-bar');
  if(reducedMotion()||!$('#hero-track')){if(bar)bar.classList.remove('running');return;}
  if(bar){bar.classList.remove('running');void bar.offsetWidth;bar.classList.add('running');}
  autoTimer=setInterval(()=>showSlide(slide+1),5500);
}

function showSlide(i){
  const track=$('#hero-track');
  if(!track)return;
  slide=((i%slides.length)+slides.length)%slides.length;
  track.style.transform=`translateX(${slide*100}%)`;
  $$('.hero-slide',track).forEach((el,k)=>{
    el.classList.toggle('is-active',k===slide);
    el.setAttribute('aria-hidden',String(k!==slide));
  });
  $$('#dots button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===slide)));
  startAuto();
}

function offers(){
  const el=$('#offer-grid');
  if(!el)return;
  el.innerHTML=['keratin','shampoo','mask','oil'].map(c=>products.find(p=>p.cat===c)).map((p,i)=>markup(p,[cats[p.cat],'b'+i],i)).join('');
}

function render(){
  const grid=$('#products');
  if(!grid)return;
  let result=products.filter(p=>(cat==='all'||p.cat===cat)&&(!q||normalize(p.name+' '+cats[p.cat]+' '+p.desc+' '+p.specs.join(' ')).includes(normalize(q))));
  if(sort==='name')result.sort((a,b)=>a.name.localeCompare(b.name,'fa'));
  $('#results').textContent=`${num(result.length)} محصول`;
  $('#catalog-title').textContent=q?'نتیجه جستجو':cat!=='all'?cats[cat]:sort==='name'?'مرتب‌شده بر اساس نام':'همه محصولات';
  grid.innerHTML=result.length?result.map((p,i)=>markup(p,null,i)).join(''):`<div class="empty"><b>محصولی پیدا نشد</b><p>عبارت دیگری جستجو کنید یا فیلترها را بردارید.</p><button class="primary" type="button" data-cat="all">نمایش همه محصولات</button></div>`;
  $$('.cat-item,.chip').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===cat)));
}

function choose(id){
  cat=id;q='';
  const qEl=$('#query');if(qEl)qEl.value='';
  render();
  $('#catalog')?.scrollIntoView({block:'start'});
}

/* ——— Dedicated Product Detail Page (product.html) ——— */
let currentProductId='';
function renderProductPage(){
  if(!pdpRoot)return;
  const id=new URLSearchParams(location.search).get('id')||'';
  const p=byId(id);
  const relSection=$('#related-section');
  if(!p){
    document.title='محصول پیدا نشد | موروخ';
    pdpRoot.innerHTML=`<div class="empty"><b>محصول موردنظر پیدا نشد</b><p>ممکن است نشانی محصول تغییر کرده باشد. به صفحه اصلی فروشگاه برگردید.</p><a class="primary" href="./">بازگشت به فروشگاه</a></div>`;
    if(relSection)relSection.hidden=true;
    return;
  }
  currentProductId=p.id;
  document.title=`${p.name} | موروخ`;
  const imgs=p.images&&p.images.length?p.images:[p.image];
  const isFav=fav.has(p.id);
  const inCart=cart.some(l=>l.id===p.id);
  pdpRoot.innerHTML=`
    <div class="pdp-bar">
      <nav class="breadcrumbs" aria-label="مسیر صفحه">
        <a href="./">خانه</a><span aria-hidden="true">/</span>
        <a href="./?cat=${p.cat}#catalog">${cats[p.cat]}</a><span aria-hidden="true">/</span>
        <span aria-current="page">${p.name}</span>
      </nav>
      <a class="back-link" href="./#catalog">${icon('arrow-right')} بازگشت به محصولات</a>
    </div>
    <div class="pdp-grid">
      <div class="pdp-gallery">
        <div class="pdp-stage">
          <img id="pdp-main-img" src="assets/products/${imgs[0]}" alt="${p.name}" fetchpriority="high">
          <span class="badge b0">${cats[p.cat]}</span>
          <button class="favorite icon" type="button" aria-label="علاقه‌مندی: ${p.name}" aria-pressed="${isFav}" data-act="fav" data-id="${p.id}">${icon('heart')}</button>
        </div>
        ${imgs.length>1?`<div class="pdp-thumbs" role="group" aria-label="تصاویر محصول">${imgs.map((src,i)=>`<button class="pdp-thumb" type="button" data-act="thumb" data-src="${src}" aria-label="نمای ${num(i+1)}" aria-pressed="${i===0}"><img src="assets/products/${src}" alt="${p.name} — نمای ${num(i+1)}" loading="lazy"></button>`).join('')}</div>`:''}
      </div>
      <div class="pdp-info">
        <a class="pdp-cat" href="./?cat=${p.cat}#catalog">${cats[p.cat]}</a>
        <h1>${p.name}</h1>
        <p class="pdp-desc">${p.desc}</p>
        <div>
          <h2 class="pdp-specs-title">ویژگی‌ها و مشخصات</h2>
          <ul class="spec-list">${p.specs.map(s=>`<li>${s}</li>`).join('')}</ul>
        </div>
        <div class="pdp-buy">
          <div class="pdp-price-row">
            <span class="price">استعلام قیمت</span>
            <span class="price-hint">از فروشنده</span>
          </div>
          <div class="pdp-actions">
            <div class="detail-cart-action" id="pdp-cart-action">${cartAction(p,'detail-qty')}</div>
            ${inCart?`<a class="control" href="cart.html">${icon('bag')} مشاهده سبد</a>`:''}
            <button class="pdp-fav-btn" type="button" data-act="fav" data-id="${p.id}" aria-pressed="${isFav}">${icon('heart')}<span>${isFav?'در علاقه‌مندی‌ها':'افزودن به علاقه‌مندی'}</span></button>
          </div>
        </div>
        <div class="pdp-perks">
          <div class="pdp-perk">${icon('verified')}<span>برند سوئیت گرل</span></div>
          <a class="pdp-perk" href="guide.html">${icon('headset')}<span>راهنمای انتخاب</span></a>
          <div class="pdp-perk">${icon('tag')}<span>استعلام قیمت</span></div>
        </div>
      </div>
    </div>`;

  const sameCat=products.filter(x=>x.cat===p.cat&&x.id!==p.id);
  const others=products.filter(x=>x.cat!==p.cat);
  const rel=[...sameCat,...others].slice(0,4);
  if(relSection&&rel.length){
    relSection.hidden=false;
    $('#related-grid').innerHTML=rel.map((x,i)=>markup(x,null,i)).join('');
  }
}

function syncProductPageCart(){
  if(!pdpRoot||!currentProductId)return;
  const p=byId(currentProductId);if(!p)return;
  const actionsWrap=$('.pdp-actions');
  if(actionsWrap){
    const isFav=fav.has(p.id), inCart=cart.some(l=>l.id===p.id);
    actionsWrap.innerHTML=`<div class="detail-cart-action" id="pdp-cart-action">${cartAction(p,'detail-qty')}</div>${inCart?`<a class="control" href="cart.html">${icon('bag')} مشاهده سبد</a>`:''}<button class="pdp-fav-btn" type="button" data-act="fav" data-id="${p.id}" aria-pressed="${isFav}">${icon('heart')}<span>${isFav?'در علاقه‌مندی‌ها':'افزودن به علاقه‌مندی'}</span></button>`;
  }
  const relGrid=$('#related-grid');
  if(relGrid){
    const sameCat=products.filter(x=>x.cat===p.cat&&x.id!==p.id);
    const others=products.filter(x=>x.cat!==p.cat);
    relGrid.innerHTML=[...sameCat,...others].slice(0,4).map((x,i)=>markup(x,null,i)).join('');
  }
}

/* ——— Dedicated Cart Page (cart.html) ——— */
function renderCartPage(){
  if(!cartRoot)return;
  const count=cartQuantity();
  if(!cart.length){
    confirmingClear=false;
    cartRoot.innerHTML=`<div class="empty cart-empty"><b>سبد خرید خالی است</b><p>کالاهای موردنظرتان را از محصولات به سبد اضافه کنید.</p><a class="primary" href="./#catalog">رفتن به محصولات</a></div>`;
    return;
  }
  cartRoot.innerHTML=`<div class="cart-layout"><section class="cart-items" aria-label="کالاهای سبد خرید"><div class="cart-heading"><b>${num(cart.length)} محصول</b><span>${num(count)} کالا در سبد</span></div>${cart.map(line=>{const p=byId(line.id);return `<article class="cart-item"><a class="cart-product" href="${productUrl(p.id)}">${image(p,'','loading="lazy"')}<span>${p.name}</span></a><div class="cart-item-actions"><div class="cart-line-controls">${quantityControls(p,line.qty,'cart-qty')}<button type="button" class="remove-item" data-act="remove" data-id="${p.id}">حذف</button></div></div></article>`}).join('')}</section><aside class="cart-summary"><h3>خلاصه سبد خرید</h3><div class="summary-row"><span>تعداد محصولات</span><b>${num(cart.length)} محصول</b></div><div class="summary-row"><span>تعداد کالاها</span><b>${num(count)} عدد</b></div><div class="summary-row"><span>مبلغ نهایی</span><b>پس از مشخص‌شدن قیمت‌ها</b></div><div class="summary-row"><span>محل ذخیره‌سازی</span><b>${syncLabel()}</b></div><a class="primary continue-shopping" href="./#catalog">ادامه خرید</a>${confirmingClear?`<div class="clear-confirm" role="alert"><p>همه کالاهای سبد خرید حذف شوند؟</p><div class="clear-confirm-actions"><button type="button" class="btn-danger" data-act="clear">خالی کردن سبد</button><button type="button" class="control" data-act="cancel-clear">انصراف</button></div></div>`:`<button type="button" class="clear-cart" data-act="confirm-clear">خالی کردن سبد</button>`}</aside></div>`;
}

/* ——— Dedicated Categories Page (categories.html) ——— */
function renderCategoriesPage(){
  if(!catsRoot)return;
  const entries=Object.entries(cats).filter(([id])=>id!=='all');
  const countEl=$('#cats-count');
  if(countEl)countEl.textContent=`${num(entries.length)} دسته‌بندی · ${num(products.length)} محصول`;
  catsRoot.innerHTML=entries.map(([id,label],idx)=>{
    const list=products.filter(p=>p.cat===id);
    return `<article class="cat-card" style="--i:${idx}"><a class="cat-card-media" href="./?cat=${id}#catalog"><img src="assets/products/${catImages[id]}.webp" alt="${label}" loading="lazy"><span class="cat-card-count">${num(list.length)} محصول</span></a><div class="cat-card-body"><h2><a href="./?cat=${id}#catalog">${label}</a></h2><p>${catDescs[id]}</p><div class="cat-card-tags">${list.slice(0,3).map(p=>`<a href="${productUrl(p.id)}">${p.name}</a>`).join('')}</div><a class="cat-card-cta" href="./?cat=${id}#catalog">مشاهده محصولات ${icon('arrow')}</a></div></article>`;
  }).join('');
}

/* ——— Dedicated Favorites Page (favorites.html) ——— */
function renderFavoritesPage(){
  if(!favRoot)return;
  const ps=products.filter(p=>fav.has(p.id));
  const countEl=$('#fav-count');
  if(countEl)countEl.textContent=ps.length?`${num(ps.length)} محصول`:'';
  favRoot.innerHTML=ps.length?ps.map((p,i)=>markup(p,null,i)).join(''):`<div class="empty"><b>لیست علاقه‌مندی‌ها خالی است</b><p>محصولاتی را که می‌پسندید با آیکون قلب ذخیره کنید تا همیشه در دسترس باشند.</p><a class="primary" href="./#catalog">مشاهده محصولات</a></div>`;
}

/* ——— State Sync ——— */
function syncCart(animateBadge=false){
  persistLocalState(animateBadge);
  if(isHome){offers();render();}
  if(pdpRoot)syncProductPageCart();
  if(cartRoot)renderCartPage();
  if(favRoot)renderFavoritesPage();
}

function addToCart(id){
  const p=byId(id);if(!p)return;
  const line=cart.find(l=>l.id===id);
  if(line){if(line.qty<Number.MAX_SAFE_INTEGER)line.qty++;}
  else cart.push({id,qty:1});
  syncCart(true);
  mirrorLine(id);
  notify(`${p.name} به سبد خرید اضافه شد`);
}

function changeQuantity(id,delta){
  const line=cart.find(l=>l.id===id);if(!line)return;
  const next=line.qty+delta;
  if(next<=0)cart=cart.filter(l=>l.id!==id);
  else if(Number.isSafeInteger(next))line.qty=next;
  syncCart(true);
  mirrorLine(id);
}

function removeFromCart(id){
  cart=cart.filter(l=>l.id!==id);
  syncCart(true);
  mirrorLine(id);
}

/* ——— Scroll Reveal Observer ——— */
function initReveal(){
  const els=$$('[data-reveal]');
  if(!els.length)return;
  if(reducedMotion()||!('IntersectionObserver' in window)){
    els.forEach(el=>el.classList.add('is-visible'));
    return;
  }
  const io=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target);}
    });
  },{threshold:0.08,rootMargin:'0px 0px -24px 0px'});
  els.forEach(el=>io.observe(el));
}

/* ——— Events ——— */
const queryEl=$('#query'), searchForm=$('#search-form'), sortEl=$('#sort');
if(queryEl&&isHome){
  queryEl.addEventListener('input',e=>{q=e.target.value.trim();cat='all';if(sortEl)sortEl.value='default';render()});
}
if(searchForm){
  searchForm.addEventListener('submit',e=>{
    e.preventDefault();
    const val=queryEl?queryEl.value.trim():'';
    if(isHome)$('#catalog')?.scrollIntoView({behavior:'smooth'});
    else location.href=val?`./?q=${encodeURIComponent(val)}#catalog`:'./#catalog';
  });
}
if(sortEl)sortEl.addEventListener('change',e=>{sort=e.target.value;render()});

document.addEventListener('click',e=>{
  const trigger=e.target.closest('button,a[data-act]');
  if(!trigger)return;
  const {cat:c,act,id}=trigger.dataset;
  if(c){
    if(isHome)choose(c);
    else location.href=`./?cat=${encodeURIComponent(c)}#catalog`;
    return;
  }
  switch(act){
    case 'slide':showSlide(Number(trigger.dataset.index));break;
    case 'slide-prev':showSlide(slide-1);break;
    case 'slide-next':showSlide(slide+1);break;
    case 'thumb':{
      const stage=$('#pdp-main-img');
      if(stage&&trigger.dataset.src){
        stage.src=`assets/products/${trigger.dataset.src}`;
        pulseEl(stage,'swap');
        $$('.pdp-thumb').forEach(t=>t.setAttribute('aria-pressed',String(t===trigger)));
      }
      break;
    }
    case 'filters':$('#catalog')?.scrollIntoView({behavior:'smooth',block:'start'});$('#filters [aria-pressed=true]')?.focus({preventScroll:true});break;
    case 'add':addToCart(id);break;
    case 'inc':changeQuantity(id,1);break;
    case 'dec':changeQuantity(id,-1);break;
    case 'remove':removeFromCart(id);break;
    case 'fav':{
      const on=!fav.has(id);
      on?fav.add(id):fav.delete(id);
      persistLocalState();
      $$(`.favorite[data-id="${id}"]`).forEach(el=>{
        el.setAttribute('aria-pressed',String(on));
        pulseEl(el,'pop');
      });
      $$(`.pdp-fav-btn[data-id="${id}"]`).forEach(el=>{
        el.setAttribute('aria-pressed',String(on));
        const sp=el.querySelector('span');
        if(sp)sp.textContent=on?'در علاقه‌مندی‌ها':'افزودن به علاقه‌مندی';
      });
      if(favRoot)renderFavoritesPage();
      notify(on?'به علاقه‌مندی‌ها اضافه شد':'از علاقه‌مندی‌ها حذف شد');
      break;
    }
    case 'confirm-clear':confirmingClear=true;renderCartPage();break;
    case 'cancel-clear':confirmingClear=false;renderCartPage();break;
    case 'clear':cart=[];confirmingClear=false;syncCart(true);mirror(()=>api.clear());notify('سبد خرید خالی شد');break;
  }
});

/* ——— Bootstrap ——— */
persistLocalState();
if(isHome){
  $('#categories').innerHTML=categoryButtons('photo');
  $('#filters').innerHTML=categoryButtons('chip');
  initCarousel();
  const params=new URLSearchParams(location.search);
  const initCat=params.get('cat');
  const initQ=params.get('q');
  if(initCat&&cats[initCat])cat=initCat;
  if(initQ){q=initQ.trim();if(queryEl)queryEl.value=q;}
  offers();
  render();
}else if(pdpRoot){
  renderProductPage();
}else if(cartRoot){
  renderCartPage();
}else if(favRoot){
  renderFavoritesPage();
}else if(catsRoot){
  renderCategoriesPage();
}
initReveal();
bootCart();

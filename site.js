'use strict';
const $ = (selector, root=document) => root.querySelector(selector);
const all = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const icon = (name='arr',className='ico') => '<svg class="'+className+'" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const twoDigits = n => String(n).padStart(2,'0');
const escapeText = text => String(text).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const categories=[smartSeries,...families];
const models = categories.flatMap(family=>family.models.map(([id,model,title,description])=>({id,model,title,description,family})));
const belongs=(m,f)=>m.family===f || (f.id==='people'&&m.id==='sc200z') || (f.id==='material'&&m.id==='sc100z');
const mobile = matchMedia('(max-width: 1000px)');

function buildNavigation(){
  const link = (url,label) => '<a href="#'+url+'">'+label+icon()+'</a>';
  $('#product-nav').innerHTML = categories.map(f=>link('catalog/'+f.id,f.title)).join('')+link('catalog','全部产品');
  $('#solution-nav').innerHTML = scenarios.map(s=>link('solution/'+s.id,s.label)).join('')+link('solutions','全部解决方案');
  const menu = $('.menu-button');
  const buttons = all('.nav-unit button');
  function collapse(except){
    buttons.forEach(b=>{
      if (b===except) return;
      b.setAttribute('aria-expanded','false');
      b.nextElementSibling.hidden = true;
    });
  }
  function setMenu(active){
    $('body').classList.toggle('menu-open',active);
    menu.setAttribute('aria-expanded',String(active));
    menu.setAttribute('aria-label',active?'关闭导航':'展开导航');
    $('use',menu).setAttribute('href',active?'#i-close':'#i-bar');
    if(!active)collapse();
  }
  menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
  buttons.forEach(b=>{
    b.addEventListener('click',()=>{
      collapse(b);
      const dropdown=b.nextElementSibling;
      dropdown.hidden = !dropdown.hidden;
      b.setAttribute('aria-expanded',String(!dropdown.hidden));
    });
  });
  document.addEventListener('click',e=>{
    if(!e.composedPath().includes($('#topbar'))||e.target.closest('.topbar a'))setMenu(false);
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('.nav-unit')&&!mobile.matches)collapse();
    if(!e.target.closest('.topbar')&&mobile.matches&&$('body').classList.contains('menu-open'))setMenu(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||$('#panel').open)return;
    const active=buttons.find(b=>b.getAttribute('aria-expanded')==='true');
    if(active){collapse();active.focus()}
    else if(mobile.matches&&$('body').classList.contains('menu-open')){setMenu(false);menu.focus()}
  });
  mobile.addEventListener('change',()=>setMenu(false));
  const sections = all('main > section');
  const navItems = all('.nav>a,.nav-unit button');
  let last;
  const watch = ()=>{
    const y = $('#topbar').offsetHeight + Math.min(170,innerHeight*.24);
    const id = scrollY+innerHeight >= document.documentElement.scrollHeight - 2 ? 'contact' :
      sections.filter(s=>s.getBoundingClientRect().top<=y).at(-1)?.id||'home';
    if(id===last)return;
    last=id;
    navItems.forEach(a=>{
      const current=(a.dataset.section||a.hash?.slice(1))===id;
      a.classList.toggle('current',current);
      if(current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
  };
  addEventListener('scroll',watch,{passive:true});
  addEventListener('resize',watch);
  watch();
}

function buildHero(){
  let slide=0;
  const hero=$('.hero'),story=$('#hero-story'),initial=story.innerHTML;
  const images=[$('.hero-photo')];
  const ticks=scenarios.map((s,i)=>{
    if(i){
      const image = new Image();
      image.className='hero-photo';
      image.alt='';
      image.loading='lazy';
      image.fetchPriority='low';
      image.src=sceneAsset(s.id);
      $('.hero-media').append(image);
      images.push(image);
    }
    const button=document.createElement('button');
    button.setAttribute('aria-label','查看'+s.label+'主图');
    button.setAttribute('aria-current',String(!i));
    button.addEventListener('click',()=>show(i));
    $('#ticks').append(button);
    return button;
  });
  function show(index){
    const n=scenarios.length;
    const i=(index+n)%n;
    if(slide===i)return;
    const s=scenarios[i];
    images.forEach((img,k)=>img.classList.toggle('show',k===i));
    ticks.forEach((btn,k)=>btn.setAttribute('aria-current',String(k===i)));
    $('#current-num').textContent=twoDigits(i+1);
    slide=i;
    story.classList.remove('appear');
    story.innerHTML = i===0?initial:
      '<div class="kicker">'+s.label+'</div><h1>'+s.title+'</h1><p>'+s.summary+'</p>'+
      '<div class="hero-actions"><a class="btn light" href="#solution/'+s.id+'">查看方案'+icon()+'</a>'+
      '<a class="btn glass" href="#contact">联系我们'+icon('out')+'</a></div>';
    void story.offsetWidth;
    story.classList.add('appear');
  }
  $('#prev').onclick=()=>show(slide-1);
  $('#next').onclick=()=>show(slide+1);
  hero.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft')show(slide-1);
    if(e.key==='ArrowRight')show(slide+1);
  });
  let touch;
  hero.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  hero.addEventListener('touchend',e=>{
    if(!touch)return;
    const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8)show(slide+(dx>0?-1:1));
    touch=null;
  },{passive:true});
}

function buildSections(){
  $('#featured').innerHTML=featuredIds.map(id=>{
    const m=models.find(p=>p.id===id), info=productDetails[id];
    const picture=info.photos.find(([key])=>key===({sc200z:'sc200',ssdb:'motors'})[id])||info.photos[0];
    return '<a class="featured-model" href="#model/'+id+'">'+
      '<div class="model-photo"><img loading="lazy" src="'+productAsset(picture[0])+'" alt="'+m.model+' '+picture[1]+'">'+
      (id==='ssdb'?'<span>曳引机实拍</span>':'')+'</div>'+
      '<div class="card-label">'+m.title+'</div><div class="model-name"><h3>'+m.model+'</h3>'+icon('out')+'</div>'+
      '<div class="measure"><span>额定起重量</span><strong>'+info.capacity+'</strong></div>'+
      '<div class="measure"><span>最大提升高度</span><strong>'+info.height+'</strong></div>'+
      '</a>';
  }).join('');
  $('#families').innerHTML=families.map(f=>
    '<a class="family" href="#catalog/'+f.id+'">'+icon(f.id,'pict')+icon('out')+
    '<h3>'+f.title+'</h3><span>'+f.range+'</span></a>').join('');
  $('#applications').innerHTML = scenarios.map((s,i)=>
    '<details><summary><small>'+twoDigits(i+1)+'</small>'+s.label+icon('plus')+'</summary>'+
    '<div class="app-body"><p>'+s.summary+'</p><a class="text-link" href="#solution/'+s.id+'">查看方案'+icon()+'</a></div></details>').join('');
  const items=all('#applications details');
  function setApplication(index){
    const s=scenarios[index];
    items.forEach((d,i)=>{d.open=i===index});
    $('#application-photo').innerHTML='<img loading="lazy" class="appear" src="'+sceneAsset(s.id)+'" alt="'+s.alt+'，应用场景示意" style="object-position:'+s.position+' center">';
  }
  items.forEach((d,i)=>$('summary',d).addEventListener('click',e=>{
    e.preventDefault();
    if(d.open){d.open=false;return}
    setApplication(i);
  }));
  setApplication(1);
  $('#service-list').innerHTML=services.map(s=>
    '<a href="#service/'+s.id+'" class="service-link"><h3>'+s.title+'</h3>'+icon('out')+'<p>'+s.intro+'</p></a>').join('');
  $('#news-list').innerHTML=topics.map(n=>
    '<a href="#news/'+n.id+'" class="news-link"><time datetime="'+n.date+'">'+n.date.replaceAll('-','.')+'</time><h3>'+n.title+'</h3>'+icon('out')+'</a>').join('');
  $('#copy-address').onclick=async function(){
    const address='浙江省兰溪经济开发区环城北路1589号';
    let copied=false;
    try{await navigator.clipboard.writeText(address);copied=true}
    catch{
      const aux=document.createElement('textarea');aux.value=address;
      aux.style.cssText='position:fixed;opacity:0;inset:0;pointer-events:none';
      document.body.append(aux);aux.select();
      try{copied=document.execCommand('copy')}catch{}
      aux.remove();
    }
    if(!copied){window.prompt('请复制公司地址',address);return}
    this.textContent='地址已复制';
    setTimeout(()=>{this.innerHTML='复制地址'+icon('copy')},2300);
  };
}

const panel=$('#panel'), panelBody=$('#panel-body');
const heading=(name,label)=>'<div class="kicker">'+label+'</div><h2 id="panel-title" tabindex="-1">'+name+'</h2>';
const button=(link,label)=>'<a href="#'+link+'" class="btn">'+label+icon()+'</a>';
const row=(link,title,extra='',image='')=>'<a class="result" href="#'+link+'">'+
  (image?'<img class="thumb" alt="" src="'+image+'">':'')+
  '<span><strong>'+title+'</strong>'+(extra?'<small>'+extra+'</small>':'')+'</span>'+icon()+'</a>';
const modelLabel=m=>m.model+' '+m.title;
const consult=subject=>'<div class="consult"><h3>联系六和机械</h3><p>请提供项目地点、使用需求及设备信息。</p>'+
  '<a href="tel:+8657988655518">0579-88655518</a>'+
  '<a href="mailto:fengzejun@liuhesjj.com?subject='+encodeURIComponent('项目咨询｜'+subject)+'">邮件咨询'+icon('out')+'</a></div>';
function catalogView(id){
  const family=categories.find(f=>f.id===id);
  const select=(path,name,active)=>'<a href="#catalog'+path+'"'+(active?' class="active" aria-current="true"':'')+'>'+name+'</a>';
  const filtered=models.filter(m=>!family||belongs(m,family));
  return heading('产品中心','Products')+'<div class="filters" aria-label="按产品类别筛选">'+select('','全部',!family)+
    categories.map(f=>select('/'+f.id,f.title,f===family)).join('')+'</div>'+
    '<p class="small">'+(family?family.title:'全系列')+' · '+filtered.length+' 项产品</p>'+
    filtered.map(m=>row('model/'+m.id,m.model,m.title,m.id==='sc120z'?'':productPhotos[m.id])).join('');
}
function specView(detail){
  const specRows = detail.specs ?
    [['额定起重量',detail.capacity],['最大提升高度',detail.height],['提升速度',detail.speed],...detail.specs] : [];
  const table=specRows.length ?
    '<table class="specs"><caption>主要技术参数</caption><tbody>'+
    specRows.map(([name,value])=>'<tr><th scope="row">'+name+'</th><td>'+value.replace(/ (kg|m|mm|A|kW|m\/min|dB\(A\))$/,'&nbsp;$1')+'</td></tr>').join('')+'</tbody></table>':'';
  return table+(detail.option?'<p class="small">'+detail.option+'</p>':'')+
    '<div class="features">'+detail.points.map(([name,text])=>'<h4>'+name+'</h4><p>'+text+'</p>').join('')+
    '</div><p class="small source-label">'+detail.origin+'</p>';
}
function photoGallery(photos){
  const [key,caption]=photos[0];
  return '<figure class="gallery"><button type="button" class="main-photo" aria-label="查看完整大图">'+
    '<img src="'+productAsset(key)+'" alt="'+caption+'"><span>'+icon('search')+'查看大图</span></button>'+
    '<figcaption aria-live="polite">'+caption+'</figcaption>'+
    '<div class="miniatures" aria-label="选择图片"'+(photos.length===1?' hidden':'')+'>'+
    photos.map(([key,caption],i)=>'<button class="preview-pick" type="button" data-photo="'+key+'" aria-pressed="'+(i===0)+'" aria-label="'+caption+'"><img loading="lazy" src="'+productAsset(key)+'" alt=""></button>').join('')+'</div></figure>';
}
function bindGallery(){
  const gallery=$('.gallery',panelBody);
  if(!gallery)return;
  const options=all('.preview-pick',gallery);
  const viewer=$('#viewer');
  const zoomImage=$('#large-photo');
  const photoBox=$('.viewer-photo',viewer);
  const scrollBox=$('.viewer-scroll',viewer);
  const size=$('#viewer-size');
  function applyClarity(enabled){
    zoomImage.classList.toggle('clearer',enabled);
    $('#photo-enhanced').setAttribute('aria-pressed',String(enabled));
    $('#photo-source').setAttribute('aria-pressed',String(!enabled));
  }
  $('#photo-enhanced').onclick=()=>applyClarity(true);
  $('#photo-source').onclick=()=>applyClarity(false);
  zoomImage.onload=()=>{
    size.textContent=zoomImage.naturalWidth+' × '+zoomImage.naturalHeight;
  };
  zoomImage.onerror=()=>{size.textContent='图片未载入'};
  let index=0;
  function choose(i){
    index=(i+options.length)%options.length;
    const option=options[index],title=option.getAttribute('aria-label'),src=productAsset(option.dataset.photo);
    options.forEach((b,k)=>b.setAttribute('aria-pressed',String(index===k)));
    const mainImage=$('.main-photo img',gallery);
    if(mainImage.getAttribute('src')!==src)mainImage.src=src;
    mainImage.alt=title;
    $('figcaption',gallery).textContent=title;
    if(viewer.open){
      const full=originalAsset(option.dataset.photo);
      if(zoomImage.getAttribute('src')!==full){
        size.textContent='载入中';
        zoomImage.src=full;
      }
      zoomImage.alt=title;
      $('#viewer-caption').textContent=title;
      $('#viewer-count').textContent=twoDigits(index+1)+' / '+twoDigits(options.length);
      photoBox.classList.remove('zoom');
      photoBox.setAttribute('aria-pressed','false');
      scrollBox.scrollTo(0,0);
    }
  }
  options.forEach((btn,i)=>btn.onclick=()=>choose(i));
  $('.main-photo',gallery).onclick=()=>{
    applyClarity(true);
    viewer.showModal();
    all('.viewer-step',viewer).forEach(b=>b.hidden=options.length===1);
    choose(index);
  };
  $('#photo-prev').onclick=()=>choose(index-1);
  $('#photo-next').onclick=()=>choose(index+1);
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight'){e.preventDefault();choose(index+1)}
    if(e.key==='ArrowLeft'){e.preventDefault();choose(index-1)}
  };
  $('.viewer-close').onclick=()=>viewer.close();
  // 鼠标可拖动放大后的图片，触屏沿用浏览器的双向滚动。
  let pan;
  photoBox.onpointerdown=e=>{
    pan=null;
    if(e.pointerType==='mouse'&&e.button===0&&photoBox.classList.contains('zoom')){
      pan={x:e.clientX,y:e.clientY,left:scrollBox.scrollLeft,top:scrollBox.scrollTop};
      photoBox.setPointerCapture(e.pointerId);
    }
  };
  photoBox.onpointermove=e=>{
    if(!pan||!photoBox.hasPointerCapture(e.pointerId))return;
    const dx=e.clientX-pan.x,dy=e.clientY-pan.y;
    if(Math.hypot(dx,dy)>4)pan.moved=true;
    if(pan.moved)scrollBox.scrollTo(pan.left-dx,pan.top-dy);
  };
  photoBox.onpointercancel=()=>{pan=null};
  photoBox.onclick=event=>{
    if(pan?.moved&&event.detail){pan=null;return}
    if(!zoomImage.naturalWidth)return;
    const rect=photoBox.getBoundingClientRect();
    const w=zoomImage.naturalWidth,h=zoomImage.naturalHeight;
    const fit=Math.min(rect.width/w,rect.height/h);
    const x=event.detail ? .5+(event.clientX-rect.left-rect.width/2)/(w*fit) : .5;
    const y=event.detail ? .5+(event.clientY-rect.top-rect.height/2)/(h*fit) : .5;
    const scale=Math.max(1,fit*2);
    photoBox.style.setProperty('--zoom-w',Math.round(w*scale)+'px');
    photoBox.style.setProperty('--zoom-h',Math.round(h*scale)+'px');
    const zoom=photoBox.classList.toggle('zoom');
    photoBox.setAttribute('aria-pressed',String(zoom));
    if(zoom)scrollBox.scrollTo(x*scrollBox.scrollWidth-scrollBox.clientWidth/2,y*scrollBox.scrollHeight-scrollBox.clientHeight/2);
    else scrollBox.scrollTo(0,0);
  };
  viewer.onclose=()=>{
    if(gallery.isConnected&&options.length>1)options[index].scrollIntoView({block:'nearest',inline:'nearest'});
  };
}

function modelView(m){
  const detail=productDetails[m.id];
  const related=models.filter(x=>x.family===m.family&&x!==m);
  return heading(m.model,m.family.title)+(detail?photoGallery(detail.photos):'')+
    '<h3 class="subtitle">'+m.title+'</h3><p>'+m.description+'</p>'+(detail?specView(detail):'')+
    '<p class="small">具体配置、供货情况与适用范围请以对应型号的技术文件及厂家确认为准。</p>'+
    consult(modelLabel(m))+'<h3 class="subtitle">同类产品</h3>'+related.map(x=>row('model/'+x.id,x.model,x.title)).join('')+button('catalog/'+m.family.id,'查看此分类');
}
function solutionView(s){
  return heading(s.label,'解决方案')+'<img class="picture scene" style="object-position:'+s.position+' center" src="'+sceneAsset(s.id)+'" alt="'+s.alt+'，场景示意">'+
    '<p>'+s.summary+'</p><p>'+s.details+'</p><h3 class="subtitle">相关产品</h3>'+
    s.related.map(id=>{const f=families.find(x=>x.id===id);return row('catalog/'+f.id,f.title,f.range)}).join('')+consult(s.label);
}
function serviceView(s){
  return heading(s.title,'服务支持')+'<p>'+s.body+'</p><h3 class="subtitle">咨询时可以准备</h3><ul class="item-list">'+
  s.items.map(i=>'<li>'+i+'</li>').join('')+'</ul>'+consult(s.title)+button('contact','全部联系方式');
}
function articleView(a){
  const factory = a.id==='manufacturing'?photoGallery(factoryPhotos):'';
  return heading(a.title,a.date?a.tag+' · '+a.date:'关于六和')+factory+'<p>'+a.body+'</p><p>'+a.more+'</p>'+button(a.to,a.action);
}

const searchIndex = [
  ...models.map(m=>{
    const d=productDetails[m.id];
    return ['model/'+m.id,m.model,m.title,[m.family.title,m.description,d?.height,d?.capacity,d?.speed,...(d?.specs||[]).flat(),...(d?.points||[]).flat()].join(' ')];
  }),
  ...categories.map(f=>['catalog/'+f.id,f.title,f.range,'产品中心']),
  ...scenarios.map(s=>['solution/'+s.id,s.label,'行业解决方案',s.summary]),
  ...services.map(s=>['service/'+s.id,s.title,'服务支持',s.intro+s.body]),
  ...companyInfo.map(a=>[a.id,a.title,'关于六和',a.body+a.more]),
  ...topics.map(n=>['news/'+n.id,n.title,n.tag+' · '+n.date,n.body]),
  ['contact','联系我们','0579-88655518','浙江兰溪 联系方式 地址 电话 手机 邮箱 冯经理 业务咨询']
];
let lastQuery='';
function bindSearch(){
  const input=$('#site-query'),list=$('#matches');
  const normalize=s=>s.toLowerCase().replace(/[\s型.·/\-]/g,'');
  function update(){
    lastQuery=input.value;
    const q=normalize(lastQuery);
    if(!q){
      list.innerHTML='<p>热门搜索</p><div class="suggestions">'+
        ['SC200/200Z','SC100/100Z','SC120/120Z','SSDB','配件','维保'].map(word=>'<a href="#search">'+word+'</a>').join('')+'</div>';
      all('.suggestions a').forEach(a=>a.onclick=e=>{e.preventDefault();input.value=a.textContent;update();input.focus()});
    }else{
      const matched=searchIndex.filter(([,title,type,text])=> normalize([title,type,text].join(' ')).includes(q));
      list.innerHTML=matched.length?'<p class="small">'+matched.length+' 条结果</p>'+matched.map(([path,title,type])=>row(path,title,type)).join(''):
        '<p>未找到与“'+escapeText(lastQuery)+'”相关的内容。请尝试产品类别或型号。</p>'+button('catalog','浏览全部产品');
    }
  }
  input.value=lastQuery;
  input.addEventListener('input',update);
  input.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!e.isComposing){e.preventDefault();dismiss();return}
    if(e.key==='Enter'&&!e.isComposing)$('#matches .result')?.click();
  });
  update();
  input.focus({preventScroll:true});
}
function viewFor(path){
  const [key,id]=path.split('/');
  if(key==='search')return heading('站内搜索','Search')+'<div class="searchbar">'+icon('search')+
    '<input id="site-query" type="search" maxlength="80" aria-label="搜索型号、产品或服务" placeholder="输入型号、产品或服务" autocomplete="off"></div><div id="matches" aria-live="polite"></div>';
  if(key==='catalog')return catalogView(id);
  const detail = {
    model:[models,modelView],solution:[scenarios,solutionView],service:[services,serviceView],news:[topics,articleView]
  };
  if(id&&Object.hasOwn(detail,key)){
    const [source,view]=detail[key],item=source.find(s=>s.id===id);
    if(item)return view(item);
  }
  const company=companyInfo.find(a=>a.id===path);
  if(company)return articleView(company);
  return null;
}
// 面板保留独立网址，浏览器前进、后退与面板内导航一致。
const getPath=()=>location.hash.slice(1);
const baseState=()=>({level:0,base:location.hash});
function renderView(restoring=false){
  if($('#viewer').open)$('#viewer').close();
  const path=getPath(),html=viewFor(path);
  if(!html){
    if(panel.open){
      panel.close();
      if(restoring)return;
    }
    const section=document.getElementById(path);
    if(section?.matches('main > section,main'))section.scrollIntoView();
    return;
  }
  const state=history.state;
  $('.panel-back').hidden=!(state?.level>1);
  panelBody.innerHTML=html;
  bindGallery();
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  if(path==='search')bindSearch();
  else $('#panel-title').focus({preventScroll:true});
}
function dismiss(){
  const {level}=history.state||{};
  if(level>0)history.go(-level);
  else{
    history.replaceState({level:0,base:''},'',location.pathname+location.search);
    panel.close();
  }
}
function initRouting(){
  $('#close').onclick=dismiss;
  $('.panel-back').onclick=()=>history.back();
  panel.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  panel.addEventListener('click',e=>{
    if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)dismiss();
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');
    if(!a||e.defaultPrevented||e.button!==0||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return;
    const path=a.hash.slice(1);
    if(!path)return;
    const isView=!!viewFor(path);
    if(!isView&&!document.getElementById(path))return;
    e.preventDefault();
    if(isView){
      const previous=history.state||baseState();
      const samePath=path===getPath();
      const sameCatalog=getPath().split('/')[0]==='catalog'&&path.split('/')[0]==='catalog';
      if(!panel.open&&path==='search')lastQuery='';
      if(!samePath){
        if(sameCatalog)history.replaceState(previous,'',a.hash);
        else history.pushState({base:panel.open?previous.base:location.hash,level:(previous.level||0)+1},'',a.hash);
      }
    }else if(a.hash!==location.hash){
      history.pushState({level:0,base:a.hash},'',a.hash);
    }
    renderView();
  });
  addEventListener('popstate',()=>renderView(true));
  if(!history.state)history.replaceState({level:0,base:viewFor(getPath())?'':location.hash},'');
  renderView();
}
buildNavigation();
buildHero();
buildSections();
initRouting();

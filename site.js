'use strict';
const en = document.documentElement.lang === 'en';
const t = (english, chinese) => en ? english : chinese;
const page = document.body.dataset.page;
const home = t('/', '/zh/');
const catalog = home + 'products/';
const industrial = home + 'industrial-elevators/';
const facilityFor = id=>facilities.find(f=>f.id===id);
const industrialName=t('Industrial elevators','工业电梯');
const $ = (selector, root=document) => root.querySelector(selector);
const all = (selector, root=document) => Array.from(root.querySelectorAll(selector));
const productUrls = JSON.parse($('#product-urls').textContent);
const articles = JSON.parse($('#guide-index').textContent);
const salesMail = $('#contact a[href^="mailto:"]').getAttribute('href').slice('mailto:'.length);
const icon = (name='arr',className='ico') => '<svg class="'+className+'" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const twoDigits = n => String(n).padStart(2,'0');
const escapeText = text => String(text).replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const categories=[smartSeries,...families];
const models = categories.flatMap(family=>family.models.map(([id,model,title,description])=>({id,model,title,description,family})));
const belongs=(m,f)=>m.family===f || (f.id==='people'&&m.id==='sc200z') || (f.id==='material'&&m.id==='sc100z');
const mobile = matchMedia('(max-width: 1000px)');
const panel=$('#panel'), panelBody=$('#panel-body'), viewer=$('#viewer');

function buildNavigation(){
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
    menu.setAttribute('aria-label',active?t('Close navigation','关闭导航'):t('Open navigation','展开导航'));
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
    if(e.key!=='Escape'||panel.open||viewer.open)return;
    const active=buttons.find(b=>b.getAttribute('aria-expanded')==='true');
    if(active){collapse();active.focus()}
    else if(mobile.matches&&$('body').classList.contains('menu-open')){setMenu(false);menu.focus()}
  });
  mobile.addEventListener('change',()=>setMenu(false));
  const sections = all(page==='home'?'main > section[id], #contact':'#contact');
  const navItems = all('.nav>a,.nav-unit button');
  let last;
  const watch = ()=>{
    const y = $('#topbar').offsetHeight + Math.min(170,innerHeight*.24);
    const id = page==='industrial'?'industrial-intro':scrollY>0 && scrollY+innerHeight >= document.documentElement.scrollHeight - 2 ? 'contact' :
      sections.filter(s=>s.getBoundingClientRect().top<=y).at(-1)?.id || (page==='home'?'home':(page==='guide'||page==='manufacturing')?'news':'products');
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
  const highlights=scenarios.map(s=>({...s}));
  highlights[0].label=t('Construction hoists and industrial elevators','施工升降机与工业电梯');
  Object.assign(highlights.find(s=>s.id==='bridge'),{
    label:t('Industrial elevators · Bridges','工业电梯 · 桥塔巡检'),
    title:t('Inside the<br>bridge pylon','从桥面到<br>塔内检修平台'),
    summary:t('A permanent elevator takes maintenance teams from the bridge deck to cable anchorages and monitoring equipment.','桥梁通车后，养护人员可携带检测仪器，<br>乘梯前往塔内各处巡检。'),
    action:t('Bridge access','查看桥塔应用')
  });
  Object.assign(highlights.find(s=>s.id==='chimney'),{
    label:t('Industrial elevators · Chimneys','工业电梯 · 烟囱检修'),
    title:t('Chimney<br>access','通往高处的<br>烟气监测平台'),
    summary:t('Technicians travel from the chimney base to elevated platforms to collect samples and service monitoring equipment.','连接筒底入口与高处监测点，<br>方便检修人员开展采样和仪器维护。'),
    action:t('Chimney access','查看烟囱应用')
  });
  const ticks=highlights.map((s,i)=>{
    if(i){
      const image = new Image();
      image.className='hero-photo';
      image.alt='';
      image.hidden=true;
      $('.hero-media').append(image);
      images.push(image);
    }
    const button=document.createElement('button');
    button.type='button';
    button.setAttribute('aria-label',t('Show '+s.label,'查看'+s.label+'主图'));
    button.setAttribute('aria-current',String(!i));
    button.addEventListener('click',()=>show(i));
    $('#ticks').append(button);
    return button;
  });
  function show(index){
    const n=highlights.length;
    const i=(index+n)%n;
    if(slide===i)return;
    const s=highlights[i];
    // Off-screen slides should not compete with the initial product photo.
    if(images[i].hidden){
      images[i].src=sceneAsset(s.id);
      images[i].hidden=false;
    }
    images.forEach((img,k)=>img.classList.toggle('show',k===i));
    ticks.forEach((btn,k)=>btn.setAttribute('aria-current',String(k===i)));
    $('#current-num').textContent=twoDigits(i+1);
    slide=i;
    story.classList.remove('appear');
    story.innerHTML = i===0?initial:
      '<div class="kicker">'+s.label+'</div><h1>'+s.title+'</h1><p>'+s.summary+'</p>'+
      '<div class="hero-actions"><a class="btn light" href="'+(s.action?industrial+'#':'#solution/')+s.id+'">'+(s.action||t('View solution','查看方案'))+icon()+'</a>'+
      '<a class="btn glass" href="#contact">'+t('Contact us','联系我们')+icon('out')+'</a></div>';
    $('#slide-note').hidden=i===0;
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
  const items=all('#applications details');
  items.forEach((item,i)=>$('summary',item).addEventListener('click',e=>{
    e.preventDefault();
    if(item.open){item.open=false;return}
    items.forEach(d=>{d.open=d===item});
    const scene=scenarios[i];
    const img=new Image();
    img.className='appear';
    img.src=sceneAsset(scene.id);
    img.alt=scene.alt+t(' (illustration)','，应用场景示意');
    img.style.objectPosition=scene.position+' center';
    $('#application-photo').replaceChildren(img);
  }));
  const copy=$('#copy-address');
  if(!copy)return;
  const label=copy.innerHTML;
  let timer;
  copy.onclick=async function(){
    const address=copy.dataset.address || t('1589 Huancheng North Road, Lanxi Economic Development Zone, Lanxi, Zhejiang, China','浙江省兰溪经济开发区环城北路1589号');
    let copied=false;
    try{await navigator.clipboard.writeText(address);copied=true}
    catch{
      const aux=document.createElement('textarea');aux.value=address;
      aux.style.cssText='position:fixed;opacity:0;inset:0;pointer-events:none';
      document.body.append(aux);aux.select();
      try{copied=document.execCommand('copy')}catch{}
      aux.remove();
    }
    if(!copied){window.prompt(t('Copy the company address','请复制公司地址'),address);return}
    copy.textContent=t('Address copied','地址已复制');
    clearTimeout(timer);
    timer=setTimeout(()=>{copy.innerHTML=label},2300);
  };
}

// Keep original mailto links for non-JS clients. A browser without a mail
// handler still gets a visible, editable draft and a way to copy each field.
function initEnquiry(){
  const box=document.createElement('dialog');
  box.id='enquiry';
  box.setAttribute('aria-labelledby','enquiry-title');
  box.setAttribute('aria-describedby','enquiry-note');
  box.innerHTML=
    '<div class="mail-heading"><h2 id="enquiry-title">'+t('Email Liuhe Machinery','邮件咨询六和机械')+'</h2>'+
    '<button class="icon-button" type="button" autofocus aria-label="'+t('Close enquiry','关闭询价邮件')+'">'+icon('close')+'</button></div>'+
    '<div class="mail-content">'+
    '<div class="mail-address"><div><label for="mail-to">'+t('To','收件人')+'</label>'+
      '<input id="mail-to" readonly></div><button type="button" data-copy="mail-to" aria-label="'+t('Copy email address','复制邮箱')+'">'+icon('copy')+t('Copy address','复制邮箱')+'</button></div>'+
    '<label for="mail-subject">'+t('Subject','主题')+'</label><input id="mail-subject" maxlength="160" autocomplete="off">'+
    '<label for="mail-message">'+t('Message','正文')+'</label><textarea id="mail-message" rows="6" autocomplete="off"></textarea>'+
    '<p id="enquiry-note">'+t('Choose an app or webmail below. Review the draft there and press Send.','核对草稿后，选择应用或网页版邮箱，在新窗口里点击发送。')+'</p>'+
    '<div class="mail-actions">'+
      '<a class="btn" data-open="app">'+icon('mail')+t('Open email app','打开邮件应用')+'</a>'+
      '<a data-open="chat" target="_blank" rel="noopener noreferrer">'+icon('chat')+'WhatsApp</a>'+
    '</div><nav class="mail-web" aria-label="'+t('Open in webmail','在网页版邮箱中打开')+'">'+
      '<a data-open="outlook" target="_blank" rel="noopener noreferrer" title="'+t('Personal Outlook or Hotmail','Outlook 或 Hotmail 个人邮箱')+'">Outlook.com'+icon('out')+'</a>'+
      '<a data-open="office" target="_blank" rel="noopener noreferrer" title="'+t('Outlook for work or school','Outlook 工作或学校邮箱')+'">Microsoft 365'+icon('out')+'</a>'+
      '<a data-open="gmail" target="_blank" rel="noopener noreferrer">Gmail'+icon('out')+'</a>'+
    '</nav><div class="mail-help"><button type="button" data-copy="mail-message">'+icon('copy')+t('Copy message','复制正文')+'</button>'+
      '<p role="status" aria-live="polite" id="mail-status"></p></div></div>';
  document.body.append(box);
  const recipient=$('#mail-to',box),subject=$('#mail-subject',box),body=$('#mail-message',box);
  const status=$('#mail-status',box),app=$('[data-open="app"]',box);
  const web=$('[data-open="gmail"]',box),chat=$('[data-open="chat"]',box);
  const outlook=$('[data-open="outlook"]',box),office=$('[data-open="office"]',box);
  const fallback=t('Outlook on the web? Use Outlook.com for personal email or Microsoft 365 for work.','使用 Outlook 网页版时，个人邮箱选 Outlook.com，企业邮箱选 Microsoft 365。');
  const chatBase=$('#contact .chat-sales').href.split('?')[0];
  const defaults=[
    t('Hello Liuhe Machinery,','六和机械，您好！'),'',
    t('I would like to discuss the following project.','想咨询以下项目的选型及报价。'),'',
    t('Equipment or model','设备或型号'),t('Project location','项目地点'),
    t('Requirements','项目需求'),t('Company and contact details','公司及联系方式')
  ].join('\n');
  recipient.value=salesMail;
  function links(){
    const title=encodeURIComponent(subject.value);
    const message=encodeURIComponent(body.value.replace(/\n/g,'\r\n'));
    app.href='mailto:'+salesMail+'?subject='+title+'&body='+message;
    web.href='https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(salesMail)+'&su='+title+'&body='+message;
    const compose='/mail/deeplink/compose?to='+encodeURIComponent(salesMail)+'&subject='+title+'&body='+message;
    outlook.href='https://outlook.live.com'+compose;
    office.href='https://outlook.office.com'+compose;
    chat.href=chatBase+'?text='+encodeURIComponent([subject.value,body.value].filter(Boolean).join('\n\n'));
  }
  box.addEventListener('input',()=>{links();status.textContent=fallback});
  $('.mail-heading button',box).onclick=()=>box.close();
  box.addEventListener('click',event=>{
    if(event.target!==box)return;
    const r=box.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)box.close();
  });
  app.onclick=()=>{status.textContent=t('If no app opens, choose webmail above or copy the address and message.','若未打开应用，请选上方网页版邮箱，或复制收件地址和正文。')};
  [outlook,office,web].forEach(link=>link.onclick=()=>{
    status.textContent=t('If signing in clears your draft, return here and open webmail again.','如果登录后未显示草稿，请返回这里，再点一次网页版邮箱。');
  });
  all('[data-copy]',box).forEach(button=>button.addEventListener('click',async()=>{
    const field=document.getElementById(button.dataset.copy);
    if(!field.value){field.focus();status.textContent=t('Enter a message to copy.','请先填写正文。');return}
    try{
      await navigator.clipboard.writeText(field.value);
      const label=button.lastChild;
      const before=field===recipient?t('Copy address','复制邮箱'):t('Copy message','复制正文');
      label.textContent=t('Copied','已复制');
      clearTimeout(button.restoreLabel);
      button.restoreLabel=setTimeout(()=>{label.textContent=before},1800);
      status.textContent=field===recipient?t('Email address copied.','已复制邮箱地址。'):t('Message copied. Paste it into your email.','正文已复制，请粘贴到邮件中。');
    }catch{
      field.focus();field.select();field.setSelectionRange(0,field.value.length);
      status.textContent=t('The text is selected. Use Copy on your device.','已选中文字，请使用设备上的复制功能。');
    }
  }));
  // Preserve edits after an accidental dismissal, only for the same request
  // and only while this page stays open. A changed project starts a new draft.
  let previous;
  function open(title,message){
    const next=JSON.stringify([title,message]);
    if(next!==previous){
      subject.value=title||t('Project enquiry','项目咨询');
      body.value=message||defaults;
      previous=next;
    }
    links();
    status.textContent=fallback;
    if(typeof box.showModal!=='function'){
      window.prompt(t('Copy the sales email address','请复制咨询邮箱地址'),salesMail);
      location.href=app.href;
      return;
    }
    if(!box.open)box.showModal();
    box.scrollTop=0;
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="mailto:"]');
    if(!link||link===app||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const url=new URL(link.href);
    if(url.pathname!==salesMail)return;
    event.preventDefault();
    if(page==='industrial'&&link.closest('#contact')&&window.industrialUI){
      window.industrialUI.enquire();
      return;
    }
    const params=!url.search&&page==='product'?new URL($('.quote-actions a[href^="mailto:"]').href).searchParams:url.searchParams;
    open(params.get('subject'),params.get('body'));
  });
  return open;
}
const openEnquiryEmail=initEnquiry();
// Products have static, indexable pages. Only supporting content opens in the panel.
function hrefFor(path){
  const [kind,id]=path.split('/');
  if(kind==='model')return Object.hasOwn(productUrls,id)?productUrls[id]:catalog;
  if(kind==='manufacturing')return home+'manufacturing/';
  if(kind==='guide')return home+'guides/'+(id?id+'/':'');
  if(kind==='catalog')return catalog+(id?'#catalog/'+id:'');
  if(kind==='industrial')return industrial+(facilityFor(id)?'#'+id:'');
  if(['home','products','solutions','about','support','news'].includes(path)&&page!=='home')return home+'#'+path;
  return '#'+path;
}

function filterCatalog(path){
  const id=path.split('/')[1];
  const family=categories.find(f=>f.id===id);
  const filtered=new Set(models.filter(m=>!family||belongs(m,family)).map(m=>m.id));
  all('article[data-model]').forEach(card=>{card.hidden=!filtered.has(card.dataset.model)});
  all('a[data-filter]').forEach(link=>{
    const active=link.dataset.filter===(family?.id||'');
    link.classList.toggle('active',active);
    if(active)link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
  });
  $('#catalog-count').textContent=filtered.size+t(filtered.size===1?' product':' products',' 项产品');
}

const heading=(name,label)=>'<div class="kicker">'+label+'</div><h2 id="panel-title" tabindex="-1">'+name+'</h2>';
const button=(link,label)=>'<a href="'+hrefFor(link)+'" class="btn">'+label+icon()+'</a>';
const row=(link,title,extra='')=>'<a class="result" href="'+hrefFor(link)+'">'+
  '<span><strong>'+title+'</strong>'+(extra?'<small>'+extra+'</small>':'')+'</span>'+icon()+'</a>';
const consult=subject=>'<div class="consult"><h3>'+t('Contact Liuhe Machinery','联系六和机械')+'</h3><p>'+
  t('Tell us the project location, your requirements and the equipment model.','请提供项目地点、使用需求及设备信息。')+'</p>'+
  '<a href="tel:+8657988655518">'+t('+86 579 8865 5518','0579-88655518')+'</a>'+
  '<a href="mailto:'+salesMail+'?subject='+encodeURIComponent(t('Project enquiry – ','项目咨询｜')+subject)+'">'+t('Email us','邮件咨询')+icon('out')+'</a>'+
  '<a href="'+$('#contact .chat-sales').href+'" target="_blank" rel="noopener noreferrer">WhatsApp'+icon('out')+'</a></div>';

// Each gallery keeps its own selection. The full-screen viewer belongs to
// the gallery whose main photo was clicked most recently.
function bindGallery(gallery){
  const options=all('.preview-pick',gallery);
  const mainImage=$('.main-photo img',gallery);
  let index=0;
  function choose(i){
    index=(i+options.length)%options.length;
    const option=options[index],title=option.getAttribute('aria-label'),src=productAsset(option.dataset.photo);
    options.forEach((b,k)=>b.setAttribute('aria-pressed',String(index===k)));
    if(mainImage.getAttribute('src')!==src)mainImage.src=src;
    mainImage.alt=title;
    $('figcaption',gallery).textContent=title;
    return {title,src:originalAsset(option.dataset.photo),index,total:options.length};
  }
  options.forEach((btn,i)=>btn.onclick=()=>choose(i));
  $('.main-photo',gallery).onclick=()=>openViewer(offset=>choose(index+offset));
}

function initViewer(){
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
  zoomImage.onerror=()=>{size.textContent=t('Photo unavailable','图片未载入')};
  let select;
  function step(offset){
    const {title,src,index,total}=select(offset);
    if(zoomImage.getAttribute('src')!==src||(!zoomImage.naturalWidth&&zoomImage.complete)){
      size.textContent=t('Loading…','载入中');
      zoomImage.src=src;
    }
    zoomImage.alt=title;
    $('#viewer-caption').textContent=title;
    $('#viewer-count').textContent=twoDigits(index+1)+' / '+twoDigits(total);
    all('.viewer-step',viewer).forEach(b=>b.hidden=total===1);
    photoBox.classList.remove('zoom');
    photoBox.setAttribute('aria-pressed','false');
    scrollBox.scrollTo(0,0);
  }
  $('#photo-prev').onclick=()=>step(-1);
  $('#photo-next').onclick=()=>step(1);
  viewer.onkeydown=e=>{
    if(e.key==='ArrowRight'){e.preventDefault();step(1)}
    if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}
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
  viewer.onclose=()=>{if(!viewer.open)select=null};
  return choose=>{
    select=choose;
    applyClarity(true);
    viewer.showModal();
    step(0);
  };
}

function solutionView(s){
  const facility=facilityFor(s.id);
  const link=facility?'<a class="permanent-link" href="'+hrefFor('industrial/'+s.id)+'">'+icon(s.id,'facility-icon')+
    '<span><strong>'+industrialName+'</strong><small>'+facility.title+'</small></span>'+icon('out')+'</a>':'';
  return heading(s.label,t('Applications','解决方案'))+'<img class="picture scene" style="object-position:'+s.position+' center" src="'+sceneAsset(s.id)+'" alt="'+escapeText(s.alt)+t(' (illustration)','，场景示意')+'">'+
    '<p>'+s.summary+'</p><p>'+s.details+'</p><h3 class="subtitle">'+t('Related products','相关产品')+'</h3>'+
    s.related.map(id=>{const f=families.find(x=>x.id===id);return row('catalog/'+f.id,f.title,f.range)}).join('')+link+consult(s.label);
}
function serviceView(s){
  return heading(s.title,t('Service &amp; support','服务支持'))+'<p>'+s.body+'</p><h3 class="subtitle">'+t('What to include in your enquiry','咨询时可以准备')+'</h3><ul class="item-list">'+
    s.items.map(i=>'<li>'+i+'</li>').join('')+'</ul>'+consult(s.title)+button('contact',t('All contact details','全部联系方式'));
}
function articleView(a){
  return heading(a.title,a.date?a.tag+' · '+a.date:t('About Liuhe','关于六和'))+'<p>'+a.body+'</p><p>'+a.more+'</p>'+button(a.to,a.action);
}

function searchTerms(m){
  const words=[];
  const passenger=m.family.id==='people'||m.id==='sc200z';
  const goods=m.family.id==='material'||m.id==='sc100z';
  if(passenger||m.family.id==='smart'||m.id==='sc-goods')
    words.push('construction elevator construction lift site hoist builder’s hoist 施工升降机 施工电梯');
  if(passenger)words.push('passenger hoist personnel hoist personnel and material hoist 人货两用');
  if(goods)words.push('material hoist goods hoist materials only 货用 物料提升机');
  if(passenger||m.id==='sc100z'||m.id==='sc-goods')words.push('dual car twin cage twin car 双笼');
  if(m.family.id==='control')words.push('VFD frequency inverter 变频一体机');
  if(m.family.id==='freight')words.push('freight elevator goods lift 货梯');
  return words.join(' ');
}

const searchIndex = [
  ...articles,
  ['industrial',industrialName,t('Permanent access for inspection and maintenance','工业设施的长期检修通道'),
   'industrial elevators industrial lifts permanent elevators maintenance elevators service lift 工业电梯 工业升降机 工业梯 工业用电梯 固定式电梯 永久性电梯 检修电梯 永久安装型工业电梯 设施运维 巡检电梯'],
  ...facilities.map(f=>['industrial/'+f.id,f.title,industrialName+' · '+f.label,
    [f.keywords,f.description,f.from,f.to,f.en,'工业电梯 industrial elevators'].join(' ')]),
  ...models.map(m=>{
    const d=productDetails[m.id];
    const fields=[m.family.title,m.description,searchTerms(m),d?.height,d?.capacity,d?.speed,...(d?.specs||[]).flat(),...(d?.points||[]).flat()];
    return ['model/'+m.id,m.model,m.title,fields.join(' ')];
  }),
  ...categories.map(f=>['catalog/'+f.id,f.title,f.range,t('Products','产品中心')]),
  ...scenarios.map(s=>['solution/'+s.id,s.label,t('Applications','行业解决方案'),s.summary]),
  ...services.map(s=>['service/'+s.id,s.title,t('Service &amp; support','服务支持'),s.intro+' '+s.body]),
  ...companyInfo.map(a=>[a.id,a.title,t('About Liuhe','关于六和'),a.body+' '+a.more+(a.id==='manufacturing'?' factory manufacturer workshop machining welding production Lanxi China 工厂 厂家 车间 产线 兰溪':'')]),
  ...topics.map(n=>['news/'+n.id,n.title,n.tag+' · '+n.date,n.body]),
  ['contact',t('Contact us','联系我们'),t('+86 579 8865 5518','0579-88655518'),
    t('Lanxi Zhejiang China sales support phone address email quote','浙江兰溪 联系方式 地址 电话 手机 邮箱 冯经理 业务咨询 报价')+' '+salesMail+' WhatsApp '+$('#contact .chat-sales').textContent+' @LiuheHoist']
];
let lastQuery='';
function bindSearch(){
  const input=$('#site-query'),list=$('#matches');
  const normalize=s=>s.toLowerCase().replace(/[\s型.·,/'’\-]/g,'');
  function update(){
    lastQuery=input.value;
    const q=normalize(lastQuery);
    if(!q){
      const suggestions=[industrialName,'SC200/200Z','SC100/100Z','SC120/120Z','SSDB',t('Spare parts','配件'),t('Maintenance','维保'),t('AI manufacturing','AI 质检'),'WhatsApp'];
      list.innerHTML='<p>'+t('Popular searches','热门搜索')+'</p><div class="suggestions">'+
        suggestions.map(word=>'<a href="#search">'+word+'</a>').join('')+'</div>';
      all('.suggestions a',list).forEach(a=>a.onclick=e=>{e.preventDefault();input.value=a.textContent;update();input.focus()});
    }else{
      const terms=lastQuery.split(/\s+/).map(normalize).filter(Boolean);
      const matched=searchIndex.filter(([,title,type,text])=>{
        const haystack=normalize([title,type,text].join(' '));
        return haystack.includes(q)||terms.every(term=>haystack.includes(term));
      });
      const count=matched.length+t(matched.length===1?' result':' results',' 条结果');
      const term=escapeText(lastQuery);
      list.innerHTML=matched.length?'<p class="small">'+count+'</p>'+matched.map(([path,title,type])=>row(path,title,type)).join(''):
        '<p>'+t('No results for “'+term+'”. Try a product category or model number.','未找到与“'+term+'”相关的内容。请尝试产品类别或型号。')+'</p>'+
        button('catalog',t('Browse all products','浏览全部产品'));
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
  if(path==='search'){
    const prompt=t('Search models, products or services','输入型号、产品或服务');
    return heading(t('Search Liuhe','站内搜索'),t('Liuhe Machinery','Search'))+'<div class="searchbar">'+icon('search')+
      '<input id="site-query" type="search" maxlength="80" aria-label="'+prompt+'" placeholder="'+prompt+'" autocomplete="off"></div><div id="matches" aria-live="polite"></div>';
  }
  const [key,id]=path.split('/');
  const detail = {solution:[scenarios,solutionView],service:[services,serviceView],news:[topics,articleView]};
  if(id&&Object.hasOwn(detail,key)){
    const [source,view]=detail[key],item=source.find(s=>s.id===id);
    if(item)return view(item);
  }
  const company=companyInfo.find(a=>a.id===path&&path!=='manufacturing');
  if(company)return articleView(company);
  return null;
}

// Product photos, catalogue filters and site panels share one browser history.
const getPath=()=>location.hash.slice(1);
const catalogRoute=path=>path==='catalog'||path.startsWith('catalog/');
const baseUrl=()=>location.pathname+location.search;
let lastPath;
let dismissing=false;

function renderView(restoring=false){
  if(viewer.open)viewer.close();
  const path=getPath();
  // Preserve bookmarks from the original, single-page catalogue.
  if(path==='manufacturing'||path.startsWith('model/') || (catalogRoute(path)&&page!=='catalog')){
    location.replace(hrefFor(path));
    return;
  }
  lastPath=path;
  const html=viewFor(path);
  const section=page==='industrial'&&facilityFor(path)?$('#uses'):path&&document.getElementById(path);
  const familyFilter=page==='catalog'&&catalogRoute(path);
  const anchor=html||familyFilter||section?location.hash:'';
  all('a.lang-switch').forEach(link=>{link.hash=anchor});
  if(!html){
    if(panel.open)panel.close();
    if(page==='industrial')window.industrialUI?.sync(path);
    if(page==='catalog'&&(familyFilter||!path))filterCatalog(path);
    if(restoring)return;
    if(familyFilter)($('#catalog')||$('a[data-filter]'))?.scrollIntoView();
    else if(section)section.scrollIntoView();
    return;
  }
  $('.panel-back').hidden=!history.state?.fromPanel;
  panelBody.innerHTML=html;
  all('.gallery',panelBody).forEach(bindGallery);
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  if(path==='search')bindSearch();
  else $('#panel-title').focus({preventScroll:true});
}

function closeDirectPanel(){
  history.replaceState(null,'',baseUrl());
  renderView(true);
}
function dismiss(){
  const depth=history.state?.panelDepth||0;
  if(depth){
    dismissing=true;
    history.go(-depth);
  }else closeDirectPanel();
}

function initRouting(){
  $('#close').onclick=dismiss;
  $('.panel-back').onclick=()=>history.back();
  panel.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
  panel.addEventListener('click',e=>{
    if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)dismiss();
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a||!a.hash||a.hash==='#main'||e.defaultPrevented||e.button!==0||e.shiftKey||e.metaKey||e.ctrlKey||e.altKey)return;
    if(a.origin!==location.origin||a.pathname!==location.pathname||a.search!==location.search)return;
    const path=a.hash.slice(1);
    const isView=!!viewFor(path);
    const filter=page==='catalog'&&catalogRoute(path);
    if(!isView&&!filter&&!document.getElementById(path))return;
    e.preventDefault();
    if(!panel.open&&path==='search')lastQuery='';
    if(a.hash!==location.hash){
      const state=isView?{panelDepth:(history.state?.panelDepth||0)+1,fromPanel:panel.open}:null;
      history.pushState(state,'',a.hash);
    }
    renderView();
  });
  addEventListener('popstate',()=>{
    // A deep-linked panel can be the first entry on a page. Closing a
    // nested view should dismiss that panel too, without leaving the site.
    const closeRoot=dismissing&&viewFor(getPath());
    dismissing=false;
    if(closeRoot)closeDirectPanel();
    else renderView(true);
  });
  addEventListener('hashchange',()=>{if(getPath()!==lastPath)renderView()});
  renderView();
}
const openViewer=initViewer();
all('main .gallery').forEach(bindGallery);
buildNavigation();
if($('.hero'))buildHero();
buildSections();
initRouting();

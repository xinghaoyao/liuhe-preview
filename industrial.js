'use strict';

(function industrial(){
  const tabs=all('.facility-bar [data-facility]');
  const form=$('#inquiry-form');
  const selector=$('#facility-select');
  const extra=$('#inquiry-extra');
  const neutralPrompt=extra.placeholder;
  const notice=$('#request-feedback');
  const hint=notice.textContent;
  const facilityFor=id=>facilities.find(f=>f.id===id);
  const updateLanguageLink=id=>{ $('#topbar .lang-switch').hash=id };
  const clearFeedback=()=>{
    notice.textContent=hint;
    $('#manual-copy').hidden=true;
  };
  function select(id){
    const f=facilityFor(id);
    if(!f)return;
    tabs.forEach(tab=>{
      const selected=tab.dataset.facility===id;
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex=selected?0:-1;
      document.getElementById(tab.dataset.facility).hidden=!selected;
    });
    selector.value=id;
    extra.placeholder=f.prompt;
    updateLanguageLink(id);
    clearFeedback();
  }
  function choose(id){
    select(id);
    if(location.hash!=='#'+id)history.replaceState(null,'','#'+id);
  }
  function sync(path){
    if(facilityFor(path))select(path);
    else if((path==='uses'||path==='contact')&&selector.value)updateLanguageLink(selector.value);
  }
  $('.facility-bar').setAttribute('role','tablist');
  tabs.forEach((tab,i)=>{
    const id=tab.dataset.facility;
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',id);
    const panel=document.getElementById(id);
    panel.setAttribute('role','tabpanel');
    panel.tabIndex=0;
    tab.addEventListener('click',e=>{
      if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button!==0)return;
      e.preventDefault();
      choose(id);
    });
    tab.addEventListener('keydown',e=>{
      if(e.key===' '){e.preventDefault();choose(id);return}
      const next={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:tabs.length-1}[e.key];
      if(next===undefined)return;
      e.preventDefault();
      const target=tabs[(next+tabs.length)%tabs.length];
      target.focus({preventScroll:true});
      choose(target.dataset.facility);
    });
  });
  all('.discuss').forEach(link=>link.addEventListener('click',()=>select(link.dataset.enquire)));
  selector.addEventListener('change',()=>{
    if(!selector.value){
      extra.placeholder=neutralPrompt;
      updateLanguageLink(location.hash);
      return;
    }
    if(facilityFor(location.hash.slice(1)))choose(selector.value);
    else select(selector.value);
  });

  function draft(){
    const val=name=>form.elements.namedItem(name).value.trim();
    const lines=[t('Hello Liuhe Machinery,','您好，我想咨询六和工业电梯。'),''];
    if(en)lines.push('I would like to discuss an industrial elevator for the following project.','');
    if(selector.value)lines.push(t('Facility – ','应用设施　')+facilityFor(selector.value).label);
    if(val('place'))lines.push(t('Location – ','项目地点　')+val('place'));
    if(val('height'))lines.push(t('Travel height – ','提升高度　')+val('height')+t(' m',' 米'));
    if(val('levels'))lines.push(t('Number of stops – ','停靠层数　')+val('levels')+t('',' 层'));
    if(val('notes'))lines.push(t('Other requirements – ','其他需求　')+val('notes'));
    lines.push('',t('Please send details of suitable equipment and let me know what other site information you need. Thank you.','请提供适合该项目的设备资料，并告知选型还需哪些现场信息。谢谢！'));
    return lines.join('\r\n');
  }
  form.addEventListener('input',clearFeedback);
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const subject=t('Industrial elevator enquiry','工业电梯咨询')+(selector.value?' | '+facilityFor(selector.value).label:'');
    const target=$('.inquiry-intro a[href^="mailto:"]').getAttribute('href');
    notice.textContent=t('Review and send the draft in your email app. If it does not open, use “Copy enquiry”.','请在邮箱中核对并发送。没有打开邮箱时，可选择「复制需求」。');
    location.href=target+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft());
  });
  $('#copy-request').addEventListener('click',async()=>{
    if(!form.reportValidity())return;
    const text=draft();
    try{
      await navigator.clipboard.writeText(text);
      notice.textContent=t('Enquiry copied. Paste it into your email or messaging app.','已复制项目需求，可粘贴到微信或邮件中。');
    }catch{
      $('#manual-copy').hidden=false;
      const field=$('#draft');
      field.value=text;
      field.focus();
      field.select();
      notice.textContent=t('Select and copy the enquiry below.','请选择下方文字并复制。');
    }
  });
  select(facilities[0].id);
  selector.value='';
  extra.placeholder=neutralPrompt;
  updateLanguageLink(location.hash);
  form.hidden=false;
  window.industrialUI={sync};
  const path=location.hash.slice(1);
  sync(path);
  // Restore the intended landing point after hiding inactive panels.
  if(facilityFor(path)||path==='contact')$(path==='contact'?'#contact':'#uses').scrollIntoView({behavior:'instant'});
})();

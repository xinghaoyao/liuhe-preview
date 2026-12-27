'use strict';
(() => {
  const choices = [...document.querySelectorAll('[data-example]')];
  const panels = [...document.querySelectorAll('[data-outcome]')];
  for (const choice of choices) {
    choice.addEventListener('click', () => {
      for (const item of choices) item.setAttribute('aria-pressed',String(item === choice));
      for (const panel of panels) panel.hidden=panel.dataset.outcome !== choice.dataset.example;
    });
  }
  const copy=document.querySelector('#copy-brief');
  if (!copy) return;
  const state=document.querySelector('#brief-feedback');
  const list=document.querySelector('.template ol');
  const lang=document.documentElement.lang==='en';
  copy.addEventListener('click',async()=>{
    const lines=[...list.querySelectorAll('li')].map((li,k)=>String(k+1)+'. '+li.textContent+(lang?' — ':'　'));
    const draft=[lang?'Construction hoist enquiry':'施工升降机询价','',...lines].join('\n');
    try {
      await navigator.clipboard.writeText(draft);
      state.textContent=lang?'Copied. Paste into your message.':'已复制，请粘贴到消息中。';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(list);
      const selected=window.getSelection();
      selected.removeAllRanges();
      selected.addRange(range);
      state.textContent=lang?'Checklist selected. Use Copy on your device.':'已选中清单，请使用系统复制功能。';
    }
  });
})();

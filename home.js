const body=document.body;
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Navbar scroll state */
const nav=document.querySelector(".site-nav");
const updateNav=()=>nav?.classList.toggle("scrolled",window.scrollY>70);
window.addEventListener("scroll",updateNav,{passive:true});
updateNav();

/* Hero changing word */
const changingWord=document.getElementById("changingWord");
const words=["products","learning","ideas","things"];
let wordIndex=0;
if(changingWord&&!reduced){
  window.setInterval(()=>{
    wordIndex=(wordIndex+1)%words.length;
    const out=changingWord.animate([{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(-5px)"}],{duration:220,fill:"forwards"});
    out.onfinish=()=>{
      changingWord.textContent=words[wordIndex];
      changingWord.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0)"}],{duration:280,fill:"forwards"});
    };
  },4800);
}

/* Hero greeting + entrance motion */
const greeting=document.querySelector(".typed-greeting");
const caret=document.querySelector(".typing-caret");
const greetingText="Hi, I'm Ijeoma.";
if(reduced){
  if(greeting) greeting.textContent=greetingText;
  document.querySelectorAll(".hero-reveal").forEach(el=>el.classList.add("hero-visible"));
}else{
  document.documentElement.classList.add("motion-ready");
  if(greeting){
    greeting.textContent="";
    caret?.classList.add("typing");
    let i=0;
    const type=()=>{
      greeting.textContent=greetingText.slice(0,i);
      if(i<=greetingText.length){i++;window.setTimeout(type,i<4?72:48)}
      else window.setTimeout(()=>caret?.classList.remove("typing"),450);
    };
    window.setTimeout(type,160);
  }
  [[".hero-headline",430],[".hero-role",620],[".hero-buttons",760],[".hero-dock",900]].forEach(([sel,delay])=>window.setTimeout(()=>document.querySelector(sel)?.classList.add("hero-visible"),delay));
}

/* Hero ribbon uses a pre-rendered forward+reverse asset, so native looping is seamless in motion. */
const heroRibbon=document.getElementById("heroRibbon");
if(heroRibbon){heroRibbon.muted=true;heroRibbon.loop=true;heroRibbon.playsInline=true;if(!reduced)heroRibbon.play().catch(()=>{});}

/* Fluid dock */
const dock=document.getElementById("dock");
const dockItems=dock?[...dock.querySelectorAll(".dock-item")]:[];
if(dock&&!reduced&&window.matchMedia("(pointer:fine)").matches){
  let raf=0,mouseX=0;
  const render=()=>{
    let activity=0;
    dockItems.forEach(item=>{
      const r=item.getBoundingClientRect();
      const d=Math.abs(mouseX-(r.left+r.width/2));
      const influence=Math.max(0,1-d/150);
      const eased=influence*influence*(3-2*influence);
      const scale=.94+eased*.43, lift=eased*13, margin=eased*7;
      item.style.transform=`translateY(${-lift}px) scale(${scale})`;
      item.style.margin=`0 ${margin}px`;
      item.classList.toggle("active",eased>.68);
      activity+=eased;
    });
    
    raf=0;
  };
  dock.addEventListener("mousemove",e=>{mouseX=e.clientX;if(!raf)raf=requestAnimationFrame(render)});
  dock.addEventListener("mouseleave",()=>{dockItems.forEach(i=>{i.style.transform="";i.style.margin="";i.classList.remove("active")});});
}

/* Experience transformation */
const effectStage=document.getElementById("effectStage");
const effectButton=document.getElementById("effectButton");
const thinking=document.getElementById("thinking");
let transformed=false;
effectButton?.addEventListener("click",()=>{
  transformed=!transformed;
  effectStage?.classList.toggle("after",transformed);
  document.querySelector(".good-copy")?.setAttribute("aria-hidden",String(!transformed));
  document.getElementById("badCopy")?.setAttribute("aria-hidden",String(transformed));
  const label=effectButton.querySelector("span");
  const hint=effectButton.querySelector("small");
  if(label) label.textContent=transformed?"Show me the messy version":"Let's fix this";
  if(hint) hint.textContent=transformed?"RESET":"CLICK";
  document.getElementById("effectText").textContent=transformed?"Better?":"I know you can't read this.";
  document.getElementById("effectSubtext").textContent=transformed?"Same information. Now you can actually find what matters.":"That's the point. The information is there, but the experience is making you work too hard for it.";
  if(thinking) thinking.hidden=!transformed;
  if(transformed){
    requestAnimationFrame(()=>effectStage?.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"}));
  }else if("speechSynthesis" in window) speechSynthesis.cancel();
});
const summary=document.getElementById("summaryToggle");
summary?.addEventListener("change",()=>effectStage?.classList.toggle("summary",summary.checked));
const status=document.getElementById("audioStatus");
document.getElementById("listenBtn")?.addEventListener("click",()=>{
  if(!("speechSynthesis" in window)){if(status)status.textContent="Audio isn't supported here.";return}
  speechSynthesis.cancel();
  const short=effectStage?.classList.contains("summary");
  const text=short?"Product Design. I make digital products easier and more intuitive to use. Learning Experience Design. I make information and learning easier to understand and apply.":"Product Design. Making digital experiences make sense. I design digital products and interfaces that help people accomplish what they need without unnecessary friction. Learning Experience Design. Making learning experiences make sense. I structure information and create meaningful learning experiences that help people understand, engage with and apply what they learn.";
  const u=new SpeechSynthesisUtterance(text);u.rate=.95;u.onstart=()=>{if(status)status.textContent="Reading…"};u.onend=()=>{if(status)status.textContent="Finished."};speechSynthesis.speak(u);
});
document.getElementById("stopBtn")?.addEventListener("click",()=>{if("speechSynthesis" in window)speechSynthesis.cancel();if(status)status.textContent=""});

/* Project tabs: scroll selected card to the shared sticky position below nav. */
document.querySelectorAll(".project-tab").forEach(tab=>tab.addEventListener("click",()=>{
  const card=tab.closest(".project");
  if(!card)return;
  const navHeight=(nav?.getBoundingClientRect().height||58)+30;
  const y=card.getBoundingClientRect().top+window.scrollY-navHeight;
  window.scrollTo({top:y,behavior:reduced?"auto":"smooth"});
}));

/* Placeholder actions */
document.querySelectorAll(".disabled-link").forEach(el=>el.addEventListener("click",e=>e.preventDefault()));

/* One-time section reveals */
if(!reduced){
  const revealEls=[...document.querySelectorAll(".reveal-up,.contact-motion")];
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("in-view");observer.unobserve(entry.target)}}),{threshold:.16,rootMargin:"0px 0px -8% 0px"});
    revealEls.forEach(el=>observer.observe(el));
  }else revealEls.forEach(el=>el.classList.add("in-view"));
}

/* ===== FINAL HOMEPAGE RELEASE-CANDIDATE INTERACTIONS ===== */
(() => {
  /* Each discipline independently supports shorter copy and speech. */
  document.querySelectorAll('.discipline-grid article').forEach(card => {
    const shorten=card.querySelector('.lens-shorten');
    const listen=card.querySelector('.lens-listen');
    const status=card.querySelector('.lens-status');
    shorten?.addEventListener('click',()=>{
      const shortNow=card.classList.toggle('is-short');
      shorten.textContent=shortNow?'Full version':'Shorten';
    });
    listen?.addEventListener('click',()=>{
      if(!('speechSynthesis' in window)){ if(status) status.textContent='Audio is not supported here.'; return; }
      speechSynthesis.cancel();
      const active=card.classList.contains('is-short')?card.querySelector('.short'):card.querySelector('.full');
      const heading=card.querySelector('h3')?.textContent||'';
      const utterance=new SpeechSynthesisUtterance(`${heading}. ${active?.textContent||''}`);
      utterance.rate=.95;
      utterance.onstart=()=>{ if(status) status.textContent='Reading…'; };
      utterance.onend=()=>{ if(status) status.textContent='Finished.'; };
      utterance.onerror=()=>{ if(status) status.textContent='Audio stopped.'; };
      speechSynthesis.speak(utterance);
    });
  });

  /* The bad wall intentionally needs an escape hatch: tell desktop users where to act. */
  const c=document.querySelector('.cursor');
  const prompt=document.querySelector('.effect-prompt');
  const label=c?.querySelector('.cursor-label');
  if(c && prompt && matchMedia('(pointer:fine)').matches && !reduced){
    prompt.addEventListener('mouseenter',()=>{c.classList.add('click-hint');if(label)label.textContent='CLICK HERE';});
    prompt.addEventListener('mouseleave',()=>{c.classList.remove('click-hint');if(label)label.textContent='';});
  }

  /* Gentle scroll inertia on only the large editorial anchors. */
  if(!reduced){
    const drags=[...document.querySelectorAll('.drag-item')];
    let target=0,current=0,lastY=scrollY,raf=0;
    const tick=()=>{
      current+=(target-current)*.065;
      drags.forEach((el,i)=>{el.style.translate=`0 ${current*(i%2?-.28:.22)}px`;});
      target*=.90;
      if(Math.abs(target)>.05||Math.abs(current)>.05)raf=requestAnimationFrame(tick);else{drags.forEach(el=>el.style.translate='');raf=0;current=target=0;}
    };
    addEventListener('scroll',()=>{
      const delta=Math.max(-12,Math.min(12,scrollY-lastY));lastY=scrollY;target+=delta*.28;if(!raf)raf=requestAnimationFrame(tick);
    },{passive:true});
  }
})();

/* IJ auto-return after transformation */
(()=>{const effectBtn=document.getElementById("effectButton"),effectSection=document.querySelector(".ij-effect");if(effectBtn&&effectSection){effectBtn.addEventListener("click",()=>{const showingAfter=effectBtn.textContent.trim()==="BEFORE";if(showingAfter)requestAnimationFrame(()=>requestAnimationFrame(()=>{const n=document.querySelector(".site-nav"),offset=(n?.getBoundingClientRect().height||58)+18;window.scrollTo({top:effectSection.getBoundingClientRect().top+scrollY-offset,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}))})}})();
/* Legacy cursor polish disabled; shared site.js owns cursor behaviour. */

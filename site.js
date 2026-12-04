(()=>{
const root=document.documentElement,key="ij-theme";
const applyTheme=(value)=>{const t=value==="dark"?"dark":"light";root.dataset.theme=t;document.body.classList.toggle("dark",t==="dark");const b=document.getElementById("themeToggle");if(b){b.textContent=t==="dark"?"☀":"◐";b.setAttribute("aria-label",t==="dark"?"Switch to light theme":"Switch to dark theme")}};
const savedTheme=localStorage.getItem(key);
applyTheme(savedTheme==="dark"||savedTheme==="light"?savedTheme:"light");
const theme=document.getElementById("themeToggle");theme?.addEventListener("click",()=>{const t=root.dataset.theme==="dark"?"light":"dark";localStorage.setItem(key,t);applyTheme(t)});
window.addEventListener("storage",e=>{if(e.key===key)applyTheme(e.newValue||"light")});

const cursor=document.createElement("div");cursor.className="ij-cursor";document.body.appendChild(cursor);
if(matchMedia("(pointer:fine)").matches){
 const surfaceIsDark=(el)=>{let n=el;while(n&&n!==document.documentElement){const c=getComputedStyle(n).backgroundColor;const m=(c||"").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);if(m){const a=m[4]===undefined?1:+m[4];if(a>.12){const lum=.2126*+m[1]+.7152*+m[2]+.0722*+m[3];return lum<145}}n=n.parentElement}return root.dataset.theme==="dark"};
 document.addEventListener("mousemove",e=>{cursor.style.left=e.clientX+"px";cursor.style.top=e.clientY+"px";cursor.style.opacity="1";const u=document.elementFromPoint(e.clientX,e.clientY);cursor.classList.toggle("on-dark",surfaceIsDark(u))});
 const interactive="a,button,[role=button],input,select,textarea,label,.dock-item,.project-tab,.linkrow";
 document.querySelectorAll(interactive).forEach(el=>{el.addEventListener("mouseenter",()=>cursor.classList.add("big"));el.addEventListener("mouseleave",()=>cursor.classList.remove("big"));el.addEventListener("focus",()=>cursor.classList.add("big"));el.addEventListener("blur",()=>cursor.classList.remove("big"))});
}
const menu=document.getElementById("mobileMenu"),back=document.getElementById("mobileBackdrop"),open=document.getElementById("menuToggle"),close=document.getElementById("menuClose");
const setMenu=o=>{menu?.classList.toggle("open",o);back?.classList.toggle("open",o);open?.setAttribute("aria-expanded",String(o));open?.setAttribute("aria-label",o?"Close menu":"Open menu");if(open)open.textContent=o?"×":"☰";document.body.style.overflow=o?"hidden":""};
open?.addEventListener("click",()=>setMenu(!menu?.classList.contains("open")));close?.addEventListener("click",()=>setMenu(false));back?.addEventListener("click",()=>setMenu(false));menu?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));document.addEventListener("keydown",e=>{if(e.key==="Escape")setMenu(false)});
const reveal=[...document.querySelectorAll(".ij-reveal-left,.ij-reveal-right,.ij-reveal-up")];if(matchMedia("(prefers-reduced-motion: reduce)").matches)reveal.forEach(x=>x.classList.add("ij-in"));else{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ij-in");io.unobserve(e.target)}}),{threshold:.12});reveal.forEach(x=>io.observe(x))}
})();
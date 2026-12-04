const r=[...document.querySelectorAll(".reveal")];
const red=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(red) r.forEach(x=>x.classList.add("in"));
else{
  const o=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}
  }),{threshold:.12});
  r.forEach(x=>o.observe(x));
}

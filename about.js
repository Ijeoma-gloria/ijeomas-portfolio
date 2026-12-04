const r=[...document.querySelectorAll(".reveal")];const red=matchMedia("(prefers-reduced-motion: reduce)").matches;if(red)r.forEach(x=>x.classList.add("in"));else{let o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.12});r.forEach(x=>o.observe(x))}
const lessons=[
{label:"CHAPTER 01 / HOW I GOT HERE",title:"Computer Science → Product Design → Learning Design.",text:"I started with how technology works, moved into how people use it, and now spend a lot of time thinking about how people understand and learn through it."},
{label:"CHAPTER 02 / HOW I THINK",title:"Make the next step clearer.",text:"Whether I am designing a product or a learning experience, I keep asking the same thing: what is making this harder than it needs to be, and what would make it make sense?"},
{label:"CHAPTER 03 / OUTSIDE THE SCREEN",title:"I cook. A lot.",text:"Food, design, learning and random ideas. I like making things, testing them, and figuring out why they work — or why they absolutely do not."},
{label:"ONE VERY SMALL QUIZ",title:"What do I do when I'm not designing?",quiz:true}
];
let i=0;
const body=document.querySelector(".lessonbody"),lab=document.getElementById("lab"),ttl=document.getElementById("ttl"),txt=document.getElementById("txt");
const old=document.getElementById("next");
const nav=document.createElement("div");nav.className="lesson-nav";nav.innerHTML='<button class="back" type="button">Back</button><button class="next" type="button">Next chapter</button>';old.replaceWith(nav);
const back=nav.querySelector(".back"),next=nav.querySelector(".next");
function render(){
  const L=lessons[i];lab.textContent=L.label;ttl.textContent=L.title;
  body.querySelectorAll(".quiz-options,.quiz-feedback").forEach(x=>x.remove());
  if(L.quiz){
    txt.textContent="Pick one. I promise this is the only assessment.";
    const opts=document.createElement("div");opts.className="quiz-options";
    ["A. Cook","B. Think about design","C. Cook while thinking about design","D. Unfortunately, all of the above"].forEach((t,j)=>{const b=document.createElement("button");b.className="quiz-option";b.type="button";b.textContent=t;b.onclick=()=>{opts.querySelectorAll("button").forEach((x,k)=>x.classList.add(k===3?"correct":"wrong"));let f=document.createElement("p");f.className="quiz-feedback";f.textContent=j===3?"Correct 😭 Unfortunately, all of the above.":"Not quite. The answer is unfortunately all of the above 😭.";opts.after(f)};opts.appendChild(b)});txt.after(opts);next.textContent="Start again";
  }else{txt.textContent=L.text;next.textContent="Next chapter"}
  back.disabled=i===0;document.querySelectorAll(".tabs>*").forEach((x,j)=>{x.style.background=j===i?"#5a0b2e":"";x.style.color=j===i?"#fff":""});
}
back.onclick=()=>{if(i>0){i--;render()}};next.onclick=()=>{i=i===3?0:i+1;render()};render();

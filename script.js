const FORM_ENDPOINT = ""; // paste your Formspree link between the quotes
const $=s=>document.querySelector(s), root=document.documentElement;
const dark=()=>root.dataset.theme?root.dataset.theme==="dark":matchMedia("(prefers-color-scheme: dark)").matches;
const label=()=>$("#theme").textContent=dark()?"Light":"Dark";
$("#theme").onclick=()=>{root.dataset.theme=dark()?"light":"dark";label()};label();
const nav=$("#nav"),menu=$("#menu");
const setMenu=o=>{nav.classList.toggle("open",o);menu.setAttribute("aria-expanded",o)};
menu.onclick=()=>setMenu(!nav.classList.contains("open"));
nav.onclick=()=>setMenu(false);
const links=[...nav.querySelectorAll("a")];
function spy(){let c=links[0];for(const a of links){if($(a.getAttribute("href")).getBoundingClientRect().top<160)c=a}links.forEach(a=>a.classList.toggle("on",a===c))}
addEventListener("scroll",spy,{passive:true});spy();
document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{document.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));document.querySelectorAll("[data-kind]").forEach(c=>c.hidden=b.dataset.f!=="all"&&c.dataset.kind!==b.dataset.f)});
$("#copy").onclick=async e=>{try{await navigator.clipboard.writeText("rahafahmedcs@gmail.com");e.target.textContent="Copied"}catch{getSelection().selectAllChildren($(".mail"))}};
$("#form").onsubmit=async e=>{e.preventDefault();const f=e.target,s=$("#status");
if(!FORM_ENDPOINT){s.textContent="The form is not connected yet, so nothing was sent. Please email rahafahmedcs@gmail.com.";return}
s.textContent="Sending…";
try{const r=await fetch(FORM_ENDPOINT,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});if(!r.ok)throw 0;f.reset();s.textContent="Message sent. Thank you."}
catch{s.textContent="The message was not sent. Please email rahafahmedcs@gmail.com."}};

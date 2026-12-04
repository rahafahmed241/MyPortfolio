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

// Arabic / English toggle. To change a translation, edit it here.
const AR={
 "Hello... I am": "أهلاً... أنا",
 "View CV": "عرض السيرة الذاتية",
 "Download CV": "تحميل السيرة الذاتية",
 "Close": "إغلاق",
 "Rahaf Ahmed": "رهف أحمد",
 "Home": "الرئيسية",
 "About me": "نبذة عني",
 "Education": "التعليم",
 "Skills": "المهارات",
 "Experience": "الخبرات",
 "Services": "الخدمات",
 "Projects": "المشاريع",
 "Achievements": "الإنجازات",
 "Testimonials": "آراء العملاء",
 "Contact Us": "تواصل معنا",
 "Menu": "القائمة",
 "Dark": "داكن",
 "Light": "فاتح",
 "Frontend Web Developer": "مطورة واجهات ويب",
 "Rahaf Ahmed Abdelgalil": "رهف أحمد عبدالجليل",
 "Computer Science student at Damanhour University, building responsive web interfaces with JavaScript and React.js.": "طالبة علوم حاسب في جامعة دمنهور، أبني واجهات ويب متجاوبة باستخدام JavaScript وReact.js.",
 "View Projects": "شاهد المشاريع",
 "I'm a detail-oriented Computer Science student skilled in JavaScript, React.js and modern web standards. I have experience developing frontend components, optimizing site performance and hosting functional applications. I'm eager to join an innovative team where I can deliver impactful frontend solutions and enhance user engagement.": "أنا طالبة علوم حاسب أهتم بالتفاصيل، ولدي مهارة في JavaScript وReact.js ومعايير الويب الحديثة. لدي خبرة في تطوير مكونات الواجهات وتحسين أداء المواقع واستضافة التطبيقات. أتطلع للانضمام إلى فريق مبتكر أقدم فيه حلولاً مؤثرة للواجهات وأعزز تفاعل المستخدمين.",
 "Sep 2025 to present": "سبتمبر 2025 حتى الآن",
 "Bachelor of Computer Science": "بكالوريوس علوم الحاسب",
 "Damanhour University": "جامعة دمنهور",
 "Major: Computer Science. General grade: Excellent.": "التخصص: علوم الحاسب. التقدير العام: امتياز.",
 "Certifications": "الشهادات",
 "Jan 2026": "يناير 2026",
 "Python Programming Basics": "أساسيات البرمجة بلغة Python",
 "Mahara-Tech, Information Technology Institute (ITI) platform. Certificate of Completion.": "منصة مهارة-تك التابعة لمعهد تكنولوجيا المعلومات (ITI). شهادة إتمام.",
 "Sep 2025 to Dec 2025": "سبتمبر 2025 إلى ديسمبر 2025",
 "Algorithms & Problem Solving": "الخوارزميات وحل المشكلات",
 "Programming Advices. Logical thinking and algorithm design with flowcharts, and breaking down complex logic before coding.": "Programming Advices. التفكير المنطقي وتصميم الخوارزميات بالمخططات الانسيابية، وتبسيط المنطق المعقد قبل كتابة الكود.",
 "Frontend": "الواجهة الأمامية",
 "Backend": "الواجهة الخلفية",
 "Also": "أيضاً",
 "Problem Solving": "حل المشكلات",
 "IT & Network Fundamentals": "أساسيات تكنولوجيا المعلومات والشبكات",
 "Jul 2026 to present": "يوليو 2026 حتى الآن",
 "Frontend Web Developer Trainee": "متدربة تطوير واجهات ويب",
 "Digital Egypt Pioneers Initiative (DEPI)": "مبادرة رواد مصر الرقمية (DEPI)",
 "Enrolled in the intensive Frontend Web Development track: HTML, CSS, JavaScript and React.js.": "ملتحقة بالمسار المكثف لتطوير واجهات الويب: HTML وCSS وJavaScript وReact.js.",
 "Developed interactive, fully responsive components and application modules with React.js, HTML5 and CSS3.": "طورت مكونات ووحدات تطبيقات تفاعلية ومتجاوبة بالكامل باستخدام React.js وHTML5 وCSS3.",
 "Delivered interactive technical presentations and project pitches.": "قدمت عروضاً تقنية تفاعلية وعروضاً للمشاريع.",
 "Oct 2025 to present": "أكتوبر 2025 حتى الآن",
 "Class Leader and Academic Representative": "قائدة الدفعة والممثلة الأكاديمية",
 "Streamlined academic communication and exam organization for 200+ students through central digital channels, coordinating with professors and faculty staff.": "سهّلت التواصل الأكاديمي وتنظيم الامتحانات لأكثر من 200 طالب عبر قنوات رقمية موحدة، بالتنسيق مع الأساتذة وموظفي الكلية.",
 "Managed organization and logistics for hackathons, student competitions and faculty conferences with 150+ participants and guests.": "أدرت تنظيم ولوجستيات الهاكاثونات والمسابقات الطلابية ومؤتمرات الكلية بحضور أكثر من 150 مشاركاً وضيفاً.",
 "Landing pages": "صفحات الهبوط",
 "Responsive landing pages built with HTML5, CSS3 and Bootstrap.": "صفحات هبوط متجاوبة باستخدام HTML5 وCSS3 وBootstrap.",
 "React interfaces": "واجهات React",
 "Interactive, reusable components and application modules with React.js.": "مكونات تفاعلية قابلة لإعادة الاستخدام ووحدات تطبيقات باستخدام React.js.",
 "Web apps with JavaScript": "تطبيقات ويب بـ JavaScript",
 "Small interactive apps, such as task managers, that save data in the browser.": "تطبيقات تفاعلية صغيرة، مثل مدير المهام، تحفظ البيانات في المتصفح.",
 "All": "الكل",
 "Apps": "التطبيقات",
 "Organic Store": "متجر المنتجات العضوية",
 "A clone project: a pixel-perfect e-commerce landing page built from scratch, responsive on all screen sizes, with custom CSS animations and interactive UI components.": "مشروع محاكاة: صفحة هبوط لمتجر إلكتروني بدقة عالية مبنية من الصفر، متجاوبة مع كل الشاشات، بحركات CSS مخصصة ومكونات تفاعلية.",
 "A clone project: a responsive e-commerce landing page built from scratch, with a multi-column product layout, interactive UI states and a device-adaptive design.": "مشروع محاكاة: صفحة هبوط متجاوبة لمتجر إلكتروني مبنية من الصفر، بعرض منتجات متعدد الأعمدة وحالات تفاعلية وتصميم يتكيف مع الأجهزة.",
 "Interactive Task Manager": "مدير المهام التفاعلي",
 "A to-do list app with full create, read, update and delete, keeping tasks saved between visits with LocalStorage.": "تطبيق قائمة مهام يدعم الإضافة والعرض والتعديل والحذف، ويحفظ المهام بين الزيارات باستخدام LocalStorage.",
 "Live demo ↗": "عرض مباشر ↗",
 "Open the app ↗": "افتح التطبيق ↗",
 "Excellent general grade": "تقدير عام امتياز",
 "Computer Science, Damanhour University.": "علوم الحاسب، جامعة دمنهور.",
 "200+ students supported": "دعم أكثر من 200 طالب",
 "Organized academic communication and exams as Class Leader.": "نظمت التواصل الأكاديمي والامتحانات بصفتي قائدة الدفعة.",
 "150+ participant events": "فعاليات بأكثر من 150 مشاركاً",
 "Managed organization and logistics for hackathons, competitions and conferences.": "أدرت تنظيم ولوجستيات الهاكاثونات والمسابقات والمؤتمرات.",
 "Coming soon": "قريباً",
 "Feedback from colleagues, instructors and clients will appear here.": "ستظهر هنا آراء الزملاء والمدربين والعملاء.",
 "Contact me": "تواصل معي",
 "Have a role or a project in mind? Write to me.": "لديك وظيفة أو مشروع؟ راسلني.",
 "Copy email": "نسخ البريد",
 "Copied": "تم النسخ",
 "Damanhour, Egypt": "دمنهور، مصر",
 "Name": "الاسم",
 "Email": "البريد الإلكتروني",
 "Message": "الرسالة",
 "Send message": "إرسال الرسالة",
 "Sending…": "جارٍ الإرسال…",
 "Message sent. Thank you.": "تم إرسال الرسالة. شكراً لك.",
 "The form is not connected yet, so nothing was sent. Please email rahafahmedcs@gmail.com.": "النموذج غير متصل بعد، فلم يتم إرسال شيء. راسلني على rahafahmedcs@gmail.com.",
 "The message was not sent. Please email rahafahmedcs@gmail.com.": "لم يتم إرسال الرسالة. راسلني على rahafahmedcs@gmail.com.",
 "Rahaf Ahmed Abdelgalil, 2026": "رهف أحمد عبدالجليل، 2026"
};
const EN=Object.fromEntries(Object.entries(AR).map(([en,ar])=>[ar,en]));
let arabic=false;
function translate(){
const map=arabic?AR:EN,w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
for(let n;n=w.nextNode();){const t=n.nodeValue.trim();if(Object.hasOwn(map,t))n.nodeValue=n.nodeValue.replace(t,()=>map[t])}
}
function setLang(a){arabic=a;root.lang=a?"ar":"en";root.dir=a?"rtl":"ltr";translate();$("#lang span").textContent=a?"EN":"AR";spy()}
$("#lang").onclick=()=>{setLang(!arabic);try{localStorage.setItem("lang",root.lang)}catch{}};
// translate text the page writes later (theme label, copy button, form status)
new MutationObserver(()=>{if(arabic)translate()}).observe(document.body,{childList:true,subtree:true});
try{if(localStorage.getItem("lang")==="ar")setLang(true)}catch{}

// CV window
const cv=$("#cv");
$("#cv-open").onclick=()=>{cv.showModal();root.style.overflow="hidden"};
$("#cv-close").onclick=()=>cv.close();
cv.onclick=e=>{if(e.target===cv)cv.close()};
cv.onclose=()=>root.style.overflow="";

// typing effect under the name. Edit the job titles here.
const TITLES={en:["Frontend Web Developer","Software Engineer"],ar:["مطورة واجهات ويب","مهندسة برمجيات"]};
if(!matchMedia("(prefers-reduced-motion: reduce)").matches){
let word=0,len=0,erasing=false;
(function type(){
const t=TITLES[arabic?"ar":"en"][word];
len+=erasing?-1:1;
$("#typed").textContent=t.slice(0,len);
let wait=erasing?45:90;
if(!erasing&&len>=t.length){erasing=true;wait=1600}
else if(erasing&&len<=0){erasing=false;word=(word+1)%2;wait=400}
setTimeout(type,wait);
})();
}

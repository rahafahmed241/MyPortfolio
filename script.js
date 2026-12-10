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
 "Practiced backend development with Node.js and Express.js, including working with REST APIs.": "تدربت على تطوير الباك إند باستخدام Node.js وExpress.js، بما في ذلك العمل مع REST APIs.",
 "Build strong frontend skills fast in an intensive track, and understand the backend behind them.": "بناء مهارات قوية في الواجهات الأمامية بسرعة ضمن مسار مكثف، وفهم الباك إند الذي يقف خلفها.",
 "Still in progress: building responsive React.js components, presenting project pitches and learning the backend side.": "ما زال التدريب مستمراً: أبني مكونات React.js متجاوبة، وأقدم عروض المشاريع، وأتعلم جانب الباك إند.",
 "In practice": "عملياً",
 "Each role in three steps: challenge, action, result.": "كل دور في ثلاث خطوات: التحدي والإجراء والنتيجة.",
 "Challenge": "التحدي",
 "Action": "الإجراء",
 "Result": "النتيجة",
 "Build strong frontend skills fast, in an intensive track.": "بناء مهارات قوية في الواجهات الأمامية بسرعة ضمن مسار مكثف.",
 "Still in progress: building responsive React.js components and presenting project pitches along the way.": "ما زال التدريب مستمراً: أبني مكونات React.js متجاوبة وأقدم عروض المشاريع على طول الطريق.",
 "Keep 200+ students informed and organized, from exams to announcements.": "إبقاء أكثر من 200 طالب على اطلاع ومنظمين، من الامتحانات إلى الإعلانات.",
 "Central digital channels for 200+ students, and events with 150+ participants and guests.": "قنوات رقمية موحدة لأكثر من 200 طالب، وفعاليات بحضور أكثر من 150 مشاركاً وضيفاً.",
 "Coordination": "التنسيق",
 "Conversational": "مستوى محادثة",
 "Beginner": "مبتدئ",
 "Deployment": "النشر",
 "Native": "لغة أم",
 "Fluent": "بطلاقة",
 "Code editor": "محرر الأكواد",
 "Version control": "التحكم في الإصدارات",
 "Package manager": "مدير الحزم",
 "Python practice": "للتدرب على Python",
 "Python environment": "بيئة Python",
 "Graphics": "تصميم جرافيك",
 "Backend platform": "منصة باك إند",
 "Spoken & written": "تحدثاً وكتابة",
 "Languages I can communicate in.": "اللغات التي أستطيع التواصل بها.",
 "Arabic": "العربية",
 "English": "الإنجليزية",
 "French": "الفرنسية",
 "Server-side language": "لغة جانب الخادم",
 "Programming": "البرمجة",
 "Learning now": "أتعلمه الآن",
 "Backend, step by step": "الباك إند خطوة بخطوة",
 "Structure": "الهيكل",
 "Styling": "التنسيق",
 "Interactivity": "التفاعلية",
 "Typed JS": "جافاسكريبت مكتوبة الأنواع",
 "UI components": "مكونات الواجهة",
 "CSS framework": "إطار CSS",
 "Any screen": "أي شاشة",
 "Web": "الويب",
 "Programming basics": "أساسيات البرمجة",
 "Fundamentals": "الأساسيات",
 "UI design": "تصميم الواجهات",
 "Code hosting": "استضافة الكود",
 "Free hosting": "استضافة مجانية",
 "Logical thinking": "التفكير المنطقي",
 "With Java": "بلغة Java",
 "Relational data": "البيانات العلائقية",
 "Networking basics": "أساسيات الشبكات",
 "Class leader": "قائدة الدفعة",
 "Faculty & students": "الأساتذة والطلاب",
 "Collaboration": "التعاون",
 "Hackathons & conferences": "الهاكاثونات والمؤتمرات",
 "Technical pitches": "عروض تقنية",
 "JavaScript runtime": "بيئة تشغيل جافاسكريبت",
 "Web framework": "إطار ويب",
 "Client-server data": "بيانات العميل والخادم",
 "Skill patchwork": "نسيج المهارات",
 "Skill map": "خريطة المهارات",
 "Pick a category to see what is inside.": "اختر تصنيفاً لتعرف ما بداخله.",
 "Responsive Design": "التصميم المتجاوب",
 "Languages": "اللغات",
 "Tools & Design": "الأدوات والتصميم",
 "Core CS": "أساسيات علوم الحاسب",
 "Soft skills": "المهارات الشخصية",
 "My main track": "مساري الأساسي",
 "Currently learning": "أتعلمه حالياً",
 "What I write in": "ما أكتب به",
 "From layout to live": "من التصميم إلى النشر",
 "Under the hood": "ما تحت الغطاء",
 "Beyond the code": "ما وراء الكود",
 "Where I spend most of my time: turning designs into responsive, interactive screens.": "المكان الذي أقضي فيه معظم وقتي: تحويل التصاميم إلى شاشات متجاوبة وتفاعلية.",
 "Still growing here. I am learning how the server side works, one project at a time.": "ما زلت أنمو هنا. أتعلم كيف يعمل جانب الخادم، مشروعاً بعد مشروع.",
 "Languages I have used in projects and courses.": "لغات استخدمتها في المشاريع والكورسات.",
 "From a design file to a live page that anyone can open.": "من ملف التصميم إلى صفحة منشورة يستطيع أي شخص فتحها.",
 "The computer science that keeps my code clean and my choices sensible.": "علوم الحاسب التي تُبقي كودي نظيفاً وقراراتي سليمة.",
 "Built as a class leader: coordinating people, events and deadlines.": "اكتسبتها كقائدة دفعة: تنسيق الأشخاص والفعاليات والمواعيد.",
 "OOP": "البرمجة الكائنية",
 "Leadership": "القيادة",
 "Communication": "التواصل",
 "Teamwork": "العمل الجماعي",
 "Event Organization": "تنظيم الفعاليات",
 "Presentations": "العروض التقديمية",
 "Degree & faculty": "الدرجة والكلية",
 "Course highlights": "أبرز المواد",
 "OOP with Java": "البرمجة الكائنية بلغة Java",
 "Databases & SQL": "قواعد البيانات وSQL",
 "Data Communication": "اتصالات البيانات",
 "Computer Architecture": "معمارية الحاسب",
 "Digital Logic": "المنطق الرقمي",
 "Damanhour University · Faculty of Computers and Information": "جامعة دمنهور · كلية الحاسبات والمعلومات",
 "Bachelor of Computers and Information": "بكالوريوس الحاسبات والمعلومات",
 "Program: Computer Science": "البرنامج: علوم الحاسب",
 "Education & Certifications": "التعليم والشهادات",
 "Learning path": "مسار التعلم",
 "Academic degree": "الدرجة العلمية",
 "Major: Computer Science": "التخصص: علوم الحاسب",
 "General grade: Excellent": "التقدير العام: امتياز",
 "My certifications": "شهاداتي",
 "2 credentials": "شهادتان",
 "Jan 24, 2026": "24 يناير 2026",
 "Jan 13, 2026": "13 يناير 2026",
 "An introductory Python course from the AI Academy on ITI's Mahara-Tech platform.": "كورس تمهيدي في بايثون من أكاديمية الذكاء الاصطناعي على منصة مهارة-تك التابعة لمعهد ITI.",
 "Course duration: 1h 38m": "مدة الكورس: ساعة و38 دقيقة",
 "Level 1. Logical thinking and algorithm design, using flowcharts to plan a solution before coding.": "المستوى الأول. التفكير المنطقي وتصميم الخوارزميات باستخدام المخططات الانسيابية لتخطيط الحل قبل كتابة الكود.",
 "Certificate of Completion": "شهادة إتمام",
 "Key learnings & skills": "ما تعلمته والمهارات",
 "Programming Basics": "أساسيات البرمجة",
 "Algorithms": "الخوارزميات",
 "Flowcharts": "المخططات الانسيابية",
 "View certificate": "عرض الشهادة",
 "Download certificate": "تحميل الشهادة",
 "Certificates": "شهادات",
 "Students represented": "طالب أمثلهم",
 "Behind the code": "ما وراء الكود",
 "I craft responsive, user-friendly web interfaces that bring modern designs to life.": "أصمم واجهات ويب متجاوبة وسهلة الاستخدام تحوّل التصاميم الحديثة إلى واقع.",
 "I'm Rahaf Ahmed, a second-year Computer Science student at Damanhour University and a Frontend Web Developer trainee at DEPI.": "أنا رهف أحمد، طالبة بالسنة الثانية في علوم الحاسب بجامعة دمنهور، ومتدربة تطوير ويب في DEPI.",
 "I turn Figma layouts into working screens and build interactive pages, mainly with HTML5, CSS3, Bootstrap 5, JavaScript and React.js. I'm currently learning backend development with Node.js, Express.js and REST APIs.": "أحوّل تصاميم Figma إلى شاشات تعمل، وأبني صفحات تفاعلية باستخدام HTML5 وCSS3 وBootstrap 5 وJavaScript وReact.js بشكل أساسي. وأتعلم حالياً تطوير الواجهة الخلفية باستخدام Node.js وExpress.js وREST APIs.",
 "Whether I work solo or with a team, practical code and a clean structure come first.": "سواء كنت أعمل وحدي أو مع فريق، تأتي البرمجة العملية والتنظيم الواضح أولاً.",
 "How I work": "طريقة عملي",
 "Understand": "أفهم",
 "I break down the design and the requirements.": "أحلل التصميم والمتطلبات.",
 "Build": "أبني",
 "I write clean, adaptable code.": "أكتب كوداً نظيفاً وقابلاً للتطوير.",
 "Test": "أختبر",
 "I test that everything works and looks right across devices and browsers.": "أختبر أن كل شيء يعمل ويظهر بشكل صحيح على مختلف الأجهزة والمتصفحات.",
 "Deliver": "أسلّم",
 "I hand over organized, ready-to-use work.": "أسلّم عملاً منظماً وجاهزاً للاستخدام.",
 "Got a project or a layout in mind?": "عندك مشروع أو تصميم في بالك؟",
 "Share the details and we'll map out the best way to build it together.": "شاركني التفاصيل ونحدد معاً أفضل طريقة لتنفيذه.",
 "Let's talk": "لنتحدث",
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
Object.assign(AR,{
"Each service in two lines: the problem it solves, then the result.":"كل خدمة في سطرين: المشكلة التي تحلها، ثم النتيجة.",
"Problem":"المشكلة",
"Your idea has no page that looks right on a phone.":"فكرتك ليس لها صفحة تظهر بشكل سليم على الموبايل.",
"A fast responsive page that explains it clearly.":"صفحة سريعة ومتجاوبة تشرح فكرتك بوضوح.",
"Screens repeat the same code and are hard to update.":"الشاشات تكرر نفس الكود ويصعب تحديثها.",
"Reusable components that are easy to extend.":"مكونات قابلة لإعادة الاستخدام وسهلة التوسعة.",
"Web apps with JavaScript":"تطبيقات ويب بـ JavaScript",
"Lists, tasks or forms are still handled by hand.":"القوائم والمهام والنماذج ما زالت تُدار يدوياً.",
"A small app that remembers your data between visits.":"تطبيق صغير يتذكر بياناتك بين الزيارات.",
"Figma to code":"من Figma إلى كود",
"Turning a finished Figma layout into a working responsive page.":"تحويل تصميم Figma جاهز إلى صفحة متجاوبة تعمل.",
"A finished design with nobody to build it.":"تصميم جاهز بلا من ينفذه.",
"A page that matches the layout on every screen.":"صفحة مطابقة للتصميم على كل الشاشات.",
"View pricing plans":"شاهد الباقات والأسعار",
"Prices are quoted per project after we talk.":"يُحدد السعر لكل مشروع بعد أن نتحدث.",
"Pricing plans":"الباقات والأسعار",
"Every project is quoted after we talk":"يُحدد سعر كل مشروع بعد أن نتحدث",
"Starter":"الأساسية",
"Standard":"القياسية",
"Custom":"المخصصة",
"Custom quote":"سعر حسب المشروع",
"One focused page or a small interactive piece.":"صفحة واحدة مركزة أو عنصر تفاعلي صغير.",
"What is included":"ما تتضمنه",
"Up to 3 sections or screens":"حتى 3 أقسام أو شاشات",
"Responsive on phone and desktop":"متجاوبة على الموبايل والكمبيوتر",
"Clean HTML, CSS and JavaScript":"كود HTML وCSS وJavaScript نظيف",
"One round of revisions":"جولة تعديلات واحدة",
"Best for":"مناسبة لـ",
"A personal page, a small event or a first version.":"صفحة شخصية أو فعالية صغيرة أو نسخة أولى.",
"Request this plan":"اطلب هذه الباقة",
"A complete multi-section site or a React interface.":"موقع كامل متعدد الأقسام أو واجهة React.",
"Up to 6 sections or screens":"حتى 6 أقسام أو شاشات",
"React.js components when needed":"مكونات React.js عند الحاجة",
"Contact form setup":"إعداد نموذج التواصل",
"Two rounds of revisions":"جولتا تعديلات",
"Small businesses, projects and portfolios.":"الأعمال الصغيرة والمشاريع والبورتفوليو.",
"Something specific, like a full Figma design or a small app.":"شيء محدد، مثل تصميم Figma كامل أو تطبيق صغير.",
"Scope agreed together":"نطاق العمل نتفق عليه معاً",
"Figma layout to code":"تصميم Figma إلى كود",
"JavaScript app with saved data":"تطبيق JavaScript يحفظ البيانات",
"Organized files and delivery notes":"ملفات منظمة وملاحظات التسليم",
"Projects that do not fit the other two.":"مشاريع لا تناسبها الباقتان الأخريان.",
"Every plan is quoted individually after we talk about your project and deadline.":"تُسعّر كل باقة على حدة بعد أن نتحدث عن مشروعك وموعد التسليم."
});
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
const TITLES={en:["Frontend Web Developer","Computer Science Student"],ar:["مطورة واجهات ويب","طالبة علوم حاسب"]};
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

// Certificate window
const cw=$("#cert");
function openCert(c){
$("#cert-t").textContent=c.querySelector("h4").textContent;
$("#cert-m").textContent=c.querySelector(".issuer").textContent+" · "+c.querySelector(".cert-top .when").textContent;
$("#cert-img").src=c.dataset.img;$("#cert-img").alt=c.querySelector("h4").textContent;
$("#cert-dl").href=c.dataset.dl;
cw.showModal();root.style.overflow="hidden"}
document.querySelectorAll(".cert").forEach(c=>{c.onclick=()=>openCert(c);c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openCert(c)}}});
$("#cert-close").onclick=()=>cw.close();
cw.onclick=e=>{if(e.target===cw)cw.close()};
cw.onclose=()=>root.style.overflow="";

// Skill patchwork: category tabs
document.querySelectorAll(".tab").forEach(t=>t.onclick=()=>{
document.querySelectorAll(".tab").forEach(x=>x.setAttribute("aria-selected",x===t));
document.querySelectorAll(".gpanel").forEach(p=>p.hidden=p.id!==t.getAttribute("aria-controls"))});

// Pricing plans window
const pw=$("#plans");
$("#plans-open").onclick=()=>{pw.showModal();root.style.overflow="hidden"};
$("#plans-close").onclick=()=>pw.close();
pw.onclick=e=>{if(e.target===pw)pw.close()};
pw.onclose=()=>root.style.overflow="";
pw.querySelectorAll("[data-req]").forEach(b=>b.onclick=()=>{
const name=b.closest(".plan").querySelector("h3").textContent;
$("#m").value=arabic?`مرحباً رهف، أريد الاستفسار عن الباقة "${name}". عن مشروعي: `:`Hi Rahaf, I'd like to ask about the ${name} plan. About my project: `;
pw.close();$("#contact").scrollIntoView();$("#m").focus({preventScroll:true})});

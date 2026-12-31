
/* =====================================================
   Dr. Khalid Youssef - Shared Website Navigation
   Version: 1.0
   Purpose: One accessible side menu for all site pages
   ===================================================== */

(function () {
  "use strict";

  // Prevent duplicate menu creation
  if (document.getElementById("dk-site-menu")) return;

  const groupsAr = [
    {
      title: "الرئيسية",
      pages: [
        ["الرئيسية", "./", "house"]
      ]
    },
    {
      title: "عن الطبيب",
      pages: [
        ["السيرة الذاتية والخبرة", "experience.html"],
        ["الشهادات والدورات", "certificates.html"]
      ]
    },
    {
      title: "الخدمات الطبية",
      pages: [
        ["جراحة العظام والكسور", "bones-surgery.html"],
        ["فصل الكسور: أنواعها وعلاجها", "fractures.html"],
        ["جراحة المفاصل", "joints-surgery.html"],
        ["مناظير الركبة والكتف", "arthroscopy.html"],
        ["إصابات الملاعب", "sports-injuries.html"]
      ]
    },
    {
      title: "المكتبة الطبية",
      pages: [
        ["المعلومات الطبية", "medical-info.html"],
        ["أمراض العظام والمفاصل", "diseases.html"],
        ["English", "index-en.html"],
        ["آلام الركبة", "knee-pain.html"],
        ["خشونة الركبة", "knee-osteoarthritis.html"],
        ["ارتشاح الركبة", "knee-effusion.html"],
        ["إصابات أربطة الركبة", "knee-ligament-injuries.html"],
        ["قطع الرباط الصليبي", "acl-tear.html"],
        ["قطع الغضروف الهلالي", "meniscus-tear.html"],
        ["تغيير مفصل الركبة", "knee-replacement.html"],
        ["التهاب أوتار الركبة", "knee-tendinitis.html"],
        ["كسر صابونة الركبة", "patella-fracture.html"],
        ["ألم مقدمة الركبة", "patellofemoral-pain.html"]
      ]
    },
    {
      title: "أمراض العظام والمفاصل",
      pages: [
        ["كل أمراض العظام والمفاصل", "diseases.html"],
        ["انحشار الكتف والتهاب أوتار الكتف", "shoulder-impingement.html"],
        ["الكتف المتجمد", "frozen-shoulder.html"],
        ["خشونة مفصل الورك", "hip-osteoarthritis.html"],
        ["آلام أسفل الظهر والانزلاق الغضروفي", "back-pain-disc.html"],
        ["آلام الرقبة وخشونة الفقرات", "neck-pain.html"],
        ["ألم الأبهر بين لوحي الكتف", "abhar-pain.html"],
        ["مرفق التنس", "tennis-elbow.html"],
        ["مرفق الجولف", "golfers-elbow.html"],
        ["متلازمة النفق الرسغي", "carpal-tunnel.html"],
        ["قطع أوتار القابضة لليد", "flexor-tendon.html"],
        ["تمزق الغضروف المثلثي TFCC", "tfcc-tear.html"],
        ["كسر العظمة الزورقية في الرسغ", "scaphoid-fracture.html"],
        ["التواء الكاحل", "ankle-sprain.html"],
        ["التهاب اللفافة الأخمصية", "plantar-fasciitis.html"],
        ["هشاشة العظام", "osteoporosis.html"],
        ["تأخر نمو العظام وقصر القامة عند الأطفال", "delayed-bone-growth-children.html"],
        ["انحراف إبهام القدم", "hallux-valgus.html"],
        ["القدم المسطحة (فلات فوت)", "flat-foot.html"]
      ]
    },
    {
      title: "التأهيل والتمارين",
      pages: [
        ["التمارين العلاجية", "exercises.html"]
      ]
    },
    {
      title: "التواصل والتقييم",
      pages: [
        ["تقييم الطبيب", "rating.html"],
        ["التواصل والحجز", "./#contact"]
      ]
    }
  ];


  const isEnglish =
    (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0 ||
    /-en\.html$/.test(window.location.pathname);

  const groupsEn = [
    { title: "Home", pages: [["Home", "index-en.html"]] },
    { title: "Bone & Joint Conditions", pages: [
      ["All Bone & Joint Conditions", "diseases-en.html"],
      ["Shoulder Impingement", "shoulder-impingement-en.html"],
      ["Frozen Shoulder", "frozen-shoulder-en.html"],
      ["Hip Osteoarthritis", "hip-osteoarthritis-en.html"],
      ["Knee Osteoarthritis", "knee-osteoarthritis-en.html"],
      ["Low Back Pain & Disc", "back-pain-disc-en.html"],
      ["Neck Pain", "neck-pain-en.html"],
      ["Abhar Pain Between Shoulder Blades", "abhar-pain-en.html"],
      ["Tennis Elbow", "tennis-elbow-en.html"],
      ["Golfer's Elbow", "golfers-elbow-en.html"],
      ["Carpal Tunnel Syndrome", "carpal-tunnel-en.html"],
      ["Flexor Tendon Injuries", "flexor-tendon-en.html"],
      ["TFCC Tear (Wrist Cartilage)", "tfcc-tear-en.html"],
      ["Scaphoid Fracture of the Wrist", "scaphoid-fracture-en.html"],
      ["Ankle Sprain", "ankle-sprain-en.html"],
      ["Plantar Fasciitis", "plantar-fasciitis-en.html"],
      ["Osteoporosis", "osteoporosis-en.html"],
      ["Delayed Bone Growth & Short Stature in Children", "delayed-bone-growth-children-en.html"],
      ["Hallux Valgus (Bunion)", "hallux-valgus-en.html"],
      ["Flat Foot (Pes Planus)", "flat-foot-en.html"],
      ["ACL Tear", "acl-tear-en.html"],
      ["Meniscus Tear", "meniscus-tear-en.html"],
      ["Knee Pain", "knee-pain-en.html"],
      ["Knee Swelling & Effusion", "knee-effusion-en.html"],
      ["Knee Ligament Injuries", "knee-ligament-injuries-en.html"],
      ["Patellar Tendinitis", "knee-tendinitis-en.html"],
      ["Front Knee Pain", "patellofemoral-pain-en.html"],
      ["Patella Fracture", "patella-fracture-en.html"],
      ["Knee Replacement", "knee-replacement-en.html"],
      ["Arthroscopy", "arthroscopy-en.html"],
      ["Bone & Fracture Surgery", "bones-surgery-en.html"],
      ["Fractures Chapter", "fractures-en.html"],
      ["Joint Surgery", "joints-surgery-en.html"],
      ["Sports Injuries", "sports-injuries-en.html"]
    ]},
    { title: "Rehabilitation", pages: [["Therapeutic Exercises", "exercises-en.html"], ["Experience", "experience-en.html"], ["Certificates", "certificates-en.html"], ["Medical Information", "medical-info-en.html"], ["Rate Us", "rating-en.html"], ["Privacy", "privacy-en.html"]] },
    { title: "Language", pages: [["العربية", "./"]] }
  ];

  const groups = isEnglish ? groupsEn : groupsAr;

  // Shared menu styling
  const style = document.createElement("style");

  style.textContent = `
    #dk-menu-button {
      position: fixed;
      top: 18px;
      left: 18px;
      z-index: 10002;
      width: 52px;
      height: 52px;
      border: 1px solid #dce5e8;
      border-radius: 14px;
      background: #ffffff;
      color: #145d63;
      box-shadow: 0 4px 18px rgba(0,0,0,.13);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: .2s ease;
    }

    #dk-menu-button:hover {
      background: #edf6f6;
      transform: translateY(-2px);
    }

    #dk-menu-button svg {
      width: 26px;
      height: 26px;
    }

    #dk-menu-overlay {
      position: fixed;
      inset: 0;
      z-index: 10003;
      background: rgba(12, 27, 35, .48);
      opacity: 0;
      visibility: hidden;
      transition: .25s ease;
    }

    #dk-menu-overlay.dk-open {
      opacity: 1;
      visibility: visible;
    }

    #dk-site-menu {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      z-index: 10004;
      width: min(350px, 88vw);
      background: #ffffff;
      color: #263238;
      box-shadow: 8px 0 35px rgba(0,0,0,.16);
      transform: translateX(-105%);
      transition: transform .28s ease;
      display: flex;
      flex-direction: column;
      direction: rtl;
      text-align: right;
      font-family: "Segoe UI", Tahoma, Arial, sans-serif;
    }

    #dk-site-menu.dk-open {
      transform: translateX(0);
    }

    #dk-menu-header {
      padding: 22px 20px 17px;
      background: #145d63;
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    #dk-menu-header strong {
      display: block;
      font-size: 17px;
      line-height: 1.6;
    }

    #dk-menu-header small {
      display: block;
      font-size: 12px;
      opacity: .85;
    }

    #dk-menu-close {
      width: 38px;
      height: 38px;
      border: 1px solid rgba(255,255,255,.4);
      border-radius: 10px;
      background: transparent;
      color: white;
      font-size: 24px;
      cursor: pointer;
    }

    #dk-menu-content {
      overflow-y: auto;
      padding: 12px 15px 28px;
      overscroll-behavior: contain;
    }

    .dk-menu-group {
      margin: 7px 0 15px;
    }

    .dk-menu-group-title {
      color: #145d63;
      font-size: 14px;
      font-weight: 700;
      padding: 8px 9px;
      border-bottom: 1px solid #e7eeee;
      margin-bottom: 5px;
    }

    .dk-menu-link {
      display: block;
      padding: 9px 11px;
      margin: 3px 0;
      border-radius: 9px;
      color: #35464c;
      text-decoration: none;
      font-size: 14px;
      line-height: 1.6;
      transition: .15s ease;
    }

    .dk-menu-link:hover,
    .dk-menu-link:focus-visible {
      background: #edf5f5;
      color: #0f555a;
    }

    .dk-menu-link.dk-active {
      background: #e1f0ef;
      color: #0e5559;
      font-weight: 700;
      border-right: 3px solid #176b70;
    }

    body.dk-menu-visible {
      overflow: hidden;
    }

    @media (max-width: 600px) {
      #dk-menu-button {
        top: 12px;
        left: 12px;
        width: 46px;
        height: 46px;
        border-radius: 12px;
      }

      #dk-menu-header {
        padding-top: 18px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #dk-site-menu,
      #dk-menu-overlay,
      #dk-menu-button {
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);
  if (isEnglish) {
    const enStyle = document.createElement("style");
    enStyle.textContent = "#dk-site-menu{direction:ltr;text-align:left}.dk-menu-link.dk-active{border-right:none;border-left:3px solid #176b70}";
    document.head.appendChild(enStyle);
  }

  // Create menu button
  const button = document.createElement("button");
  button.id = "dk-menu-button";
  button.type = "button";
  button.setAttribute("aria-label", isEnglish ? "Open site menu" : "فتح قائمة الموقع");
  button.setAttribute("aria-expanded", "false");
  button.setAttribute("aria-controls", "dk-site-menu");

  button.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2.2"
         stroke-linecap="round">
      <path d="M4 6h16M4 12h16M4 18h16"/>
    </svg>
  `;

  // Create overlay
  const overlay = document.createElement("div");
  overlay.id = "dk-menu-overlay";

  // Create menu panel
  const menu = document.createElement("aside");
  menu.id = "dk-site-menu";
  menu.setAttribute("aria-label", isEnglish ? "Main navigation menu" : "قائمة التنقل الرئيسية");

  const header = document.createElement("div");
  header.id = "dk-menu-header";

  header.innerHTML = isEnglish ? `
    <div>
      <strong>Dr. Khalid Youssef</strong>
      <small>Orthopedic &amp; Joint Surgery</small>
    </div>
    <button id="dk-menu-close" type="button"
            aria-label="Close menu">×</button>
  ` : `
    <div>
      <strong>د. خالد حسن السعيد يوسف</strong>
      <small>جراحة العظام والمفاصل</small>
    </div>
    <button id="dk-menu-close" type="button"
            aria-label="إغلاق القائمة">×</button>
  `;

  const content = document.createElement("nav");
  content.id = "dk-menu-content";
  content.setAttribute("aria-label", isEnglish ? "Site pages" : "صفحات الموقع");

  const currentFile =
    window.location.pathname.split("/").pop() || "index.html";

  // Build all menu groups and links
  groups.forEach(function (group) {
    const section = document.createElement("section");
    section.className = "dk-menu-group";

    const title = document.createElement("div");
    title.className = "dk-menu-group-title";
    title.textContent = group.title;

    section.appendChild(title);

    group.pages.forEach(function (page) {
      const link = document.createElement("a");

      link.className = "dk-menu-link";
      link.href = page[1];
      link.textContent = page[0];

      const targetFile = page[1].split("#")[0];

      if (targetFile === currentFile) {
        link.classList.add("dk-active");

        if (page[1] === currentFile) {
          link.setAttribute("aria-current", "page");
        }
      }

      section.appendChild(link);
    });

    content.appendChild(section);
  });

  // Assemble menu
  menu.appendChild(header);
  menu.appendChild(content);

  document.body.appendChild(button);
  document.body.appendChild(overlay);
  document.body.appendChild(menu);

  const closeButton = document.getElementById("dk-menu-close");

  // Open menu
  function openMenu() {
    menu.classList.add("dk-open");
    overlay.classList.add("dk-open");
    document.body.classList.add("dk-menu-visible");

    button.setAttribute("aria-expanded", "true");
    closeButton.focus();
  }

  // Close menu
  function closeMenu() {
    menu.classList.remove("dk-open");
    overlay.classList.remove("dk-open");
    document.body.classList.remove("dk-menu-visible");

    button.setAttribute("aria-expanded", "false");
    button.focus();
  }

  button.addEventListener("click", openMenu);
  closeButton.addEventListener("click", closeMenu);
  overlay.addEventListener("click", closeMenu);

  // Close with Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("dk-open")) {
      closeMenu();
    }
  });

  // Close after selecting a page
  content.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });


  /* ===== Site keyword search (Arabic / English, all pages) ===== */
  const dkSearchIndex = {"ar":[{"t": "القدم المسطحة (فلات فوت): الأعراض والعلاج والتمارين", "u": "flat-foot.html", "d": "اختفاء قوس القدم عند الأطفال والبالغين، المرنة والصلبة، الدعامات والجراحة وتمارين تقوية القوس.", "k": "القدم المسطحة فلات فوت علاج الفلات فوت تمارين القدم المسطحة قوس القدم انهيار قوس القدم فرشة طبية دعامة قوس القدم ألم قوس القدم"},{"t": "تأخر نمو العظام وقصر القامة عند الأطفال: عمر العظام وهرمون النمو وعمليات الطول", "u": "delayed-bone-growth-children.html", "d": "علامات تأخر النمو، الطفل بيطول كام سم في السنة، عمر العظام في الرسغ والركبة، التحاليل، حقن هرمون النمو، وعمليات تطويل العظام.", "k": "تأخر نمو العظام عند الأطفال قصر القامة تأخر النمو عمر العظام سرعة النمو صفائح النمو هرمون النمو حقن هرمون النمو تأخر البلوغ تطويل العظام عملية زيادة الطول"},{"t": "كسر العظمة الزورقية في الرسغ Scaphoid: العلاج التحفظي والعملية والمضاعفات والتأهيل", "u": "scaphoid-fracture.html", "d": "ألم الرسغ من ناحية الإبهام بعد وقعة: تشخيص كسر الزورقية وعلاجه بالجبيرة أو مسمار التثبيت ومضاعفات عدم الالتئام وتمارين التأهيل.", "k": "كسر العظمة الزورقية الزورقي كسر الزورقي Scaphoid ألم الرسغ من ناحية الإبهام علاج كسر الزورقية جبيرة الزورقية عملية الزورقية عدم التئام الزورقية النخر اللاوعائي تمارين تأهيل الزورقية"},{"t": "تمزق الغضروف المثلثي TFCC في الرسغ: الأسباب والعلاج والجراحة والتمارين", "u": "tfcc-tear.html", "d": "ألم الرسغ من ناحية الخنصر وطقطقة عند اللف: أسباب تمزق TFCC وعلاجه بالجبيرة أو منظار الرسغ وتمارين التأهيل.", "k": "تمزق الغضروف المثلثي TFCC غضروف الرسغ ألم الرسغ من ناحية الخنصر علاج TFCC جراحة TFCC منظار الرسغ تمارين TFCC طقطقة الرسغ ألم الرسغ عند اللف"},{"t": "ألم الأبهر بين لوحي الكتف: الأسباب والعلاج والتمارين", "u": "abhar-pain.html", "d": "ألم الأبهر وألم بين الكتفين: العضلات المشاركة، هل هو خطير، الفرق عن ألم القلب، العلاج وتمارين الأبهر في البيت.", "k": "ألم الأبهر الم الابهر علاج ألم الأبهر تمارين الأبهر ألم بين لوحي الكتف ألم بين الكتفين شد عضلي بين الكتفين الأبهر والقلب هل ألم الأبهر خطير أسباب ألم الأبهر ألم أعلى الظهر"},{"t":"قطع الرباط الصليبي الأمامي | العلاج والتأهيل","u":"acl-tear.html","d":"دليل طبي عن قطع الرباط الصليبي الأمامي: الأعراض والتشخيص والعلاج الجراحي والتحفظي وبرنامج التأهيل قبل وبعد العملية مع د. خالد حسن السعيد يوسف.","k":"قطع الرباط الصليبي الأمامي ما هو الرباط الصليبي الأمامي؟ كيف تحدث إصابة الرباط الصليبي؟ أعراض قطع الرباط الصليبي كيف يتم تشخيص الإصابة؟ هل كل قطع في الرباط الصليبي يحتاج إلى عملية؟ التأهيل قبل عملية الرباط الصليبي التأهيل بعد عملية الرباط الصليبي أمثلة على تمارين التأهيل متى يجب مراجعة الطبيب؟ أسئلة شائعة عن الرباط الصليبي تعاني من إصابة أو عدم ثبات في الركبة؟ مصادر طبية موثوقة فيديو تمارين التأهيل "},{"t":"التواء الكاحل: الأعراض والعلاج","u":"ankle-sprain.html","d":"التواء الكاحل هو إصابة أربطة الكاحل الخارجية غالبًا عند انقلاب القدم للداخل، ويتراوح من شد بسيط إلى قطع كامل.","k":"التواء الكاحل الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"دكتور مناظير ركبة وكتف في خميس مشيط","u":"arthroscopy.html","d":"","k":"د. خالد حسن السعيد يوسف دكتور مناظير الركبة والكتف في خميس مشيط جراحة المناظير للركبة والكتف مع د. خالد يوسف الحالات والإجراءات المرتبطة بجراحة المناظير أسئلة شائعة عن منظار الركبة والكتف تعرف على خدمات وخبرات د. خالد يوسف تحتاج إلى تقييم لحالة الركبة أو الكتف؟ تمارين التأهيل "},{"t":"آلام أسفل الظهر والانزلاق الغضروفي: الأعراض والعلاج","u":"back-pain-disc.html","d":"معظم آلام أسفل الظهر عضلية وتتحسن بالحركة والتمارين، بينما يحدث الانزلاق الغضروفي عندما يضغط جزء من الغضروف على عصب فيسبب ألمًا ممتدًا للساق.","k":"آلام أسفل الظهر والانزلاق الغضروفي الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"جراحة العظام والكسور في خميس مشيط","u":"bones-surgery.html","d":"جراحة العظام والكسور بأحدث التقنيات مع د. خالد حسن السعيد يوسف - أفضل أخصائي جراحة عظام في خميس مشيط. علاج الكسور البسيطة والمعقدة باستخدام أحدث الأساليب الجراحية.","k":"د. خالد حسن السعيد يوسف أخصائي أول جراحة العظام والمفاصل جراحة العظام والكسور جراحة العظام والكسور مع د. خالد يوسف في خميس مشيط أسئلة شائعة عن جراحة العظام والكسور تمارين التأهيل جراحة العظام, علاج الكسور, دكتور عظام, كسور العظام, تثبيت الكسور, مسامير عظام, شرائح عظام, جراحة عظام خميس مشيط, دكتور خالد يوسف, كسور المفاصل"},{"t":"متلازمة النفق الرسغي: الأعراض والعلاج","u":"carpal-tunnel.html","d":"تحدث متلازمة النفق الرسغي عندما ينضغط العصب الأوسط في الرسغ، فيسبب تنميلًا في الإبهام والسبابة والوسطى خاصة ليلًا.","k":"متلازمة النفق الرسغي الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"شهادات ودورات د. خالد حسن السعيد يوسف | جراحة العظام والركبة والكتف والمفاصل","u":"certificates.html","d":"الشهادات والدورات التدريبية والمؤتمرات الطبية للدكتور خالد حسن السعيد يوسف في جراحة العظام والكسور والركبة والكتف والورك والمناظير واستبدال المفاصل.","k":"د. خالد حسن السعيد يوسف الشهادات والدورات التدريبية في جراحة العظام الشهادات والدورات والمؤتمرات الموثقة المؤتمرات الدولية لجراحة العظام دورات جراحة الركبة والمفاصل جراحة الكتف والمناظير جراحة الورك وإعادة بناء المفاصل جراحة العمود الفقري إصابات العظام والكسور والـ Trauma شهادات التقدير مجالات الخبرة والتدريب مجالات التخصص والتدريب تعرف على الخبرات المهنية للدكتور خالد شهادات دكتور عظام, دورات جراحة العظام, دورات جراحة الركبة, دورات جراحة الكتف, دورات جراحة الورك, دورات المناظير, دورات إصابات الملاعب, دورات الكسور, جراحة المفاصل, استبدال مفصل الركبة, استبدال مفصل الورك, جراحة الكتف, جراحة الرك"},{"t":"أمراض العظام والمفاصل","u":"diseases.html","d":"دليل أمراض العظام والمفاصل: الكتف والورك والظهر والرقبة والمرفق والرسغ والكاحل والقدم والركبة، الأعراض والعلاج مع د. خالد يوسف في خميس مشيط وأبها.","k":"أمراض العظام والمفاصل "},{"t":"تمارين علاجية للعظام والمفاصل والركبة والظهر | خميس مشيط","u":"exercises.html","d":"","k":"د. خالد حسن السعيد يوسف أخصائي أول جراحة العظام والمفاصل - مركز الثمال الطبي لجراحات اليوم الواحد تمارين علاجية لمشاكل العظام والمفاصل د. خالد حسن السعيد يوسف كيف تستفيد من صفحة التمارين؟ تقييم مركز الثمال لجراحات اليوم الواحد التمارين العلاجية هل التمارين وحدها كافية لحالتك؟ أسئلة شائعة عن التمارين العلاجية التمرين خطوة... والتشخيص الصحيح هو الأساس "},{"t":"أخصائي أول جراحة العظام في خميس مشيط","u":"experience.html","d":"","k":"د. خالد حسن السعيد يوسف خبرات ومؤهلات د. خالد حسن السعيد يوسف نبذة مهنية عن د. خالد حسن السعيد يوسف أخصائي أول جراحة العظام الخبرات المهنية في جراحة العظام المؤهلات العلمية والتخصصية مجالات التخصص والخبرة في جراحة العظام المؤتمرات والدورات التدريبية اللغات والمهارات د. خالد حسن السعيد يوسف في خميس مشيط وعسير تعرف على الشهادات والدورات التدريبية "},{"t":"قطع أوتار القابضة لليد (Flexor Tendon): العلاج والتأهيل","u":"flexor-tendon.html","d":"قطع وتر اليد القابض يمنع ثني الإصبع ويحتاج تقييمًا عاجلًا. تعرّف على الأعراض والإسعافات الأولية وعملية إصلاح الوتر القابض ومراحل التأهيل وتمارين ما بعد العملية.","k":"قطع أوتار القابضة لليد (Flexor Tendon Injury) أين يحدث القطع؟ مناطق الوتر القابض باختصار الأسباب الأعراض الإسعافات الأولية: ماذا تفعل فورًا؟ التشخيص العلاج وعملية إصلاح الوتر القابض التأهيل بعد عملية وتر اليد وتمارينه المضاعفات المحتملة علامات الخطر: راجع فورًا إذا ظهرت أسئلة شائعة "},{"t":"فصل الكسور: أنواعها وعلاجها التحفظي والجراحي والتأهيل","u":"fractures.html","d":"فصل شامل عن كسور أجزاء الجسم المختلفة: الأعراض، العلاج التحفظي، الجراحة والتثبيت، وتمارين التأهيل بالعربي والإنجليزي، مع د. خالد يوسف أخصائي أول جراحة العظام.","k":"فصل الكسور: كسور أجزاء الجسم المختلفة وعلاجها اختر مكان الكسر كسر الترقوة كسر أعلى عظمة العضد (قرب الكتف) كسر جسم عظمة العضد كسور حول الكوع كسر عظمتي الساعد (الكعبرة والزند) كسر أسفل الكعبرة (الرسغ) كسور اليد والأصابع كسور الحوض كسر عنق الفخذ وكسور أعلى الفخذ (الورك) كسر جسم عظمة الفخذ كسور حول الركبة (أسفل الفخذ وأعلى الساق والصابونة) كسر عظمتي الساق (الظنبوب والشظية) "},{"t":"الكتف المتجمد: الأعراض والعلاج","u":"frozen-shoulder.html","d":"الكتف المتجمد هو تيبس مؤلم في مفصل الكتف يحد من الحركة في كل الاتجاهات، ويمر بمراحل متتابعة من الألم ثم التيبس ثم التحسن التدريجي.","k":"الكتف المتجمد الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"مرفق الجولف: الأعراض والعلاج","u":"golfers-elbow.html","d":"مرفق الجولف هو إجهاد أوتار العضلات القابضة في الجهة الداخلية للمرفق، ويسبب ألمًا مع ثني الرسغ والإمساك القوي.","k":"مرفق الجولف الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"انحراف إبهام القدم: الأعراض والعلاج","u":"hallux-valgus.html","d":"انحراف إبهام القدم هو ميل الإبهام نحو باقي الأصابع مع بروز عظمي في جانب القدم، وقد يسبب ألمًا مع الأحذية الضيقة.","k":"انحراف إبهام القدم الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"خشونة مفصل الورك: الأعراض والعلاج","u":"hip-osteoarthritis.html","d":"خشونة الورك هي تآكل تدريجي في غضروف مفصل الورك يسبب ألمًا في الفخذ أو الأربية وتيبسًا يحد من المشي والحركة.","k":"خشونة مفصل الورك الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"أخصائي أول عظام في خميس مشيط","u":"index.html","d":"د. خالد حسن السعيد يوسف، أخصائي أول جراحة العظام في خميس مشيط. معلومات عن الكسور وإصابات الملاعب وآلام الركبة والمفاصل والمناظير والحقن المفصلي، مع إمكانية الحجز عبر واتساب.","k":"د. خالد حسن السعيد يوسف أخصائي أول جراحة العظام والمفاصل د. خالد حسن السعيد يوسف دكتور عظام في خميس مشيط وأبها أخصائي أول جراحة العظام والمفاصل والكسور وإصابات الملاعب دكتور عظام في خميس مشيط وأخصائي عظام في أبها وعسير خدمات جراحة العظام والمفاصل في خميس مشيط وأبها لماذا يختار المرضى د. خالد كدكتور عظام في خميس مشيط؟ دكتور عظام في خميس مشيط وأبها وعسير أسئلة شائعة عن دكتور العظام وجراحة المفاصل التمارين العلاجية للعظام والمفاصل فيديوهات طبية عن العظام والمفاصل تقييمات المرضى حجز موعد مع د. خالد حسن السعيد يوسف دكتور عظام في خميس مشيط "},{"t":"جراحة المفاصل والركبة والورك في خميس مشيط","u":"joints-surgery.html","d":"","k":"د. خالد حسن السعيد يوسف أخصائي أول جراحة العظام والمفاصل جراحة المفاصل والركبة والورك في خميس مشيط جراحة المفاصل مع د. خالد يوسف في خميس مشيط أسئلة شائعة عن جراحة المفاصل والركبة والورك تمارين التأهيل "},{"t":"تورم وارتشاح الركبة: الأسباب والأعراض والعلاج","u":"knee-effusion.html","d":"تعرف على أسباب تورم وارتشاح مفصل الركبة، الأعراض، طرق التشخيص والعلاج، ومتى يكون تورم الركبة علامة تستدعي التقييم الطبي العاجل.","k":"تورم وارتشاح مفصل الركبة ما هو ارتشاح مفصل الركبة؟ ما أسباب تورم وارتشاح الركبة؟ ما أعراض ارتشاح الركبة؟ متى يكون تورم الركبة خطيرًا؟ كيف يتم تشخيص ارتشاح الركبة؟ ما علاج ارتشاح الركبة؟ هل يمكن أن يختفي ارتشاح الركبة من تلقاء نفسه؟ هل ارتشاح الركبة يعني الحاجة إلى عملية؟ أسئلة شائعة عن ارتشاح الركبة متى يجب زيارة طبيب العظام؟ مراجع طبية موثوقة هل تعاني من تورم أو ارتشاح الركبة؟ تمارين التأهيل تورم الركبة, ارتشاح الركبة, ماء على الركبة, أسباب تورم الركبة, علاج ارتشاح الركبة, دكتور عظام"},{"t":"إصابات أربطة الركبة: الأسباب والأعراض والعلاج","u":"knee-ligament-injuries.html","d":"تعرف على إصابات أربطة الركبة، الرباط الجانبي الداخلي والخارجي والرباط الصليبي الخلفي، وأعراضها وطرق التشخيص والعلاج.","k":"إصابات أربطة الركبة ما هي أربطة الركبة؟ أولًا: إصابة الرباط الجانبي الداخلي MCL ثانيًا: إصابة الرباط الجانبي الخارجي LCL ثالثًا: إصابة الرباط الصليبي الخلفي PCL ماذا عن إصابة الرباط الصليبي الأمامي ACL؟ درجات إصابات الأربطة كيف يتم تشخيص إصابات أربطة الركبة؟ ما الإسعافات الأولية بعد إصابة أربطة الركبة؟ متى تكون الجراحة ضرورية؟ هل يمكن العودة إلى الرياضة بعد إصابة الأربطة؟ متى يجب مراجعة طبيب العظام؟ أسئلة شائعة مراجع طبية موثوقة إصابات أربطة الركبة, الرباط الجانبي الداخلي, الرباط الجانبي الخارجي, الرباط الصليبي الخلفي, علاج إصابات الركبة"},{"t":"خشونة الركبة: الأسباب والعلاج والتأهيل","u":"knee-osteoarthritis.html","d":"تعرف على خشونة مفصل الركبة وأسبابها وأعراضها وطرق العلاج والحقن المفصلي والتأهيل والعلاج الطبيعي مع د. خالد حسن السعيد يوسف في مجمع الثمال الطبي.","k":"خشونة مفصل الركبة شاهد الفيديو: علاج خشونة الركبة — الأسباب والأعراض وخيارات العلاج ما هي خشونة الركبة؟ كيف تبدو الركبة الطبيعية مقارنة بالركبة المصابة بالخشونة؟ ما أسباب خشونة الركبة؟ أعراض خشونة الركبة كيف يتم تشخيص خشونة الركبة؟ طرق علاج خشونة الركبة التأهيل والعلاج الطبيعي لخشونة الركبة تحتاج إلى برنامج تأهيل مناسب لحالتك؟ متى تحتاج إلى مراجعة الطبيب؟ أسئلة شائعة عن خشونة الركبة هل تعاني من ألم أو خشونة في الركبة؟ مراجع ومصادر طبية خشونة الركبة, علاج خشونة الركبة, تمارين الركبة, تأهيل الركبة, الحقن المفصلي, دكتور عظام خميس مشيط, د خالد يوسف"},{"t":"آلام الركبة: دليل الأسباب والإصابات والعلاج","u":"knee-pain.html","d":"دليل مبسط لآلام وإصابات الركبة: خشونة، أربطة، غضروف، التهاب أوتار، تورم، كسور الصابونة وتغيير المفصل. معلومات تثقيفية من د. خالد حسن السعيد يوسف، أخصائي جراحة العظام في خميس مشيط.","k":"آلام وإصابات الركبة الألم والخشونة والتورم الأربطة والغضاريف الكسور والجراحة تمارين التأهيل "},{"t":"تغيير مفصل الركبة: متى نحتاج إلى العملية؟","u":"knee-replacement.html","d":"دليل شامل عن عملية تغيير مفصل الركبة، دواعي الجراحة، أنواع المفاصل الصناعية، التحضير للعملية، فترة التعافي والمضاعفات المحتملة.","k":"عملية تغيير مفصل الركبة ما هي عملية تغيير مفصل الركبة؟ متى نحتاج إلى تغيير مفصل الركبة؟ هل كل مريض يعاني من خشونة الركبة يحتاج إلى عملية؟ أنواع عمليات تغيير مفصل الركبة كيف يتم اختيار المفصل الصناعي المناسب؟ ما الفحوصات المطلوبة قبل العملية؟ كيف يتم التحضير لعملية تغيير المفصل؟ كيف تتم عملية تغيير مفصل الركبة؟ كم تستغرق عملية تغيير مفصل الركبة؟ متى يستطيع المريض الوقوف والمشي بعد العملية؟ مراحل التعافي بعد تغيير مفصل الركبة هل يعود المريض إلى المشي الطبيعي بعد العملية؟ ما المضاعفات المحتملة للعملية؟ تغيير مفصل الركبة, عملية تغيير مفصل الركبة, مفصل الركبة الصناعي, خشونة الركبة المتقدمة, استبدال"},{"t":"التهاب وتر الصابونة وأوتار الركبة","u":"knee-tendinitis.html","d":"تعرف على اعتلال وتر الصابونة والتهاب أوتار الركبة: الأسباب والأعراض والتشخيص والعلاج والتمارين التأهيلية.","k":"التهاب وتر الصابونة وأوتار الركبة ما وظيفة أوتار الركبة الأمامية؟ ما الفرق بين اعتلال وتر الصابونة والتهاب وتر العضلة الرباعية؟ ما أسباب اعتلال أوتار الركبة؟ ما الأعراض الشائعة؟ كيف يتم التشخيص؟ ما طرق العلاج؟ ما الفرق بين اعتلال الوتر وقطع الوتر؟ متى يجب مراجعة طبيب العظام؟ أسئلة شائعة مصادر طبية موثوقة هل تعاني من ألم حول الصابونة؟ تمارين التأهيل "},{"t":"معلومات طبية عن العظام والمفاصل يوسف - دكتور عظام خميس مشيط","u":"medical-info.html","d":"","k":"د. خالد حسن السعيد يوسف المعلومات الطبية عن العظام والمفاصل معلومات طبية موثوقة عن جراحة العظام والمفاصل هشاشة العظام: الأعراض والأسباب وطرق العلاج التهاب المفاصل: الأعراض والأنواع وطرق العلاج إصابة الرباط الصليبي الأمامي: الأعراض والعلاج أسئلة شائعة عن أمراض وإصابات العظام "},{"t":"قطع الغضروف الهلالي للركبة | العلاج والتأهيل","u":"meniscus-tear.html","d":"تعرف على قطع الغضروف الهلالي وأعراضه وأنواعه وعلاجه بالمنظار والعلاج التحفظي وتمارين التأهيل مع د. خالد حسن السعيد يوسف.","k":"قطع الغضروف الهلالي للركبة ما هو الغضروف الهلالي؟ كيف يحدث قطع الغضروف الهلالي؟ أنواع قطع الغضروف الهلالي أعراض قطع الغضروف الهلالي كيف يتم تشخيص قطع الغضروف الهلالي؟ علاج قطع الغضروف الهلالي التأهيل والعلاج الطبيعي التأهيل بعد منظار الغضروف الهلالي متى يجب مراجعة الطبيب؟ أسئلة شائعة تعاني من ألم أو قطع في الغضروف الهلالي؟ مصادر طبية موثوقة تمارين التأهيل "},{"t":"آلام الرقبة وخشونة فقرات الرقبة: الأعراض والعلاج","u":"neck-pain.html","d":"آلام الرقبة شائعة مع الجلوس الطويل واستخدام الهاتف، وخشونة فقرات الرقبة هي تغيرات تنكسية طبيعية مع التقدم في العمر قد تسبب ألمًا وتيبسًا.","k":"آلام الرقبة وخشونة فقرات الرقبة الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"هشاشة العظام: الأعراض والعلاج","u":"osteoporosis.html","d":"هشاشة العظام هي ضعف كثافة العظام وقوتها بما يزيد خطر الكسور، وغالبًا لا تسبب أعراضًا حتى يحدث كسر بعد سقوط بسيط.","k":"هشاشة العظام الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"كسر صابونة الركبة: الأعراض والعلاج والتثبيت الجراحي","u":"patella-fracture.html","d":"تعرف على كسور صابونة الركبة، أسبابها وأنواعها وطرق تشخيصها، ومتى يمكن علاجها تحفظيًا ومتى تحتاج إلى تثبيت جراحي.","k":"كسر صابونة الركبة (Patella Fracture) ما وظيفة صابونة الركبة؟ ما أسباب كسر صابونة الركبة؟ ما أعراض كسر صابونة الركبة؟ أنواع كسور صابونة الركبة كيف يتم تشخيص كسر الرضفة؟ متى يمكن علاج كسر صابونة الركبة بدون جراحة؟ متى يحتاج كسر الرضفة إلى عملية جراحية؟ ما طرق التثبيت الجراحي لكسر صابونة الركبة؟ هل يتم استئصال جزء من صابونة الركبة؟ ما مضاعفات كسر صابونة الركبة؟ متى يبدأ المشي بعد عملية تثبيت كسر الرضفة؟ التأهيل والعلاج الطبيعي بعد كسر صابونة الركبة متى يلتئم كسر صابونة الركبة؟ كسر صابونة الركبة, كسر الرضفة, Patella Fracture, تثبيت كسر الرضفة, علاج كسر الركبة, جراحة العظام"},{"t":"ألم مقدمة الركبة ومشكلات الصابونة","u":"patellofemoral-pain.html","d":"تعرف على أسباب ألم مقدمة الركبة ومتلازمة الألم الرضفي الفخذي ومشكلات غضروف الصابونة والأعراض والتشخيص والعلاج.","k":"ألم مقدمة الركبة ومشكلات الصابونة ما هي متلازمة الألم الرضفي الفخذي؟ ما أسباب ألم مقدمة الركبة؟ ما الأعراض الشائعة؟ ما الفرق بين ألم الصابونة وخشونة الركبة؟ كيف يتم التشخيص؟ ما العلاج المناسب؟ متى تحتاج إلى مراجعة طبيب العظام؟ أسئلة شائعة مصادر طبية موثوقة هل تعاني من ألم مقدمة الركبة؟ تمارين التأهيل "},{"t":"التهاب اللفافة الأخمصية وشوكة القدم: الأعراض والعلاج","u":"plantar-fasciitis.html","d":"التهاب اللفافة الأخمصية هو ألم في باطن الكعب بسبب إجهاد الرباط الممتد أسفل القدم، ويكون أسوأ مع أول خطوات في الصباح.","k":"التهاب اللفافة الأخمصية وشوكة القدم الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"الخصوصية والتنبيه الطبي","u":"privacy.html","d":"سياسة الخصوصية والتنبيه الطبي لموقع د. خالد حسن السعيد يوسف، أخصائي أول جراحة العظام والمفاصل في خميس مشيط وأبها.","k":"الخصوصية والتنبيه الطبي التنبيه الطبي البيانات التي نجمعها مشاركة البيانات التواصل "},{"t":"تقييم د. خالد حسن السعيد يوسف | أخصائي أول جراحة العظام","u":"rating.html","d":"شارك بتقييم تجربتك مع د. خالد حسن السعيد يوسف، أخصائي أول جراحة العظام والكسور والمفاصل في خميس مشيط.","k":"د. خالد حسن السعيد يوسف أخصائي أول جراحة العظام والكسور والمفاصل والمناظير والحقن المفصلي الدكتور خالد حسن السعيد ساعد الآخرين في اختيار الطبيب المناسب "},{"t":"انحشار الكتف والتهاب أوتار الكتف: الأعراض والعلاج","u":"shoulder-impingement.html","d":"يحدث انحشار الكتف عندما تنضغط أوتار الكتف الدوارة بين عظام الكتف أثناء رفع الذراع، فيسبب ألمًا وضعفًا تدريجيًا.","k":"انحشار الكتف والتهاب أوتار الكتف الأعراض الشائعة العلاج تمارين التأهيل "},{"t":"دكتور إصابات ملاعب في خميس مشيط وأبها","u":"sports-injuries.html","d":"","k":"د. خالد حسن السعيد يوسف دكتور إصابات ملاعب في خميس مشيط وأبها دكتور إصابات ملاعب وعظام في خميس مشيط أشهر إصابات الملاعب التي تحتاج إلى تقييم طبي تشخيص إصابات الملاعب علاج إصابات الملاعب تبحث عن دكتور عظام وإصابات ملاعب؟ احجز تقييمًا لحالتك الأسئلة الشائعة عن إصابات الملاعب صفحات ذات صلة تمارين التأهيل "},{"t":"مرفق التنس: الأعراض والعلاج","u":"tennis-elbow.html","d":"مرفق التنس هو التهاب أوتار العضلات الباسطة في الجهة الخارجية للمرفق نتيجة الإجهاد المتكرر، ويسبب ألمًا عند الإمساك أو رفع الأشياء.","k":"مرفق التنس الأعراض الشائعة العلاج تمارين التأهيل "}],"en":[{"t": "Flat Foot (Pes Planus): Symptoms, Treatment & Exercises", "u": "flat-foot-en.html", "d": "Fallen arch in children and adults, flexible vs rigid, orthotics, surgery and arch exercises.", "k": "flat foot pes planus fallen arch flat feet exercises arch support insoles flat foot treatment"},{"t": "Delayed Bone Growth & Short Stature in Children: Bone Age, Growth Hormone & Lengthening", "u": "delayed-bone-growth-children-en.html", "d": "Signs of delayed growth, height velocity per year, bone age at wrist and knee, tests, growth hormone injections, and limb lengthening risks.", "k": "delayed bone growth children short stature bone age height velocity growth plates growth hormone delayed puberty limb lengthening"},{"t": "Scaphoid Fracture of the Wrist: Cast, Surgery, Complications & Rehab", "u": "scaphoid-fracture-en.html", "d": "Thumb-side wrist pain after a fall: scaphoid fracture diagnosis, cast vs screw fixation, nonunion complications and rehab exercises.", "k": "scaphoid fracture navicular wrist wrist pain thumb side scaphoid cast scaphoid screw surgery scaphoid nonunion avascular necrosis SNAC wrist scaphoid rehab exercises"},{"t": "TFCC Tear (Triangular Fibrocartilage Complex): Causes, Treatment, Surgery & Exercises", "u": "tfcc-tear-en.html", "d": "Ulnar-sided wrist pain and clicking when twisting: TFCC tear causes, splint vs wrist arthroscopy, and rehab exercises.", "k": "TFCC tear triangular fibrocartilage complex wrist cartilage ulnar sided wrist pain TFCC treatment TFCC surgery wrist arthroscopy TFCC exercises wrist clicking"},{"t": "Abhar Pain Between the Shoulder Blades: Causes, Treatment & Exercises", "u": "abhar-pain-en.html", "d": "Interscapular pain between the shoulder blades: causes, muscles involved, treatment and exercises at home.", "k": "abhar pain pain between shoulder blades interscapular pain rhomboid pain upper back pain trapezius pain shoulder blade exercises treatment"},{"t":"ACL Tear: Treatment & Rehabilitation","u":"acl-tear-en.html","d":"A medical guide to anterior cruciate ligament (ACL) tears: symptoms, diagnosis, surgical and conservative treatment, and rehabilitation before and after surgery with Dr. Khalid You","k":"Anterior Cruciate Ligament (ACL) Tear What is the anterior cruciate ligament? How does an ACL injury happen? Symptoms of an ACL tear How is the injury diagnosed? Does every ACL tear need surgery? Rehabilitation before ACL surgery Rehabilitation after ACL surgery Examples of rehabilitation exercises When should you see a doctor? Frequently asked questions about the ACL Do you have a knee injury or instability? Reliable medical sources Rehabilitation exercises ACL tear, anterior cruciate ligament, knee instability, ACL reconstruction, ACL rehabilitation, sports injury, orthopedic doctor Khamis M"},{"t":"Ankle Sprain: Symptoms & Treatment","u":"ankle-sprain-en.html","d":"An ankle sprain injures the outer ankle ligaments, usually when the foot rolls inward, ranging from a mild stretch to a complete tear.","k":"Ankle Sprain Common symptoms Treatment Rehabilitation exercises "},{"t":"Knee & Shoulder Arthroscopy in Khamis Mushait","u":"arthroscopy-en.html","d":"Knee and shoulder arthroscopy in Khamis Mushait with Dr. Khalid Youssef, Senior Orthopedic Surgery Specialist: treatment of cartilage, ligament, ACL, shoulder and joint injuries, w","k":"Knee & Shoulder Arthroscopy in Khamis Mushait Knee and shoulder arthroscopy with Dr. Khalid Youssef Conditions and procedures related to arthroscopy Frequently asked questions about knee and shoulder arthroscopy Do you need assessment of a knee or shoulder condition? Rehabilitation exercises knee arthroscopy, shoulder arthroscopy, arthroscopy doctor Khamis Mushait, meniscus, ACL surgery, sports injuries, orthopedic doctor Khamis Mushait, Dr Khalid Youssef"},{"t":"Low Back Pain & Disc Herniation: Symptoms & Treatment","u":"back-pain-disc-en.html","d":"Most low back pain is muscular and improves with movement and exercise. A herniated disc can press on a nerve and cause pain radiating down the leg.","k":"Low Back Pain & Disc Herniation Common symptoms Treatment Rehabilitation exercises "},{"t":"Bone & Fracture Surgery in Khamis Mushait","u":"bones-surgery-en.html","d":"Bone and fracture surgery with the latest techniques with Dr. Khalid Youssef, Senior Orthopedic Surgery Specialist in Khamis Mushait. Treatment of simple and complex fractures usin","k":"Bone & Fracture Surgery Bone and fracture surgery with Dr. Khalid Youssef in Khamis Mushait Frequently asked questions about bone and fracture surgery Rehabilitation exercises bone surgery, fracture treatment, orthopedic doctor, bone fractures, fracture fixation, bone screws, bone plates, orthopedic surgery Khamis Mushait, Dr Khalid Youssef, joint fractures"},{"t":"Carpal Tunnel Syndrome: Symptoms & Treatment","u":"carpal-tunnel-en.html","d":"Carpal tunnel syndrome is compression of the median nerve at the wrist, causing numbness in the thumb, index and middle fingers, especially at night.","k":"Carpal Tunnel Syndrome Common symptoms Treatment Rehabilitation exercises "},{"t":"Certificates & Training Courses in Orthopedic Surgery","u":"certificates-en.html","d":"Certificates, training courses and medical conferences of Dr. Khalid Hassan Mohamed El-Sayed Youssef in orthopedic surgery, fractures, knee, shoulder and hip surgery, arthroscopy a","k":"Certificates & Training Courses in Orthopedic Surgery Documented Certificates, Courses & Conferences International Orthopedic Surgery Congresses Knee & Joint Surgery Courses Shoulder Surgery & Arthroscopy Hip Surgery & Joint Reconstruction Spine Surgery Bone Injuries, Fractures & Trauma Certificates of Appreciation Areas of Experience & Training Areas of Specialization & Training Learn About Dr. Khalid's Professional Experience orthopedic doctor certificates, orthopedic surgery courses, knee surgery courses, shoulder surgery courses, hip surgery courses, arthroscopy courses, sports injuries co"},{"t":"Bone & Joint Conditions","u":"diseases-en.html","d":"Guide to bone and joint conditions: shoulder, hip, back, neck, elbow, wrist, ankle, foot and knee — symptoms and treatment with Dr. Khalid Youssef in Khamis Mushait and Abha.","k":"Bone & Joint Conditions "},{"t":"Therapeutic Exercises for Bones, Joints, Knee & Back | Khamis Mushait","u":"exercises-en.html","d":"Therapeutic and educational exercises for knee, back, neck, shoulder, elbow, foot and ankle problems, in Arabic and English. Prepared by Dr. Khalid Hassan Mohamed El-Sayed Youssef,","k":"Therapeutic Exercises for Bone & Joint Problems Dr. Khalid Hassan Mohamed El-Sayed Youssef How do you benefit from the exercises page? Rating Al-Thumal Center for One-Day Surgery Therapeutic exercises Are exercises alone enough for your condition? Frequently asked questions about therapeutic exercises Exercise is a step... and the right diagnosis is the foundation therapeutic exercises, knee exercises, back pain exercises, neck exercises, shoulder exercises, ankle exercises, physiotherapy exercises, orthopedic doctor Khamis Mushait, Dr Khalid Youssef"},{"t":"Senior Orthopedic Surgery Specialist in Khamis Mushait","u":"experience-en.html","d":"Learn about the professional experience and academic qualifications of Dr. Khalid Hassan Mohamed El-Sayed Youssef, Senior Orthopedic Surgery Specialist in Khamis Mushait, specializ","k":"Experience & Qualifications of Dr. Khalid Hassan Mohamed El-Sayed Youssef Professional Profile of Dr. Khalid Hassan Mohamed El-Sayed Youssef Senior Orthopedic Surgery Specialist Professional Experience in Orthopedic Surgery Academic & Specialist Qualifications Areas of Specialization & Experience in Orthopedic Surgery Conferences & Training Courses Languages & Skills Dr. Khalid Hassan Mohamed El-Sayed Youssef in Khamis Mushait & Asir Learn About the Certificates & Training Courses Dr Khalid Hassan Mohamed El-Sayed Youssef, Khalid Youssef orthopedic doctor, orthopedic doctor Khamis Mushait, Sen"},{"t":"Flexor Tendon Injury of the Hand: Treatment & Rehabilitation","u":"flexor-tendon-en.html","d":"A cut flexor tendon stops the finger bending and needs urgent assessment. Symptoms, first aid, flexor tendon repair surgery, and rehabilitation phases and exercises.","k":"Flexor Tendon Injury of the Hand Where the cut happens: flexor zones in brief Causes Symptoms First aid: what to do immediately Diagnosis Treatment and flexor tendon repair surgery Rehabilitation and exercises after flexor tendon surgery Possible complications Red flags: seek care immediately if you notice Frequently asked questions "},{"t":"Fractures: Types, Conservative & Surgical Treatment and Rehabilitation","u":"fractures-en.html","d":"A complete chapter on fractures of different body parts: symptoms, conservative treatment, surgery and fixation, and rehabilitation exercises in Arabic and English, by Dr. Khalid Y","k":"Fractures Chapter: Fractures of Different Body Parts & Their Treatment Choose the fracture site Clavicle fracture Proximal humerus fracture Humeral shaft fracture Elbow fractures Forearm fractures (radius & ulna) Distal radius (wrist) fracture Hand & finger fractures Pelvic fractures Hip fracture (femoral neck & intertrochanteric) Femoral shaft fracture Fractures around the knee Tibia & fibula shaft fractures "},{"t":"Frozen Shoulder: Symptoms & Treatment","u":"frozen-shoulder-en.html","d":"Frozen shoulder is a painful stiffening of the shoulder joint that limits movement in all directions, progressing through pain, stiffness, then gradua","k":"Frozen Shoulder Common symptoms Treatment Rehabilitation exercises "},{"t":"Golfer's Elbow: Symptoms & Treatment","u":"golfers-elbow-en.html","d":"Golfer's elbow is overload of the flexor tendons on the inner elbow, causing pain with wrist flexion and strong gripping.","k":"Golfer's Elbow Common symptoms Treatment Rehabilitation exercises "},{"t":"Hallux Valgus (Bunion): Symptoms & Treatment","u":"hallux-valgus-en.html","d":"Hallux valgus is deviation of the big toe toward the other toes with a bony prominence, causing pain in tight shoes.","k":"Hallux Valgus (Bunion) Common symptoms Treatment Rehabilitation exercises "},{"t":"Hip Osteoarthritis: Symptoms & Treatment","u":"hip-osteoarthritis-en.html","d":"Hip osteoarthritis is gradual wearing of the hip joint cartilage causing groin or thigh pain and stiffness that limits walking.","k":"Hip Osteoarthritis Common symptoms Treatment Rehabilitation exercises "},{"t":"Senior Orthopedic Specialist in Khamis Mushait","u":"index-en.html","d":"Dr. Khalid Hassan Mohamed El-Sayed Youssef, Senior Orthopedic Surgery Specialist in Khamis Mushait. Information on fractures, sports injuries, knee and joint pain, arthroscopy and ","k":"Dr. Khalid Hassan Mohamed El-Sayed Youssef Senior Orthopedic and Joint Surgery Specialist Dr. Khalid Hassan Mohamed El-Sayed Youssef Orthopedic Doctor in Khamis Mushait and Abha Senior Orthopedic Surgery Specialist — joints, fractures and sports injuries Orthopedic Doctor in Khamis Mushait and Orthopedic Specialist in Abha and Asir Orthopedic and Joint Surgery Services in Khamis Mushait and Abha Why do patients choose Dr. Khalid as their orthopedic doctor in Khamis Mushait? Orthopedic Doctor in Khamis Mushait, Abha and Asir Frequently Asked Questions About the Orthopedic Doctor and Joint Surge"},{"t":"Joint, Knee & Hip Surgery in Khamis Mushait","u":"joints-surgery-en.html","d":"Joint, knee and hip surgery in Khamis Mushait with Dr. Khalid Youssef, Senior Orthopedic Surgery Specialist: treatment of joint osteoarthritis, knee and hip replacement, and case a","k":"Joint, Knee & Hip Surgery in Khamis Mushait Joint surgery with Dr. Khalid Youssef in Khamis Mushait Frequently asked questions about joint, knee and hip surgery Rehabilitation exercises joint surgery, knee surgery, hip surgery, knee replacement, hip replacement, artificial joint, knee osteoarthritis, joint osteoarthritis, knee doctor Khamis Mushait, joint doctor Khamis Mushait, Dr Khalid Youssef"},{"t":"Knee Swelling & Effusion: Causes, Symptoms & Treatment","u":"knee-effusion-en.html","d":"Learn the causes of knee swelling and joint effusion, the symptoms, diagnosis and treatment, and when knee swelling is a sign needing urgent medical assessment, with Dr. Khalid You","k":"Knee Swelling & Joint Effusion What is knee joint effusion? What causes knee swelling and effusion? What are the symptoms of knee effusion? When is knee swelling dangerous? How is knee effusion diagnosed? What is the treatment for knee effusion? Can knee effusion disappear on its own? Does knee effusion mean I need surgery? Frequently asked questions about knee effusion When should you see an orthopedic doctor? Reliable medical references Do you have knee swelling or effusion? Rehabilitation exercises knee swelling, knee effusion, water on the knee, causes of knee swelling, knee effusion treat"},{"t":"Knee Ligament Injuries: Causes, Symptoms & Treatment","u":"knee-ligament-injuries-en.html","d":"Learn about knee ligament injuries — the medial collateral ligament (MCL), lateral collateral ligament (LCL) and posterior cruciate ligament (PCL) — their symptoms, diagnosis and t","k":"Knee Ligament Injuries What are the knee ligaments? 1. Medial collateral ligament (MCL) injury 2. Lateral collateral ligament (LCL) injury 3. Posterior cruciate ligament (PCL) injury What about anterior cruciate ligament (ACL) injury? Grades of ligament injury How are knee ligament injuries diagnosed? What first aid should be given after a knee ligament injury? When is surgery necessary? Can you return to sport after a ligament injury? When should you see an orthopedic doctor? Frequently asked questions Reliable medical references knee ligament injuries, medial collateral ligament, MCL injury,"},{"t":"Knee Osteoarthritis: Causes, Symptoms & Treatment","u":"knee-osteoarthritis-en.html","d":"Knee osteoarthritis explained: causes, symptoms, diagnosis, conservative treatment, injections, physiotherapy, rehabilitation exercises and knee replacement with Dr. Khalid Youssef","k":"Knee Osteoarthritis Watch the video: Knee Osteoarthritis Treatment — Causes, Symptoms and Treatment Options What is knee osteoarthritis? How does a healthy knee compare with an osteoarthritic knee? What causes knee osteoarthritis? Symptoms of knee osteoarthritis How is knee osteoarthritis diagnosed? Treatment options for knee osteoarthritis Rehabilitation and physiotherapy for knee osteoarthritis Do you need a rehabilitation programme suited to your condition? When should you see a doctor? Frequently asked questions about knee osteoarthritis Do you suffer from knee pain or osteoarthritis? Medi"},{"t":"Knee Pain: A Guide to Causes, Injuries & Treatment","u":"knee-pain-en.html","d":"A simple guide to knee pain and injuries: osteoarthritis, ligaments, meniscus, tendinitis, swelling, kneecap fractures and knee replacement. Educational information from Dr. Khalid","k":"Knee Pain and Injuries Pain, osteoarthritis and swelling Ligaments and cartilage Fractures and surgery Rehabilitation exercises knee pain, knee injuries, knee osteoarthritis, meniscus tear, knee ligament injuries, patellar tendinitis, knee replacement, orthopedic doctor Khamis Mushait, Dr Khalid Youssef"},{"t":"Knee Replacement: When Do You Need the Operation?","u":"knee-replacement-en.html","d":"A complete guide to knee replacement surgery: indications, types of prosthetic joints, preparing for the operation, the recovery period and possible complications, with Dr. Khalid ","k":"Knee Replacement Surgery What is knee replacement surgery? When do we need knee replacement? Does every patient with knee osteoarthritis need an operation? Types of knee replacement operations How is the suitable artificial joint chosen? What tests are required before the operation? How do you prepare for joint replacement surgery? How is knee replacement surgery performed? How long does knee replacement surgery take? When can the patient stand and walk after the operation? Stages of recovery after knee replacement Does the patient return to normal walking after the operation? What are the pos"},{"t":"Patellar Tendinitis and Knee Tendons: Causes, Symptoms & Treatment","u":"knee-tendinitis-en.html","d":"Learn about patellar tendinopathy and knee tendinitis: causes, symptoms, diagnosis, treatment and rehabilitation exercises, with Dr. Khalid Youssef, Senior Orthopedic Surgery Speci","k":"Patellar Tendinitis and Knee Tendons What is the function of the front knee tendons? What is the difference between patellar tendinopathy and quadriceps tendinopathy? What causes knee tendinopathy? What are the common symptoms? How is it diagnosed? What are the treatment options? What is the difference between tendinopathy and a tendon tear? When should you see an orthopedic doctor? Frequently asked questions Reliable medical sources Are you suffering from pain around the kneecap? Rehabilitation exercises patellar tendinitis, patellar tendinopathy, quadriceps tendinopathy, knee tendon pain, ju"},{"t":"Medical Information on Bones & Joints","u":"medical-info-en.html","d":"Reliable medical information on osteoporosis, arthritis, anterior cruciate ligament injuries and sports injuries. Learn about symptoms, causes and treatment options with Dr. Khalid","k":"Medical Information on Bones & Joints Reliable Medical Information on Orthopedic & Joint Surgery Osteoporosis: Symptoms, Causes & Treatment Options Arthritis: Symptoms, Types & Treatment Options Anterior Cruciate Ligament Injury: Symptoms & Treatment Frequently Asked Questions About Bone Diseases & Injuries orthopedic medical information, orthopedic doctor Khamis Mushait, orthopedic specialist Khamis Mushait, osteoporosis, osteoporosis treatment, arthritis, arthritis treatment, cruciate ligament, ACL injury, ACL treatment, sports injuries, knee pain, knee osteoarthritis, orthopedic and joint s"},{"t":"Meniscus Tear of the Knee | Treatment & Rehabilitation","u":"meniscus-tear-en.html","d":"Learn about meniscus tears, their symptoms and types, arthroscopic and conservative treatment, and rehabilitation exercises, with Dr. Khalid Youssef, Senior Orthopedic Surgery Spec","k":"Meniscus Tear of the Knee What is the meniscus? How does a meniscus tear happen? Types of meniscus tear Symptoms of a meniscus tear How is a meniscus tear diagnosed? Treatment of a meniscus tear Rehabilitation and physiotherapy Rehabilitation after meniscus arthroscopy When should you see a doctor? Frequently asked questions Are you suffering from pain or a meniscus tear? Reliable medical sources Rehabilitation exercises meniscus tear, torn meniscus, meniscus surgery, arthroscopy, knee cartilage tear, meniscus rehabilitation, orthopedic doctor Khamis Mushait, Dr Khalid Youssef"},{"t":"Neck Pain & Cervical Spondylosis: Symptoms & Treatment","u":"neck-pain-en.html","d":"Neck pain is common with prolonged sitting and phone use. Cervical spondylosis is age-related wear that can cause pain and stiffness.","k":"Neck Pain & Cervical Spondylosis Common symptoms Treatment Rehabilitation exercises "},{"t":"Osteoporosis: Symptoms & Treatment","u":"osteoporosis-en.html","d":"Osteoporosis is loss of bone density and strength that increases fracture risk, usually without symptoms until a fracture after a minor fall.","k":"Osteoporosis Common symptoms Treatment Rehabilitation exercises "},{"t":"Patella Fracture (Kneecap Fracture): Symptoms, Treatment & Surgical Fixation","u":"patella-fracture-en.html","d":"Learn about patella (kneecap) fractures: their causes, types and diagnosis, and when they can be treated conservatively and when they need surgical fixation, with Dr. Khalid Yousse","k":"Patella Fracture (Kneecap Fracture) What is the function of the patella? What causes a patella fracture? What are the symptoms of a patella fracture? Types of patella fracture How is a patella fracture diagnosed? When can a patella fracture be treated without surgery? When does a patella fracture need surgery? What are the surgical fixation methods for a patella fracture? Is part of the patella ever removed? What are the complications of a patella fracture? When can you start walking after patella fracture fixation? Rehabilitation and physiotherapy after a patella fracture When does a patella "},{"t":"Front Knee Pain & Patellofemoral Pain Syndrome","u":"patellofemoral-pain-en.html","d":"Learn about the causes of front knee pain, patellofemoral pain syndrome and patellar cartilage problems, plus symptoms, diagnosis and treatment, with Dr. Khalid Youssef, Senior Ort","k":"Front Knee Pain & Patella (Kneecap) Problems What is patellofemoral pain syndrome? What causes front knee pain? What are the common symptoms? What is the difference between patella pain and knee osteoarthritis? How is it diagnosed? What is the right treatment? When do you need to see an orthopedic doctor? Frequently asked questions Reliable medical sources Do you suffer from front knee pain? Rehabilitation exercises front knee pain, patellofemoral pain syndrome, kneecap pain, patella pain, runner's knee, knee pain stairs, orthopedic doctor Khamis Mushait, Dr Khalid Youssef"},{"t":"Plantar Fasciitis: Symptoms & Treatment","u":"plantar-fasciitis-en.html","d":"Plantar fasciitis causes heel pain from overload of the ligament under the foot, worst with the first morning steps.","k":"Plantar Fasciitis Common symptoms Treatment Rehabilitation exercises "},{"t":"Privacy & Medical Disclaimer","u":"privacy-en.html","d":"Privacy policy and medical disclaimer for the website of Dr. Khalid Hassan Mohamed El-Sayed Youssef, Senior Orthopedic and Joint Surgery Specialist in Khamis Mushait and Abha.","k":"Privacy & Medical Disclaimer Medical Disclaimer Data We Collect Data Sharing Contact "},{"t":"Rate Dr. Khalid Hassan Mohamed El-Sayed Youssef | Senior Orthopedic Surgery Specialist","u":"rating-en.html","d":"Share a review of your experience with Dr. Khalid Hassan Mohamed El-Sayed Youssef, Senior Specialist in Orthopedic Surgery, Fractures and Joints in Khamis Mushait.","k":"Dr. Khalid Hassan Mohamed El-Sayed Youssef Senior Specialist in Orthopedic Surgery, Fractures, Joints, Arthroscopy & Joint Injections Dr. Khalid Hassan Mohamed El-Sayed Youssef Help Others Choose the Right Doctor "},{"t":"Shoulder Impingement & Rotator Cuff Tendinitis: Symptoms & Treatment","u":"shoulder-impingement-en.html","d":"Shoulder impingement occurs when the rotator cuff tendons are compressed under the shoulder bones during arm elevation, causing pain and gradual weakn","k":"Shoulder Impingement & Rotator Cuff Tendinitis Common symptoms Treatment Rehabilitation exercises "},{"t":"Sports Injuries Doctor in Khamis Mushait & Abha","u":"sports-injuries-en.html","d":"Dr. Khalid Hassan Mohamed El-Sayed Youssef, Senior Orthopedic Surgery Specialist in Khamis Mushait. Diagnosis and treatment of sports injuries, cruciate ligaments, meniscal cartila","k":"Sports Injuries Doctor in Khamis Mushait & Abha Sports injuries and orthopedics doctor in Khamis Mushait The most common sports injuries that need medical assessment Diagnosing sports injuries Treating sports injuries Looking for an orthopedic and sports injuries doctor? Book an assessment for your case Frequently asked questions about sports injuries Related pages Rehabilitation exercises sports injuries doctor, sports medicine Khamis Mushait, ACL injury, meniscus tear, shoulder sports injury, tendon injury, sports rehabilitation, orthopedic doctor Abha, Dr Khalid Youssef"},{"t":"Tennis Elbow: Symptoms & Treatment","u":"tennis-elbow-en.html","d":"Tennis elbow is overload of the wrist extensor tendons on the outer elbow, causing pain with gripping or lifting.","k":"Tennis Elbow Common symptoms Treatment Rehabilitation exercises "}]};
  const dkNorm = function (v) {
    return (v || "").toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
      .replace(/ؤ/g, "و").replace(/ئ/g, "ي")
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, " ").trim();
  };
  const dkSearchStyle = document.createElement("style");
  dkSearchStyle.textContent = `
    #dk-search-button{position:fixed;top:18px;left:80px;z-index:10006;width:auto;height:52px;padding:0 16px;gap:8px;font-size:16px;font-weight:700;font-family:"Segoe UI",Tahoma,Arial,sans-serif;border:1px solid #dce5e8;border-radius:14px;background:#fff;color:#145d63;box-shadow:0 4px 18px rgba(0,0,0,.13);display:flex;align-items:center;justify-content:center;cursor:pointer}
    #dk-search-button svg{width:25px;height:25px}
    #dk-search-panel{position:fixed;top:80px;left:18px;z-index:10005;width:min(430px,calc(100vw - 36px));background:#fff;border:1px solid #dce5e8;border-radius:16px;box-shadow:0 14px 42px rgba(0,0,0,.20);padding:14px;display:none;font-family:"Segoe UI",Tahoma,Arial,sans-serif}
    #dk-search-panel.dk-open{display:block}
    #dk-search-input,#dk-menu-search-input{width:100%;box-sizing:border-box;padding:13px 14px;font-size:16px;border:2px solid #145d63;border-radius:12px;outline:none;color:#263238;background:#fff}
    #dk-menu-search{padding:14px 15px 4px}
    #dk-search-results,#dk-menu-search-results{max-height:min(58vh,480px);overflow-y:auto;margin-top:8px}
    .dk-search-result{display:block;padding:11px 12px;border-radius:10px;text-decoration:none;color:#263238;border-bottom:1px solid #edf2f2}
    .dk-search-result:hover,.dk-search-result:focus{background:#edf6f6}
    .dk-search-result strong{display:block;color:#0f555a;font-size:15px;line-height:1.6}
    .dk-search-result span{display:block;color:#5b6b70;font-size:13px;line-height:1.6;margin-top:2px}
    .dk-search-empty{padding:14px 10px;color:#5b6b70;font-size:14px;line-height:1.7}
    @media(max-width:600px){#dk-search-button{top:12px;left:66px;width:auto;height:46px;padding:0 12px;border-radius:12px;font-size:15px}#dk-search-panel{top:66px;left:12px;width:calc(100vw - 24px)}}
  `;
  document.head.appendChild(dkSearchStyle);

  const dkPages = dkSearchIndex[isEnglish ? "en" : "ar"] || [];
  function dkRenderResults(box, query) {
    const q = dkNorm(query);
    box.innerHTML = "";
    if (q.length < 2) return;
    const words = q.split(" ").filter(Boolean);
    const scored = dkPages.map(function (pg) {
      const title = dkNorm(pg.t), all = dkNorm(pg.t + " " + pg.d + " " + pg.k);
      let score = 0;
      words.forEach(function (w) {
        const bare = w.replace(/^ال/, "");
        if (title.indexOf(w) > -1) score += 5;
        else if (bare.length > 2 && title.indexOf(bare) > -1) score += 4;
        else if (all.indexOf(w) > -1) score += 2;
        else if (bare.length > 2 && all.indexOf(bare) > -1) score += 1;
        else score -= 10;
      });
      return { pg: pg, score: score };
    }).filter(function (x) { return x.score > 0; })
      .sort(function (a, b) { return b.score - a.score; }).slice(0, 8);
    if (!scored.length) {
      box.innerHTML = '<div class="dk-search-empty">' +
        (isEnglish ? "No results. Try another keyword, e.g. knee, fracture, back."
                   : "لا توجد نتائج. جرّب كلمة أخرى، مثل: ركبة، كسر، ظهر.") + "</div>";
      return;
    }
    scored.forEach(function (x) {
      const a = document.createElement("a");
      a.className = "dk-search-result"; a.href = x.pg.u;
      const st = document.createElement("strong"); st.textContent = x.pg.t;
      const sp = document.createElement("span"); sp.textContent = x.pg.d;
      a.appendChild(st); if (x.pg.d) a.appendChild(sp);
      box.appendChild(a);
    });
  }
  function dkWireSearch(input, box) {
    input.addEventListener("input", function () { dkRenderResults(box, input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        const first = box.querySelector(".dk-search-result");
        if (first) window.location.href = first.getAttribute("href");
      }
    });
  }

  const dkSearchButton = document.createElement("button");
  dkSearchButton.id = "dk-search-button"; dkSearchButton.type = "button";
  dkSearchButton.setAttribute("aria-label", isEnglish ? "Search the site" : "ابحث في الموقع");
  dkSearchButton.setAttribute("aria-expanded", "false");
  dkSearchButton.innerHTML = '<span>' + (isEnglish ? 'Search' : 'بحث بالكلمة') + '</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>';
  const dkPanel = document.createElement("div");
  dkPanel.id = "dk-search-panel";
  dkPanel.setAttribute("role", "search");
  dkPanel.innerHTML = '<input id="dk-search-input" type="search" autocomplete="off" placeholder="' +
    (isEnglish ? "Search by keyword… e.g. knee pain" : "ابحث بالكلمة… مثال: ألم الركبة") +
    '" aria-label="' + (isEnglish ? "Search by keyword" : "ابحث بالكلمة") + '"><div id="dk-search-results"></div>';
  document.body.appendChild(dkSearchButton);
  document.body.appendChild(dkPanel);
  const dkInput = dkPanel.querySelector("#dk-search-input");
  dkWireSearch(dkInput, dkPanel.querySelector("#dk-search-results"));
  dkSearchButton.addEventListener("click", function () {
    const open = dkPanel.classList.toggle("dk-open");
    dkSearchButton.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) dkInput.focus();
  });
  document.addEventListener("click", function (e) {
    if (dkPanel.classList.contains("dk-open") && !dkPanel.contains(e.target) && !dkSearchButton.contains(e.target)) {
      dkPanel.classList.remove("dk-open");
      dkSearchButton.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") dkPanel.classList.remove("dk-open");
  });

  /* Same search box at the top of the side menu */
  const dkMenuSearch = document.createElement("div");
  dkMenuSearch.id = "dk-menu-search";
  dkMenuSearch.innerHTML = '<input id="dk-menu-search-input" type="search" autocomplete="off" placeholder="' +
    (isEnglish ? "Search by keyword…" : "ابحث بالكلمة…") +
    '" aria-label="' + (isEnglish ? "Search by keyword" : "ابحث بالكلمة") + '"><div id="dk-menu-search-results"></div>';
  content.insertBefore(dkMenuSearch, content.firstChild);
  dkWireSearch(dkMenuSearch.querySelector("#dk-menu-search-input"),
               dkMenuSearch.querySelector("#dk-menu-search-results"));

  // ==========================================
  // Google Analytics - Central WhatsApp Tracking
  // ==========================================

  if (typeof window.gtag !== "function") {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };

    window.gtag("js", new Date());
    window.gtag("config", "G-S4C79XGDST");

    const gaScript = document.createElement("script");
    gaScript.async = true;
    gaScript.src =
      "https://www.googletagmanager.com/gtag/js?id=G-S4C79XGDST";

    document.head.appendChild(gaScript);
  }

  // Track WhatsApp booking links across the website
  document.addEventListener("click", function (event) {
    const link = event.target.closest('a[href*="wa.me/"]');

    if (!link) return;

    const url = new URL(link.href);

    // Ignore WhatsApp sharing links without a phone number
    if (url.pathname !== "/966565245159" &&
        url.pathname !== "/966565245159/") {
      return;
    }

    // Avoid duplicating an existing booking event
    const existingCode = link.getAttribute("onclick") || "";
    if (existingCode.includes("whatsapp_booking_click")) return;

    window.gtag("event", "whatsapp_booking_click", {
      send_to: "G-S4C79XGDST",
      event_category: "conversion",
      event_label: window.location.pathname,
      transport_type: "beacon"
    });
  }, true);

})();

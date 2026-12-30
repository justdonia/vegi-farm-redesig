const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuButton && nav) menuButton.addEventListener('click', () => nav.classList.toggle('open'));

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const translations = {
  "Independent concept redesign · Not an official Vegi Farm website":"تصميم تجريبي مستقل · ليس الموقع الرسمي لشركة فيجي فارم",
  "Independent student portfolio concept · Not affiliated with the company":"نموذج مستقل ضمن معرض أعمال طالبة · غير تابع للشركة",
  "Not an official company website":"ليس موقعًا رسميًا للشركة",
  "Home":"الرئيسية","Products":"المنتجات","About Us":"من نحن","Quality & Production":"الجودة والإنتاج","Export":"التصدير","Contact":"تواصل معنا",
  "Request a Quote":"اطلب عرض سعر","Frozen Food Solutions":"حلول الأغذية المجمدة",
  "OUR PRODUCT RANGE":"مجموعة منتجاتنا","Products designed for":"منتجات مصممة لتلبية","food industry needs.":"احتياجات قطاع الأغذية.",
  "Explore illustrative product categories for frozen food buyers and business partners.":"استكشف فئات توضيحية من المنتجات لمشتري الأغذية المجمدة وشركاء الأعمال.",
  "All":"الكل","Vegetables":"الخضروات","Fruits":"الفاكهة","VEGETABLES":"خضروات","FRUITS":"فاكهة",
  "Green Peas":"البازلاء الخضراء","Broccoli":"البروكلي","Carrots":"الجزر","Mixed Fruits":"فاكهة مشكلة","Strawberries":"الفراولة","Potato Products":"منتجات البطاطس",
  "Frozen vegetable product · illustrative listing":"منتج خضروات مجمدة · مثال توضيحي","Frozen fruit product · illustrative listing":"منتج فاكهة مجمدة · مثال توضيحي","Request details →":"اطلب التفاصيل ←",
  "No products match your search.":"لا توجد منتجات تطابق بحثك.",
  "Product names and images shown here are illustrative placeholders. Confirm the company's actual product catalogue before presenting this concept externally.":"أسماء المنتجات والصور المعروضة أمثلة توضيحية. يجب التأكد من كتالوج منتجات الشركة الفعلي قبل عرض هذا النموذج عليها.",
  "ABOUT VEGI FARM":"عن فيجي فارم","Focused on frozen":"متخصصون في الأغذية","food solutions.":"المجمدة.",
  "A company profile experience designed to help buyers understand the business, its activities and its product range.":"تصميم تعريفي يساعد المشترين على فهم نشاط الشركة ومجالات عملها ومجموعة منتجاتها.",
  "WHO WE ARE":"من نحن","Connecting produce, processing and markets.":"نربط بين المنتجات الزراعية والتصنيع والأسواق.",
  "Vegi Farm is presented in its public company information as a business specializing in frozen fruits and vegetables. This concept page organizes the company story and business focus in a clear, buyer-friendly format.":"وفقًا للمعلومات العامة المتاحة عن الشركة، تعمل فيجي فارم في مجال الفاكهة والخضروات المجمدة. تنظم هذه الصفحة التجريبية نبذة الشركة ومجال عملها بطريقة واضحة تناسب المشترين.",
  "The final company profile, milestones, facilities and certifications should be supplied or approved by Vegi Farm before publication.":"يجب أن تقدم الشركة أو تعتمد النبذة النهائية وتاريخها ومرافقها وشهاداتها قبل نشر الموقع.",
  "Year established*":"سنة التأسيس*","Freezing technology focus":"التركيز على تقنية التجميد",
  "*Year shown according to publicly available company information; verify with the company before publication.":"*السنة وفقًا للمعلومات العامة المتاحة، ويجب تأكيدها مع الشركة قبل النشر.",
  "OUR APPROACH":"نهجنا","What buyers need to know":"ما يحتاج المشترون إلى معرفته","Product clarity":"وضوح المنتجات","Clear categories, specifications and packaging information.":"فئات واضحة ومواصفات ومعلومات عن التعبئة والتغليف.",
  "Quality information":"معلومات الجودة","Transparent, verified information about quality and production.":"معلومات واضحة وموثقة عن الجودة والإنتاج.",
  "Easy communication":"سهولة التواصل","A direct path for importers and business buyers to send inquiries.":"طريقة مباشرة تتيح للمستوردين ومشتري الأعمال إرسال استفساراتهم.",
  "QUALITY & PRODUCTION":"الجودة والإنتاج","Precision in processing.":"دقة في عمليات التصنيع.","Care in every detail.":"اهتمام بكل التفاصيل.",
  "Explain the production journey and verified quality practices in a clear, evidence-based way.":"عرض مراحل الإنتاج وممارسات الجودة الموثقة بطريقة واضحة تستند إلى معلومات مؤكدة.",
  "UNDERSTANDING IQF":"ما تقنية IQF؟","Individually Quick Frozen":"التجميد الفردي السريع",
  "IQF is a freezing method in which individual pieces of food are frozen quickly and separately. It helps keep pieces from clumping together and supports convenient handling and portioning.":"تقنية IQF هي طريقة لتجميد قطع الطعام بسرعة وبشكل منفصل. تساعد على منع التصاق القطع ببعضها، كما تسهّل تداولها وتقسيمها إلى حصص.",
  "This page is an educational overview, not a claim about specific equipment, certifications or factory procedures at Vegi Farm.":"هذه الصفحة نظرة تعليمية عامة، ولا تمثل ادعاءً بوجود معدات أو شهادات أو إجراءات تشغيل محددة لدى فيجي فارم.",
  "PROPOSED CONTENT STRUCTURE":"هيكل المحتوى المقترح","Information to present to buyers":"معلومات يمكن عرضها للمشترين",
  "Raw material selection":"اختيار المواد الخام","Approved sourcing and product selection details, once confirmed by the company.":"تفاصيل مصادر التوريد واختيار المنتجات المعتمدة بعد تأكيدها من الشركة.",
  "Processing & freezing":"التجهيز والتجميد","Accurate explanation of processing stages and freezing technology.":"شرح دقيق لمراحل التجهيز وتقنيات التجميد.",
  "Quality documentation":"وثائق الجودة","Only verified certificates, standards and quality documents should be displayed.":"يجب عرض الشهادات والمعايير ووثائق الجودة التي تم التحقق منها فقط.",
  "GLOBAL BUSINESS":"الأعمال العالمية","Built for clear":"مصمم لتسهيل","international trade.":"التجارة الدولية.",
  "A practical export information page for importers, distributors and food manufacturers.":"صفحة عملية لمعلومات التصدير، موجهة للمستوردين والموزعين ومصنعي الأغذية.",
  "FOR IMPORTERS & BUYERS":"للمستوردين والمشترين","Make the first inquiry simple.":"اجعل استفسارك الأول بسيطًا.",
  "Buyers should be able to identify the product they need, request specifications and share destination-market requirements without searching through multiple pages.":"ينبغي أن يتمكن المشترون من تحديد المنتج المطلوب وطلب مواصفاته ومشاركة متطلبات سوق الوجهة بسهولة، دون الحاجة إلى البحث في صفحات متعددة.",
  "Start an inquiry →":"ابدأ استفسارك ←","BUYER INFORMATION":"معلومات للمشترين","Details that support a useful quotation":"تفاصيل تساعد في إعداد عرض سعر مناسب",
  "Product & grade":"المنتج والدرجة","Requested product, cut, grade and specification.":"المنتج المطلوب وشكله ودرجته ومواصفاته.",
  "Packaging & volume":"التعبئة والكمية","Preferred packing format and estimated order quantity.":"شكل التعبئة المفضل والكمية التقديرية للطلب.",
  "Destination":"الوجهة","Country of destination and any relevant market requirements.":"بلد الوجهة وأي متطلبات ذات صلة بالسوق.",
  "CONTACT & INQUIRIES":"التواصل والاستفسارات","Let’s discuss":"دعنا نناقش","your requirements.":"متطلباتك.",
  "Share a few details about your product and sourcing needs.":"شارك بعض التفاصيل حول المنتج واحتياجات التوريد.",
  "GET IN TOUCH":"تواصل معنا","Talk to the sales team":"تواصل مع فريق المبيعات",
  "Use the inquiry form to outline your requirements. The form below is a front-end demo and does not send information to the company.":"استخدم نموذج الاستفسار لتوضيح متطلباتك. النموذج أدناه تجريبي للواجهة الأمامية ولا يرسل أي معلومات إلى الشركة.",
  "Company website":"موقع الشركة","Company email (public listing)":"بريد الشركة الإلكتروني (وفقًا للمعلومات العامة)","Location":"الموقع",
  "Request a Quote":"طلب عرض سعر","Full name":"الاسم بالكامل","Business email":"البريد الإلكتروني للعمل","Company":"الشركة",
  "Product of interest":"المنتج المطلوب","Select a product":"اختر منتجًا","Frozen vegetables":"خضروات مجمدة","Frozen fruits":"فاكهة مجمدة","IQF products":"منتجات مجمدة بتقنية IQF","Other / Not sure":"أخرى / غير متأكد",
  "Destination country":"بلد الوجهة","Message":"الرسالة","Submit inquiry →":"إرسال الاستفسار ←",
  "Demo only: no information is transmitted or stored.":"للتجربة فقط: لا يتم إرسال المعلومات أو تخزينها.",
  "Your name":"اسمك","Company name":"اسم الشركة","Country":"الدولة","Tell us about your requirements":"أخبرنا بمتطلباتك",
  "PROCESS & QUALITY":"العمليات والجودة","Care in every step. Confidence in every shipment.":"عناية في كل خطوة. وثقة في كل شحنة.",
  "Explore the production and quality approach, and learn how frozen food processing supports consistency from product selection to shipment.":"تعرّف على نهج الإنتاج والجودة، وكيف تساعد عمليات تجهيز الأغذية المجمدة في الحفاظ على الاتساق من اختيار المنتج حتى الشحن.",
  "Discover our process":"اكتشف عملياتنا","LET’S WORK TOGETHER":"لنعمل معًا","Looking for a frozen food supply partner?":"هل تبحث عن شريك لتوريد الأغذية المجمدة؟","Send an Inquiry →":"أرسل استفسارك ←",
  "Frozen fruits and vegetables for food businesses and global markets.":"فاكهة وخضروات مجمدة لقطاع الأغذية والأسواق العالمية.",
  "Learn more about Vegi Farm →":"اعرف المزيد عن فيجي فارم ←","Explore Products →":"استكشف المنتجات ←","Discover Our Story":"اكتشف قصتنا",
  "FRESHNESS PRESERVED BY TECHNOLOGY":"نحافظ على الجودة بالتكنولوجيا","Nature’s Best.":"أفضل ما في الطبيعة.","Frozen at Peak.":"مجمد في أفضل حالاته.",
  "Premium frozen fruits and vegetables, carefully processed to help preserve their natural quality.":"فاكهة وخضروات مجمدة عالية الجودة، تتم معالجتها بعناية للمساعدة في الحفاظ على خصائصها الطبيعية.",
  "IQF":"التجميد الفردي السريع","Quality":"الجودة","Global":"عالمي","Export":"التصدير",
  "FROZEN FOOD SPECIALISTS":"متخصصون في الأغذية المجمدة","From carefully selected produce to dependable frozen food solutions.":"من اختيار المنتجات بعناية إلى توفير حلول موثوقة للأغذية المجمدة.",
  "Vegi Farm operates in the frozen fruits and vegetables sector, serving food businesses and international buyers. This concept redesign makes product discovery, company information and quote requests easier to navigate.":"تعمل فيجي فارم في قطاع الفاكهة والخضروات المجمدة، وتخدم شركات الأغذية والمشترين الدوليين. يسهّل هذا التصميم التجريبي استكشاف المنتجات ومعلومات الشركة وطلبات عروض الأسعار.",
  "OUR PRODUCT RANGE":"مجموعة منتجاتنا","Explore our categories":"استكشف فئات منتجاتنا","View all products →":"عرض كل المنتجات ←",
  "Frozen Vegetables":"خضروات مجمدة","A selection of vegetables for food service and manufacturing.":"مجموعة من الخضروات لقطاع خدمات وتصنيع الأغذية.",
  "Frozen Fruits":"فاكهة مجمدة","Fruit options for a variety of commercial applications.":"خيارات من الفاكهة لاستخدامات تجارية متنوعة.",
  "IQF Solutions":"حلول التجميد الفردي IQF","Individually quick frozen produce for flexible use.":"منتجات مجمدة بشكل فردي سريع لمرونة أكبر في الاستخدام.",
"Request details →":"اطلب التفاصيل ←",
"Frozen fruit product · illustrative listing":"منتج فاكهة مجمدة · مثال توضيحي",
"Nature’s Best.":"أفضل ما في الطبيعة.",
"Frozen at Peak.":"مجمدة في أفضل حالاتها.",
"Explore Products →":"استكشف المنتجات ←",
"Discover Our Story":"اكتشف قصتنا",
"Technology":"التكنولوجيا",
"Focused process":"عمليات دقيقة",
"Global":"عالمي",
"From carefully selected produce to dependable frozen food solutions.":"من اختيار المنتجات بعناية إلى حلول موثوقة للأغذية المجمدة.",
"Explore our categories":"استكشف فئات منتجاتنا",
"View all products →":"عرض كل المنتجات ←",
"A selection of vegetables for food service and manufacturing.":"مجموعة من الخضروات لقطاع خدمات وتصنيع الأغذية.",
"Fruit options for a variety of commercial applications.":"خيارات من الفاكهة لاستخدامات تجارية متنوعة.",
"Individually quick frozen produce for flexible use.":"منتجات مجمدة بشكل فردي سريع لمرونة أكبر في الاستخدام.",
"Care in every step. Confidence in every shipment.":"عناية في كل خطوة وثقة في كل شحنة.",
"LET’S WORK TOGETHER":"لنعمل معًا",
"Looking for a frozen food supply partner?":"هل تبحث عن شريك لتوريد الأغذية المجمدة؟",
"Send an Inquiry →":"أرسل استفسارك ←",
"About":"من نحن",
"Vegi Farm · Concept redesign":"فيجي فارم · تصميم تجريبي",
"Products designed for":"منتجات مصممة لتلبية",
"food industry needs.":"احتياجات قطاع الأغذية.",
"Vegetables":"الخضروات",
"Fruits":"الفاكهة",
"Broccoli":"البروكلي",
"Carrots":"الجزر",
"Mixed Fruits":"فاكهة مشكلة",
"Strawberries":"الفراولة",
"Potato Products":"منتجات البطاطس",
"Focused on frozen":"متخصصون في الأغذية",
"food solutions.":"المجمدة.",
"Connecting produce, processing and markets.":"نربط بين المنتجات الزراعية والتصنيع والأسواق.",
"Freezing technology focus":"التركيز على تقنية التجميد",
"What buyers need to know":"ما يحتاج المشترون إلى معرفته",
"Product clarity":"وضوح المنتجات",
"Clear categories, specifications and packaging information.":"فئات واضحة ومواصفات ومعلومات عن التعبئة والتغليف.",
"Transparent, verified information about quality and production.":"معلومات واضحة وموثقة عن الجودة والإنتاج.",
"A direct path for importers and business buyers to send inquiries.":"طريقة مباشرة تتيح للمستوردين ومشتري الأعمال إرسال استفساراتهم.",
"Precision in processing.":"دقة في عمليات التصنيع.",
"Care in every detail.":"اهتمام بكل التفاصيل.",
"Individually Quick Frozen":"التجميد الفردي السريع",
"Information to present to buyers":"معلومات يمكن عرضها للمشترين",
"Approved sourcing and product selection details, once confirmed by the company.":"تفاصيل مصادر التوريد واختيار المنتجات المعتمدة بعد تأكيدها من الشركة.",
"Processing & freezing":"التجهيز والتجميد",
"Accurate explanation of processing stages and freezing technology.":"شرح دقيق لمراحل التجهيز وتقنيات التجميد.",
"Quality documentation":"وثائق الجودة",
"Only verified certificates, standards and quality documents should be displayed.":"يجب عرض الشهادات والمعايير ووثائق الجودة التي تم التحقق منها فقط.",
"Products":"المنتجات",
"Export":"التصدير",
"Contact":"تواصل معنا",
"About Us":"من نحن",
"Quality & Production":"الجودة والإنتاج",
"All":"الكل",
"VEGETABLES":"خضروات",
"FRUITS":"فاكهة",
"© 2026 Vegi Farm · Independent concept redesign":"© 2026 فيجي فارم · تصميم تجريبي مستقل"
};

const attributeTranslations = {
  "Search products…":"ابحث عن المنتجات…",
  "Search products":"ابحث عن المنتجات",
  "Your name":"اسمك",
  "name@company.com":"name@company.com",
  "Company name":"اسم الشركة",
  "Country":"الدولة",
  "Tell us about your requirements":"أخبرنا بمتطلباتك",
  "Toggle navigation":"فتح/إغلاق القائمة"
};

function normalizeText(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function setLanguage(language) {
  const lang = language === 'ar' ? 'ar' : 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', lang === 'ar');

  document.querySelectorAll('[data-en][data-ar]').forEach(element => {
    element.innerHTML = element.dataset[lang];
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach(node => {
    if (node.__vegiOriginalValue === undefined) node.__vegiOriginalValue = node.nodeValue;
    const original = node.__vegiOriginalValue;
    const key = normalizeText(original);
    if (!key) return;
    const translated = translations[key];
    node.nodeValue = lang === 'ar' && translated ? original.replace(key, translated) : original;
  });

  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    const key = el.getAttribute('data-original-placeholder') || el.placeholder;
    if (!el.hasAttribute('data-original-placeholder')) el.setAttribute('data-original-placeholder', key);
    el.placeholder = lang === 'ar' ? (attributeTranslations[key] || key) : key;
  });
  document.querySelectorAll('[aria-label]').forEach(el => {
    const key = el.getAttribute('data-original-aria') || el.getAttribute('aria-label');
    if (!el.hasAttribute('data-original-aria')) el.setAttribute('data-original-aria', key);
    el.setAttribute('aria-label', lang === 'ar' ? (attributeTranslations[key] || key) : key);
  });

  const title = document.querySelector('title');
  if (title) {
    const originalTitle = title.dataset.originalTitle || title.textContent;
    title.dataset.originalTitle = originalTitle;
    const titleMap = {
      "Vegi Farm | Frozen Food Solutions":"فيجي فارم | حلول الأغذية المجمدة",
      "Products | Vegi Farm Concept":"المنتجات | نموذج فيجي فارم",
      "About | Vegi Farm Concept":"من نحن | نموذج فيجي فارم",
      "Quality & Production | Vegi Farm Concept":"الجودة والإنتاج | نموذج فيجي فارم",
      "Export | Vegi Farm Concept":"التصدير | نموذج فيجي فارم",
      "Contact | Vegi Farm Concept":"التواصل | نموذج فيجي فارم"
    };
    title.textContent = lang === 'ar' ? (titleMap[originalTitle] || originalTitle) : originalTitle;
  }
  const button = document.querySelector('.lang-toggle');
  if (button) button.textContent = lang === 'en' ? 'AR' : 'EN';
  try { localStorage.setItem('vegiFarmLanguage', lang); } catch (error) { /* storage may be unavailable in private browsing */ }
}

let savedLanguage = 'en';
try { savedLanguage = localStorage.getItem('vegiFarmLanguage') || 'en'; } catch (error) { /* use English as the default */ }
setLanguage(savedLanguage);
document.querySelector('.lang-toggle')?.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'en' ? 'ar' : 'en');
});

const searchInput = document.getElementById('product-search');
const productCards = [...document.querySelectorAll('.product-card')];
const filterButtons = [...document.querySelectorAll('.filter')];
let activeCategory = 'all';
function filterProducts() {
  const term = (searchInput?.value || '').trim().toLowerCase();
  let visible = 0;
  productCards.forEach(card => {
    const categoryMatches = activeCategory === 'all' || card.dataset.category === activeCategory;
    const textMatches = card.textContent.toLowerCase().includes(term);
    const show = categoryMatches && textMatches;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });
  document.getElementById('no-results')?.classList.toggle('hidden', visible !== 0);
}
searchInput?.addEventListener('input', filterProducts);
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  filterProducts();
}));

document.getElementById('quote-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const message = document.getElementById('form-message');
  if (message) message.textContent = document.documentElement.lang === 'ar'
    ? 'شكرًا لك. النموذج يعمل محليًا للتجربة فقط، ولم يتم إرسال الاستفسار.'
    : 'Thank you. This demo form is working locally, but no inquiry has been sent.';
  event.target.reset();
});

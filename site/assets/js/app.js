const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute(
      "aria-label",
      open ? "Close navigation menu" : "Open navigation menu",
    );
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }),
  );
}

const translations = {
  zh: {},
  ms: {
    线上业务支付体验: "Pembayaran digital untuk perniagaan",
    解决方案: "Penyelesaian",
    如何运作: "Cara berfungsi",
    安全与信任: "Keselamatan & kepercayaan",
    聊聊你的业务: "Bincang perniagaan anda",
    "让每一次支付，": "Jadikan setiap pembayaran",
    都为增长: "ruang untuk berkembang",
    "留出空间。": ".",
    "把线上收款体验变得清晰、顺畅。MAKE SPACE 与商户一起，为更好的业务旅程创造更多可能。":
      "Jadikan pengalaman pembayaran dalam talian lebih jelas dan lancar. MAKE SPACE bekerjasama dengan peniaga untuk membuka lebih banyak kemungkinan perniagaan.",
    探索解决方案: "Teroka penyelesaian",
    预约商务沟通: "Bincang dengan kami",
    为不断前行的线上业务而设计:
      "Direka untuk perniagaan digital yang terus maju",
    支付界面概念示意图: "Ilustrasi konsep antara muka pembayaran",
    支付体验示意: "Contoh pengalaman pembayaran",
    "清晰的结账流程，让每一步都刚刚好。":
      "Aliran pembayaran yang jelas, dengan setiap langkah yang tepat.",
    演示商户: "Peniaga demo",
    示例: "Contoh",
    继续付款: "Teruskan pembayaran",
    "概念示意 · 不会处理真实付款":
      "Ilustrasi konsep · Tiada pembayaran sebenar diproses",
    好生意值得: "Perniagaan yang baik layak mendapat",
    更顺手的: "pengalaman pembayaran yang",
    "支付体验。": "lebih lancar.",
    "线上付款不该成为业务前进的阻力。我们专注于支付体验与商户需求之间的连接，让复杂的流程更好理解，让每一次互动都更从容。":
      "Pembayaran dalam talian tidak sepatutnya menghalang kemajuan perniagaan. Kami menghubungkan pengalaman pembayaran dengan keperluan peniaga supaya proses lebih mudah difahami dan setiap interaksi lebih lancar.",
    看看我们如何思考: "Lihat pendekatan kami",
    线上收款体验: "Pengalaman kutipan dalam talian",
    "从付款入口到完成提示，以清晰、连贯的体验支持线上业务与顾客之间的每一次互动。":
      "Daripada titik pembayaran hingga pengesahan, pengalaman yang jelas dan lancar menyokong setiap interaksi antara perniagaan digital dengan pelanggan.",
    商户支付方案: "Penyelesaian pembayaran peniaga",
    "围绕不同业务场景梳理支付需求，为商户规划适合自身运营节奏的解决方案。":
      "Kenal pasti keperluan pembayaran mengikut senario perniagaan dan rancang penyelesaian yang sesuai dengan operasi peniaga.",
    清晰的业务视角: "Gambaran perniagaan yang jelas",
    "让支付流程和业务目标更好衔接，帮助团队看清体验中的机会与下一步方向。":
      "Selaraskan aliran pembayaran dengan matlamat perniagaan supaya pasukan dapat mengenal pasti peluang dan langkah seterusnya.",
    说明: "Nota",
    "页面所列为服务方向介绍；实际可提供的功能、合作网络及适用范围请以商务确认与正式服务条款为准。":
      "Kandungan ini menerangkan arah perkhidmatan. Fungsi, rangkaian rakan niaga dan skop sebenar tertakluk pada pengesahan komersial serta terma rasmi.",
    "从业务需求出发，": "Bermula daripada keperluan perniagaan,",
    把每一步: "kami susun setiap langkah",
    "理顺。": "dengan jelas.",
    "每个商户都有自己的节奏。我们从了解场景开始，共同梳理一条更清晰的支付体验路径。":
      "Setiap peniaga mempunyai rentak tersendiri. Kami bermula dengan memahami konteks anda dan merangka perjalanan pembayaran yang lebih jelas bersama-sama.",
    了解你的业务: "Kenali perniagaan anda",
    "一起看看你的顾客、渠道与日常营运，找出最重要的需求。":
      "Teliti pelanggan, saluran dan operasi harian anda untuk mengenal pasti keperluan utama.",
    梳理支付旅程: "Rancang perjalanan pembayaran",
    "根据实际场景规划清晰的付款体验与商户流程。":
      "Rancang pengalaman pembayaran dan aliran kerja peniaga berdasarkan keperluan sebenar.",
    为下一步留白: "Bersedia untuk langkah seterusnya",
    "确认服务细节与适用条件，再决定合适的合作方式。":
      "Sahkan butiran perkhidmatan dan syarat yang berkaitan sebelum memilih bentuk kerjasama.",
    "信任，始于": "Kepercayaan bermula dengan",
    每一处: "kejelasan dalam",
    "说清楚。": "setiap perkara.",
    "支付关系需要透明、审慎与责任。我们相信，好的合作从明确服务范围与保护用户信息开始。":
      "Hubungan pembayaran memerlukan ketelusan, pertimbangan dan tanggungjawab. Kerjasama yang baik bermula dengan skop perkhidmatan yang jelas dan perlindungan maklumat pengguna.",
    信息清楚: "Maklumat yang jelas",
    "服务内容、适用条件与相关费用应在合作前说明。":
      "Skop perkhidmatan, syarat dan caj berkaitan perlu diterangkan sebelum kerjasama.",
    尊重隐私: "Hormati privasi",
    "不在本展示网站收集卡号、账户凭证或真实付款信息。":
      "Laman demo ini tidak mengumpul nombor kad, kelayakan akaun atau maklumat pembayaran sebenar.",
    审慎合作: "Kerjasama yang bertanggungjawab",
    "实际资质、合规状态及安全措施应以正式披露文件为准。":
      "Kelayakan, status pematuhan dan langkah keselamatan sebenar hendaklah dirujuk pada pendedahan rasmi.",
    "本页面不构成支付服务承诺，也不代表任何特定认证、监管牌照或合作关系。":
      "Halaman ini bukan komitmen perkhidmatan pembayaran dan tidak mendakwa pensijilan, lesen kawal selia atau hubungan rakan niaga tertentu.",
    为更好的: "Ruang untuk",
    "下一步，": "langkah seterusnya",
    "留出空间。": "yang lebih baik.",
    "告诉我们你的业务方向与支付需求。我们期待了解你的计划，并一起探讨合适的可能性。":
      "Kongsikan hala tuju perniagaan dan keperluan pembayaran anda. Kami ingin memahami rancangan anda dan meneroka kemungkinan yang sesuai bersama-sama.",
    联系商务团队: "Hubungi pasukan perniagaan",
    请在正式发布前确认此邮箱可用:
      "Sahkan alamat e-mel ini sebelum pelancaran rasmi",
    "此网站为介绍原型，不会处理付款或收集支付资料。":
      "Ini prototaip maklumat sahaja. Tiada pembayaran diproses atau maklumat pembayaran dikumpul.",
    返回顶部: "Kembali ke atas",
  },
  en: {
    线上业务支付体验: "Digital payments for growing businesses",
    解决方案: "Solutions",
    如何运作: "How it works",
    安全与信任: "Trust & security",
    聊聊你的业务: "Talk about your business",
    "让每一次支付，": "Make every payment",
    都为增长: "leave room to grow",
    "留出空间。": ".",
    "把线上收款体验变得清晰、顺畅。MAKE SPACE 与商户一起，为更好的业务旅程创造更多可能。":
      "Make online payment experiences clearer and smoother. MAKE SPACE works with merchants to create more possibilities for better business journeys.",
    探索解决方案: "Explore solutions",
    预约商务沟通: "Talk to our team",
    为不断前行的线上业务而设计: "Designed for businesses moving forward",
    支付界面概念示意图: "Concept illustration of a payment interface",
    支付体验示意: "Payment experience preview",
    "清晰的结账流程，让每一步都刚刚好。":
      "A clear checkout flow, with every step in its place.",
    演示商户: "Demo merchant",
    示例: "Sample",
    继续付款: "Continue to payment",
    "概念示意 · 不会处理真实付款":
      "Concept preview · No real payments are processed",
    好生意值得: "Good businesses deserve",
    更顺手的: "a more seamless",
    "支付体验。": "payment experience.",
    "线上付款不该成为业务前进的阻力。我们专注于支付体验与商户需求之间的连接，让复杂的流程更好理解，让每一次互动都更从容。":
      "Online payments should not slow a business down. We connect payment experiences with merchant needs, making complex processes easier to understand and every interaction more considered.",
    看看我们如何思考: "See how we think",
    线上收款体验: "Online collection experience",
    "从付款入口到完成提示，以清晰、连贯的体验支持线上业务与顾客之间的每一次互动。":
      "From payment entry to confirmation, a clear and consistent experience supports every interaction between digital businesses and their customers.",
    商户支付方案: "Merchant payment solutions",
    "围绕不同业务场景梳理支付需求，为商户规划适合自身运营节奏的解决方案。":
      "We map payment needs across business scenarios and help merchants plan solutions that fit their operations.",
    清晰的业务视角: "A clearer business view",
    "让支付流程和业务目标更好衔接，帮助团队看清体验中的机会与下一步方向。":
      "Connect payment journeys with business goals to help teams identify opportunities and next steps.",
    说明: "Note",
    "页面所列为服务方向介绍；实际可提供的功能、合作网络及适用范围请以商务确认与正式服务条款为准。":
      "This page outlines service areas. Actual features, partner networks and availability are subject to commercial confirmation and formal terms.",
    "从业务需求出发，": "Start with your business,",
    把每一步: "then bring every step",
    "理顺。": "into focus.",
    "每个商户都有自己的节奏。我们从了解场景开始，共同梳理一条更清晰的支付体验路径。":
      "Every merchant has a different rhythm. We start by understanding your context and shape a clearer payment journey together.",
    了解你的业务: "Understand your business",
    "一起看看你的顾客、渠道与日常营运，找出最重要的需求。":
      "Explore your customers, channels and daily operations to identify what matters most.",
    梳理支付旅程: "Map the payment journey",
    "根据实际场景规划清晰的付款体验与商户流程。":
      "Plan a clear payment experience and merchant workflow for real-world needs.",
    为下一步留白: "Make room for what’s next",
    "确认服务细节与适用条件，再决定合适的合作方式。":
      "Confirm service details and applicable terms before deciding how to work together.",
    "信任，始于": "Trust starts with",
    每一处: "clarity in",
    "说清楚。": "every detail.",
    "支付关系需要透明、审慎与责任。我们相信，好的合作从明确服务范围与保护用户信息开始。":
      "Payments call for transparency, care and responsibility. Good partnerships begin with clear service scope and respect for user information.",
    信息清楚: "Clear information",
    "服务内容、适用条件与相关费用应在合作前说明。":
      "Service scope, conditions and applicable fees should be explained before engagement.",
    尊重隐私: "Respect for privacy",
    "不在本展示网站收集卡号、账户凭证或真实付款信息。":
      "This showcase site does not collect card numbers, account credentials or real payment details.",
    审慎合作: "Responsible partnerships",
    "实际资质、合规状态及安全措施应以正式披露文件为准。":
      "Refer to official disclosures for actual credentials, compliance status and security measures.",
    "本页面不构成支付服务承诺，也不代表任何特定认证、监管牌照或合作关系。":
      "This page is not a payment-service offer and does not claim any specific certification, regulatory licence or partnership.",
    为更好的: "Make room for",
    "下一步，": "a better",
    "留出空间。": "next step.",
    "告诉我们你的业务方向与支付需求。我们期待了解你的计划，并一起探讨合适的可能性。":
      "Tell us about your business direction and payment needs. We’d like to learn about your plans and explore suitable possibilities together.",
    联系商务团队: "Contact our business team",
    请在正式发布前确认此邮箱可用: "Please verify this email before launch",
    "此网站为介绍原型，不会处理付款或收集支付资料。":
      "This is an informational prototype. It does not process payments or collect payment data.",
    返回顶部: "Back to top",
  },
};

const normalize = (text) => text.replace(/\s+/g, " ").trim();
const originalTextByNode = new WeakMap();
function setLanguage(locale) {
  if (!translations[locale]) return;
  document
    .querySelectorAll("main, .announcement, .site-footer, .toast, .primary-nav")
    .forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!originalTextByNode.has(node)) {
          originalTextByNode.set(node, normalize(node.nodeValue));
        }
        const original = originalTextByNode.get(node);
        const translated = translations[locale][original] ?? original;
        node.nodeValue = translated;
      }
    });
  document.documentElement.lang =
    locale === "ms" ? "ms-MY" : locale === "en" ? "en" : "zh-CN";
  document.title =
    locale === "ms"
      ? "MAKE SPACE — Ruang untuk berkembang"
      : locale === "en"
        ? "MAKE SPACE — Room to grow"
        : "MAKE SPACE — 为增长留出空间";
  const description = document.querySelector('meta[name="description"]');
  if (description)
    description.content =
      locale === "ms"
        ? "Pengalaman pembayaran yang lebih jelas untuk perniagaan dalam talian."
        : locale === "en"
          ? "Clearer payment experiences for online businesses and merchants."
          : "为线上业务与商户打造更清晰的支付体验。";
  document
    .querySelectorAll("[data-locale]")
    .forEach((button) =>
      button.classList.toggle("is-active", button.dataset.locale === locale),
    );
  localStorage.setItem("mksp-language", locale);
}
document
  .querySelectorAll("[data-locale]")
  .forEach((button) =>
    button.addEventListener("click", () => setLanguage(button.dataset.locale)),
  );
setLanguage(localStorage.getItem("mksp-language") || "en");
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

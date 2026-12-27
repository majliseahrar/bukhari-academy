/**
 * ============================================================
 *  بخاری اکیڈمی / Bukhari Academy
 *  دو لسانی (اردو + English) ڈیجیٹل بک شیلف لاجک (app.js)
 * ============================================================
 */

(() => {
  const STORAGE_CART_KEY = "bukhari_academy_cart_v1";
  const STORAGE_CUSTOMER_KEY = "bukhari_academy_customer_v1";
  const STORAGE_LANG_KEY = "bukhari_academy_lang_v1";

  const I18N = {
    ur: {
      pageTitle: "بخاری اکیڈمی — دار بنی ہاشم، ملتان | ڈیجیٹل بک اسٹور",
      brandName: "بخاری اکیڈمی",
      tagline: "دار بنی ہاشم، ملتان",
      navShelves: "الماریاں",
      navOrderGuide: "آرڈر کا طریقہ",
      navContact: "رابطہ",
      cartLabel: "آرڈر بیگ",
      heroEyebrow: "دار بنی ہاشم، ملتان — ڈیجیٹل کتب خانہ",
      heroDesc:
        "معیاری اسلامی، تاریخی اور سوانحی کتب اب بالکل لائبریری کی الماریوں جیسے خوبصورت انداز میں — تصویر پر کلک کر کے تفصیل پڑھیں اور ایک کلک پر واٹس ایپ سے منگوائیں۔",
      heroCta: "الماریوں کا مطالعہ کریں",
      heroWaCta: "واٹس ایپ پر رابطہ",
      hl1: "پورے پاکستان میں تیز ترسیل",
      hl2: "کیش آن ڈیلیوری سہولت",
      hl3: "واٹس ایپ پر فوری آرڈر",
      hl4: "اردو اور انگریزی تعارف",
      searchPlaceholder: "کتاب کا نام، مصنف یا شخصیت تلاش کریں...",
      viewShelf: "الماری انداز",
      viewGrid: "مکمل فہرست",
      groupLabel: "الماریاں ترتیب دیں:",
      groupAll: "سب خانے",
      groupCategory: "شعبہ وار",
      groupAuthor: "مصنف وار",
      groupPersonality: "شخصیت وار",
      guideKicker: "آسان خریداری",
      guideTitle: "صرف ۳ مراحل میں کتاب منگوائیں",
      step1Num: "۱",
      step1Title: "کتاب منتخب کریں",
      step1Desc: "الماری کو آگے پیچھے اسکرول کریں اور کتاب کی تصویر پر کلک کر کے تفصیل دیکھیں یا آرڈر بیگ میں شامل کریں۔",
      step2Num: "۲",
      step2Title: "پتہ درج کریں",
      step2Desc: "آرڈر بیگ کھول کر اپنا نام، شہر اور مکمل پتہ لکھیں۔ قیمت اور ڈیلیوری چارجز خودکار طور پر جمع ہو جائیں گے۔",
      step3Num: "۳",
      step3Title: "واٹس ایپ پر تصدیق",
      step3Desc: "بٹن دباتے ہی مکمل آرڈر لسٹ سیدھی ہمارے واٹس ایپ (0304 7327857) پر تیار ہو جائے گی۔",
      footerNote: "معیاری دینی، تحقیقی، سوانحی اور علمی کتب کا بااعتماد مرکز۔ ملتان سمیت پورے پاکستان میں بذریعہ ڈاک و کوریئر ترسیل۔",
      footerLinks: "اہم روابط",
      footerAllShelves: "تمام الماریاں",
      footerBackTop: "اوپر جائیں",
      footerContact: "براہِ راست رابطہ",
      waLabel: "واٹس ایپ:",
      footerAddress: "مقام: دار بنی ہاشم، ملتان",
      footerHours: "اوقات: روزانہ صبح ۹ بجے تا رات ۹ بجے",
      waOrderLabel: "واٹس ایپ آرڈرنگ:",
      cartTitle: "آپ کا آرڈر بیگ",
      cartEmptyTitle: "آپ کا آرڈر بیگ خالی ہے",
      cartEmptyDesc: "الماریوں سے اپنی پسندیدہ کتابیں منتخب کریں اور واٹس ایپ پر ایک کلک میں آرڈر بھیجیں۔",
      cartNoneSelected: "کوئی کتاب منتخب نہیں",
      deliveryHeading: "ترسیل کی تفصیل",
      labelName: "آپ کا نام",
      phName: "مثلاً: محمد احمد",
      labelCity: "شہر",
      phCity: "مثلاً: ملتان",
      labelPhone: "رابطہ نمبر (اختیاری)",
      labelAddress: "مکمل پتہ",
      phAddress: "گلی، محلہ، مکان نمبر یا قریبی نشانی",
      summarySubtotal: "کتابوں کی قیمت",
      summaryDelivery: "ڈیلیوری چارجز",
      summaryTotal: "کل رقم",
      free: "مفت",
      waCheckoutBtn: "واٹس ایپ پر مکمل آرڈر بھیجیں",
      copyOrderBtn: "آرڈر میسج کاپی کریں",
      floatingWa: "واٹس ایپ آرڈر",
      addShort: "+ شامل",
      addBtn: "شامل کریں",
      buyNow: "خریدیں",
      bagShort: "+ بیگ",
      detailsShort: "تفصیل",
      addToBag: "آرڈر بیگ میں شامل کریں",
      waDirectBook: "واٹس ایپ پر خریدیں",
      viewDetails: "مکمل تفصیل دیکھیں",
      scrollHint: "الماری کو آگے پیچھے اسکرول کریں ⇄",
      authorLabel: "مصنف",
      personalityLabel: "شخصیت",
      allAuthors: "تمام مصنفین",
      allPersonalities: "تمام شخصیات",
      authorShelvesHeading: "مصنفین کے الگ خانے",
      personalityShelvesHeading: "شخصیات کے الگ خانے",
      booksOn: (name) => `${name} پر کتب`,
      specialHintAuthor: (n) => `(ایک مصنف کی ${n} یا زیادہ کتب)`,
      specialHintPerson: (n) => `(ایک شخصیت پر ${n} یا زیادہ کتب)`,
      emptyLibraryTitle: "الماریاں تیار ہیں",
      emptyLibraryDesc: "فی الحال کوئی کتاب شامل نہیں کی گئی۔ آپ جو کتابیں فراہم کریں گے وہی ان الماریوں میں سجائی جائیں گی۔",
      noMatchTitle: "کوئی کتاب نہیں ملی",
      noMatchDesc: "اپنے تلاش کے الفاظ تبدیل کریں یا تمام الماریاں دوبارہ دیکھیں۔",
      showAllBtn: "سب کتابیں دکھائیں",
      noPersonShelfTitle: "شخصیت وار کوئی خانہ موجود نہیں",
      noPersonShelfDesc: "جب کسی کتاب میں شخصیت کا نام درج کیا جائے گا تو اس کا الگ خانہ یہاں خودکار بن جائے گا۔",
      inStock: "دستیاب ہے",
      outOfStock: "فی الحال ختم",
      specPublisher: "ناشر",
      specPages: "صفحات / جلدیں",
      specBinding: "بائنڈنگ",
      specPersonality: "متعلقہ شخصیت",
      altDescLabel: "English Introduction",
      remove: "ہٹائیں",
      bookSingular: "کتاب",
      bookPlural: "کتب",
      booksSelected: (n) => (n === 1 ? "1 کتاب منتخب" : `${n} کتابیں منتخب`),
      resultsCount: (n) => `${n} ${n === 1 ? "کتاب" : "کتابیں"} دستیاب ہیں`,
      freeUnlocked: "مبارک ہو! آپ کے آرڈر پر ڈیلیوری بالکل مفت ہے۔",
      freeRemaining: (amt) => `${amt} مزید خریدنے پر ڈیلیوری مفت ہو جائے گی۔`,
      addedToast: (t) => `"${t}" آرڈر بیگ میں شامل ہو گئی`,
      copiedToast: "آرڈر میسج کاپی ہو گیا!",
      copyFailToast: "میسج کاپی نہ ہو سکا، براہِ راست واٹس ایپ بٹن دبائیں",
      copyright: (y) => `© ${y} بخاری اکیڈمی — دار بنی ہاشم، ملتان۔ جملہ حقوق محفوظ ہیں۔`,
      waGreet: "السلام علیکم بخاری اکیڈمی (دار بنی ہاشم، ملتان)، مجھے کتابوں کے بارے میں معلومات چاہیے۔"
    },
    en: {
      pageTitle: "Bukhari Academy — Dar Bani Hashim, Multan | Digital Bookstore",
      brandName: "Bukhari Academy",
      tagline: "Dar Bani Hashim, Multan",
      navShelves: "Shelves",
      navOrderGuide: "How to Order",
      navContact: "Contact",
      cartLabel: "Order Bag",
      heroEyebrow: "Dar Bani Hashim, Multan — Digital Library",
      heroDesc:
        "Authentic Islamic, historical, and biographical books arranged like a classic wooden library shelf — click any book cover to read details and order via WhatsApp in one tap.",
      heroCta: "Browse Bookshelves",
      heroWaCta: "Chat on WhatsApp",
      hl1: "Nationwide Delivery in Pakistan",
      hl2: "Cash on Delivery Available",
      hl3: "Instant WhatsApp Ordering",
      hl4: "Urdu & English Details",
      searchPlaceholder: "Search by title, author, or personality...",
      viewShelf: "Bookshelf",
      viewGrid: "Grid View",
      groupLabel: "Organize Shelves:",
      groupAll: "All Shelves",
      groupCategory: "By Category",
      groupAuthor: "By Author",
      groupPersonality: "By Personality",
      guideKicker: "Simple Ordering",
      guideTitle: "Order Books in 3 Easy Steps",
      step1Num: "1",
      step1Title: "Choose Your Book",
      step1Desc: "Scroll across the wooden shelves and click any book cover to view full Urdu & English details or add it to your bag.",
      step2Num: "2",
      step2Title: "Enter Delivery Info",
      step2Desc: "Open your Order Bag and add your name, city, and address. Totals and delivery charges are calculated automatically.",
      step3Num: "3",
      step3Title: "Confirm on WhatsApp",
      step3Desc: "Tap send to launch a ready-made order message directly to our WhatsApp (0304 7327857).",
      footerNote: "A trusted center for authentic Islamic, research, historical, and biographical books. Delivery across Multan and all of Pakistan.",
      footerLinks: "Quick Links",
      footerAllShelves: "All Shelves",
      footerBackTop: "Back to Top",
      footerContact: "Direct Contact",
      waLabel: "WhatsApp:",
      footerAddress: "Location: Dar Bani Hashim, Multan",
      footerHours: "Hours: Daily 9:00 AM – 9:00 PM",
      waOrderLabel: "WhatsApp Orders:",
      cartTitle: "Your Order Bag",
      cartEmptyTitle: "Your order bag is empty",
      cartEmptyDesc: "Select your favorite books from the shelves and order effortlessly via WhatsApp.",
      cartNoneSelected: "No books selected",
      deliveryHeading: "Delivery Details",
      labelName: "Your Name",
      phName: "e.g., Muhammad Ahmad",
      labelCity: "City",
      phCity: "e.g., Multan",
      labelPhone: "Phone Number (optional)",
      labelAddress: "Complete Address",
      phAddress: "Street, neighborhood, house number, or landmark",
      summarySubtotal: "Books Subtotal",
      summaryDelivery: "Delivery Charges",
      summaryTotal: "Total Amount",
      free: "Free",
      waCheckoutBtn: "Send Complete Order on WhatsApp",
      copyOrderBtn: "Copy Order Message",
      floatingWa: "WhatsApp Order",
      addShort: "+ Add",
      addBtn: "Add",
      buyNow: "Buy Now",
      bagShort: "+ Bag",
      detailsShort: "Details",
      addToBag: "Add to Order Bag",
      waDirectBook: "Buy Now on WhatsApp",
      viewDetails: "View Full Details",
      scrollHint: "Scroll shelf left & right ⇄",
      authorLabel: "Author",
      personalityLabel: "Personality",
      allAuthors: "All Authors",
      allPersonalities: "All Personalities",
      authorShelvesHeading: "Dedicated Author Shelves",
      personalityShelvesHeading: "Dedicated Personality Shelves",
      booksOn: (name) => `Books on ${name}`,
      specialHintAuthor: (n) => `(${n}+ books by the same author)`,
      specialHintPerson: (n) => `(${n}+ books on the same personality)`,
      emptyLibraryTitle: "Shelves Are Ready",
      emptyLibraryDesc: "No books have been added yet. Only the books you provide will be placed on these shelves.",
      noMatchTitle: "No Books Found",
      noMatchDesc: "Try a different search keyword or reset your filters to view all shelves.",
      showAllBtn: "Show All Books",
      noPersonShelfTitle: "No Personality Shelves Yet",
      noPersonShelfDesc: "When books include a personality tag, a dedicated shelf will appear automatically here.",
      inStock: "In Stock",
      outOfStock: "Out of Stock",
      specPublisher: "Publisher",
      specPages: "Pages / Volumes",
      specBinding: "Binding",
      specPersonality: "Featured Personality",
      altDescLabel: "اردو تعارف",
      remove: "Remove",
      bookSingular: "book",
      bookPlural: "books",
      booksSelected: (n) => `${n} ${n === 1 ? "book" : "books"} selected`,
      resultsCount: (n) => `${n} ${n === 1 ? "book" : "books"} available`,
      freeUnlocked: "Congratulations! Free delivery is applied to your order.",
      freeRemaining: (amt) => `Add ${amt} more for free delivery.`,
      addedToast: (t) => `"${t}" added to your order bag`,
      copiedToast: "Order message copied!",
      copyFailToast: "Could not copy — please tap the WhatsApp button directly.",
      copyright: (y) => `© ${y} Bukhari Academy — Dar Bani Hashim, Multan. All rights reserved.`,
      waGreet: "Assalam-o-Alaikum Bukhari Academy (Dar Bani Hashim, Multan), I would like information about your books."
    }
  };

  let lang = loadJson(STORAGE_LANG_KEY, "ur") === "en" ? "en" : "ur";
  let books = [...BOOKS_DATA];
  let activeCategory = "all";
  let groupMode = "all"; // "all" | "category" | "author" | "personality"
  let activeSpecialFilter = null; // { type: "author" | "personality", value: string } | null
  let searchQuery = "";
  let viewMode = "shelf"; // "shelf" | "grid"
  let cart = loadJson(STORAGE_CART_KEY, {});
  let currentModalBookId = null;
  let toastTimer = null;

  // DOM عناصر
  const siteHeader = document.getElementById("siteHeader");
  const langSwitch = document.getElementById("langSwitch");
  const groupModeBar = document.getElementById("groupModeBar");
  const categoryTabsEl = document.getElementById("categoryTabs");
  const catalogContainer = document.getElementById("catalogContainer");
  const resultsMeta = document.getElementById("resultsMeta");
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const viewShelfBtn = document.getElementById("viewShelfBtn");
  const viewGridBtn = document.getElementById("viewGridBtn");
  const heroWaBtn = document.getElementById("heroWaBtn");
  const floatingWaBtn = document.getElementById("floatingWaBtn");
  const copyrightText = document.getElementById("copyrightText");

  const openCartBtn = document.getElementById("openCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartCount = document.getElementById("cartCount");
  const cartSubtitle = document.getElementById("cartSubtitle");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartFooter = document.getElementById("cartFooter");
  const checkoutForm = document.getElementById("checkoutForm");
  const subtotalDisplay = document.getElementById("subtotalDisplay");
  const deliveryDisplay = document.getElementById("deliveryDisplay");
  const totalDisplay = document.getElementById("totalDisplay");
  const freeDeliveryHint = document.getElementById("freeDeliveryHint");
  const sendWhatsappOrderBtn = document.getElementById("sendWhatsappOrderBtn");
  const copyOrderBtn = document.getElementById("copyOrderBtn");

  const customerNameInput = document.getElementById("customerName");
  const customerCityInput = document.getElementById("customerCity");
  const customerPhoneInput = document.getElementById("customerPhone");
  const customerAddressInput = document.getElementById("customerAddress");

  const bookModal = document.getElementById("bookModal");
  const closeBookModalBtn = document.getElementById("closeBookModalBtn");
  const bookModalBody = document.getElementById("bookModalBody");
  const toastEl = document.getElementById("toast");

  const ROSETTE_SVG = `
    <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.2" class="cover-ornament" aria-hidden="true">
      <rect x="9" y="9" width="18" height="18" rx="1"/>
      <rect x="9" y="9" width="18" height="18" rx="1" transform="rotate(45 18 18)"/>
      <circle cx="18" cy="18" r="4"/>
    </svg>
  `;

  const WA_ICON_SVG = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.1 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.2-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 5L2 22l5.2-1.3c1.5.8 3.1 1.3 4.8 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.8-1.3-1.3-2.8-1.3-4.3 0-4.5 3.7-8.2 8.2-8.2s8.2 3.7 8.2 8.2-3.7 8.2-8 8.2z"/>
    </svg>
  `;

  function t(key) {
    return I18N[lang][key];
  }

  function bookText(book, field) {
    if (!book) return "";
    if (lang === "en") {
      return book[`${field}En`] || book[field] || "";
    }
    return book[field] || book[`${field}En`] || "";
  }

  function catName(cat) {
    return lang === "en" ? cat.nameEn || cat.name : cat.name;
  }

  function catShelfNo(cat) {
    return lang === "en" ? cat.shelfNoEn || cat.shelfNo : cat.shelfNo;
  }

  function getCategoryName(catId) {
    const found = CATEGORIES.find((c) => c.id === catId);
    return found ? catName(found) : lang === "en" ? "General" : "عام کتب";
  }

  function formatPrice(num) {
    const n = Number(num || 0).toLocaleString("en-US");
    return lang === "en"
      ? `${STORE_CONFIG.currencyEn || "Rs."} ${n}`
      : `${n} ${STORE_CONFIG.currency}`;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage errors
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  /* =====================================================================
     زبان تبدیل کرنا (اردو RTL ↔ English LTR)
     ===================================================================== */
  function applyLanguage(newLang, refresh = true) {
    lang = newLang === "en" ? "en" : "ur";
    saveJson(STORAGE_LANG_KEY, lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "en" ? "ltr" : "rtl";
    document.title = t("pageTitle");

    if (langSwitch) {
      langSwitch.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (typeof I18N[lang][key] === "string") {
        el.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (typeof I18N[lang][key] === "string") {
        el.placeholder = I18N[lang][key];
      }
    });

    const waGreetUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(t("waGreet"))}`;
    if (heroWaBtn) heroWaBtn.href = waGreetUrl;
    if (floatingWaBtn) floatingWaBtn.href = waGreetUrl;

    if (copyrightText) {
      copyrightText.textContent = t("copyright")(new Date().getFullYear());
    }

    if (refresh) {
      renderCategoryTabs();
      renderCatalog();
      updateCartUI(false);
      if (currentModalBookId && !bookModal.hidden) {
        openBookModal(currentModalBookId);
      }
    }
  }

  /* =====================================================================
     اختیاری: Google Sheet CSV سے کتابیں لوڈ کرنا
     ===================================================================== */
  async function tryLoadGoogleSheet() {
    const url = (STORE_CONFIG.googleSheetCsvUrl || "").trim();
    if (!url) return;
    try {
      const res = await fetch(url);
      if (!res.ok) return;
      const text = await res.text();
      const parsed = parseCsv(text);
      if (parsed.length > 0) {
        books = parsed.map((row, idx) => ({
          id: row.id || `sheet-book-${idx + 1}`,
          title: row.title || "بغیر نام کتاب",
          titleEn: row.titleEn || "",
          subtitle: row.subtitle || "",
          subtitleEn: row.subtitleEn || "",
          author: row.author || "",
          authorEn: row.authorEn || "",
          personality: row.personality || "",
          personalityEn: row.personalityEn || "",
          category: row.category || "adab",
          price: Number(String(row.price || "0").replace(/[^\d.]/g, "")) || 0,
          oldPrice: row.oldPrice ? Number(String(row.oldPrice).replace(/[^\d.]/g, "")) : null,
          publisher: row.publisher || "",
          publisherEn: row.publisherEn || "",
          pages: row.pages || "",
          binding: row.binding || "",
          badge: row.badge || "",
          badgeEn: row.badgeEn || "",
          coverTheme: row.coverTheme || "emerald",
          coverImage: row.coverImage || "",
          inStock: String(row.inStock || "true").toLowerCase() !== "false",
          description: row.description || "",
          descriptionEn: row.descriptionEn || ""
        }));
        renderCategoryTabs();
        renderCatalog();
        updateCartUI(false);
      }
    } catch {
      // fallback silently to BOOKS_DATA
    }
  }

  function parseCsv(csvText) {
    const lines = csvText.trim().split(/\r?\n/);
    if (lines.length < 2) return [];
    const headers = splitCsvLine(lines[0]).map((h) => h.trim());
    return lines.slice(1).filter(Boolean).map((line) => {
      const values = splitCsvLine(line);
      const obj = {};
      headers.forEach((h, i) => {
        obj[h] = (values[i] || "").trim();
      });
      return obj;
    });
  }

  function splitCsvLine(line) {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        out.push(cur);
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  }

  /* =====================================================================
     مصنف یا شخصیت کے لحاظ سے خودکار گروپ بنانا
     ===================================================================== */
  function buildGroupBuckets(list, field, minCount = 1) {
    const map = new Map();
    list.forEach((b) => {
      const key = String(b[field] || "").trim();
      if (!key) return;
      if (!map.has(key)) map.set(key, { key, label: bookText(b, field), items: [] });
      map.get(key).items.push(b);
    });
    return Array.from(map.values())
      .filter((g) => g.items.length >= minCount)
      .sort((a, b) => b.items.length - a.items.length);
  }

  function makeSafeId(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
      .replace(/^-|-$/g, "") || "group";
  }

  /* =====================================================================
     کیٹیگری / مصنف / شخصیت ٹیبز
     ===================================================================== */
  function renderCategoryTabs() {
    if (groupModeBar) {
      groupModeBar.querySelectorAll(".group-mode-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.groupMode === groupMode);
      });
    }

    if (groupMode === "author" || groupMode === "personality") {
      const buckets = buildGroupBuckets(books, groupMode, 1);
      if (buckets.length === 0) {
        categoryTabsEl.innerHTML = "";
        return;
      }
      const allActive = !activeSpecialFilter || activeSpecialFilter.type !== groupMode;
      const allBtn = `
        <button type="button" class="cat-tab ${allActive ? "active" : ""}" role="tab" aria-selected="${allActive}" data-special-all="true">
          ${escapeHtml(groupMode === "author" ? t("allAuthors") : t("allPersonalities"))}
        </button>
      `;
      const itemsHtml = buckets.map((bk) => {
        const isActive =
          activeSpecialFilter &&
          activeSpecialFilter.type === groupMode &&
          activeSpecialFilter.value === bk.key;
        return `
          <button type="button" class="cat-tab ${isActive ? "active" : ""}" role="tab" aria-selected="${isActive}" data-special-val="${escapeHtml(bk.key)}">
            ${escapeHtml(bk.label)} (${bk.items.length})
          </button>
        `;
      }).join("");
      categoryTabsEl.innerHTML = allBtn + itemsHtml;

      const specialAllBtn = categoryTabsEl.querySelector("[data-special-all]");
      if (specialAllBtn) {
        specialAllBtn.addEventListener("click", () => {
          activeSpecialFilter = null;
          renderCategoryTabs();
          renderCatalog();
        });
      }
      categoryTabsEl.querySelectorAll("[data-special-val]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSpecialFilter = { type: groupMode, value: btn.dataset.specialVal };
          renderCategoryTabs();
          renderCatalog();
        });
      });
      return;
    }

    categoryTabsEl.innerHTML = CATEGORIES.map((cat) => {
      const isActive = !activeSpecialFilter && cat.id === activeCategory;
      return `
        <button
          type="button"
          class="cat-tab ${isActive ? "active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-cat="${cat.id}"
        >
          ${escapeHtml(catName(cat))}
        </button>
      `;
    }).join("");

    categoryTabsEl.querySelectorAll(".cat-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSpecialFilter = null;
        activeCategory = btn.dataset.cat;
        renderCategoryTabs();
        renderCatalog();
      });
    });
  }

  /* =====================================================================
     3D کتاب کا کور HTML
     ===================================================================== */
  function buildBookCoverHtml(book, showRibbon = true, showClickHint = true) {
    const themeClass = `theme-${escapeHtml(book.coverTheme || "emerald")}`;
    const badgeText = bookText(book, "badge");
    const ribbon = showRibbon && badgeText
      ? `<span class="book-ribbon">${escapeHtml(badgeText)}</span>`
      : "";
    const hint = showClickHint
      ? `<span class="book-click-hint" aria-hidden="true">${escapeHtml(t("viewDetails"))}</span>`
      : "";

    if (book.coverImage) {
      return `
        <div class="book-cover-3d has-photo ${themeClass}">
          ${ribbon}
          <img src="${escapeHtml(book.coverImage)}" alt="${escapeHtml(bookText(book, "title"))}" class="book-real-img" loading="lazy" />
          ${hint}
        </div>
      `;
    }

    return `
      <div class="book-cover-3d ${themeClass}">
        <span class="cover-frame" aria-hidden="true"></span>
        ${ribbon}
        ${ROSETTE_SVG}
        <div class="cover-title-block">
          <h4 class="cover-title">${escapeHtml(bookText(book, "title"))}</h4>
          ${bookText(book, "subtitle") ? `<p class="cover-subtitle">${escapeHtml(bookText(book, "subtitle"))}</p>` : ""}
        </div>
        <div class="cover-author-block">
          <span class="cover-author">${escapeHtml(bookText(book, "author"))}</span>
          <span class="cover-imprint">${escapeHtml(t("brandName"))}</span>
        </div>
        ${hint}
      </div>
    `;
  }

  /* =====================================================================
     فلٹر شدہ کتابیں (اردو اور انگریزی دونوں پر تلاش کام کرے)
     ===================================================================== */
  function getFilteredBooks() {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((b) => {
      if (activeSpecialFilter) {
        const fieldVal = String(b[activeSpecialFilter.type] || "").trim();
        if (fieldVal !== activeSpecialFilter.value) return false;
      } else if (groupMode === "all" || groupMode === "category") {
        const catMatch = activeCategory === "all" || b.category === activeCategory;
        if (!catMatch) return false;
      }
      if (!q) return true;
      return [
        b.title, b.titleEn,
        b.subtitle, b.subtitleEn,
        b.author, b.authorEn,
        b.personality, b.personalityEn,
        b.description, b.descriptionEn,
        b.publisher, b.publisherEn,
        getCategoryName(b.category)
      ].some((v) => String(v || "").toLowerCase().includes(q));
    });
  }

  /* =====================================================================
     کیٹلاگ رینڈر
     ===================================================================== */
  function renderCatalog() {
    const filtered = getFilteredBooks();

    if (books.length === 0) {
      resultsMeta.hidden = true;
      catalogContainer.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t("emptyLibraryTitle"))}</h3>
          <p>${escapeHtml(t("emptyLibraryDesc"))}</p>
          <a href="https://wa.me/${STORE_CONFIG.whatsappNumber}" target="_blank" rel="noopener noreferrer" class="grid-add-btn" style="display:inline-flex;align-items:center;gap:8px;text-decoration:none;">
            ${escapeHtml(t("waLabel"))} <span class="ltr-num">${STORE_CONFIG.displayPhone}</span>
          </a>
        </div>
      `;
      return;
    }

    if (activeSpecialFilter) {
      const label = activeSpecialFilter.type === "author" ? t("authorLabel") : t("personalityLabel");
      const sample = filtered[0];
      const dispVal = sample ? bookText(sample, activeSpecialFilter.type) : activeSpecialFilter.value;
      resultsMeta.hidden = false;
      resultsMeta.textContent = `${label}: ${dispVal} — ${t("resultsCount")(filtered.length)}`;
    } else if (searchQuery.trim() || activeCategory !== "all") {
      resultsMeta.hidden = false;
      resultsMeta.textContent = t("resultsCount")(filtered.length);
    } else {
      resultsMeta.hidden = true;
    }

    if (filtered.length === 0) {
      catalogContainer.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(t("noMatchTitle"))}</h3>
          <p>${escapeHtml(t("noMatchDesc"))}</p>
          <button type="button" class="grid-add-btn" id="resetFiltersBtn">${escapeHtml(t("showAllBtn"))}</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFiltersBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          searchQuery = "";
          activeCategory = "all";
          activeSpecialFilter = null;
          groupMode = "all";
          searchInput.value = "";
          clearSearchBtn.hidden = true;
          renderCategoryTabs();
          renderCatalog();
        });
      }
      return;
    }

    if (viewMode === "grid") {
      renderGridView(filtered);
    } else {
      renderShelfView(filtered);
    }
  }

  function buildShelfSectionHtml({ trackId, plaqueText, plaqueClass = "", title, bookList }) {
    const countLabel = bookList.length === 1 ? t("bookSingular") : t("bookPlural");
    const coversHtml = bookList.map((book) => {
      const dispTitle = bookText(book, "title");
      return `
        <article class="book-slot" data-book-id="${escapeHtml(book.id)}">
          <div class="book-stand">
            <div class="book-object" role="button" tabindex="0" data-open-book="${escapeHtml(book.id)}" aria-label="${escapeHtml(dispTitle)}">
              ${buildBookCoverHtml(book, true, true)}
            </div>
          </div>
        </article>
      `;
    }).join("");

    const metaHtml = bookList.map((book) => {
      const dispTitle = bookText(book, "title");
      const waDirectUrl = buildSingleBookWhatsappUrl(book, 1);
      return `
        <div class="book-meta-cell">
          <h3 class="shelf-book-caption" data-open-book="${escapeHtml(book.id)}" title="${escapeHtml(dispTitle)}">${escapeHtml(dispTitle)}</h3>
          <div class="book-meta-bottom-row">
            <div class="book-price-group">
              <span class="book-price">${formatPrice(book.price)}</span>
              ${book.oldPrice ? `<span class="book-old-price">${formatPrice(book.oldPrice)}</span>` : ""}
            </div>
            <a href="${waDirectUrl}" target="_blank" rel="noopener noreferrer" class="wa-buy-now-btn" aria-label="${escapeHtml(t("waDirectBook"))}">
              ${WA_ICON_SVG}
              <span>${escapeHtml(t("buyNow"))}</span>
            </a>
          </div>
          <div class="book-sub-actions">
            <button type="button" class="sub-action-btn" data-open-book="${escapeHtml(book.id)}">${escapeHtml(t("detailsShort"))}</button>
            <button type="button" class="sub-action-btn" data-add-book="${escapeHtml(book.id)}">${escapeHtml(t("bagShort"))}</button>
          </div>
        </div>
      `;
    }).join("");

    return `
      <section class="shelf-unit reveal" aria-label="${escapeHtml(title)}">
        <div class="shelf-header">
          <div class="shelf-title-wrap">
            <span class="shelf-plaque ${plaqueClass}">${escapeHtml(plaqueText)}</span>
            <h2 class="shelf-title">${escapeHtml(title)}</h2>
            <span class="shelf-count">(${bookList.length} ${escapeHtml(countLabel)})</span>
          </div>
          <div class="shelf-controls">
            <button type="button" class="shelf-arrow" data-scroll-dir="1" data-target="${trackId}" aria-label="Scroll right">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18l6-6-6-6"/></svg>
            </button>
            <button type="button" class="shelf-arrow" data-scroll-dir="-1" data-target="${trackId}" aria-label="Scroll left">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
          </div>
        </div>

        <div class="shelf-stage">
          <div class="shelf-track" id="${trackId}" data-shelf-track>
            <div class="shelf-books-inner">
              <div class="shelf-books-row">${coversHtml}</div>
              <div class="shelf-plank-continuous" aria-hidden="true"></div>
              <div class="shelf-meta-row">${metaHtml}</div>
            </div>
          </div>
        </div>

        <div class="shelf-progress-wrap">
          <div class="shelf-progress-track">
            <div class="shelf-progress-bar" data-progress-for="${trackId}"></div>
          </div>
          <span class="shelf-hint">${escapeHtml(t("scrollHint"))}</span>
        </div>
      </section>
    `;
  }

  function renderShelfView(filteredBooks) {
    const minSpecial = Number(STORE_CONFIG.minBooksForSpecialShelf) || 2;
    const sections = [];

    if (activeSpecialFilter) {
      const isAuthor = activeSpecialFilter.type === "author";
      const sample = filteredBooks[0];
      const dispVal = sample ? bookText(sample, activeSpecialFilter.type) : activeSpecialFilter.value;
      sections.push(
        buildShelfSectionHtml({
          trackId: `shelf-special-${makeSafeId(activeSpecialFilter.value)}`,
          plaqueText: isAuthor ? t("authorLabel") : t("personalityLabel"),
          plaqueClass: isAuthor ? "plaque-author" : "plaque-personality",
          title: isAuthor ? dispVal : t("booksOn")(dispVal),
          bookList: filteredBooks
        })
      );
    } else if (groupMode === "author") {
      buildGroupBuckets(filteredBooks, "author", 1).forEach((bk, idx) => {
        sections.push(
          buildShelfSectionHtml({
            trackId: `shelf-author-${idx}-${makeSafeId(bk.key)}`,
            plaqueText: t("authorLabel"),
            plaqueClass: "plaque-author",
            title: bk.label,
            bookList: bk.items
          })
        );
      });
    } else if (groupMode === "personality") {
      const personBuckets = buildGroupBuckets(filteredBooks, "personality", 1);
      if (personBuckets.length === 0) {
        catalogContainer.innerHTML = `
          <div class="empty-state">
            <h3>${escapeHtml(t("noPersonShelfTitle"))}</h3>
            <p>${escapeHtml(t("noPersonShelfDesc"))}</p>
          </div>
        `;
        return;
      }
      personBuckets.forEach((bk, idx) => {
        sections.push(
          buildShelfSectionHtml({
            trackId: `shelf-person-${idx}-${makeSafeId(bk.key)}`,
            plaqueText: t("personalityLabel"),
            plaqueClass: "plaque-personality",
            title: t("booksOn")(bk.label),
            bookList: bk.items
          })
        );
      });
    } else {
      const shelfCategories = CATEGORIES.filter((c) => c.id !== "all").filter((c) =>
        filteredBooks.some((b) => b.category === c.id)
      );
      shelfCategories.forEach((cat) => {
        sections.push(
          buildShelfSectionHtml({
            trackId: `shelf-track-${cat.id}`,
            plaqueText: catShelfNo(cat),
            title: catName(cat),
            bookList: filteredBooks.filter((b) => b.category === cat.id)
          })
        );
      });

      if (groupMode === "all") {
        const authorBuckets = buildGroupBuckets(filteredBooks, "author", minSpecial);
        if (authorBuckets.length > 0) {
          sections.push(`
            <div class="shelf-group-heading">
              <h2>${escapeHtml(t("authorShelvesHeading"))}</h2>
              <span>${escapeHtml(t("specialHintAuthor")(minSpecial))}</span>
            </div>
          `);
          authorBuckets.forEach((bk, idx) => {
            sections.push(
              buildShelfSectionHtml({
                trackId: `shelf-auto-author-${idx}-${makeSafeId(bk.key)}`,
                plaqueText: t("authorLabel"),
                plaqueClass: "plaque-author",
                title: bk.label,
                bookList: bk.items
              })
            );
          });
        }

        const personBuckets = buildGroupBuckets(filteredBooks, "personality", minSpecial);
        if (personBuckets.length > 0) {
          sections.push(`
            <div class="shelf-group-heading">
              <h2>${escapeHtml(t("personalityShelvesHeading"))}</h2>
              <span>${escapeHtml(t("specialHintPerson")(minSpecial))}</span>
            </div>
          `);
          personBuckets.forEach((bk, idx) => {
            sections.push(
              buildShelfSectionHtml({
                trackId: `shelf-auto-person-${idx}-${makeSafeId(bk.key)}`,
                plaqueText: t("personalityLabel"),
                plaqueClass: "plaque-personality",
                title: t("booksOn")(bk.label),
                bookList: bk.items
              })
            );
          });
        }
      }
    }

    catalogContainer.innerHTML = `<div class="bookcase-list">${sections.join("")}</div>`;
    bindBookInteractions();
    bindShelfScrolling();
    observeReveals();
  }

  function renderGridView(filteredBooks) {
    const cardsHtml = filteredBooks.map((book) => {
      const dispTitle = bookText(book, "title");
      const dispAuthor = bookText(book, "author");
      const waDirectUrl = buildSingleBookWhatsappUrl(book, 1);
      return `
        <article class="grid-card reveal">
          <div class="book-object" role="button" tabindex="0" data-open-book="${escapeHtml(book.id)}" aria-label="${escapeHtml(dispTitle)}">
            ${buildBookCoverHtml(book, true, true)}
          </div>
          <h3 class="grid-card-title" data-open-book="${escapeHtml(book.id)}" style="cursor:pointer;">${escapeHtml(dispTitle)}</h3>
          <p class="grid-card-author">${escapeHtml(dispAuthor)}</p>
          <div class="grid-card-footer">
            <div class="grid-card-price">
              ${formatPrice(book.price)}
              ${book.oldPrice ? `<span class="grid-card-old">${formatPrice(book.oldPrice)}</span>` : ""}
            </div>
            <a href="${waDirectUrl}" target="_blank" rel="noopener noreferrer" class="wa-buy-now-btn" aria-label="${escapeHtml(t("waDirectBook"))}">
              ${WA_ICON_SVG}
              <span>${escapeHtml(t("buyNow"))}</span>
            </a>
          </div>
          <div class="grid-sub-actions">
            <button type="button" class="grid-sub-btn" data-open-book="${escapeHtml(book.id)}">${escapeHtml(t("detailsShort"))}</button>
            <button type="button" class="grid-sub-btn" data-add-book="${escapeHtml(book.id)}">${escapeHtml(t("bagShort"))}</button>
          </div>
        </article>
      `;
    }).join("");

    catalogContainer.innerHTML = `<div class="catalog-grid">${cardsHtml}</div>`;
    bindBookInteractions();
    observeReveals();
  }

  function bindBookInteractions() {
    catalogContainer.querySelectorAll("[data-open-book]").forEach((el) => {
      el.addEventListener("click", () => {
        if (el.dataset.dragged === "true") {
          el.dataset.dragged = "false";
          return;
        }
        openBookModal(el.dataset.openBook);
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openBookModal(el.dataset.openBook);
        }
      });
    });

    catalogContainer.querySelectorAll("[data-add-book]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.addBook, 1);
      });
    });
  }

  /* =====================================================================
     ہر الماری کا ہموار اسکرول (Arrows + Drag + Progress Bar — RTL & LTR)
     ===================================================================== */
  function bindShelfScrolling() {
    const isLtr = lang === "en";
    document.querySelectorAll("[data-shelf-track]").forEach((track) => {
      const progressBar = document.querySelector(`[data-progress-for="${track.id}"]`);

      const updateProgress = () => {
        if (!progressBar) return;
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        if (maxScroll <= 4) {
          progressBar.style.width = "100%";
          progressBar.style.marginRight = "0%";
          progressBar.style.marginLeft = "0%";
          return;
        }
        const ratio = track.clientWidth / track.scrollWidth;
        const widthPct = Math.max(18, Math.round(ratio * 100));
        const current = Math.abs(track.scrollLeft);
        const pct = Math.min(1, current / maxScroll);
        const trackSpace = 100 - widthPct;
        progressBar.style.width = `${widthPct}%`;
        if (isLtr) {
          progressBar.style.marginRight = "0%";
          progressBar.style.marginLeft = `${pct * trackSpace}%`;
        } else {
          progressBar.style.marginLeft = "0%";
          progressBar.style.marginRight = `${pct * trackSpace}%`;
        }
      };

      track.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress);
      requestAnimationFrame(updateProgress);

      let isDown = false;
      let startX = 0;
      let scrollStart = 0;
      let moved = false;

      track.addEventListener("pointerdown", (e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        isDown = true;
        moved = false;
        startX = e.clientX;
        scrollStart = track.scrollLeft;
      });

      track.addEventListener("pointermove", (e) => {
        if (!isDown) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        track.scrollLeft = scrollStart - dx * 1.15;
      });

      const endDrag = () => {
        if (isDown && moved) {
          track.querySelectorAll("[data-open-book]").forEach((el) => {
            el.dataset.dragged = "true";
            setTimeout(() => { el.dataset.dragged = "false"; }, 80);
          });
        }
        isDown = false;
      };

      track.addEventListener("pointerup", endDrag);
      track.addEventListener("pointerleave", endDrag);
    });

    document.querySelectorAll(".shelf-arrow").forEach((btn) => {
      btn.addEventListener("click", () => {
        const track = document.getElementById(btn.dataset.target);
        if (!track) return;
        const dir = Number(btn.dataset.scrollDir);
        const signed = lang === "en" ? -dir : dir;
        const step = Math.max(240, track.clientWidth * 0.65);
        track.scrollBy({ left: signed * step, behavior: "smooth" });
      });
    });
  }

  /* =====================================================================
     کتاب کی تفصیل کا ماڈل (اردو + انگریزی دونوں تعارف کے ساتھ)
     ===================================================================== */
  function openBookModal(bookId) {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;
    currentModalBookId = bookId;

    let qty = 1;
    const directMsg = () => buildSingleBookWhatsappUrl(book, qty);

    const dispTitle = bookText(book, "title");
    const dispSub = bookText(book, "subtitle");
    const dispAuthor = bookText(book, "author");
    const dispPerson = bookText(book, "personality");
    const dispPub = bookText(book, "publisher");
    const primaryDesc = lang === "en" ? (book.descriptionEn || book.description) : (book.description || book.descriptionEn);
    const altDesc = lang === "en" ? book.description : book.descriptionEn;
    const altDir = lang === "en" ? "rtl" : "ltr";

    const authorKey = String(book.author || "").trim();
    const authorCount = authorKey ? books.filter((b) => String(b.author || "").trim() === authorKey).length : 0;
    const personKey = String(book.personality || "").trim();
    const personCount = personKey ? books.filter((b) => String(b.personality || "").trim() === personKey).length : 0;

    const specs = [];
    if (dispPub) specs.push(`<div><span class="spec-label">${escapeHtml(t("specPublisher"))}</span><span class="spec-val">${escapeHtml(dispPub)}</span></div>`);
    if (dispPerson) specs.push(`<div><span class="spec-label">${escapeHtml(t("specPersonality"))}</span><span class="spec-val">${escapeHtml(dispPerson)}</span></div>`);
    if (bookText(book, "pages")) specs.push(`<div><span class="spec-label">${escapeHtml(t("specPages"))}</span><span class="spec-val">${escapeHtml(bookText(book, "pages"))}</span></div>`);
    if (book.binding) specs.push(`<div><span class="spec-label">${escapeHtml(t("specBinding"))}</span><span class="spec-val">${escapeHtml(book.binding)}</span></div>`);

    bookModalBody.innerHTML = `
      <div class="modal-top-header">
        <div class="modal-thumb-wrap">
          <div class="book-object">
            ${buildBookCoverHtml(book, true, false)}
          </div>
        </div>

        <div class="modal-header-info">
          <span class="modal-category">${escapeHtml(getCategoryName(book.category))}</span>
          <h2 class="modal-title" id="modalBookTitle">${escapeHtml(dispTitle)}</h2>
          <p class="modal-author">${escapeHtml(dispAuthor)}${dispSub ? ` — ${escapeHtml(dispSub)}` : ""}</p>

          <div class="modal-tag-row">
            ${authorKey ? `<button type="button" class="modal-tag-btn" data-jump-type="author" data-jump-val="${escapeHtml(authorKey)}">${escapeHtml(t("authorLabel"))}: ${escapeHtml(dispAuthor)}${authorCount > 1 ? ` (${authorCount})` : ""}</button>` : ""}
            ${personKey ? `<button type="button" class="modal-tag-btn personality-tag" data-jump-type="personality" data-jump-val="${escapeHtml(personKey)}">${escapeHtml(t("personalityLabel"))}: ${escapeHtml(dispPerson)}${personCount > 1 ? ` (${personCount})` : ""}</button>` : ""}
          </div>

          <div class="modal-price-row">
            <span class="modal-price">${formatPrice(book.price)}</span>
            ${book.oldPrice ? `<span class="modal-old-price">${formatPrice(book.oldPrice)}</span>` : ""}
            <span class="stock-pill">${escapeHtml(book.inStock !== false ? t("inStock") : t("outOfStock"))}</span>
          </div>
        </div>
      </div>

      <div class="modal-full-details">
        <div class="modal-desc-box">
          <p class="modal-desc">${escapeHtml(primaryDesc || "")}</p>
        </div>

        ${altDesc && altDesc !== primaryDesc ? `
          <div class="modal-alt-desc" dir="${altDir}">
            <span class="modal-alt-desc-label">${escapeHtml(t("altDescLabel"))}</span>
            <p>${escapeHtml(altDesc)}</p>
          </div>
        ` : ""}

        ${specs.length ? `<div class="modal-specs">${specs.join("")}</div>` : ""}

        <div class="modal-actions">
          <a href="${directMsg()}" target="_blank" rel="noopener noreferrer" class="modal-wa-direct" id="modalWaDirectBtn">
            ${WA_ICON_SVG}
            <span id="modalWaText">${escapeHtml(t("waDirectBook"))} — ${formatPrice(book.price)}</span>
          </a>
          <div class="modal-primary-row">
            <div class="qty-picker" aria-label="Quantity">
              <button type="button" id="modalQtyMinus" aria-label="Decrease">−</button>
              <span id="modalQtyVal">1</span>
              <button type="button" id="modalQtyPlus" aria-label="Increase">+</button>
            </div>
            <button type="button" class="modal-add-btn" id="modalAddToCartBtn">${escapeHtml(t("addToBag"))}</button>
          </div>
        </div>
      </div>
    `;

    bookModalBody.querySelectorAll("[data-jump-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        groupMode = btn.dataset.jumpType;
        activeSpecialFilter = { type: btn.dataset.jumpType, value: btn.dataset.jumpVal };
        viewMode = "shelf";
        viewShelfBtn.classList.add("active");
        viewGridBtn.classList.remove("active");
        closeBookModal();
        renderCategoryTabs();
        renderCatalog();
        document.getElementById("shelvesSection")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    const qtyValEl = document.getElementById("modalQtyVal");
    const waLink = document.getElementById("modalWaDirectBtn");
    const waText = document.getElementById("modalWaText");

    const syncQty = () => {
      qtyValEl.textContent = qty;
      waLink.href = directMsg();
      waText.textContent = `${t("waDirectBook")} — ${formatPrice(book.price * qty)}`;
    };

    document.getElementById("modalQtyMinus").addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      syncQty();
    });
    document.getElementById("modalQtyPlus").addEventListener("click", () => {
      qty = Math.min(50, qty + 1);
      syncQty();
    });
    document.getElementById("modalAddToCartBtn").addEventListener("click", () => {
      addToCart(book.id, qty);
      closeBookModal();
    });

    bookModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeBookModal() {
    bookModal.hidden = true;
    currentModalBookId = null;
    if (cartDrawer.hidden) document.body.style.overflow = "";
  }

  function buildSingleBookWhatsappUrl(book, qty) {
    const total = book.price * qty;
    const text = lang === "en"
      ? [
          `Assalam-o-Alaikum ${STORE_CONFIG.brandNameEn} (${STORE_CONFIG.taglineEn})!`,
          "",
          "I would like to order this book:",
          `• Book: ${bookText(book, "title")}`,
          `• Author: ${bookText(book, "author")}`,
          `• Quantity: ${qty}`,
          `• Price: ${formatPrice(total)}`,
          "",
          "Please confirm availability and delivery."
        ].join("\n")
      : [
          `السلام علیکم ${STORE_CONFIG.brandName} (${STORE_CONFIG.tagline})!`,
          "",
          "مجھے یہ کتاب منگوانی ہے:",
          `• کتاب: ${book.title}`,
          `• مصنف: ${book.author}`,
          `• تعداد: ${qty}`,
          `• قیمت: ${formatPrice(total)}`,
          "",
          "براہِ کرم دستیابی اور ڈیلیوری کی تصدیق فرما دیں۔"
        ].join("\n");
    return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  /* =====================================================================
     آرڈر بیگ / کارٹ مینجمنٹ
     ===================================================================== */
  function addToCart(bookId, qty = 1) {
    const book = books.find((b) => b.id === bookId);
    if (!book) return;
    cart[bookId] = (cart[bookId] || 0) + qty;
    saveJson(STORAGE_CART_KEY, cart);
    updateCartUI(true);
    showToast(t("addedToast")(bookText(book, "title")));
  }

  function updateItemQty(bookId, delta) {
    if (!cart[bookId]) return;
    cart[bookId] += delta;
    if (cart[bookId] <= 0) delete cart[bookId];
    saveJson(STORAGE_CART_KEY, cart);
    updateCartUI(false);
  }

  function removeItem(bookId) {
    delete cart[bookId];
    saveJson(STORAGE_CART_KEY, cart);
    updateCartUI(false);
  }

  function getCartSummary() {
    const items = Object.entries(cart)
      .map(([id, qty]) => {
        const book = books.find((b) => b.id === id);
        return book ? { book, qty, lineTotal: book.price * qty } : null;
      })
      .filter(Boolean);

    const totalCount = items.reduce((s, it) => s + it.qty, 0);
    const subtotal = items.reduce((s, it) => s + it.lineTotal, 0);
    const freeMin = Number(STORE_CONFIG.freeDeliveryAbove) || 0;
    const isFreeDelivery = freeMin > 0 && subtotal >= freeMin;
    const delivery = items.length === 0 ? 0 : isFreeDelivery ? 0 : STORE_CONFIG.deliveryFee;
    const grandTotal = subtotal + delivery;

    return { items, totalCount, subtotal, delivery, grandTotal, isFreeDelivery, freeMin };
  }

  function updateCartUI(bumpBadge = false) {
    const summary = getCartSummary();
    cartCount.textContent = summary.totalCount;

    if (bumpBadge) {
      cartCount.classList.remove("bump");
      void cartCount.offsetWidth;
      cartCount.classList.add("bump");
    }

    if (summary.items.length === 0) {
      cartSubtitle.textContent = t("cartNoneSelected");
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <strong>${escapeHtml(t("cartEmptyTitle"))}</strong>
          <p>${escapeHtml(t("cartEmptyDesc"))}</p>
        </div>
      `;
      checkoutForm.hidden = true;
      cartFooter.hidden = true;
      return;
    }

    cartSubtitle.textContent = t("booksSelected")(summary.totalCount);
    cartItemsContainer.innerHTML = summary.items.map(({ book, qty, lineTotal }) => {
      const dispTitle = bookText(book, "title");
      const thumbInner = book.coverImage
        ? `<img src="${escapeHtml(book.coverImage)}" alt="${escapeHtml(dispTitle)}" />`
        : escapeHtml(dispTitle);
      return `
        <div class="cart-item">
          <div class="cart-thumb theme-${escapeHtml(book.coverTheme || "emerald")}">${thumbInner}</div>
          <div class="cart-item-info">
            <h4 class="cart-item-title">${escapeHtml(dispTitle)}</h4>
            <div class="cart-item-price">${formatPrice(lineTotal)}</div>
            <div class="cart-item-controls">
              <button type="button" class="mini-qty-btn" data-qty-minus="${escapeHtml(book.id)}" aria-label="Decrease">−</button>
              <span class="cart-qty-val">${qty}</span>
              <button type="button" class="mini-qty-btn" data-qty-plus="${escapeHtml(book.id)}" aria-label="Increase">+</button>
              <button type="button" class="remove-item-btn" data-remove="${escapeHtml(book.id)}">${escapeHtml(t("remove"))}</button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    cartItemsContainer.querySelectorAll("[data-qty-minus]").forEach((btn) =>
      btn.addEventListener("click", () => updateItemQty(btn.dataset.qtyMinus, -1))
    );
    cartItemsContainer.querySelectorAll("[data-qty-plus]").forEach((btn) =>
      btn.addEventListener("click", () => updateItemQty(btn.dataset.qtyPlus, 1))
    );
    cartItemsContainer.querySelectorAll("[data-remove]").forEach((btn) =>
      btn.addEventListener("click", () => removeItem(btn.dataset.remove))
    );

    subtotalDisplay.textContent = formatPrice(summary.subtotal);
    deliveryDisplay.textContent = summary.isFreeDelivery ? t("free") : formatPrice(summary.delivery);
    totalDisplay.textContent = formatPrice(summary.grandTotal);

    if (summary.freeMin > 0) {
      freeDeliveryHint.textContent = summary.isFreeDelivery
        ? t("freeUnlocked")
        : t("freeRemaining")(formatPrice(summary.freeMin - summary.subtotal));
    } else {
      freeDeliveryHint.textContent = lang === "en" ? STORE_CONFIG.cityNoteEn : STORE_CONFIG.cityNote;
    }

    checkoutForm.hidden = false;
    cartFooter.hidden = false;
  }

  function buildFullOrderMessage() {
    const summary = getCartSummary();
    const customer = {
      name: customerNameInput.value.trim(),
      city: customerCityInput.value.trim(),
      phone: customerPhoneInput.value.trim(),
      address: customerAddressInput.value.trim()
    };
    saveJson(STORAGE_CUSTOMER_KEY, customer);

    if (lang === "en") {
      const lines = [
        `Assalam-o-Alaikum ${STORE_CONFIG.brandNameEn} (${STORE_CONFIG.taglineEn})!`,
        "",
        "My New Order:",
        "------------------------"
      ];
      summary.items.forEach(({ book, qty, lineTotal }, i) => {
        lines.push(`${i + 1}. ${bookText(book, "title")} × ${qty} = ${formatPrice(lineTotal)}`);
      });
      lines.push("------------------------");
      lines.push(`Subtotal: ${formatPrice(summary.subtotal)}`);
      lines.push(`Delivery: ${summary.isFreeDelivery ? "Free" : formatPrice(summary.delivery)}`);
      lines.push(`Total Payable: ${formatPrice(summary.grandTotal)}`);
      if (customer.name || customer.city || customer.phone || customer.address) {
        lines.push("", "Customer Details:");
        if (customer.name) lines.push(`• Name: ${customer.name}`);
        if (customer.city) lines.push(`• City: ${customer.city}`);
        if (customer.phone) lines.push(`• Phone: ${customer.phone}`);
        if (customer.address) lines.push(`• Address: ${customer.address}`);
      }
      lines.push("", "Please confirm my order. Thank you!");
      return lines.join("\n");
    }

    const lines = [
      `السلام علیکم ${STORE_CONFIG.brandName} (${STORE_CONFIG.tagline})!`,
      "",
      "میرا نیا آرڈر:",
      "------------------------"
    ];
    summary.items.forEach(({ book, qty, lineTotal }, i) => {
      lines.push(`${i + 1}. ${book.title} × ${qty} = ${formatPrice(lineTotal)}`);
    });
    lines.push("------------------------");
    lines.push(`کتابوں کی قیمت: ${formatPrice(summary.subtotal)}`);
    lines.push(`ڈیلیوری چارجز: ${summary.isFreeDelivery ? "مفت" : formatPrice(summary.delivery)}`);
    lines.push(`کل قابلِ ادائیگی رقم: ${formatPrice(summary.grandTotal)}`);
    if (customer.name || customer.city || customer.phone || customer.address) {
      lines.push("", "خریدار کی تفصیل:");
      if (customer.name) lines.push(`• نام: ${customer.name}`);
      if (customer.city) lines.push(`• شہر: ${customer.city}`);
      if (customer.phone) lines.push(`• فون: ${customer.phone}`);
      if (customer.address) lines.push(`• پتہ: ${customer.address}`);
    }
    lines.push("", "براہِ کرم آرڈر کی تصدیق فرما دیں۔ شکریہ!");
    return lines.join("\n");
  }

  function openCartDrawer() {
    updateCartUI(false);
    cartDrawer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
    if (bookModal.hidden) document.body.style.overflow = "";
  }

  /* =====================================================================
     اسکرول ریویل آبزرور
     ===================================================================== */
  let revealObserver = null;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
      );
    }
    document.querySelectorAll(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
  }

  /* =====================================================================
     ایونٹ لسٹنرز اور شروعات
     ===================================================================== */
  function init() {
    const savedCustomer = loadJson(STORAGE_CUSTOMER_KEY, {});
    if (savedCustomer.name) customerNameInput.value = savedCustomer.name;
    if (savedCustomer.city) customerCityInput.value = savedCustomer.city;
    if (savedCustomer.phone) customerPhoneInput.value = savedCustomer.phone;
    if (savedCustomer.address) customerAddressInput.value = savedCustomer.address;

    window.addEventListener("scroll", () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 18);
    }, { passive: true });

    if (langSwitch) {
      langSwitch.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
      });
    }

    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      clearSearchBtn.hidden = !searchQuery;
      renderCatalog();
    });
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      clearSearchBtn.hidden = true;
      searchInput.focus();
      renderCatalog();
    });

    if (groupModeBar) {
      groupModeBar.querySelectorAll(".group-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          groupMode = btn.dataset.groupMode;
          activeSpecialFilter = null;
          if (groupMode === "author" || groupMode === "personality") {
            viewMode = "shelf";
            viewShelfBtn.classList.add("active");
            viewGridBtn.classList.remove("active");
          }
          renderCategoryTabs();
          renderCatalog();
        });
      });
    }

    const setView = (mode) => {
      viewMode = mode;
      viewShelfBtn.classList.toggle("active", mode === "shelf");
      viewGridBtn.classList.toggle("active", mode === "grid");
      renderCatalog();
    };
    viewShelfBtn.addEventListener("click", () => setView("shelf"));
    viewGridBtn.addEventListener("click", () => setView("grid"));

    openCartBtn.addEventListener("click", openCartDrawer);
    closeCartBtn.addEventListener("click", closeCartDrawer);
    cartDrawer.addEventListener("click", (e) => {
      if (e.target === cartDrawer) closeCartDrawer();
    });
    closeBookModalBtn.addEventListener("click", closeBookModal);
    bookModal.addEventListener("click", (e) => {
      if (e.target === bookModal) closeBookModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeBookModal();
        closeCartDrawer();
      }
    });

    sendWhatsappOrderBtn.addEventListener("click", () => {
      const msg = buildFullOrderMessage();
      const url = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    copyOrderBtn.addEventListener("click", async () => {
      const msg = buildFullOrderMessage();
      try {
        await navigator.clipboard.writeText(msg);
        showToast(t("copiedToast"));
      } catch {
        showToast(t("copyFailToast"));
      }
    });

    applyLanguage(lang, false);
    renderCategoryTabs();
    renderCatalog();
    updateCartUI(false);
    observeReveals();
    tryLoadGoogleSheet();
  }

  init();
})();

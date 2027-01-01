/**
 * ============================================================
 *  بخاری اکیڈمی — دار بنی ہاشم، ملتان
 *  Bukhari Academy — Dar Bani Hashim, Multan
 *  آسان کتابوں اور سیٹنگز کی فائل (books.js)
 * ============================================================
 *  اس فہرست میں صرف وہی کتابیں شامل ہیں جو آپ نے فراہم کی ہیں۔
 */

const STORE_CONFIG = {
  brandName: "بخاری اکیڈمی",
  brandNameEn: "Bukhari Academy",
  tagline: "دار بنی ہاشم، ملتان",
  taglineEn: "Dar Bani Hashim, Multan",
  fullTitle: "بخاری اکیڈمی — دار بنی ہاشم، ملتان",
  fullTitleEn: "Bukhari Academy — Dar Bani Hashim, Multan",
  whatsappNumber: "923047327857", // کنٹری کوڈ کے ساتھ بغیر + یا اسپیس کے
  displayPhone: "0304 7327857",
  currency: "روپے",
  currencyEn: "Rs.",
  deliveryFee: 250,         // عام ڈیلیوری چارجز
  freeDeliveryAbove: 3500,  // اتنی رقم یا اس سے زیادہ پر ڈیلیوری فری (0 رکھیں اگر بند کرنا ہو)
  minBooksForSpecialShelf: 2, // ایک مصنف یا ایک شخصیت پر اتنی یا زیادہ کتابیں ہوں تو الگ خانہ خود بن جائے گا
  cityNote: "ملتان اور پورے پاکستان میں کیش آن ڈیلیوری سہولت دستیاب ہے۔",
  cityNoteEn: "Cash on Delivery available in Multan and across Pakistan.",
  /**
   * اختیاری: اگر مستقبل میں Google Sheet سے آٹو اپڈیٹ کرنا ہو تو CSV لنک یہاں لگائیں۔
   * کالمز: id, title, titleEn, subtitle, subtitleEn, author, authorEn, personality, personalityEn,
   *         category, price, oldPrice, publisher, publisherEn, pages, binding, description, descriptionEn,
   *         coverTheme, coverImage, badge, badgeEn, inStock
   */
  googleSheetCsvUrl: ""
};

/**
 * الماریوں (کیٹیگریز) کی ترتیب — اردو اور انگریزی دونوں نام
 */
const CATEGORIES = [
  { id: "all", name: "سب کتابیں", nameEn: "All Books", shelfNo: "مکمل ذخیرہ", shelfNoEn: "All Shelves" },
  { id: "tafseer", name: "تفسیر و علومِ قرآن", nameEn: "Tafseer & Quranic Studies", shelfNo: "الماری ۱", shelfNoEn: "Shelf 1" },
  { id: "hadith", name: "حدیث و سنت", nameEn: "Hadith & Sunnah", shelfNo: "الماری ۲", shelfNoEn: "Shelf 2" },
  { id: "seerah", name: "سیرت، سوانح و تاریخ", nameEn: "Seerah, Biography & History", shelfNo: "الماری ۳", shelfNoEn: "Shelf 3" },
  { id: "fiqh", name: "فقہ و فتاویٰ", nameEn: "Fiqh & Jurisprudence", shelfNo: "الماری ۴", shelfNoEn: "Shelf 4" },
  { id: "adab", name: "ادب و روحانیت", nameEn: "Literature & Spirituality", shelfNo: "الماری ۵", shelfNoEn: "Shelf 5" }
];

/**
 * کتابوں کی فہرست (صرف آپ کی فراہم کردہ کتابیں — تمام تصاویر HD PNG فارمیٹ میں)
 */
const BOOKS_DATA = [
  {
    id: "hayat-ameer-e-shariat",
    title: "حیات امیر شریعت سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ",
    titleEn: "Hayat-e-Ameer-e-Shariat Syed Ataullah Shah Bukhari (R.A)",
    subtitle: "جامع سوانح عمری",
    subtitleEn: "Comprehensive Biography",
    author: "جانباز مرزا",
    authorEn: "Janbaz Mirza",
    personality: "سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ",
    personalityEn: "Syed Ataullah Shah Bukhari (R.A)",
    category: "seerah",
    price: 600,
    oldPrice: null,
    publisher: "مکتبہ احرار لاہور",
    publisherEn: "Maktaba Ahrar, Lahore",
    pages: "",
    binding: "",
    badge: "",
    badgeEn: "",
    coverTheme: "burgundy",
    coverImage: "assets/hayat-ameer-e-shariat.png",
    inStock: true,
    description:
      "”حیات امیر شریعت (سید عطاء اللہ شاہ بخاری)“ جانباز مرزا کی مرتب کردہ ایک جامع سوانح عمری ہے جو تحریک تحفظ ختم نبوت کے اہم ترین رہنما، امیر شریعت سید عطاء اللہ شاہ بخاری رحمہ اللہ کی زندگی کے مختلف پہلوؤں کو عام فہم اور دلچسپ انداز میں بیان کرتی ہے۔ بخاری صاحب کی زندگی کی داستان، ان کی قربانیوں اور لازوال جدوجہد کا بیان اس کتاب میں شامل ہے، جو ہر مسلمان کے لیے ایک قیمتی اثاثہ ہے۔",
    descriptionEn:
      "Hayat-e-Ameer-e-Shariat (Syed Ataullah Shah Bukhari) is a comprehensive biography compiled by Janbaz Mirza that presents the various facets of the life of Ameer-e-Shariat Syed Ataullah Shah Bukhari (R.A), one of the foremost leaders of the Tehreek-e-Tahaffuz-e-Khatm-e-Nubuwwat, in an accessible and engaging style. It chronicles his life story, sacrifices, and enduring struggle — a treasured asset for every Muslim."
  },
  {
    id: "sayyidi-wa-abi",
    title: "سیدی و ابی (اضافہ شدہ ایڈیشن)",
    titleEn: "Sayyidi wa Abi (Expanded Edition)",
    subtitle: "امیر شریعت سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ — سوانح و افکار اور جیل سے لکھے گئے بیٹی کے نام خطوط",
    subtitleEn: "Biography & Thoughts of Ameer-e-Shariat Syed Ataullah Shah Bukhari (R.A) and Letters Written from Prison to His Daughter",
    author: "بنت امیر شریعت سیدہ اُمِّ کفیل بخاری رحمۃ اللہ علیہا",
    authorEn: "Syeda Umm-e-Kafeel Bukhari (R.A) — Daughter of Ameer-e-Shariat",
    personality: "سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ",
    personalityEn: "Syed Ataullah Shah Bukhari (R.A)",
    category: "seerah",
    price: 600,
    oldPrice: null,
    publisher: "",
    publisherEn: "",
    pages: "336 صفحات",
    pagesEn: "336 Pages",
    binding: "",
    badge: "",
    badgeEn: "",
    coverTheme: "navy",
    coverImage: "assets/sayyidi-wa-abi.png",
    inStock: true,
    description:
      "”سیدی و ابی (سید عطاء اللہ شاہ بخاری)“ حضرت سید عطاء اللہ شاہ بخاری رحمہ اللہ کی زندگی اور ان کے بے مثال افکار پر مبنی ایک تاریخی اور یادگار کتاب ہے۔ اس کتاب میں ان کی بیٹی نے وہ خطوط بھی شامل کیے ہیں جو بخاری صاحب نے جیل سے بھیجے، جو ان کی اسلامی جدوجہد اور عظیم قربانیوں کو عیاں کرتے ہیں۔ جدید ایڈیشن کے ساتھ، یہ کتاب ختم نبوت کی تحریک اور اسلامی تاریخ کے دلچسپ اور نصیحت آموز پہلوؤں پر مشتمل ہے۔",
    descriptionEn:
      "Sayyidi wa Abi (Syed Ataullah Shah Bukhari) is a historic and memorable book based on the life and remarkable thoughts of Hazrat Syed Ataullah Shah Bukhari (R.A). In this book, his daughter has also included the letters he sent from prison, illuminating his Islamic struggle and great sacrifices. With its expanded edition, the book covers engaging and inspiring facets of the Khatm-e-Nubuwwat movement and Islamic history."
  },
  {
    id: "zarafat-e-bukhari",
    title: "ظرافت بخاری رحمتہ اللہ علیہ",
    titleEn: "Zarafat-e-Bukhari (R.A)",
    subtitle: "امیر شریعت سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ کی حاضر جوابی، برجستہ گوئی، مزاحیہ جملوں، چٹکلوں، نکتہ آفرینیوں، بذلہ سنجیوں اور لطائف و ظرائف کا مجموعہ",
    subtitleEn: "A Collection of the Wit, Repartee, Humorous Remarks, Anecdotes, and Pleasantries of Ameer-e-Shariat Syed Ataullah Shah Bukhari (R.A)",
    author: "نور اللہ فارانی",
    authorEn: "Noorullah Farani",
    personality: "سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ",
    personalityEn: "Syed Ataullah Shah Bukhari (R.A)",
    category: "adab",
    price: 500,
    oldPrice: null,
    publisher: "مکتبہ مجلس احرار اسلام پاکستان",
    publisherEn: "Maktaba Majlis-e-Ahrar-e-Islam Pakistan",
    pages: "",
    pagesEn: "",
    binding: "",
    badge: "",
    badgeEn: "",
    coverTheme: "ivory",
    coverImage: "assets/zarafat-e-bukhari.png",
    inStock: true,
    description:
      "”ظرافت بخاری رحمتہ اللہ علیہ“ نور اللہ فارانی کی تالیف ہے، جو امیر شریعت سید عطاء اللہ شاہ بخاری رحمتہ اللہ علیہ کی حاضر جوابی، برجستہ گوئی، مزاحیہ جملوں، چٹکلوں، نکتہ آفرینیوں، بذلہ سنجیوں اور لطائف و ظرائف کا مجموعہ ہے۔",
    descriptionEn:
      "Zarafat-e-Bukhari (R.A), compiled by Noorullah Farani, is a collection of the ready wit, spontaneous remarks, humorous sayings, witty quips, subtle observations, and pleasant anecdotes of Ameer-e-Shariat Syed Ataullah Shah Bukhari (R.A)."
  }
];

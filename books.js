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
 * کتابوں کی فہرست (صرف آپ کی فراہم کردہ کتابیں)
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
    coverImage: "assets/hayat-ameer-e-shariat.jpg",
    inStock: true,
    description:
      "”حیات امیر شریعت (سید عطاء اللہ شاہ بخاری)“ جانباز مرزا کی مرتب کردہ ایک جامع سوانح عمری ہے جو تحریک تحفظ ختم نبوت کے اہم ترین رہنما، امیر شریعت سید عطاء اللہ شاہ بخاری رحمہ اللہ کی زندگی کے مختلف پہلوؤں کو عام فہم اور دلچسپ انداز میں بیان کرتی ہے۔ بخاری صاحب کی زندگی کی داستان، ان کی قربانیوں اور لازوال جدوجہد کا بیان اس کتاب میں شامل ہے، جو ہر مسلمان کے لیے ایک قیمتی اثاثہ ہے۔",
    descriptionEn:
      "Hayat-e-Ameer-e-Shariat (Syed Ataullah Shah Bukhari) is a comprehensive biography compiled by Janbaz Mirza that presents the various facets of the life of Ameer-e-Shariat Syed Ataullah Shah Bukhari (R.A), one of the foremost leaders of the Tehreek-e-Tahaffuz-e-Khatm-e-Nubuwwat, in an accessible and engaging style. It chronicles his life story, sacrifices, and enduring struggle — a treasured asset for every Muslim."
  }
];

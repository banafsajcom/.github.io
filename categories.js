// منطق تصنيف المنتجات المشترك لكل صفحات الأقسام (نفس منطق index.html + قسم الأزياء المحتشمة)
const categoryOverrides = {
  28616287: 'sets',     // Blazer And Pants Suit
  207615825: 'sets',    // Blazer + Jeans 2 Pieces Set
  900000289: 'tops',    // بلوزة فقط وليست طقماً
  // 900000069: 'jewelry',
  // 900000074: 'jewelry',
  900000452: 'loungewear',
  900000453: 'loungewear',
  900000454: 'loungewear',
  900000455: 'loungewear',
  900000456: 'loungewear'
};

const categoryOrder = ['wedding', 'dresses', 'modest', 'coats', 'sets', 'tops', 'skirts', 'loungewear', 'shoes', 'bags', 'jewelry', 'watches', 'perfumes', 'other'];

// كلمات الأزياء المحتشمة (أضف هنا أي كلمة جديدة)
const modestWordsAr = ['عباية', 'عباءة', 'قفطان', 'كفتان', 'جلباب', 'حجاب', 'إسدال', 'اسدال', 'محتشم', 'خمار', 'بوركيني'];
const modestRegexEn = /\b(abayas?|kaftans?|caftans?|jilbabs?|hijabs?|burkini|khimar|modest|islamic|muslim)\b/;

function getCategory(p) {
  if (p && p.giftForHim === true) return 'giftsForHim';
  if (categoryOverrides[p.id]) return categoryOverrides[p.id];

  const ar = (p.name_ar || '').toLowerCase();
  const en = (p.name_en || '').toLowerCase();
  const text = ar + ' ' + en;
  // إن ذُكرت قطعة ملابس في الاسم فلا يُعتبر المنتج مجوهرات حتى لو ذُكرت معه أقراط (مثل: Top & Earrings)
  const clothingHint = /\b(top|blouse|shirt|sweater|dress|skirt|cardigan|jumpsuit|pants|trousers|coat|jacket|hoodie)\b/.test(en) || text.includes('بلوزة') || text.includes('قميص') || text.includes('فستان') || text.includes('تنورة') || text.includes('سويتر') || text.includes('توب') || text.includes('بنطلون');

  // 1. العطور (أولوية قصوى)
  if (text.includes('عطر') || text.includes('برفان') || text.includes('بخور') || en.includes('perfume') || en.includes('fragrance') || en.includes('parfum') || en.includes('cologne') || text.includes('eau de')) {
    return 'perfumes';
  }

  // 2. ملابس النوم والبيجامات
  if (text.includes('بيجامة') || text.includes('طقم نوم') || text.includes('لانجيري') || en.includes('pajama') || en.includes('loungewear') || en.includes('sleepwear') || en.includes('nightgown')) {
    return 'loungewear';
  }

  // 3. الأحذية
  if (text.includes('حذاء') || text.includes('بوت') || text.includes('صندل') || text.includes('كعب') || en.includes('shoe') || en.includes('boot') || en.includes('heel') || en.includes('sandal') || en.includes('sneaker')) {
    return 'shoes';
  }

  // 4. الحقائب
  if (text.includes('حقيبة') || text.includes('شنطة') || en.includes('bag') || en.includes('clutch') || en.includes('tote') || en.includes('backpack')) {
    return 'bags';
  }

  // 4.5 الأزياء المحتشمة: قبل الأطقم والفساتين، بشرط ألا يكون فستان زفاف ولا إكسسوار حجاب
  const isWeddingDress = (text.includes('فستان') || en.includes('dress') || en.includes('gown')) && (text.includes('زفاف') || en.includes('wedding') || en.includes('bridal'));
  const jewelryHint = text.includes('مجوهرات') || text.includes('دبوس') || text.includes('بروش') || /\b(pin|pins|brooch|jewelry|necklace|earring|earrings|bracelet|ring)\b/.test(en);
  if (!isWeddingDress && !jewelryHint && (modestWordsAr.some(w => text.includes(w)) || modestRegexEn.test(en))) {
    return 'modest';
  }

  // 5. الأطقم (مع التقاط أطقم المجوهرات)
  if (text.includes('طقم') || en.includes('set') || en.includes('2pcs') || en.includes('2 pieces') || en.includes('two piece')) {
    if (!clothingHint && (text.includes('مجوهرات') || text.includes('خاتم') || text.includes('خواتم') || text.includes('عقد') || text.includes('قلادة') || text.includes('سلسلة') || text.includes('سوار') || en.includes('jewelry') || /\brings?\b/.test(en) || en.includes('necklace') || en.includes('bracelet'))) {
      return 'jewelry';
    }
    if (text.includes('فستان') || en.includes('dress')) {
      return 'dresses';
    }
    return 'sets';
  }

  // 6. المجوهرات والساعات
  if (!clothingHint && (text.includes('مجوهرات') || text.includes('خاتم') || text.includes('عقد') || text.includes('قلادة') || text.includes('أقراط') || text.includes('اقراط') || en.includes('jewelry') || en.includes('necklace') || en.includes('bracelet') || en.includes('earring') || /\bring\b/.test(en))) {
    return 'jewelry';
  }
  if (text.includes('ساعة') || en.includes('watch')) {
    return 'watches';
  }

  // 7. فساتين الزفاف
  if (isWeddingDress) {
    return 'wedding';
  }

  // 8. المعاطف والجاكيتات
  if (text.includes('معطف') || text.includes('جاكيت') || text.includes('بليزر') || text.includes('فرو') || en.includes('coat') || en.includes('jacket') || en.includes('blazer') || en.includes('fur')) {
    return 'coats';
  }

  // 9. الفساتين العادية
  if (text.includes('فستان') || en.includes('dress') || en.includes('gown')) {
    return 'dresses';
  }

  // 10. التنانير
  if (text.includes('تنورة') || en.includes('skirt')) {
    return 'skirts';
  }

  // 11. التوبات والبلوزات
  if (text.includes('بلوزة') || text.includes('قميص') || text.includes('سويتر') || text.includes('توب') || en.includes('top') || en.includes('blouse') || en.includes('shirt') || en.includes('sweater')) {
    return 'tops';
  }

  return 'other';
}

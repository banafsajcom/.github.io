// منطق تصنيف المنتجات المشترك لكل صفحات الأقسام (نفس منطق index.html + قسم الأزياء المحتشمة)
const categoryOverrides = {
  28616287: "sets", // Blazer And Pants Suit
  207615825: "sets", // Blazer + Jeans 2 Pieces Set
  900000289: "tops", // بلوزة فقط وليست طقماً
  // 900000069: 'jewelry',
  // 900000074: 'jewelry',
  900000452: "loungewear",
  900000453: "loungewear",
  900000454: "loungewear",
  900000455: "loungewear",
  900000456: "loungewear",
};

const categoryOrder = [
  "wedding",
  "dresses",
  "modest",
  "coats",
  "sets",
  "tops",
  "skirts",
  "loungewear",
  "shoes",
  "bags",
  "jewelry",
  "watches",
  "perfumes",
  "other",
];

// كلمات الأزياء المحتشمة (أضف هنا أي كلمة جديدة)
const modestWordsAr = [
  "عباية",
  "عباءة",
  "قفطان",
  "كفتان",
  "جلباب",
  "حجاب",
  "إسدال",
  "اسدال",
  "محتشم",
  "خمار",
  "بوركيني",
];
const modestRegexEn =
  /\b(abayas?|kaftans?|caftans?|jilbabs?|hijabs?|burkini|khimar|modest|islamic|muslim)\b/;

function sortProductsByPrice(products, order) {
  const result = Array.isArray(products) ? products.slice() : [];
  if (order !== "asc" && order !== "desc") return result;

  return result.sort(function (a, b) {
    const priceA = Number(a && a.price);
    const priceB = Number(b && b.price);
    const validA = Number.isFinite(priceA) && priceA > 0;
    const validB = Number.isFinite(priceB) && priceB > 0;

    if (!validA && !validB) return 0;
    if (!validA) return 1;
    if (!validB) return -1;
    return order === "asc" ? priceA - priceB : priceB - priceA;
  });
}

(function () {
  function addCategoryTools() {
    const shelfHead = document.querySelector(".shelf-head");
    const grid = document.getElementById("grid");
    if (!shelfHead || !grid) return;

    let pageItems;
    try {
      pageItems = items;
    } catch (e) {
      return;
    }
    if (!Array.isArray(pageItems) || typeof renderAll !== "function") return;

    const originalItems = pageItems.slice();
    const tools = document.createElement("div");
    tools.className = "category-tools";

    const searchControl = document.createElement("div");
    searchControl.className = "category-search-control";
    const searchLabel = document.createElement("label");
    searchLabel.htmlFor = "categoryProductSearch";
    const searchInput = document.createElement("input");
    searchInput.id = "categoryProductSearch";
    searchInput.type = "search";
    searchInput.autocomplete = "off";

    const sortControl = document.createElement("div");
    sortControl.className = "category-price-sort";
    const sortLabel = document.createElement("label");
    sortLabel.htmlFor = "categoryPriceSort";
    const sortSelect = document.createElement("select");
    sortSelect.id = "categoryPriceSort";
    const options = ["default", "asc", "desc"].map(function (value) {
      const option = document.createElement("option");
      option.value = value;
      sortSelect.appendChild(option);
      return option;
    });

    function updateLabels() {
      const isEnglish = document.documentElement.lang === "en";
      searchLabel.textContent = isEnglish ? "Search this category:" : "ابحثي في هذه الفئة:";
      searchInput.placeholder = isEnglish ? "Product name" : "اسم المنتج";
      searchInput.setAttribute("aria-label", isEnglish ? "Search products in this category" : "ابحثي عن المنتجات في هذه الفئة");
      sortLabel.textContent = isEnglish ? "Sort by price:" : "ترتيب حسب السعر:";
      sortSelect.setAttribute("aria-label", isEnglish ? "Sort by price" : "ترتيب حسب السعر");
      options[0].textContent = isEnglish ? "Default order" : "الترتيب الافتراضي";
      options[1].textContent = isEnglish ? "Lowest price" : "الأقل سعرًا";
      options[2].textContent = isEnglish ? "Highest price" : "الأعلى سعرًا";
    }

    function renderCurrentView() {
      const rawTerm = searchInput.value.trim().toLocaleLowerCase();
const term = rawTerm.replace(/she\s*in|شي\s*[إأآا]ن/gi, '').trim();
      const filteredItems = originalItems.filter(function (product) {
        const searchable = [product.name_ar, product.name_en]
          .filter(Boolean)
          .join(" ")
          .toLocaleLowerCase();
        return !term || searchable.includes(term);
      });
      const orderedItems = sortProductsByPrice(filteredItems, sortSelect.value);
      pageItems.splice(0, pageItems.length);
      orderedItems.forEach(function (product) { pageItems.push(product); });
      shown = Math.min(PAGE_SIZE, pageItems.length);
      renderAll();

      if (!pageItems.length && term) {
        grid.innerHTML = '<p class="empty">' + (document.documentElement.lang === "en"
          ? "No products match your search in this category."
          : "لم نعثر على منتجات تطابق بحثك في هذه الفئة.") + "</p>";
      }
    }

    searchControl.appendChild(searchLabel);
    searchControl.appendChild(searchInput);
    sortControl.appendChild(sortLabel);
    sortControl.appendChild(sortSelect);
    tools.appendChild(searchControl);
    tools.appendChild(sortControl);
    shelfHead.appendChild(tools);

    searchInput.addEventListener("input", renderCurrentView);
    sortSelect.addEventListener("change", renderCurrentView);
    const langButton = document.getElementById("langBtn");
    if (langButton) langButton.addEventListener("click", function () {
      updateLabels();
      renderCurrentView();
    });
    updateLabels();
  }

  const style = document.createElement("style");
  style.textContent = ".category-tools{display:flex;align-items:flex-end;justify-content:flex-end;gap:.7rem;flex-wrap:wrap;margin-inline-start:auto;font-size:.85rem}.category-search-control,.category-price-sort{display:flex;flex-direction:column;gap:.2rem}.category-search-control input,.category-price-sort select{max-width:100%;min-height:38px;padding:.4rem .6rem;border:1px solid #D1C4E9;border-radius:8px;background:#fff;color:#2D1B36;font:inherit}.category-search-control input{min-width:190px}.category-price-sort select{min-width:145px}@media(max-width:600px){.category-tools{width:100%;justify-content:stretch}.category-search-control{flex:1;min-width:160px}.category-search-control input{width:100%;min-width:0}.category-price-sort{min-width:135px}.category-price-sort select{width:100%;min-width:0}}";
  document.head.appendChild(style);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addCategoryTools);
  } else {
    addCategoryTools();
  }
})();

function getCategory(p) {
  if (p && p.giftForHim === true) return "giftsForHim";
  if (categoryOverrides[p.id]) return categoryOverrides[p.id];

  const ar = (p.name_ar || "").toLowerCase();
  const en = (p.name_en || "").toLowerCase();
  const text = ar + " " + en;
  // إن ذُكرت قطعة ملابس في الاسم فلا يُعتبر المنتج مجوهرات حتى لو ذُكرت معه أقراط (مثل: Top & Earrings)
  const clothingHint =
    /\b(top|blouse|shirt|sweater|dress|skirt|cardigan|jumpsuit|pants|trousers|coat|jacket|hoodie)\b/.test(
      en
    ) ||
    text.includes("بلوزة") ||
    text.includes("قميص") ||
    text.includes("فستان") ||
    text.includes("تنورة") ||
    text.includes("سويتر") ||
    text.includes("توب") ||
    text.includes("بنطلون");

  // 1. العطور (أولوية قصوى)
  if (
    text.includes("عطر") ||
    text.includes("برفان") ||
    text.includes("بخور") ||
    en.includes("perfume") ||
    en.includes("fragrance") ||
    en.includes("parfum") ||
    en.includes("cologne") ||
    text.includes("eau de")
  ) {
    return "perfumes";
  }

  // 2. ملابس النوم والبيجامات
  if (
    text.includes("بيجامة") ||
    text.includes("طقم نوم") ||
    text.includes("لانجيري") ||
    en.includes("pajama") ||
    en.includes("loungewear") ||
    en.includes("sleepwear") ||
    en.includes("nightgown")
  ) {
    return "loungewear";
  }

  // 3. الأحذية
  if (
    text.includes("حذاء") ||
    text.includes("بوت") ||
    text.includes("صندل") ||
    text.includes("كعب") ||
    en.includes("shoe") ||
    en.includes("boot") ||
    en.includes("heel") ||
    en.includes("sandal") ||
    en.includes("sneaker")
  ) {
    return "shoes";
  }

  // 4. الحقائب
  if (
    text.includes("حقيبة") ||
    text.includes("شنطة") ||
    en.includes("bag") ||
    en.includes("clutch") ||
    en.includes("tote") ||
    en.includes("backpack")
  ) {
    return "bags";
  }

  // 4.5 الأزياء المحتشمة: قبل الأطقم والفساتين، بشرط ألا يكون فستان زفاف ولا إكسسوار حجاب
  const isWeddingDress =
    (text.includes("فستان") || en.includes("dress") || en.includes("gown")) &&
    (text.includes("زفاف") || en.includes("wedding") || en.includes("bridal"));
  const jewelryHint =
    text.includes("مجوهرات") ||
    text.includes("دبوس") ||
    text.includes("بروش") ||
    /\b(pin|pins|brooch|jewelry|necklace|earring|earrings|bracelet|ring)\b/.test(
      en
    );
  if (
    !isWeddingDress &&
    !jewelryHint &&
    (modestWordsAr.some((w) => text.includes(w)) || modestRegexEn.test(en))
  ) {
    return "modest";
  }

  // 5. الأطقم (مع التقاط أطقم المجوهرات)
  if (
    text.includes("طقم") ||
    en.includes("set") ||
    en.includes("2pcs") ||
    en.includes("2 pieces") ||
    en.includes("two piece")
  ) {
    if (
      !clothingHint &&
      (text.includes("مجوهرات") ||
        text.includes("خاتم") ||
        text.includes("خواتم") ||
        text.includes("عقد") ||
        text.includes("قلادة") ||
        text.includes("سلسلة") ||
        text.includes("سوار") ||
        en.includes("jewelry") ||
        /\brings?\b/.test(en) ||
        en.includes("necklace") ||
        en.includes("bracelet"))
    ) {
      return "jewelry";
    }
    if (text.includes("فستان") || en.includes("dress")) {
      return "dresses";
    }
    return "sets";
  }

  // 6. المجوهرات والساعات
  if (
    !clothingHint &&
    (text.includes("مجوهرات") ||
      text.includes("خاتم") ||
      text.includes("عقد") ||
      text.includes("قلادة") ||
      text.includes("أقراط") ||
      text.includes("اقراط") ||
      en.includes("jewelry") ||
      en.includes("necklace") ||
      en.includes("bracelet") ||
      en.includes("earring") ||
      /\bring\b/.test(en))
  ) {
    return "jewelry";
  }
  if (text.includes("ساعة") || en.includes("watch")) {
    return "watches";
  }

  // 7. فساتين الزفاف
  if (isWeddingDress) {
    return "wedding";
  }

  // 8. المعاطف والجاكيتات
  if (
    text.includes("معطف") ||
    text.includes("جاكيت") ||
    text.includes("بليزر") ||
    text.includes("فرو") ||
    en.includes("coat") ||
    en.includes("jacket") ||
    en.includes("blazer") ||
    en.includes("fur")
  ) {
    return "coats";
  }

  // 9. الفساتين العادية
  if (text.includes("فستان") || en.includes("dress") || en.includes("gown")) {
    return "dresses";
  }

  // 10. التنانير
  if (text.includes("تنورة") || en.includes("skirt")) {
    return "skirts";
  }

  // 11. التوبات والبلوزات
  if (
    text.includes("بلوزة") ||
    text.includes("قميص") ||
    text.includes("سويتر") ||
    text.includes("توب") ||
    en.includes("top") ||
    en.includes("blouse") ||
    en.includes("shirt") ||
    en.includes("sweater")
  ) {
    return "tops";
  }

  return "other";
}

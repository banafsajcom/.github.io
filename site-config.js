// إعدادات مشتركة لكل صفحات الأقسام. عدّلها هنا مرة واحدة فقط.
// ضع رمز العمولة هنا: انسخ قيمة AFFILIATE_TRACKING نفسها من index.html
const AFFILIATE_TRACKING = 'ismg_ol=FgiHU90Jmtk_01_KOC-C';
const REPORT_KEY = 'b4b20d39-ba5d-4649-a2a0-5112f2488b14';
async function shareProduct(button) {
  const isEnglish = document.documentElement.lang === "en";
  const title = button.dataset.title || document.title;
  const url = button.dataset.url;

  if (!url) return;

  const text = isEnglish
    ? `Found this product on Banafsaj: ${title}`
    : `وجدت هذا المنتج على بنفسج: ${title}`;

  try {
    if (navigator.share) {
      await navigator.share({ title, text, url });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(url);
      alert(isEnglish ? "Product link copied." : "تم نسخ رابط المنتج.");
    } else {
      window.prompt(
        isEnglish ? "Copy the product link:" : "انسخي رابط المنتج:",
        url
      );
    }
  } catch (error) {
    if (error && error.name !== "AbortError") {
      window.prompt(
        isEnglish ? "Copy the product link:" : "انسخي رابط المنتج:",
        url
      );
    }
  }
}
const FAVORITES_KEY = "banafsaj-favorites-v1";

function readFavoriteIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return Array.isArray(ids) ? ids.map(String) : [];
  } catch (error) {
    return [];
  }
}

function updateFavoriteButton(button) {
  const id = String(button.dataset.productId || "");
  if (!id) return;

  const isSaved = readFavoriteIds().includes(id);
  const isEnglish = document.documentElement.lang === "en";
  const heart = button.querySelector(".favorite-heart");
  const label = button.querySelector("span");

  button.setAttribute("aria-pressed", String(isSaved));
  button.setAttribute(
    "aria-label",
    isSaved
      ? (isEnglish ? "Remove from favorites" : "إزالة من المفضلة")
      : (isEnglish ? "Add to favorites" : "أضيفي إلى المفضلة")
  );
  button.style.color = isSaved ? "#C2185B" : "#6B2D7B";

  if (heart) heart.setAttribute("fill", isSaved ? "currentColor" : "none");

  const text = isSaved
    ? (isEnglish ? "Saved in favorites" : "في المفضلة")
    : (isEnglish ? "Add to favorites" : "أضيفي إلى المفضلة");

  if (label && label.textContent !== text) label.textContent = text;
}

function updateAllFavoriteButtons() {
  document.querySelectorAll(".favorite-toggle").forEach(updateFavoriteButton);
}

function toggleFavorite(button) {
  const id = String(button.dataset.productId || "");
  if (!id) return;

  let ids = readFavoriteIds();

  if (ids.includes(id)) {
    ids = ids.filter((savedId) => savedId !== id);
  } else {
    ids.push(id);
  }

  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    updateFavoriteButton(button);
  } catch (error) {
    alert(
      document.documentElement.lang === "en"
        ? "Could not save this favorite on this device."
        : "تعذّر حفظ المنتج في المفضلة على هذا الجهاز."
    );
  }
}

const favoritesObserver = new MutationObserver(updateAllFavoriteButtons);
favoritesObserver.observe(document.documentElement, {
  childList: true,
  subtree: true
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateAllFavoriteButtons);
} else {
  updateAllFavoriteButtons();
}

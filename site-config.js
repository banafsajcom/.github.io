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

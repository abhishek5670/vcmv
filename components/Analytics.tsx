import Script from "next/script";

const MEASUREMENT_ID = "G-MFY7Q5QT0J";

/**
 * Google Analytics. Runs only on vcmv.in, so test copies of the site are not counted.
 * Also counts taps on call, email and WhatsApp links; EnquiryForm counts its own sends.
 * Advertising features stay off, as the Privacy Policy says.
 * Analytics reads the address of every outside link that is clicked: never put a visitor's
 * details in an <a href>. Open those from a button, as EnquiryForm does.
 */
export default function Analytics() {
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {`if (location.hostname === "vcmv.in") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", "${MEASUREMENT_ID}", { allow_google_signals: false, allow_ad_personalization_signals: false });
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}";
  document.head.appendChild(s);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    var h = a.getAttribute("href");
    var name = h.indexOf("tel:") === 0 ? "tap_call" : h.indexOf("mailto:") === 0 ? "tap_email" : h.indexOf("https://wa.me/") === 0 ? "tap_whatsapp" : "";
    if (!name) return;
    var at = a.closest("[data-place]");
    gtag("event", name, { place: at ? at.dataset.place : "other" });
  });
}`}
    </Script>
  );
}

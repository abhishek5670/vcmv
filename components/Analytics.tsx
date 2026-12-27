import Script from "next/script";

const MEASUREMENT_ID = "G-MFY7Q5QT0J";

/**
 * Google Analytics. Runs only on vcmv.in, so test copies of the site are not counted.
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
}`}
    </Script>
  );
}

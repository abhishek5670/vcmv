/** The firm's main line, used by every call and WhatsApp button. */
export const PHONE_DISPLAY = "+91 99628 69428";
export const PHONE_HREF = "tel:+919962869428";
export const WHATSAPP_NUMBER = "919962869428";
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello V C M V, I would like to speak to a partner."
)}`;

export const LINKEDIN_HREF = "https://www.linkedin.com/company/v-c-m-v-associates-llp/";

/** Contact page with a topic already chosen. The value must match a `service` in contactTopics. */
export const enquiryHref = (service: string) => `/contact?service=${encodeURIComponent(service)}`;

/**
 * Business details shown in the footer and on the Contact and policy pages.
 * Everything in [square brackets] is a placeholder: replace it before the site
 * goes live or before applying for a payment gateway. The pages highlight any
 * text still in brackets, so missed placeholders are easy to spot.
 */
export const site = {
  /** The site's name. The only place it's written: the header and footer logo (WordmarkText), index.html, the app
      manifest (both filled by vite.config.ts) and messages all read it. */
  name: "Make It Make Sense",
  /** How many of the name's last words the logo shows in the accent colour ("Make It *Make Sense*"). */
  accentWords: 2,
  /** Shorter name under the icon on a phone's home screen. */
  shortName: "Make Sense",
  /** One line for search results, the browser tab and the app manifest. */
  description: "School courses, one question at a time. Physics, Chemistry, Computer Science and English for NCERT, IGCSE and Lower Secondary.",
  /** Browser bar colours (index.html and the app manifest), matching the page background in each theme. */
  themeColor: { light: "#FBF6EE", dark: "#10182B" },
  /** Person or registered business that runs the site. */
  owner: "Little Leaf Labs",
  email: "quiethourstudio.11@gmail.com",
  phone: "[+91 00000 00000]",
  address: "[Street, City, State, PIN code], India",
  /** Courts named in the Terms. Usually the owner's city and state. */
  jurisdiction: "Thiruvananthapuram (Trivandrum), Kerala",
  /** How quickly you answer messages. */
  responseTime: "[2 working days]",
  /** Refund rule, in plain words. Shown on the Refund policy page. */
  refundWindowDays: "[7]",
  refundCondition: "[you have completed less than 20% of the course]",
  refundProcessingDays: "[5–7 working days]",
  /** The sister site for practical English (its own codebase since 2026-11-11; named Say It Well on 2026-11-18).
      Its name and address are written only here: the footer link and the English-lessons page use them. */
  englishSite: { name: "Say It Well", url: "https://sayitwell.in" },
  /** Company whose AI checks written answers (Torque / Bond). Keep in step with LLM_PROVIDER. */
  aiProvider: "Google (Gemini API)",
  /** Date the policies were last changed. */
  policiesUpdated: "[DD Month YYYY]",
};

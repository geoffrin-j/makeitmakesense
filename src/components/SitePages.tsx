import { Fragment, type ReactNode } from "react";
import { activeCurricula, courseName, courses, siteOffering, syllabusNames } from "../courses/registry";
import { site } from "../content/site";
import { href } from "../lib/hooks";

export type InfoPage = "contact" | "terms" | "privacy" | "refunds";

export const infoPages: { id: InfoPage; title: string }[] = [
  { id: "contact", title: "Contact us" },
  { id: "terms", title: "Terms and conditions" },
  { id: "privacy", title: "Privacy policy" },
  { id: "refunds", title: "Refund and cancellation policy" },
];

/** Shows text, highlighting any [placeholder] still waiting to be filled in. */
function T({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\[[^\]]+\])/g).map((part, i) =>
        part.startsWith("[") ? (
          <mark key={i} className="placeholder">
            {part}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

/** The site name as a logo: the last site.accentWords words in the accent colour; each part stays on one line. */
export function WordmarkText() {
  const words = site.name.split(" ");
  const first = words.slice(0, -site.accentWords).join(" ");
  const accent = words.slice(-site.accentWords).join(" ");
  return (
    <>
      {first && <span className="wm-part">{first}</span>} <span className="wm-part grad-text">{accent}</span>
    </>
  );
}

export function Footer() {
  const live = courses.filter((c) => c.status === "live");
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-cols">
        <div className="footer-brand">
          <a className="wordmark" href={href.home}>
            <WordmarkText />
          </a>
          <p className="muted">{siteOffering()}, one question at a time.</p>
        </div>
        <nav aria-label="Courses">
          <p className="footer-head">Courses</p>
          <ul>
            {live.map((c) => (
              <li key={c.id}>
                <a href={href.course(c.id)}>{courseName(c)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Help and policies">
          <p className="footer-head">Help</p>
          <ul>
            {infoPages.map((p) => (
              <li key={p.id}>
                <a href={href.info(p.id)}>{p.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="footer-sister">
        Want practical English for daily life and work? Try our free sister site,{" "}
        <a href={site.englishSite.url}>{site.englishSite.name}</a>.
      </p>
      <p className="footer-fine">
        © {year} <T>{site.owner}</T>. Not affiliated with any exam board or textbook publisher. Lessons
        follow {syllabusNames()}.
        {activeCurricula()
          .filter((c) => c.notice)
          .map((c) => (
            <span key={c.id}> {c.notice}</span>
          ))}
      </p>
    </footer>
  );
}

export function InfoPageView({ page }: { page: InfoPage }) {
  const title = infoPages.find((p) => p.id === page)!.title;
  return (
    <main className="narrow info-page">
      <h1 className="page-title">{title}</h1>
      {page !== "contact" && (
        <p className="muted">
          Last updated: <T>{site.policiesUpdated}</T>
        </p>
      )}
      {page === "contact" && <Contact />}
      {page === "terms" && <Terms />}
      {page === "privacy" && <Privacy />}
      {page === "refunds" && <Refunds />}
    </main>
  );
}

/** The contact email as a tap-to-write link (plain highlighted text while it's still a placeholder). */
function Email() {
  return site.email.startsWith("[") ? <T>{site.email}</T> : <a href={`mailto:${site.email}`}>{site.email}</a>;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Contact() {
  return (
    <>
      <p>
        Questions about a lesson, a payment or your account? Write to us and we'll reply within{" "}
        <T>{site.responseTime}</T>.
      </p>
      <dl className="contact-list">
        <div>
          <dt>Email</dt>
          <dd>
            <Email />
          </dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>
            <T>{site.phone}</T>
          </dd>
        </div>
        <div>
          <dt>Address</dt>
          <dd>
            <T>{site.address}</T>
          </dd>
        </div>
        <div>
          <dt>Run by</dt>
          <dd>
            <T>{site.owner}</T>
          </dd>
        </div>
      </dl>
      <p className="muted">
        Found a mistake in a lesson? Tell us the course and topic name, and we'll fix it.
      </p>
    </>
  );
}

function Terms() {
  return (
    <>
      <p>
        These terms apply to everyone who uses {site.name} ("the site"), run by <T>{site.owner}</T>{" "}
        ("we", "us"). By using the site you agree to them. If you are under 18, please read them
        with a parent or guardian, who must agree to them for you and must make any purchase.
      </p>
      <Section title="What we provide">
        <p>
          Online lessons, practice questions and revision notes for {siteOffering()}, following{" "}
          {syllabusNames()}. Some courses or topics are free; others may be sold as paid courses. We
          are not affiliated with any exam board or textbook publisher.
        </p>
      </Section>
      <Section title="Paid courses">
        <p>
          When a course is paid, the price is shown before you pay, in Indian rupees, including any
          taxes. Payment unlocks that course for the account that bought it, for the access period
          shown at purchase. Access is for your personal study only and may not be shared, resold
          or transferred.
        </p>
        <p>
          Payments are processed by a third-party payment gateway. We do not see or store your
          card, UPI or bank details.
        </p>
      </Section>
      <Section title="Using the site">
        <ul>
          <li>Don't copy, download in bulk, republish or sell the lessons.</li>
          <li>Don't try to access paid content without paying, or interfere with the site.</li>
          <li>Keep your login details private; you're responsible for activity on your account.</li>
        </ul>
      </Section>
      <Section title="Content and results">
        <p>
          We work hard to keep lessons accurate and up to date, but we can't promise they're free
          of errors, and we don't guarantee any exam result. Always use your textbook and your
          teachers' guidance alongside the site.
        </p>
      </Section>
      <Section title="Ownership">
        <p>
          The lessons, questions, diagrams and design are owned by <T>{site.owner}</T>. Textbooks
          and syllabuses remain the property of their publishers and exam boards.
        </p>
      </Section>
      <Section title="Changes and ending access">
        <p>
          We may update these terms or the courses. We'll show the date of the latest change at
          the top of this page. We may suspend accounts that break these terms.
        </p>
      </Section>
      <Section title="Law">
        <p>
          These terms are governed by the laws of India. Disputes are subject to the courts at{" "}
          <T>{site.jurisdiction}</T>.
        </p>
      </Section>
      <Section title="Contact">
        <p>
          <Email /> · <a href={href.info("contact")}>Contact page</a>
        </p>
      </Section>
    </>
  );
}

function Privacy() {
  return (
    <>
      <p>
        This policy explains what information {site.name} collects and how it's used. We collect as
        little as we can.
      </p>
      <Section title="Right now">
        <p>
          The site has no accounts yet. Your progress (finished topics, review questions, streak,
          your written answers) is saved only in your own browser, on your device. It is not sent
          to us. You can download it or clear it on the <a href={href.settings}>Progress</a> page.
        </p>
      </Section>
      <Section title="When accounts and payments are added">
        <ul>
          <li>Account: your name, email address and a login.</li>
          <li>Learning progress, so it follows you across devices.</li>
          <li>
            Purchases: which course you bought, when, and the payment reference. Card, UPI and bank
            details are handled by the payment gateway, never by us.
          </li>
        </ul>
        <p>We use this only to run your account, unlock your courses and answer your messages.</p>
      </Section>
      <Section title="Answer checking (Torque and Bond)">
        <p>
          When a student taps "Let's Torque" or "Let's Bond", their written answer, together
          with the question, is sent to {site.aiProvider} to be checked. We don't send names,
          emails or any account details, and we don't store the answers. The AI provider may
          keep requests for a limited time under its own terms, and on free plans may use them
          to improve its services. Please don't type personal details into answers.
        </p>
        <p>
          To keep the service fair, each device can make a limited number of checks per day.
          We count them using a one-way scrambled (hashed) form of the device's internet
          address and the date, which can't be turned back into the address.
        </p>
      </Section>
      <Section title="Other services">
        <p>
          The site is hosted by a web hosting provider, and its fonts load from Google Fonts. Like
          any website, these services receive basic technical information such as your IP address
          and browser type when pages load.
        </p>
      </Section>
      <Section title="What we don't do">
        <ul>
          <li>We don't sell your information.</li>
          <li>We don't show third-party advertising.</li>
          <li>We don't use your answers to build a profile of you.</li>
        </ul>
      </Section>
      <Section title="Your choices">
        <p>
          You can ask us to show, correct or delete your information at any time by writing to{" "}
          <Email />. If you are under 18, a parent or guardian can make these requests
          for you.
        </p>
      </Section>
    </>
  );
}

function Refunds() {
  return (
    <>
      <p>
        All courses are currently free while the site is in early access. This policy applies to
        paid courses once they are introduced.
      </p>
      <Section title="Refunds">
        <p>
          If a paid course isn't right for you, you can ask for a full refund within{" "}
          <T>{site.refundWindowDays}</T> days of purchase, provided <T>{site.refundCondition}</T>.
          Write to <Email /> with the email used for the purchase and the payment
          reference.
        </p>
        <p>
          Approved refunds are returned to the original payment method within{" "}
          <T>{site.refundProcessingDays}</T>. Your bank may take a few more days to show it.
        </p>
      </Section>
      <Section title="Payment problems">
        <p>
          If you were charged but the course didn't unlock, or you were charged twice, contact us
          and we'll unlock the course or refund the extra payment.
        </p>
      </Section>
      <Section title="Cancellation">
        <p>
          Courses are one-time purchases, not subscriptions, so there is nothing to cancel. Access
          ends when the access period shown at purchase ends.
        </p>
      </Section>
      <Section title="Delivery">
        <p>
          Courses are delivered online. Access starts immediately after a successful payment; there
          is nothing physical to ship.
        </p>
      </Section>
    </>
  );
}

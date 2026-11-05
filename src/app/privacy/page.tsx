import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { BUSINESS_ADDRESS, CONTACT_EMAIL, PHONE_PRIMARY } from "@/lib/content";

const SITE_URL = "https://www.dramaticsnyc.com";
const UPDATED = "November 4, 2026";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Dramatics NYC collects, uses and protects your information when you visit dramaticsnyc.com, book an appointment online, text with a salon, or order products.",
  alternates: { canonical: `${SITE_URL}/privacy` },
  robots: { index: true, follow: true },
};

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const sections: LegalSection[] = [
  {
    id: "scope",
    heading: "Who we are and what this covers",
    body: (
      <>
        <p>
          Dramatics NYC (&ldquo;Dramatics NYC&rdquo;, &ldquo;DNYC&rdquo;, &ldquo;we&rdquo;,
          &ldquo;us&rdquo;) operates hair salons in Manhattan and the website{" "}
          <a href={SITE_URL}>dramaticsnyc.com</a> (the &ldquo;Site&rdquo;). This Privacy
          Policy explains what information we collect, how we use it, and the choices you
          have when you:
        </p>
        <ul>
          <li>browse the Site or send us a message through the contact form;</li>
          <li>
            book, change or cancel an appointment online through our booking platform,
            Boulevard;
          </li>
          <li>receive appointment texts or emails from a Dramatics NYC salon;</li>
          <li>buy DNYC products or gift cards through the Site.</li>
        </ul>
        <p>
          By using the Site or booking with us you agree to this policy. If you do not
          agree, please do not use the Site, and call your salon to book instead.
        </p>
      </>
    ),
  },
  {
    id: "information",
    heading: "Information we collect",
    body: (
      <>
        <p>
          <strong>Information you give us.</strong>
        </p>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, optional phone number,
            the salon you are asking about, and your message.
          </li>
          <li>
            <strong>Online booking (Boulevard):</strong> your name, email address, mobile
            phone number, the services, stylist, salon, date and time you choose, any notes
            you add, your communication preferences, and, where a salon requires one, a
            payment card to hold the appointment. Card details are collected and stored by
            Boulevard and its payment processor; we never see or store your full card
            number.
          </li>
          <li>
            <strong>Online shop (Square):</strong> your name, email, shipping and billing
            address, phone number, and the items you order. Payment is taken on a secure
            Square checkout page; we receive confirmation of the order and the shipping
            details, not your card number.
          </li>
          <li>
            <strong>In the salon:</strong> service history, color formulas, consultation
            notes, allergies or sensitivities you tell us about, and photos you ask us to
            take, all kept in our salon software so your next visit is consistent.
          </li>
        </ul>
        <p>
          <strong>Information collected automatically.</strong> Like most websites, our
          hosting provider records basic technical data such as your IP address, browser
          type, the pages you visit and the time of the visit. We use this only to keep
          the Site running, secure and fast (for example, to rate-limit the contact form
          and checkout). The Site does not run advertising trackers or third-party
          analytics cookies.
        </p>
        <p>
          <strong>Local storage.</strong> Your shopping bag is saved in your own
          browser&rsquo;s local storage so it is still there when you come back. It never
          leaves your device until you check out. Staff who sign in to our order archive
          receive a short-lived login cookie; no cookie is set for ordinary visitors.
        </p>
      </>
    ),
  },
  {
    id: "use",
    heading: "How we use your information",
    body: (
      <>
        <ul>
          <li>to schedule, confirm, remind you about, change and cancel appointments;</li>
          <li>to reply to messages you send us and provide customer service;</li>
          <li>to process, ship and support product and gift card orders;</li>
          <li>
            to keep a record of your services, formulas and preferences so every visit
            builds on the last;
          </li>
          <li>
            to send appointment-related texts and emails and, only if you opt in, news and
            offers from Dramatics NYC;
          </li>
          <li>to prevent fraud, abuse and no-shows, and to enforce our Terms;</li>
          <li>to comply with law, tax and accounting obligations.</li>
        </ul>
        <p>We do not use your information to make automated decisions that have legal effects on you.</p>
      </>
    ),
  },
  {
    id: "sms",
    heading: "Text messages (SMS) and consent",
    body: (
      <>
        <p>
          When you book online, you may be asked to agree to receive text messages from
          your Dramatics NYC salon. These include appointment confirmations, reminders,
          changes, and two-way replies to questions you text us. If you separately opt in,
          they may also include occasional news and special offers.
        </p>
        <div className="callout">
          <p>
            <strong>Consent is yours to give and withdraw.</strong> Message frequency
            varies. Message and data rates may apply. Reply <strong>HELP</strong> to any
            message for help, or <strong>STOP</strong> or <strong>UNSUBSCRIBE</strong> to
            stop all texts from that salon. Reply <strong>NO PROMOS</strong> to stop
            marketing texts while still receiving appointment texts. You can also change
            your preferences in the link included in any confirmation or reminder email,
            or by calling your salon.
          </p>
        </div>
        <p>
          <strong>
            No mobile information will be shared with third parties or affiliates for
            marketing or promotional purposes.
          </strong>{" "}
          Information sharing with subcontractors that help us deliver our services, such
          as our booking and messaging platform or customer-service tools, is permitted
          solely for that purpose. All other categories of use exclude text-messaging
          originator opt-in data and consent; this information will not be shared with
          any third parties.
        </p>
        <p>
          Carriers are not liable for delayed or undelivered messages. Supported carriers
          include all major U.S. carriers.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    heading: "When we share information",
    body: (
      <>
        <p>
          <strong>We do not sell your personal information</strong>, and we do not share
          it with third parties for their own marketing. We share it only in these cases:
        </p>
        <ul>
          <li>
            <strong>Service providers working for us.</strong> Boulevard (online booking,
            client records, appointment texts and emails), Square (payments for the online
            shop and in salon), our gift card provider, our email delivery provider (contact
            form and order notices), our website hosting provider, and shipping carriers.
            Each may use your information only to perform services for us and must protect
            it.
          </li>
          <li>
            <strong>Legal reasons.</strong> If required by law, subpoena or court order, or
            to protect the rights, property or safety of Dramatics NYC, our clients or
            others.
          </li>
          <li>
            <strong>Business changes.</strong> If a salon or the business is sold or merged,
            client records may transfer to the new owner under this same policy.
          </li>
          <li>
            <strong>With your direction.</strong> For example, when you ask us to share a
            formula with another stylist.
          </li>
        </ul>
        <p>
          Boulevard and Square have their own privacy policies that apply to the
          information they collect directly from you on their pages:{" "}
          <a href="https://www.joinblvd.com/legal/customer-privacy-policy" target="_blank" rel="noopener noreferrer">
            Boulevard Privacy Policy
          </a>{" "}
          and{" "}
          <a href="https://squareup.com/us/en/legal/general/privacy" target="_blank" rel="noopener noreferrer">
            Square Privacy Notice
          </a>
          .
        </p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep information",
    body: (
      <>
        <p>
          We keep client records (contact details, service history, formulas) for as long
          as you are an active client and for a reasonable period afterwards so we can
          serve you if you return. Order and payment records are kept as long as tax and
          accounting law requires. Contact-form messages are kept only as long as needed
          to resolve your request. You can ask us to delete your information at any time
          (see <a href="#choices">Your choices</a>).
        </p>
      </>
    ),
  },
  {
    id: "security",
    heading: "How we protect information",
    body: (
      <>
        <p>
          The Site is served over HTTPS. Payments are handled by PCI-compliant processors
          (Square and Boulevard&rsquo;s processor) so card numbers never touch our servers.
          Access to client records is limited to staff who need it. No method of
          transmission or storage is completely secure, so we cannot guarantee absolute
          security, but we work to protect your information with appropriate safeguards.
        </p>
      </>
    ),
  },
  {
    id: "choices",
    heading: "Your choices and rights",
    body: (
      <>
        <ul>
          <li>
            <strong>Access, correct or delete.</strong> Email {email} from the address on
            your account and we will respond within 30 days. Some records (for example,
            invoices) must be kept by law.
          </li>
          <li>
            <strong>Texts.</strong> Reply STOP to any text to stop all texts, or NO PROMOS
            to stop marketing texts only.
          </li>
          <li>
            <strong>Marketing emails.</strong> Use the unsubscribe link in any marketing
            email. You will still receive transactional emails such as appointment
            confirmations and receipts.
          </li>
          <li>
            <strong>Shopping bag.</strong> Clear your browser&rsquo;s site data to remove
            the saved bag.
          </li>
        </ul>
        <p>
          If you live in a state with a consumer privacy law that gives you additional
          rights, you can exercise them by contacting us the same way. We will not
          discriminate against you for exercising your rights.
        </p>
      </>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <>
        <p>
          The Site and online booking are intended for adults. We do not knowingly collect
          personal information online from children under 13. Appointments for minors
          should be booked by a parent or guardian, who is responsible for the minor&rsquo;s
          information and consent. If you believe a child has given us information
          online, email {email} and we will delete it.
        </p>
      </>
    ),
  },
  {
    id: "links",
    heading: "Links to other sites",
    body: (
      <>
        <p>
          The Site links to our social media profiles, Google Maps, our booking and gift
          card platforms and our payment processor. Those sites have their own privacy
          practices, which we do not control. Please review their policies before giving
          them information.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <>
        <p>
          We may update this policy from time to time. The date at the top shows when it
          was last changed. If a change materially affects how we use information you have
          already given us, we will let you know by email or a notice on the Site before
          it takes effect. Continued use of the Site or our services after that date means
          you accept the updated policy.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    heading: "How to contact us",
    body: (
      <>
        <p>Questions, requests or concerns about privacy:</p>
        <ul>
          <li>Email: {email}</li>
          <li>Phone: {PHONE_PRIMARY}</li>
          <li>Mail: Dramatics NYC, {BUSINESS_ADDRESS}</li>
        </ul>
        <p>
          You can also use our <Link href="/contact">contact form</Link>. Our{" "}
          <Link href="/terms">Terms &amp; Conditions</Link> describe the rules for booking
          and shopping with us.
        </p>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      currentHref="/privacy"
      eyebrow="Privacy Policy"
      title="Your information, handled with care."
      intro={
        <p>
          We collect only what we need to book your appointments, keep your color
          consistent, ship your orders and answer your questions. We never sell your
          information, and your mobile number is never shared for marketing.
        </p>
      }
      updated={UPDATED}
      sections={sections}
    />
  );
}

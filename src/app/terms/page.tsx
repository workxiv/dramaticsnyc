import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { type LegalSection } from "@/components/LegalPage";
import { BUSINESS_ADDRESS, CONTACT_EMAIL, PHONE_PRIMARY } from "@/lib/content";
import { SHIPPING_CENTS, formatMoney } from "@/lib/shop";

const SITE_URL = "https://www.dramaticsnyc.com";
const UPDATED = "November 4, 2026";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms for using dramaticsnyc.com, booking appointments online with Dramatics NYC, our cancellation and late policies, pricing, the 7-day service guarantee, and online product orders.",
  alternates: { canonical: `${SITE_URL}/terms` },
  robots: { index: true, follow: true },
};

const email = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const sections: LegalSection[] = [
  {
    id: "agreement",
    heading: "Agreement to these terms",
    body: (
      <>
        <p>
          These Terms &amp; Conditions (&ldquo;Terms&rdquo;) are an agreement between you
          and Dramatics NYC (&ldquo;Dramatics NYC&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
          They apply to <a href={SITE_URL}>dramaticsnyc.com</a> (the &ldquo;Site&rdquo;),
          to appointments booked online, by phone, by text or in person at any Dramatics
          NYC salon, and to products and gift cards bought through the Site.
        </p>
        <p>
          By using the Site, booking an appointment or placing an order you accept these
          Terms and our <Link href="/privacy">Privacy Policy</Link>. If you do not agree,
          please do not use the Site or book with us.
        </p>
      </>
    ),
  },
  {
    id: "booking",
    heading: "Booking an appointment online",
    body: (
      <>
        <p>
          Online booking is provided through <strong>Boulevard</strong>, a third-party
          scheduling platform. When you book, you may create a client profile with your
          name, email, mobile number and, where the salon requires it, a payment card.
          Boulevard&rsquo;s own{" "}
          <a href="https://www.joinblvd.com/legal/client-terms-of-service" target="_blank" rel="noopener noreferrer">
            terms
          </a>{" "}
          and{" "}
          <a href="https://www.joinblvd.com/legal/customer-privacy-policy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>{" "}
          also apply to your use of their booking pages.
        </p>
        <ul>
          <li>
            You agree to give accurate, current contact information and to keep it up to
            date so we can reach you about your appointment.
          </li>
          <li>
            A booking request is confirmed when you receive a confirmation by email or
            text. Please check the salon, stylist, services, date and time on the
            confirmation and contact the salon right away if anything is wrong.
          </li>
          <li>
            Service times shown online are estimates. Color and chemical services in
            particular vary with hair length, density and condition, and the stylist may
            adjust the plan after your consultation.
          </li>
          <li>
            Stylist requests are honored whenever possible. If your stylist becomes
            unavailable we will offer another stylist or a new time.
          </li>
          <li>
            You may only book appointments for yourself or for someone who has asked you
            to book for them. Appointments for minors must be booked by a parent or
            guardian (see <a href="#minors">Minors</a>).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cancellations",
    heading: "Cancellations, no-shows and late arrivals",
    body: (
      <>
        <p>
          Our stylists&rsquo; time is reserved just for you. If your plans change, please
          cancel or reschedule as early as you can through the link in your confirmation
          email or text, through your Boulevard client profile, or by calling the salon.
        </p>
        <ul>
          <li>
            <strong>Notice.</strong> We ask for at least <strong>24 hours&rsquo; notice</strong>{" "}
            to cancel or reschedule. For longer services such as color corrections,
            keratin or extensions, the salon may ask for more notice, which will be stated
            when you book.
          </li>
          <li>
            <strong>Late cancellations and no-shows.</strong> Appointments cancelled with
            less notice than required, or missed without notice, may be charged a
            cancellation or no-show fee. Where a fee applies, the amount and conditions
            are disclosed during online booking before you confirm, and by booking you
            authorize that fee to be charged to the card on file. A salon may also require
            a deposit or prepayment for future bookings after a no-show.
          </li>
          <li>
            <strong>Late arrivals.</strong> Please arrive a few minutes early. If you
            arrive late we will do our best to accommodate you, but we may need to shorten
            or modify the service, or reschedule it, so the next client is not delayed. A
            service that has to be rescheduled because of late arrival may be treated as a
            late cancellation.
          </li>
          <li>
            <strong>If we need to cancel.</strong> If a stylist is ill or an emergency
            closes a salon, we will contact you as soon as possible to rebook. No fee is
            charged when we cancel.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "pricing",
    heading: "Prices and payment",
    body: (
      <>
        <ul>
          <li>
            Prices on our <Link href="/services">Services &amp; Prices</Link> page and in
            online booking are starting prices. All prices are determined by the length
            and texture of your hair and the time and product a service requires. Your
            stylist will confirm the price at your consultation before starting.
          </li>
          <li>Prices do not include taxes or gratuity. Gratuity is appreciated but never required.</li>
          <li>
            A <strong>3% fee applies to all credit card transactions</strong> in the salon.
            We accept MasterCard, Visa and American Express. Checks are not accepted.
          </li>
          <li>
            Payment for services is due at the salon when your service is completed,
            unless a deposit or prepayment was taken at booking, in which case it is
            applied to your total.
          </li>
          <li>
            Products purchased in the salon are charged at the salon&rsquo;s shelf price,
            which may differ from the online shop.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "guarantee",
    heading: "Our 7-day service guarantee",
    body: (
      <>
        <p>
          We want you to love your hair. If you are not happy with a cut, color or
          treatment, contact the salon <strong>within 7 days</strong> of your appointment
          and we will adjust it at no charge with the original stylist or another stylist
          of our choosing. The guarantee covers adjustments to the service performed; it
          does not cover a change of mind about a style or color you approved, or results
          affected by products, treatments or services you received elsewhere. Services
          are not refundable.
        </p>
      </>
    ),
  },
  {
    id: "consultation",
    heading: "Consultations, chemical services and your responsibilities",
    body: (
      <>
        <ul>
          <li>
            Please tell your stylist about any allergies, scalp conditions, medications,
            pregnancy, or chemical services you have had in the past two years, including
            box color, henna, relaxers, keratin and bleach. Accurate history keeps your
            hair and scalp safe and affects what we can do in one visit.
          </li>
          <li>
            Color and chemical services carry inherent risks, including allergic reaction
            and damage to previously compromised hair. We may recommend a patch test or a
            strand test, and we may decline or modify a service that we believe is unsafe
            for your hair. You accept these risks when you proceed with a service after
            consultation.
          </li>
          <li>
            Hair extensions, color corrections and smoothing treatments usually require an
            in-person consultation before the service can be scheduled or priced.
          </li>
          <li>
            Home care matters. We will recommend products and timing to maintain your
            result; outcomes depend in part on following that advice.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "minors",
    heading: "Minors",
    body: (
      <>
        <p>
          Clients under 18 are welcome. A parent or legal guardian must book the
          appointment, consent to the service, and remain reachable during the visit. For
          chemical services on clients under 16, a parent or guardian must be present for
          the consultation. Our salons are working environments with hot tools and
          chemicals, so children who are not receiving a service must be supervised at all
          times.
        </p>
      </>
    ),
  },
  {
    id: "conduct",
    heading: "In the salon",
    body: (
      <>
        <p>
          We are committed to a respectful, relaxed space for every client and team
          member. We reserve the right to refuse or end service to anyone who is abusive,
          intoxicated, or otherwise disrupts the salon. Please keep personal belongings
          with you; Dramatics NYC is not responsible for lost or damaged items, including
          clothing stained by color products. Photography of other clients or staff
          without their permission is not allowed.
        </p>
      </>
    ),
  },
  {
    id: "communications",
    heading: "Appointment texts and emails",
    body: (
      <>
        <p>
          When you book, we send appointment confirmations, reminders and changes by email
          and, with your consent, by text message. Message frequency varies and message
          and data rates may apply. Reply <strong>STOP</strong> to any text to stop all
          texts, <strong>NO PROMOS</strong> to stop marketing texts only, or{" "}
          <strong>HELP</strong> for help. Opting out of texts does not cancel your
          appointment, and you remain responsible for attending or cancelling it. See the{" "}
          <Link href="/privacy#sms">SMS section of our Privacy Policy</Link> for details.
        </p>
      </>
    ),
  },
  {
    id: "shop",
    heading: "Online shop orders",
    body: (
      <>
        <ul>
          <li>
            Product orders placed on the Site are paid through <strong>Square</strong>
            &rsquo;s secure checkout. Prices are in U.S. dollars and may change without
            notice; the price shown at checkout is the price you pay. Sales tax is added
            where required.
          </li>
          <li>
            We ship within the United States only. A flat shipping rate of{" "}
            <strong>{formatMoney(SHIPPING_CENTS)}</strong> applies to every order. Orders
            usually ship from one of our salons within a few business days; delivery times
            are estimates and are not guaranteed.
          </li>
          <li>
            We may cancel or limit an order if an item is out of stock, mispriced, or if
            we suspect fraud. If we cancel, you will be refunded in full.
          </li>
          <li>
            <strong>Returns.</strong> Because hair products are personal-care items,
            opened or used products cannot be returned. If an item arrives damaged,
            defective or different from what you ordered, email {email} within 7 days of
            delivery with your order number and a photo and we will replace it or refund
            it. Unopened products in original condition may be returned within 14 days of
            delivery for a refund of the product price; return shipping is your
            responsibility unless the error was ours.
          </li>
          <li>
            Product descriptions are provided in good faith. Individual results vary with
            hair type and use. Always read the label and stop use if irritation occurs.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "giftcards",
    heading: "Gift cards",
    body: (
      <>
        <p>
          Gift cards are sold per salon through our gift card provider and are redeemable
          for services and products at the issuing salon. They are not redeemable for cash
          except where required by law, and lost or stolen cards cannot be replaced
          without proof of purchase. Any additional conditions, including the issuing
          salon, are shown when you buy and on the card itself. Gift cards are subject to
          New York law governing gift certificates.
        </p>
      </>
    ),
  },
  {
    id: "site",
    heading: "Using the Site",
    body: (
      <>
        <ul>
          <li>
            Everything on the Site, including the Dramatics NYC and DNYC names and logos,
            photography, text and design, belongs to Dramatics NYC or its licensors and
            may not be copied or used commercially without our written permission.
          </li>
          <li>
            You agree not to misuse the Site: no scraping, automated booking or ordering,
            attempts to access other clients&rsquo; information, or interference with the
            Site&rsquo;s operation.
          </li>
          <li>
            The Site links to third-party services (Boulevard, Square, Google Maps, social
            networks). We are not responsible for their content, availability or
            practices.
          </li>
          <li>
            We try to keep the Site accurate and available but it is provided &ldquo;as
            is&rdquo;. Hours, prices and availability can change; the salon&rsquo;s
            confirmation controls if there is a conflict.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "liability",
    heading: "Disclaimers and limitation of liability",
    body: (
      <>
        <p>
          To the fullest extent permitted by law, Dramatics NYC, its owners, employees and
          contractors are not liable for indirect, incidental, special or consequential
          damages arising from your use of the Site, our services or products. Our total
          liability for any claim relating to a service or order is limited to the amount
          you paid for that service or order. Nothing in these Terms limits liability that
          cannot be limited under New York law, including for personal injury caused by
          our negligence.
        </p>
      </>
    ),
  },
  {
    id: "law",
    heading: "Governing law and disputes",
    body: (
      <>
        <p>
          These Terms are governed by the laws of the State of New York without regard to
          its conflict-of-law rules. Any dispute that cannot be resolved informally will be
          brought in the state or federal courts located in New York County, New York, and
          you consent to their jurisdiction. Before filing any claim, please contact us at{" "}
          {email}; most concerns are resolved quickly with a conversation.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    heading: "Changes to these terms",
    body: (
      <>
        <p>
          We may update these Terms from time to time. The date at the top shows the
          current version. Changes apply to bookings and orders made after the change is
          posted. If any part of these Terms is found unenforceable, the rest remains in
          effect.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    heading: "Contact",
    body: (
      <>
        <ul>
          <li>Email: {email}</li>
          <li>Phone: {PHONE_PRIMARY}</li>
          <li>Mail: Dramatics NYC, {BUSINESS_ADDRESS}</li>
        </ul>
        <p>
          Salon phone numbers are listed on our <Link href="/contact">Contact</Link> page.
        </p>
      </>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      currentHref="/terms"
      eyebrow="Terms & Conditions"
      title="The fine print, in plain English."
      intro={
        <p>
          How booking, cancellations, pricing, our 7-day guarantee and online orders work
          at Dramatics NYC. Booking an appointment or placing an order means you agree to
          these terms.
        </p>
      }
      updated={UPDATED}
      sections={sections}
    />
  );
}

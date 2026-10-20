import type { LegalSection } from '@/components/LegalDoc';
import { AppLink } from '@/components/AppLink';
import { NAV, OFFICES, SITE } from '@/lib/site';

/*
 * Policy text for the legal pages. Written to match how the website and business
 * actually work today (forms, WhatsApp, optional lead webhook, no tracking
 * cookies). Business-specific figures (fees, timelines, liability amounts) are
 * deliberately deferred to the written quotation. Have these reviewed by a
 * lawyer before launch, and update them whenever practices change.
 */

const HEAD_OFFICE = OFFICES[0];

function ContactBlock() {
  return (
    <address className="contact-block">
      <strong>{SITE.name}</strong>
      <br />
      {HEAD_OFFICE.street}, {HEAD_OFFICE.city} {HEAD_OFFICE.postalCode}, India
      <br />
      Phone / WhatsApp: <a href={SITE.phone.href}>{SITE.phone.display}</a>
      <br />
      Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      <br />
      GST: {SITE.gst}
    </address>
  );
}

/* ------------------------------------------------------------------ */
/* Privacy Policy                                                      */
/* ------------------------------------------------------------------ */

export const privacyIntro = (
  <p>
    This Privacy Policy explains how {SITE.name} (&ldquo;Apple Logistics&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;)
    collects, uses and protects your personal data when you visit {SITE.url.replace('https://', '')} or use our packing
    and moving services. We process personal data in line with the Digital Personal Data Protection Act, 2023 and the
    Information Technology Act, 2000 and its rules.
  </p>
);

export const privacySections: LegalSection[] = [
  {
    id: 'data-we-collect',
    title: 'Information we collect',
    body: (
      <>
        <p>We only collect the information we need to quote for, plan and carry out your move:</p>
        <ul>
          <li>
            <strong>Quote and callback requests:</strong> your name, phone number, type of move, preferred moving date,
            moving-from and moving-to locations and any notes you add.
          </li>
          <li>
            <strong>Booking and service details:</strong> pickup and delivery addresses, an inventory of goods, vehicle
            details for car or bike transport, and payment and invoicing details required for GST compliance.
          </li>
          <li>
            <strong>Communications:</strong> messages, calls and emails you exchange with us, including on WhatsApp.
          </li>
          <li>
            <strong>Technical data:</strong> when you visit the website, our hosting provider records standard server
            logs such as IP address, browser type, pages requested and the time of the request, for security and to keep
            the site running.
          </li>
        </ul>
        <p>We do not ask for, and you should not send us, passwords, bank card numbers or government ID numbers through
          the website forms.</p>
      </>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use your information',
    body: (
      <ul>
        <li>To respond to your enquiry, call you back and prepare a quotation or pre-move survey.</li>
        <li>To plan, perform and support your move, including coordinating crew, vehicles and delivery.</li>
        <li>To arrange transit insurance or storage if you ask for it.</li>
        <li>To issue invoices and keep records required by tax and other laws.</li>
        <li>To send service updates about your move. We do not send marketing messages without your consent.</li>
        <li>To protect our website and business against fraud, spam and misuse.</li>
      </ul>
    ),
  },
  {
    id: 'legal-basis',
    title: 'Consent and legal basis',
    body: (
      <p>
        By submitting a form, calling or messaging us, you consent to us processing your personal data for the purposes
        above. We also process data where it is needed to perform the service you asked for or to comply with the law.
        You can withdraw your consent at any time by contacting us; this does not affect processing already carried out
        or data we must keep by law.
      </p>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We never sell your personal data. We share it only when needed to deliver your move or when the law requires:</p>
        <ul>
          <li>Our crew, drivers and transport partners who handle your shipment.</li>
          <li>Insurance providers, if you choose transit insurance, so they can issue the policy and settle claims.</li>
          <li>
            Service providers that help us run the business, such as website hosting and lead-management tools. They may
            only use the data to provide their service to us.
          </li>
          <li>Government authorities, courts or law enforcement where we are legally required to.</li>
        </ul>
        <p>
          If you choose to contact us on WhatsApp, your messages are also handled under WhatsApp&apos;s (Meta&apos;s)
          own privacy policy.
        </p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies and analytics',
    body: (
      <p>
        Our website does not currently use advertising, tracking or analytics cookies. Pages may load content from
        Google Maps (for example, the map on our contact page), which is governed by Google&apos;s privacy policy. If we
        add analytics or advertising tools in future, we will update this policy and, where required, ask for your
        consent first.
      </p>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep data',
    body: (
      <p>
        We keep enquiry data for as long as needed to respond and follow up, and booking and invoice records for as long
        as tax and accounting laws require. When data is no longer needed, we delete or anonymise it.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'How we protect your data',
    body: (
      <p>
        The website is served over HTTPS, and access to customer information is limited to people who need it to serve
        you. No method of transmission or storage is completely secure, but we take reasonable technical and
        organisational measures to protect your data against loss, misuse and unauthorised access.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
    body: (
      <>
        <p>Under the Digital Personal Data Protection Act, 2023, you have the right to:</p>
        <ul>
          <li>Get a summary of the personal data we hold about you and how it is used.</li>
          <li>Ask us to correct, complete or update your data.</li>
          <li>Ask us to erase your data when it is no longer needed, unless we must keep it by law.</li>
          <li>Withdraw your consent.</li>
          <li>Nominate another person to exercise these rights on your behalf.</li>
          <li>Raise a grievance with us, and with the Data Protection Board of India if it is not resolved.</li>
        </ul>
        <p>To use any of these rights, contact us using the details below. We may need to verify your identity first.</p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <p>
        Our services are meant for adults. We do not knowingly collect personal data from anyone under 18. If you believe
        a child has sent us their data, please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: 'links',
    title: 'Third-party links',
    body: (
      <p>
        Our website links to other sites, such as Google Maps, WhatsApp and our social media pages. We are not responsible
        for their content or privacy practices; please read their policies.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy as our services or the law change. The &ldquo;Last updated&rdquo; date at the top shows
        when it was last revised. Significant changes will be highlighted on this page.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Grievance officer and contact',
    body: (
      <>
        <p>
          For questions, requests or complaints about your personal data, write to our Grievance Officer. We aim to
          acknowledge requests promptly and resolve them within the time required by law.
        </p>
        <ContactBlock />
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Terms & Conditions                                                  */
/* ------------------------------------------------------------------ */

export const termsIntro = (
  <p>
    These Terms &amp; Conditions apply to the use of this website and to all packing, moving, transportation, storage
    and related services provided by {SITE.name} (&ldquo;Apple Logistics&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By
    requesting a quotation, booking a service or using this website, you (&ldquo;the customer&rdquo;) agree to these
    terms. Your written quotation and consignment note form part of this agreement; if they differ from these terms, the
    written quotation prevails.
  </p>
);

export const termsSections: LegalSection[] = [
  {
    id: 'services',
    title: 'Our services',
    body: (
      <p>
        We provide household shifting, office relocation, commercial goods shifting, car and bike transportation,
        packing and unpacking, loading and unloading, and storage services, within Chandigarh, Mohali and Panchkula and
        between cities in India. The exact scope of each job is set out in your quotation.
      </p>
    ),
  },
  {
    id: 'quotations',
    title: 'Quotations and surveys',
    body: (
      <>
        <p>
          Quotations are based on the information you give us and, where possible, a pre-move survey. A quotation is
          valid for the period stated on it.
        </p>
        <p>
          The price may change if the actual volume of goods, the pickup or delivery addresses, floor and lift access,
          parking distance, moving date or requested services differ from what was quoted. We will tell you about any
          change and get your agreement before carrying out additional work.
        </p>
      </>
    ),
  },
  {
    id: 'booking-payment',
    title: 'Booking and payment',
    body: (
      <ul>
        <li>A booking is confirmed once you accept the quotation and pay any advance stated on it.</li>
        <li>The payment schedule and accepted payment methods are stated in your quotation and invoice.</li>
        <li>Prices are subject to GST and other applicable taxes, shown on your invoice.</li>
        <li>
          Tolls, state entry charges, parking fees and society or building charges are payable as stated in your
          quotation.
        </li>
        <li>Goods may only be delivered after the amount due before delivery, as per the quotation, has been paid.</li>
      </ul>
    ),
  },
  {
    id: 'customer-responsibilities',
    title: 'Your responsibilities',
    body: (
      <ul>
        <li>Give accurate details about the goods, addresses, access and timing of your move.</li>
        <li>
          Arrange any permissions needed from your society, building or landlord, including lift booking and parking for
          our vehicle.
        </li>
        <li>Be present, or have an authorised person present, at packing, loading and delivery.</li>
        <li>
          Keep cash, jewellery, important documents, medicines and other valuables with you. We do not accept them for
          transport unless agreed in writing.
        </li>
        <li>Check the inventory list before signing it at pickup and at delivery.</li>
      </ul>
    ),
  },
  {
    id: 'prohibited-items',
    title: 'Prohibited and restricted items',
    body: (
      <>
        <p>We will not transport, and you must not hand over:</p>
        <ul>
          <li>Explosives, gas cylinders, fuel, firearms, ammunition or any flammable, corrosive or hazardous material.</li>
          <li>Illegal goods, narcotics or items you do not own or have the right to move.</li>
          <li>Perishable food, live animals or plants that may not survive the journey.</li>
        </ul>
        <p>
          You are responsible for any loss, damage, fine or delay caused by prohibited items packed without our
          knowledge.
        </p>
      </>
    ),
  },
  {
    id: 'packing',
    title: 'Packing',
    body: (
      <p>
        Goods packed by our team are packed using suitable materials for their nature. For boxes or items you pack
        yourself, we are responsible only for the outer packaging and cannot accept liability for the condition of
        contents we did not pack or inspect.
      </p>
    ),
  },
  {
    id: 'vehicles',
    title: 'Car and bike transportation',
    body: (
      <ul>
        <li>A condition report is prepared at pickup and should be signed by you or your representative.</li>
        <li>Provide copies of the registration certificate and insurance, and any other documents the law requires.</li>
        <li>Remove personal belongings and accessories that are not fixed to the vehicle.</li>
        <li>Report any new damage at delivery, before signing the delivery receipt.</li>
      </ul>
    ),
  },
  {
    id: 'insurance',
    title: 'Transit insurance',
    body: (
      <p>
        Transit insurance is optional and is offered on request through an insurance provider. Insured goods are covered
        according to the insurer&apos;s policy terms, exclusions and claims process. If you choose not to insure your
        goods, our liability is limited as described in the &ldquo;Liability&rdquo; section below.
      </p>
    ),
  },
  {
    id: 'delivery',
    title: 'Delivery timelines and delays',
    body: (
      <p>
        Delivery dates are estimates based on distance, route and conditions at the time of booking. We are not liable
        for delays caused by events outside our reasonable control, including weather, road closures, traffic, strikes,
        accidents, checks by authorities, government restrictions or natural disasters. We will keep you informed of any
        delay.
      </p>
    ),
  },
  {
    id: 'storage',
    title: 'Storage',
    body: (
      <p>
        Storage is provided at the rates and for the period agreed in writing. Goods are released after storage charges
        due have been paid. Goods left in storage beyond the agreed period without payment may be dealt with as permitted
        by law, after reasonable written notice to you.
      </p>
    ),
  },
  {
    id: 'claims',
    title: 'Damage and loss claims',
    body: (
      <ul>
        <li>Check your goods at delivery and note any visible damage or missing items on the delivery receipt.</li>
        <li>
          Send a written claim with photos within the period stated in your quotation or consignment note. Late claims
          may not be accepted.
        </li>
        <li>For insured goods, claims are settled by the insurer under its policy terms; we will help you file them.</li>
      </ul>
    ),
  },
  {
    id: 'liability',
    title: 'Liability',
    body: (
      <>
        <p>
          We take all reasonable care in handling your goods. For uninsured goods, our total liability for loss or damage
          is limited to the amount stated in your quotation or consignment note.
        </p>
        <p>We are not liable for:</p>
        <ul>
          <li>Wear and tear, or pre-existing damage or defects.</li>
          <li>Mechanical, electrical or internal faults in appliances and electronics not caused by our handling.</li>
          <li>Contents of boxes packed by you, or items not listed in the inventory.</li>
          <li>Indirect or consequential loss, such as loss of income or business.</li>
          <li>Events beyond our reasonable control (force majeure).</li>
        </ul>
      </>
    ),
  },
  {
    id: 'cancellation',
    title: 'Cancellation and rescheduling',
    body: (
      <p>
        Cancellations, rescheduling and refunds are covered by our{' '}
        <AppLink href={NAV.refunds}>Cancellation &amp; Refund Policy</AppLink>.
      </p>
    ),
  },
  {
    id: 'website',
    title: 'Use of this website',
    body: (
      <>
        <p>
          Website content is for general information. Prices, timelines and service details are confirmed only in a
          written quotation. Text, logos, photos of our work and design on this website belong to Apple Logistics or are
          used under licence, and may not be copied without permission.
        </p>
        <p>
          You agree not to misuse the website, including by submitting false enquiries, spam or harmful code. See our{' '}
          <AppLink href={NAV.privacy}>Privacy Policy</AppLink> and <AppLink href={NAV.disclaimer}>Disclaimer</AppLink>.
        </p>
      </>
    ),
  },
  {
    id: 'law',
    title: 'Governing law and disputes',
    body: (
      <p>
        These terms are governed by the laws of India. We encourage you to contact us first so we can resolve any concern
        quickly. Any dispute that cannot be resolved amicably is subject to the exclusive jurisdiction of the courts at
        Chandigarh.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: <ContactBlock />,
  },
];

/* ------------------------------------------------------------------ */
/* Cancellation & Refund Policy                                        */
/* ------------------------------------------------------------------ */

export const refundIntro = (
  <p>
    Plans change. This policy explains how to cancel or reschedule a booking with {SITE.name} and how refunds of
    advance payments work. It forms part of our <AppLink href={NAV.terms}>Terms &amp; Conditions</AppLink>. Where your
    written quotation states specific charges or timelines, those apply.
  </p>
);

export const refundSections: LegalSection[] = [
  {
    id: 'how-to-cancel',
    title: 'How to cancel or reschedule',
    body: (
      <>
        <p>
          Contact us as early as possible by phone or WhatsApp on{' '}
          <a href={SITE.phone.href}>{SITE.phone.display}</a>, or by email at{' '}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Please share your name, booking date and pickup city.
        </p>
        <p>A cancellation or change takes effect once we confirm it to you in writing (WhatsApp, SMS or email).</p>
      </>
    ),
  },
  {
    id: 'rescheduling',
    title: 'Rescheduling your move',
    body: (
      <p>
        We will do our best to move your booking to a new date, subject to availability of crew and vehicles. The earlier
        you tell us, the easier it is to rearrange at no extra cost. Changes made close to the moving date, or after
        packing materials or a vehicle have been dispatched, may attract charges as stated in your quotation.
      </p>
    ),
  },
  {
    id: 'cancellation-charges',
    title: 'Cancellation charges',
    body: (
      <>
        <p>Cancellation charges, if any, are stated in your quotation and depend on:</p>
        <ul>
          <li>How close to the moving date you cancel.</li>
          <li>Whether a pre-move survey, packing materials, crew or vehicle have already been arranged or dispatched.</li>
          <li>Any costs already paid to third parties on your behalf, such as transport bookings or insurance.</li>
        </ul>
        <p>Services already performed (for example, packing that has been completed) are charged in full.</p>
      </>
    ),
  },
  {
    id: 'refunds',
    title: 'Refunds',
    body: (
      <ul>
        <li>
          If you cancel, any advance paid is refunded after deducting the applicable cancellation charges and the cost of
          services already provided.
        </li>
        <li>
          Refunds are made to the original payment method or by bank transfer to the account you provide. We will confirm
          the amount and expected timeline when we confirm your cancellation.
        </li>
        <li>Insurance premiums are refundable only as permitted by the insurer&apos;s policy.</li>
      </ul>
    ),
  },
  {
    id: 'cancellation-by-us',
    title: 'If we have to cancel',
    body: (
      <p>
        If we cannot carry out your move as booked for reasons within our control, we will offer you a new date or a full
        refund of the advance paid, whichever you prefer. If a move is prevented by events beyond our control (such as
        severe weather, road closures or government restrictions), we will work with you to reschedule.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Questions',
    body: (
      <>
        <p>If you have any questions about a cancellation or refund, please contact us:</p>
        <ContactBlock />
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Disclaimer                                                          */
/* ------------------------------------------------------------------ */

export const disclaimerIntro = (
  <p>
    The information on this website is provided by {SITE.name} for general information about our packing and moving
    services. By using the website you accept this disclaimer.
  </p>
);

export const disclaimerSections: LegalSection[] = [
  {
    id: 'general',
    title: 'General information only',
    body: (
      <p>
        We work to keep the information on this website accurate and up to date, but it may not always reflect the
        latest details. Services, prices, timelines and availability are confirmed only in a written quotation. Nothing on
        this website is a binding offer.
      </p>
    ),
  },
  {
    id: 'pricing',
    title: 'Pricing and timelines',
    body: (
      <p>
        Moving costs and delivery times depend on distance, volume, access, season and services chosen. Any figures,
        examples or estimates mentioned on the website are indicative. Your quotation sets out the actual price.
      </p>
    ),
  },
  {
    id: 'images',
    title: 'Photographs',
    body: (
      <p>
        Photos marked as our work (for example, on our <AppLink href={NAV.portfolio}>Portfolio</AppLink> page) are from
        jobs carried out by Apple Logistics. Other photographs on the website are representative stock images used under
        licence and may not show our staff, vehicles or customers.
      </p>
    ),
  },
  {
    id: 'reviews',
    title: 'Reviews and ratings',
    body: (
      <p>
        Testimonials reflect the individual experiences of our customers and may be edited for length and clarity.
        Individual results vary. Our Google rating is shown as displayed on our Google Business Profile at the time of
        the last update and may change.
      </p>
    ),
  },
  {
    id: 'statistics',
    title: 'Business figures',
    body: (
      <p>
        Figures such as years of experience, number of clients and cities served are based on our own records and are
        provided for general information.
      </p>
    ),
  },
  {
    id: 'external-links',
    title: 'External links',
    body: (
      <p>
        Links to third-party websites, including Google Maps, WhatsApp and social media, are provided for convenience. We
        do not control and are not responsible for their content, availability or privacy practices.
      </p>
    ),
  },
  {
    id: 'liability',
    title: 'Limitation of liability',
    body: (
      <p>
        To the extent permitted by law, Apple Logistics is not liable for any loss or damage arising from the use of, or
        reliance on, information on this website. Our liability for services is governed by our{' '}
        <AppLink href={NAV.terms}>Terms &amp; Conditions</AppLink> and your quotation.
      </p>
    ),
  },
  {
    id: 'trademarks',
    title: 'Trademarks',
    body: (
      <p>
        Third-party names and logos, such as Google and WhatsApp, are trademarks of their respective owners and are used
        only to identify those services.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: <ContactBlock />,
  },
];

import heroImg from '@/assets/images/customer-support-movers.jpg';
import { AppLink } from '@/components/AppLink';
import { NAV, SITE } from '@/lib/site';
import type { BlogPost } from './types';

const SLUG = 'how-to-get-an-accurate-packers-and-movers-quote-in-chandigarh';

export const accurateQuote: BlogPost = {
  slug: SLUG,
  path: `/blog/${SLUG}`,
  title: 'Packers and Movers Quote in Chandigarh',
  h1: 'How to get an accurate packers and movers quote in Chandigarh',
  crumb: 'Accurate moving quote',
  description:
    'Get a packers and movers quote in Chandigarh that matches your final bill: 8 steps, what a written quote must list, red flags and questions to ask.',
  excerpt:
    'A moving quote is only useful if the final bill matches it. These eight steps help you get a written quote in Chandigarh that stays close to what you finally pay.',
  category: 'Moving costs',
  primaryKeyword: 'packers and movers quote in Chandigarh',
  keywords: [
    'packers and movers quote Chandigarh',
    'moving quotation',
    'house shifting estimate',
    'packers and movers charges Chandigarh',
    'home survey for shifting',
    'written moving quote',
  ],
  image: heroImg,
  imageAlt: 'Moving coordinator with a headset taking down a customer’s shifting details for a quote',
  published: '2026-10-20',
  updated: '2026-10-20',
  wordCount: 2050,
  readMinutes: 9,
  takeaways: [
    'A phone quote is a guess. Ask for a home survey or a video survey before you accept a price.',
    'Share both addresses in full: floor, lift size, society timings and how close the truck can park.',
    'Get the quote in writing with every cost head listed separately, including GST and insurance.',
    'Compare at least three quotes line by line, not just the final number.',
    'Book with a mover whose GSTIN, office address and claims process you have checked.',
  ],
  intro: (
    <>
      <p>
        Many families in Chandigarh get a quote on the phone, book the cheapest mover and then pay a lot more on shifting
        day. Sometimes the mover is dishonest. More often, the mover never had enough details to price the job properly,
        and the gap only shows up when the truck is at the gate.
      </p>
      <p>
        You control most of those details. If you share the right information and ask the right questions, you can get a
        packers and movers quote in Chandigarh that stays close to what you finally pay. This guide explains how movers
        build a price, the eight steps to an accurate quote, and what to do if the bill still does not match.
      </p>
    </>
  ),
  sections: [
    {
      id: 'what-goes-into-a-quote',
      title: 'What goes into a moving quote',
      body: (
        <>
          <p>
            Before you ask for a quote, it helps to know how movers build one. Almost every household shifting price is
            made of the same parts. If a quote leaves one out, ask about it, because a missing line today is often an
            extra charge on moving day.
          </p>
          <div className="table-wrap" role="region" aria-labelledby="cost-heads-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="cost-heads-caption">The parts of a packers and movers quote</caption>
              <thead>
                <tr>
                  <th scope="col">Cost head</th>
                  <th scope="col">What decides it</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Packing</th>
                  <td>Cartons, bubble wrap, foam, stretch film, tape and the labour to pack, which depend on how much you have and how fragile it is</td>
                </tr>
                <tr>
                  <th scope="row">Loading and unloading</th>
                  <td>The number of workers, the floor at each end, whether there is a lift, and how far goods are carried to the truck</td>
                </tr>
                <tr>
                  <th scope="row">Transport</th>
                  <td>Truck size, a dedicated or shared truck, distance, fuel and tolls</td>
                </tr>
                <tr>
                  <th scope="row">Extra services</th>
                  <td>Dismantling and refitting furniture, AC removal, storage, and car or bike transport</td>
                </tr>
                <tr>
                  <th scope="row">Insurance</th>
                  <td>Optional transit cover, usually priced on the value you declare for your goods</td>
                </tr>
                <tr>
                  <th scope="row">GST</th>
                  <td>Charged on the bill. Movers commonly bill 5% or 18%, depending on how the job is invoiced</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The volume of your goods drives almost every line, which is why the next three steps are about getting that
            number right. For a deeper look at each factor, see our guide to{' '}
            <AppLink href="/blog/factors-affecting-packers-and-movers-charges">what affects packers and movers charges</AppLink>.
          </p>
        </>
      ),
    },
    {
      id: 'step-1-list',
      title: 'Step 1: Make a room-by-room list',
      body: (
        <>
          <p>
            Walk through your home and write down what is going. Count the large items first, then estimate the small
            ones. A simple list on your phone is enough.
          </p>
          <ul>
            <li>Beds, mattresses, sofas, almirahs, the dining table and chairs, and study tables</li>
            <li>Fridge, washing machine, TVs, AC units, the water purifier and the microwave</li>
            <li>Roughly how many cartons of kitchen items, books and clothes</li>
            <li>Anything unusual: a piano, a large mirror, gym equipment, plants or an aquarium</li>
          </ul>
          <p>
            The list helps the mover size the truck correctly, and it gives you a fixed reference to compare quotes
            against. If one company plans for a 14-foot truck and another for a 19-foot truck for the same list, one of
            them has misjudged your goods, and that is worth asking about before you book.
          </p>
        </>
      ),
    },
    {
      id: 'step-2-declutter',
      title: 'Step 2: Declutter before the survey',
      body: (
        <>
          <p>
            Every extra item adds packing material, labour and truck space. Sell, donate or discard what you do not need
            before the mover sees your home, not after. Old mattresses, broken furniture, extra utensils and years of
            newspapers are things people often pay to move and then throw away at the new house.
          </p>
          <p>
            A smaller load can mean a smaller vehicle and a lower quote. Our guide on{' '}
            <AppLink href="/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs">
              decluttering before a move
            </AppLink>{' '}
            has a room-by-room plan.
          </p>
        </>
      ),
    },
    {
      id: 'step-3-survey',
      title: 'Step 3: Always ask for a survey',
      body: (
        <>
          <p>
            A phone quote is a guess. For an accurate moving quotation, ask the mover to visit your home, or at least do a
            video call in which you walk through every room, including the balcony, the loft and the store room.
          </p>
          <p>During the survey, point out:</p>
          <ul>
            <li>Fragile and costly items that need extra packing, such as glass tops, idols, artwork and electronics</li>
            <li>Furniture that needs dismantling, such as beds, wardrobes and modular units</li>
            <li>The stairs, the lift size and how far the truck can park from your door</li>
            <li>Anything you will pack yourself, and anything that is not going</li>
          </ul>
          <p>
            A good surveyor notes all of this and asks questions back. If a company refuses to survey but still gives a
            firm price, treat that price as a starting point only. At Apple Logistics the survey is free, and you can
            also send a list or a short video on WhatsApp if a visit is not convenient.
          </p>
        </>
      ),
    },
    {
      id: 'step-4-addresses',
      title: 'Step 4: Share full details of both addresses',
      body: (
        <>
          <p>
            Many surprise charges come from the delivery end, not the pickup. Give the mover the same detail for both
            homes:
          </p>
          <ul>
            <li>The full address and the floor number</li>
            <li>Whether there is a lift, and roughly how big it is</li>
            <li>Society rules on shifting hours, lift booking and truck entry, and any gate pass you need</li>
            <li>How far the truck can park from the building, and whether the lane is narrow</li>
          </ul>
          <p>
            This matters a lot in the Tricity. An older sector house in Chandigarh, a high-rise in{' '}
            <AppLink href="/zirakpur">Zirakpur</AppLink> and a gated society in <AppLink href="/mohali">Mohali</AppLink>{' '}
            can have very different access rules. If goods have to be carried a long way or the lift cannot be used, more
            labour time is needed, and a quote that did not plan for it will change.
          </p>
        </>
      ),
    },
    {
      id: 'step-5-written-quote',
      title: 'Step 5: Get the quote in writing, line by line',
      body: (
        <>
          <p>
            A proper quote comes on the company letterhead or by email, not only as a single number on WhatsApp. It should
            list:
          </p>
          <ul>
            <li>Each cost head separately: packing, labour, transport, extra services, insurance and GST</li>
            <li>The truck size, and whether the truck is dedicated to you or shared with other loads</li>
            <li>The pickup date and the expected delivery date</li>
            <li>What is included and what is not, such as AC fitting, carpentry or a second floor</li>
            <li>Payment terms, the booking amount and the cancellation rules</li>
          </ul>
          <p>
            If any line is unclear, ask for it to be rewritten before you pay a booking amount. The written quote is
            also your strongest document if there is a dispute later.
          </p>
        </>
      ),
    },
    {
      id: 'step-6-compare',
      title: 'Step 6: Compare at least three quotes the right way',
      body: (
        <>
          <p>Put the quotes side by side and compare what each one includes, not just the final total.</p>
          <div className="table-wrap" role="region" aria-labelledby="compare-caption" tabIndex={0}>
            <table className="data-table">
              <caption id="compare-caption">What to compare between moving quotes</caption>
              <thead>
                <tr>
                  <th scope="col">Compare</th>
                  <th scope="col">Why it matters</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Packing quality</th>
                  <td>Single-layer packing is cheaper but raises the risk of damage, especially on long routes</td>
                </tr>
                <tr>
                  <th scope="row">Truck size and type</th>
                  <td>A shared truck costs less but is slower, and goods are handled more often</td>
                </tr>
                <tr>
                  <th scope="row">Number of workers</th>
                  <td>Too few workers means a slow, rushed move and more chance of damage</td>
                </tr>
                <tr>
                  <th scope="row">Insurance</th>
                  <td>Whether it is included changes your real cost and what you can claim</td>
                </tr>
                <tr>
                  <th scope="row">GST</th>
                  <td>A quote that leaves out GST can look up to 18% cheaper than it is</td>
                </tr>
                <tr>
                  <th scope="row">Dismantling and refitting</th>
                  <td>Often left out of the first number and added later</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            The cheapest quote is not always the best value. A mid-priced quote that includes everything is often cheaper
            in the end than a low quote with extras added on the day.
          </p>
        </>
      ),
    },
    {
      id: 'step-7-date',
      title: 'Step 7: Pick your date carefully',
      body: (
        <p>
          Demand for movers peaks at month-end, on weekends and around festivals, when most leases change and families
          have time off. On those dates good crews and trucks get booked early, and rates are firmer. If you can, choose a
          weekday in the middle of the month and ask for quotes two to three weeks ahead. You get more choice, a better
          chance of the truck size you need, and a crew that is not rushing to the next job.
        </p>
      ),
    },
    {
      id: 'step-8-verify',
      title: 'Step 8: Check the company before you book',
      body: (
        <>
          <p>An accurate quote means little if the company disappears after taking an advance. Before you book:</p>
          <ul>
            <li>
              Check the GST number on the{' '}
              <a href="https://services.gst.gov.in/services/searchtp" target="_blank" rel="noopener">
                GST portal’s taxpayer search
              </a>
              . The legal name and address should match the company you are dealing with.
            </li>
            <li>Visit or verify a real office address in Chandigarh, Mohali, Panchkula or Zirakpur</li>
            <li>Read recent reviews, and look for comments about the final bill, not only about politeness</li>
            <li>Ask whether you will get a tax invoice and a signed list of your goods</li>
            <li>Ask how damage claims are handled and how long they take</li>
          </ul>
          <p>
            Our guide on{' '}
            <AppLink href="/blog/how-to-identify-genuine-packers-and-movers-vs-fraudulent-ones-in-chandigarh--india">
              telling genuine packers and movers from fraudulent ones
            </AppLink>{' '}
            covers the warning signs in more detail.
          </p>
        </>
      ),
    },
    {
      id: 'red-flags',
      title: 'Red flags in a moving quote',
      body: (
        <>
          <p>Be careful if you see any of these:</p>
          <ul>
            <li>A firm price given on the phone without a survey or a video call</li>
            <li>A quote far below the others for the same list of goods</li>
            <li>One total with no breakdown, or the words “all inclusive” with nothing listed</li>
            <li>No mention of GST, or a cash discount offered for skipping the invoice</li>
            <li>A large advance demanded before packing starts</li>
            <li>No company name, address or GSTIN on the quote</li>
            <li>Pressure to decide today because the price will “go up tomorrow”</li>
          </ul>
          <p>
            Hidden charges usually enter through one of these gaps. We explain the common ones in{' '}
            <AppLink href="/blog/hidden-charges-to-watch-out-for-when-hiring-packers-and-movers-in-chandigarh">
              hidden charges to watch out for in Chandigarh
            </AppLink>
            .
          </p>
        </>
      ),
    },
    {
      id: 'questions-to-ask',
      title: 'Questions to ask before you book',
      body: (
        <>
          <p>Ask these and write down the answers. They take five minutes and settle most disputes before they start.</p>
          <ol className="post-steps">
            <li>Is this price for a dedicated truck or a shared one, and what size is the truck?</li>
            <li>How many workers will come for packing, and how many on the moving day?</li>
            <li>Is GST included in this price, and at what rate?</li>
            <li>Is transit insurance included? If not, what does it cost and what does it cover?</li>
            <li>Are dismantling and refitting of beds and wardrobes included?</li>
            <li>What happens if the lift is not working on the day, or the truck cannot reach the gate?</li>
            <li>How much is the booking amount, and when is the balance due?</li>
            <li>What are the cancellation and rescheduling rules?</li>
          </ol>
        </>
      ),
    },
    {
      id: 'bill-does-not-match',
      title: 'If the final bill does not match the quote',
      body: (
        <>
          <p>
            Do not pay an extra charge that is not in the written quote until it is explained. Ask the crew lead to show
            what changed, for example more goods than surveyed, a broken lift, or an added service you asked for. Charges
            for things you did ask for on the day are fair. Charges for things the quote already covered are not.
          </p>
          <p>
            Before you sign the delivery receipt, check the goods list and note any visible damage on it, with photos.
            If you cannot settle a dispute with the company, the{' '}
            <a href="https://consumerhelpline.gov.in/" target="_blank" rel="noopener">
              National Consumer Helpline
            </a>{' '}
            (toll-free 1915) can take up the complaint, and a formal case can be filed online through{' '}
            <a href="https://edaakhil.nic.in/" target="_blank" rel="noopener">
              e-Daakhil
            </a>
            . Your written quote, invoice and goods list are the evidence you will need.
          </p>
        </>
      ),
    },
    {
      id: 'how-we-quote',
      title: 'How Apple Logistics prepares a quote',
      body: (
        <>
          <p>
            We follow the same steps we recommend. A surveyor visits your home free of charge, or you send us a list or a
            short video on WhatsApp. We then send a written quote that lists packing, labour, transport, any extra services,
            insurance and GST separately, along with the truck size and the dates. {SITE.name} is GST registered (GSTIN{' '}
            {SITE.gst}) and issues a tax invoice for every job.
          </p>
          <p>
            You can see how we handle a full home move on our <AppLink href="/house-shifting">house shifting</AppLink> page,
            or ask for a free survey on our <AppLink href={NAV.contact}>contact page</AppLink>. You can also call{' '}
            <a href={SITE.phone.href}>{SITE.phone.display}</a>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: 'How many days before shifting should I ask for quotes?',
      a: ['Aim for two to three weeks before your move. That leaves time for surveys and a fair comparison, and you avoid last-minute rates on busy dates.'],
    },
    {
      q: 'Is an online instant quote reliable?',
      a: ['It is a useful starting point, but it is based on a guess about your goods. The final price should come after a home survey or a video survey.'],
    },
    {
      q: 'Is a video survey as accurate as a home visit?',
      a: ['It can be, if you show every room, the loft and the balcony, and open the almirahs. Also show the staircase, the lift and where the truck will park, since access affects labour time.'],
    },
    {
      q: 'Should I pay the full amount in advance?',
      a: ['No. Pay a small booking amount and settle the balance as per the written terms, usually after delivery. Avoid any mover that wants most of the money before packing starts.'],
    },
    {
      q: 'Does a packers and movers quote include GST?',
      a: ['Not always. Ask whether GST is included and at what rate, and make sure it appears as a separate line. A quote without GST can look up to 18% cheaper than the final bill.'],
    },
    {
      q: 'Can the price change after I accept a written quote?',
      a: ['Only if the job changes, for example more goods than surveyed, a different floor or address, or an extra service you ask for. A good written quote states this, so any change can be checked against it.'],
    },
  ],
  sources: [
    { label: 'GST portal: search taxpayer by GSTIN', url: 'https://services.gst.gov.in/services/searchtp' },
    { label: 'National Consumer Helpline, Department of Consumer Affairs', url: 'https://consumerhelpline.gov.in/' },
    { label: 'e-Daakhil: online consumer complaint filing', url: 'https://edaakhil.nic.in/' },
  ],
  service: { slug: '/house-shifting', moveType: 'House shifting' },
  related: [
    { href: '/blog/hidden-charges-to-watch-out-for-when-hiring-packers-and-movers-in-chandigarh', label: 'Hidden charges to watch out for when hiring movers in Chandigarh' },
    { href: '/blog/factors-affecting-packers-and-movers-charges', label: 'Factors affecting packers and movers charges' },
    { href: '/blog/everything-you-need-to-know-about-transit-insurance-for-household-goods', label: 'Transit insurance for household goods explained' },
    { href: '/blog/how-to-declutter-before-a-move-and-save-big-on-shifting-costs', label: 'How to declutter before a move and save on shifting costs' },
  ],
};

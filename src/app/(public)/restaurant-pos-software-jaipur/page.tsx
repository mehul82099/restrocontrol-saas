import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, CircleSlash } from 'lucide-react';
import SiteFooter from '@/components/public/SiteFooter';
import { INDEX_PUBLIC_PAGES, SITE_URL, SITE_NAME, OG_IMAGE } from '@/lib/seo';

const PAGE_PATH = '/restaurant-pos-software-jaipur';
const PAGE_TITLE = 'Restaurant POS software in Jaipur: what it costs';
const PAGE_DESC =
  'What a Jaipur cafe actually pays for restaurant POS software: Rs 499 + 18% GST (Rs 588.82) a month for one outlet, or Rs 699 + GST (Rs 824.82) for unlimited outlets. 14-day free trial, no card, UPI payment, and the limits stated plainly.';

export const metadata: Metadata = {
  title: `${PAGE_TITLE} | RestroControl`,
  description: PAGE_DESC,
  robots: INDEX_PUBLIC_PAGES ? { index: true, follow: true } : { index: false, follow: false },
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    siteName: SITE_NAME,
    title: `${PAGE_TITLE} | RestroControl`,
    description: PAGE_DESC,
    url: `${SITE_URL}${PAGE_PATH}`,
    type: 'article',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'RestroControl - restaurant POS software from Jaipur' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${PAGE_TITLE} | RestroControl`,
    description: PAGE_DESC,
    images: [OG_IMAGE],
  },
};

const COSTS = [
  { plan: '1 outlet setup', base: '₹499.00', gst: '₹89.82', total: '₹588.82', year: '₹7,065.84', note: 'One outlet, unlimited staff and orders' },
  { plan: 'Unlimited outlets', base: '₹699.00', gst: '₹125.82', total: '₹824.82', year: '₹9,897.84', note: 'Two or more outlets, unlimited staff and orders' },
];

const INCLUDED: { title: string; text: string }[] = [
  { title: 'POS billing', text: 'Point of sale for dine-in, takeaway and delivery orders, with bills and order history in one place.' },
  { title: 'Kitchen display', text: 'New orders show up on a kitchen screen, so the pass does not depend on printed tickets.' },
  { title: 'Recipe costing', text: 'Each dish sold deducts its ingredient portions from stock, so you can see what a plate really costs.' },
  { title: 'Stock ledger and variance', text: 'Expected ingredient use against recorded stock movements, with the gap shown instead of guessed.' },
  { title: 'Wastage, audits and purchases', text: 'Spoilage logs, physical stock counts, purchase records and vendor entries.' },
  { title: 'Reports you can export', text: 'Sales, stock and staff reports that export out of the app.' },
  { title: 'Six staff roles', text: 'Owner, manager, cashier, kitchen, waiter and inventory logins, each with its own permissions. Staff count is not limited.' },
  { title: 'Customers and tables', text: 'Table tracking, customer records and order history per customer.' },
];

const LIMITS: { title: string; text: string }[] = [
  { title: 'Payment is UPI, checked by a person', text: 'There is no card-on-file or automatic monthly charge. You pay by UPI and an operator confirms the credit before the plan turns on, so activation is not instant.' },
  { title: 'It runs in a browser', text: 'RestroControl is a web app, not an installed desktop program. It needs an internet connection on the device at the counter. There is no offline billing mode.' },
  { title: 'App + website plans are not on sale', text: 'The ₹699 app + website and ₹999 app + website with 2+ outlets plans are listed as upcoming. Only the two website plans above can be bought today.' },
  { title: 'Support hours are not fixed yet', text: 'There is no published support window or response-time promise, and no uptime or backup guarantee is made in the terms.' },
  { title: 'You set it up yourself', text: 'Menu, staff and outlet setup is done inside the app after signup. Nobody comes to your counter to install it.' },
];

const STEPS = [
  { title: 'Start the trial', text: 'Sign up with your restaurant name and email. The 14-day trial starts with no card asked for.' },
  { title: 'Pick a plan in your account', text: 'The plan page shows the base price, the 18% GST and the total before anything is paid.' },
  { title: 'Pay by UPI and submit the reference', text: 'Scan the UPI QR shown in the app, pay the exact total, and enter the 12-digit UTR from your UPI app.' },
  { title: 'The plan is switched on after the credit is checked', text: 'An operator matches the UTR against the bank credit, then the paid period starts. Each month is renewed with a fresh UPI payment.' },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How much does restaurant POS software cost in Jaipur?',
    a: 'It depends on the vendor, so compare the total and not the headline price. For RestroControl, one outlet is Rs 499 plus 18% GST, which is Rs 588.82 a month, and unlimited outlets is Rs 699 plus 18% GST, which is Rs 824.82 a month. Both include unlimited staff and orders. Those are the full amounts, with nothing extra added at checkout.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. A new restaurant signup starts a 14-day free trial, and no card is asked for at signup. When the trial ends, access pauses until a plan is paid for.',
  },
  {
    q: 'How do I pay, and is it automatic?',
    a: 'Payment is by UPI. Inside your account you pick a plan, scan the UPI QR, pay the exact total shown and enter the 12-digit UTR. An operator checks the bank credit and the plan starts. There is no autopay or card on file, so each month is renewed with a fresh UPI payment.',
  },
  {
    q: 'Do I need to install anything on the counter computer?',
    a: 'No. RestroControl runs in a browser, so a laptop, desktop, tablet or phone with a browser and an internet connection is enough. There is no offline mode, so billing needs a working connection.',
  },
  {
    q: 'Can each staff member have their own login?',
    a: 'Yes. Owner, manager, cashier, kitchen, waiter and inventory logins each see the screens for their job, and the number of staff accounts is not limited. The owner controls who has access.',
  },
  {
    q: 'What happens if I have two outlets?',
    a: 'The unlimited outlets plan is Rs 699 plus 18% GST, which is Rs 824.82 a month, and it covers two or more outlets with unlimited staff and orders.',
  },
  {
    q: 'Can I cancel, and do I get money back?',
    a: 'You can cancel from your account, and access ends immediately rather than at the end of the paid period. If you are dissatisfied, the refund is 80% of the latest payment when you ask within 7 days of that payment. A feedback form has to be submitted first, and the refund is issued within 24 hours of the form being submitted.',
  },
  {
    q: 'Who makes RestroControl?',
    a: 'RestroControl is restaurant-management software from Mystify me, a business based in Jaipur. The contact address, email and phone number are on the contact page.',
  },
];

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const breadcrumbLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'RestroControl', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Plans', item: `${SITE_URL}/pricing` },
    { '@type': 'ListItem', position: 3, name: PAGE_TITLE, item: `${SITE_URL}${PAGE_PATH}` },
  ],
};

export default function JaipurPosCostPage() {
  return (
    <div className="min-h-screen bg-[#f7ead9] text-[#3b1d12] selection:bg-emerald-600 selection:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <header className="border-b border-[rgba(59,29,18,.16)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <Link href="/" className="font-display text-[19px] font-bold tracking-tight">
            Restro<em className="italic text-[#c0392b]">Control</em>
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-4 text-[13px] font-semibold text-[#7a5138]">
            <Link href="/pricing" className="hover:text-[#3b1d12]">Pricing</Link>
            <Link href="/about" className="hidden sm:block hover:text-[#3b1d12]">About</Link>
            <Link href="/login" className="hover:text-[#3b1d12]">Sign in</Link>
            <Link href="/signup" className="rounded-full bg-[#c0392b] px-4 py-2 text-[#fff8ee] hover:bg-[#a32f23]">Free trial</Link>
          </nav>
        </div>
      </header>

      <main id="main-content">
        <section className="mx-auto max-w-3xl px-6 pb-10 pt-14 text-center sm:pt-20">
          <p className="text-[11px] font-semibold uppercase tracking-[3px] text-[#c0392b]">Jaipur · restaurant POS</p>
          <h1 className="font-display mt-4 text-[clamp(2.2rem,6vw,3.8rem)] font-medium leading-[1.05] tracking-tight">
            What a cafe POS really costs in Jaipur,<br className="hidden sm:block" /> <span className="italic text-[#c0392b]">line by line.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-relaxed text-[#7a5138]">
            One outlet is ₹499 plus 18% GST, which is ₹588.82 a month. Unlimited outlets is ₹699 plus GST, which is
            ₹824.82 a month. A 14-day trial with no card, UPI payment, and the limits written down instead of left out.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c0392b] px-7 py-3.5 text-[15px] font-bold text-[#fff8ee] shadow-[0_14px_34px_rgba(59,29,18,.14)] hover:bg-[#a32f23]">
              Start 14-day free trial
            </Link>
            <Link href="/pricing" className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[rgba(59,29,18,.16)] px-7 py-3.5 text-[15px] font-bold text-[#3b1d12]">
              See the plans
            </Link>
          </div>
        </section>

        <section aria-label="Quick facts" className="mx-auto grid max-w-[760px] grid-cols-2 gap-2.5 px-6 pb-12 sm:grid-cols-4">
          {[
            { label: '1 outlet, all-in', value: '₹588.82/mo', accent: true },
            { label: 'Unlimited outlets', value: '₹824.82/mo' },
            { label: 'Free trial', value: '14 days' },
            { label: 'Card at signup', value: 'None' },
          ].map((s) => (
            <div key={s.label} className="rounded-[14px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] px-3.5 py-3">
              <span className="block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#7a5138]">{s.label}</span>
              <b className={`mt-1 block text-[17px] font-bold sm:text-[20px] ${s.accent ? 'text-[#c0392b]' : 'text-[#3b1d12]'}`}>{s.value}</b>
            </div>
          ))}
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-4xl">The monthly cost, line by line</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#7a5138]">
            RestroControl charges 18% GST on top of the plan price, so the number that leaves your account is the
            total column, not the headline. These are the only two plans on sale right now.
          </p>
          <div className="mt-6 space-y-3 sm:hidden">
            {COSTS.map((row) => (
              <div key={row.plan} className="rounded-[18px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-4">
                <h3 className="text-[15px] font-bold text-[#3b1d12]">{row.plan}</h3>
                <p className="mt-1 text-[12px] text-[#7a5138]">{row.note}</p>
                <dl className="mt-3 space-y-1.5 text-[13px]">
                  <div className="flex justify-between gap-3"><dt className="text-[#7a5138]">Base</dt><dd className="font-semibold text-[#3b1d12]">{row.base}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-[#7a5138]">GST 18%</dt><dd className="font-semibold text-[#3b1d12]">{row.gst}</dd></div>
                  <div className="flex justify-between gap-3 border-t border-[rgba(59,29,18,.12)] pt-1.5"><dt className="font-semibold text-[#3b1d12]">Total / month</dt><dd className="font-bold text-[#c0392b]">{row.total}</dd></div>
                  <div className="flex justify-between gap-3"><dt className="text-[#7a5138]">12 months</dt><dd className="font-semibold text-[#3b1d12]">{row.year}</dd></div>
                </dl>
              </div>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-[22px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] sm:block">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead className="border-b border-[rgba(59,29,18,.16)] text-[11px] uppercase tracking-[1.5px] text-[#7a5138]">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Plan</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Base</th>
                  <th scope="col" className="px-5 py-4 font-semibold">GST 18%</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Total / month</th>
                  <th scope="col" className="hidden px-5 py-4 font-semibold md:table-cell">12 months</th>
                </tr>
              </thead>
              <tbody>
                {COSTS.map((row) => (
                  <tr key={row.plan} className="border-b border-[rgba(59,29,18,.08)] last:border-0">
                    <th scope="row" className="px-5 py-4 text-left">
                      <span className="block font-bold text-[#3b1d12]">{row.plan}</span>
                      <span className="mt-1 block text-[12px] font-normal text-[#7a5138]">{row.note}</span>
                    </th>
                    <td className="px-5 py-4 text-[#7a5138]">{row.base}</td>
                    <td className="px-5 py-4 text-[#7a5138]">{row.gst}</td>
                    <td className="px-5 py-4 font-bold text-[#c0392b]">{row.total}</td>
                    <td className="hidden px-5 py-4 text-[#7a5138] md:table-cell">{row.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[13px] leading-6 text-[#7a5138]">
            Prices are per month. The trial costs nothing and does not start a subscription. The ₹699 app + website
            and ₹999 app + website with 2+ outlets plans are upcoming and cannot be bought yet.
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-4xl">What ₹588.82 a month gets you</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#7a5138]">
            One price covers the counter, the kitchen and the stock room. Staff accounts and monthly orders are not
            capped on either plan.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED.map((f) => (
              <div key={f.title} className="rounded-[22px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-5 shadow-[0_14px_34px_rgba(59,29,18,.14)]">
                <h3 className="flex items-start gap-2 text-[15px] font-bold text-[#3b1d12]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#c0392b]" /> {f.title}
                </h3>
                <p className="mt-2 text-[13px] leading-6 text-[#7a5138]">{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-4xl">What it does not include</h2>
          <p className="mt-4 max-w-3xl text-[15px] leading-7 text-[#7a5138]">
            A price is only useful if you know what is outside it. These are the honest limits today.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {LIMITS.map((l) => (
              <li key={l.title} className="rounded-[18px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-4">
                <h3 className="flex items-start gap-2 text-[14px] font-bold text-[#3b1d12]">
                  <CircleSlash className="mt-0.5 h-4 w-4 shrink-0 text-[#7a5138]" /> {l.title}
                </h3>
                <p className="mt-1.5 pl-6 text-[13px] leading-6 text-[#7a5138]">{l.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-4xl">How paying works, step by step</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-[22px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#c0392b] text-[13px] font-bold text-[#fff8ee]">{i + 1}</span>
                <h3 className="mt-3 text-[14px] font-bold text-[#3b1d12]">{s.title}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-[#7a5138]">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <div className="rounded-[22px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">Trial, cancellation and refund, in plain words</h2>
            <ul className="mt-4 space-y-3 text-[14px] leading-7 text-[#7a5138]">
              <li><strong className="text-[#3b1d12]">Trial:</strong> 14 days from signup, no card, full features. When it ends, access pauses until a plan is paid for; your restaurant data stays in the account.</li>
              <li><strong className="text-[#3b1d12]">Cancel:</strong> from your account. Access ends immediately, not at the end of the paid month.</li>
              <li><strong className="text-[#3b1d12]">Refund:</strong> 80% of the latest payment if you ask within 7 days of that payment. A feedback form comes first, and the refund is issued within 24 hours of the form being submitted. Earlier payments are not refunded.</li>
              <li><strong className="text-[#3b1d12]">No autopay:</strong> nothing is charged in the background. Each month is a payment you make yourself.</li>
            </ul>
            <p className="mt-4 text-[13px] leading-6 text-[#7a5138]">
              The full wording is on the <Link href="/refunds" className="font-semibold text-[#c0392b] underline underline-offset-4">cancellation and refunds page</Link> and the <Link href="/terms" className="font-semibold text-[#c0392b] underline underline-offset-4">terms page</Link>.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <h2 className="font-display text-2xl font-medium tracking-tight sm:text-4xl">Questions a cafe owner actually asks</h2>
          <div className="mt-6 max-w-3xl space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-[22px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-5">
                <summary className="cursor-pointer text-[15px] font-bold text-[#3b1d12]">{f.q}</summary>
                <p className="mt-3 text-[13px] leading-6 text-[#7a5138]">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8">
          <div className="rounded-[22px] border border-[rgba(59,29,18,.16)] bg-[#fff8ee] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium tracking-tight">Made in Jaipur, sold without a sales call</h2>
            <p className="mt-3 max-w-2xl text-[14px] leading-7 text-[#7a5138]">
              RestroControl is built by Mystify me in Jaipur. There is no demo call to book: start the trial, put your
              menu in, and pay only if it earns its place at your counter.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link href="/signup" className="inline-flex items-center gap-2 rounded-full bg-[#c0392b] px-6 py-3 text-[14px] font-bold text-[#fff8ee] hover:bg-[#a32f23]">
                Start the free trial <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="text-[14px] font-semibold text-[#c0392b] underline underline-offset-4">Ask a question first</Link>
            </div>
            <address className="mt-6 text-[13px] not-italic leading-6 text-[#7a5138]">
              Mystify me · B-297, Janta Colony, Adarsh Nagar, Jaipur, Rajasthan 302004 ·{' '}
              <a href="mailto:mehuljhabak10@gmail.com" className="font-semibold text-[#c0392b] underline underline-offset-4">mehuljhabak10@gmail.com</a>{' '}
              · <a href="tel:+918209951190" className="font-semibold text-[#c0392b] underline underline-offset-4">+91 82099 51190</a>
            </address>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

// Help articles. Each one answers a question a freelancer asks before choosing a reminder tool.
// Rules: no invented numbers, prices, reviews or competitor claims. `answer` must be 40-60 words
// (checked at build time in generate-seo.mjs). Body HTML is trusted, written here.

export const GUIDES = [
  {
    slug: 'invoice-payment-reminder-email-template',
    title: 'Invoice Payment Reminder Email Templates',
    description:
      'Copy-and-paste invoice payment reminder emails: a heads-up before the due date, then polite, firm and final notices, and what each should say.',
    h1: 'What should an invoice payment reminder email say?',
    published: '2026-12-20',
    modified: '2026-12-22',
    answer:
      'A good payment reminder is short and specific. It names the invoice number, the amount, the due date and how to pay, in a calm, businesslike tone. Send a heads-up before the due date, then a polite, a firm and a final reminder after it, each a little more direct than the last.',
    body: `
<h2>1. Heads-up, 3 days before the due date</h2>
<blockquote><p><strong>Subject:</strong> Invoice {number} is due on {due date}</p>
<p>Hi {client name},<br>A quick note that invoice {number} for {amount} is due on {due date}. You can pay here: {payment link}.<br>Thanks,<br>{your name}</p></blockquote>

<h2>2. Polite reminder, 1 to 3 days after the due date</h2>
<blockquote><p><strong>Subject:</strong> Reminder: invoice {number}</p>
<p>Hi {client name},<br>Invoice {number} for {amount} was due on {due date}. It may have slipped through, so I'm sending a reminder. Payment link: {payment link}.<br>Let me know if anything is holding it up.<br>{your name}</p></blockquote>

<h2>3. Firm reminder, about 7 days after</h2>
<blockquote><p><strong>Subject:</strong> Invoice {number} is {days overdue} days overdue</p>
<p>Hi {client name},<br>Invoice {number} for {amount} is now {days overdue} days past its due date of {due date}. Please pay today using {payment link}, or reply with the date you will pay.<br>{your name}</p></blockquote>

<h2>4. Final notice, about 14 days after</h2>
<blockquote><p><strong>Subject:</strong> Final notice: invoice {number}</p>
<p>Hi {client name},<br>This is a final reminder for invoice {number}, {amount}, due {due date}. If I do not receive payment by {date}, I will {pause work / apply the late fee in our agreement}. Pay here: {payment link}.<br>{your name}</p></blockquote>

<h2>Tips that help</h2>
<ul>
<li>Put the amount, due date and a way to pay in every email, so the client can pay without replying.</li>
<li>Only mention a late fee or a work pause if it is in your contract or terms.</li>
<li>If the client paid part of the invoice, quote the remaining balance, not the original total.</li>
<li>Stop sending as soon as the invoice is paid.</li>
</ul>`,
    faq: [
      {
        q: 'Should the first reminder go out before the due date?',
        a: 'It can. A short heads-up a few days before the due date helps clients who simply forgot, and it keeps the tone friendly.',
      },
      {
        q: 'Should I mention a late fee in the reminder?',
        a: 'Only if the fee is already in your contract or invoice terms. Mention it in the later reminders, not the first.',
      },
    ],
    related: ['how-to-chase-a-late-paying-client', 'how-often-to-send-invoice-reminders'],
  },
  {
    slug: 'how-to-chase-a-late-paying-client',
    title: 'How to Chase a Late-Paying Client Politely',
    description:
      'A simple step-by-step schedule for freelancers and small agencies to follow up on unpaid invoices without damaging the client relationship.',
    h1: 'How do I chase a late-paying client politely?',
    published: '2026-12-20',
    modified: '2026-12-22',
    answer:
      'Follow a fixed schedule instead of deciding each time. Send a heads-up before the due date, a polite reminder a few days after it, a firmer one about a week later, and a final notice that states the consequence from your terms. Always include the amount and a way to pay.',
    body: `
<h2>Step 1: Set the terms before the work starts</h2>
<p>Write the payment due date and any late fee on the invoice or contract. A reminder is easier to send when the client already agreed to the date.</p>

<h2>Step 2: Make paying easy</h2>
<p>Put a payment link, UPI ID, bank details or QR code in the invoice and in every reminder. Many late payments happen because the client cannot find how to pay.</p>

<h2>Step 3: Follow a fixed schedule</h2>
<ol>
<li><strong>Before the due date:</strong> a short heads-up.</li>
<li><strong>1 to 3 days late:</strong> a polite reminder that assumes it was a slip.</li>
<li><strong>About 7 days late:</strong> a firmer message asking for payment or a payment date.</li>
<li><strong>About 14 days late:</strong> a final notice that states the consequence in your terms.</li>
</ol>
<p>The <a href="/guides/invoice-payment-reminder-email-template">email templates</a> show what to write at each step.</p>

<h2>Step 4: Handle partial payments clearly</h2>
<p>If the client pays part of the invoice, thank them and ask for the remaining balance by name and amount. See <a href="/guides/client-paid-part-of-invoice">what to do when a client pays only part of an invoice</a>.</p>

<h2>Step 5: Know when to stop emailing</h2>
<p>If the final notice gets no reply, call the client, pause further work if your terms allow it, and consider a formal letter or legal advice for larger amounts.</p>`,
    faq: [
      {
        q: 'How long should I wait before the first reminder?',
        a: 'You can send a heads-up before the due date. After it, one to three days is usually enough to assume the invoice was missed rather than refused.',
      },
      {
        q: 'What if the client ignores every reminder?',
        a: 'Call them, pause further work if your terms allow it, and for larger amounts consider a formal letter or legal advice.',
      },
    ],
    related: ['invoice-payment-reminder-email-template', 'how-often-to-send-invoice-reminders'],
  },
  {
    slug: 'how-often-to-send-invoice-reminders',
    title: 'How Often to Send Invoice Payment Reminders',
    description:
      'A simple reminder schedule for unpaid invoices: when to send the heads-up, the polite, firm and final reminders, and when to stop.',
    h1: 'How often should I send invoice payment reminders?',
    published: '2026-12-22',
    modified: '2026-12-22',
    answer:
      'A common pattern is one heads-up a few days before the due date, then reminders at roughly 1 to 3 days, 7 days and 14 days after it. Space them out so the client does not feel nagged, and stop the moment the invoice is paid. Adjust the gaps to your payment terms.',
    body: `
<h2>A simple schedule</h2>
<table>
<thead><tr><th>When</th><th>Tone</th><th>What it does</th></tr></thead>
<tbody>
<tr><td>A few days before the due date</td><td>Friendly</td><td>Reminds clients who forgot, with the payment details ready.</td></tr>
<tr><td>1 to 3 days after</td><td>Polite</td><td>Assumes the invoice slipped through.</td></tr>
<tr><td>About 7 days after</td><td>Firm</td><td>Asks for payment or a date you can plan around.</td></tr>
<tr><td>About 14 days after</td><td>Final</td><td>States the consequence from your terms.</td></tr>
</tbody>
</table>

<h2>Why spacing matters</h2>
<p>Reminders sent every day feel like pressure and can damage a good client relationship. Reminders sent too rarely let the invoice drift. A fixed gap gives the client time to act and gives you a clear point to escalate.</p>

<h2>Adjust to your terms</h2>
<p>If you invoice on 7-day terms, tighten the gaps. If your clients are large companies with slow approval, a longer gap before the firm reminder can fit better. The tone matters more than the exact day.</p>

<h2>Stop when the invoice is paid</h2>
<p>A reminder that arrives after payment looks careless. If a client pays part of the invoice, change the next reminder to quote only the balance. <a href="/">PayNudge</a> lets you set the day offset for each step and stops reminders when the invoice is marked paid.</p>`,
    faq: [
      {
        q: 'Can I send more than four reminders?',
        a: 'You can, but after a final notice the next step is usually a phone call or a formal letter, not another email.',
      },
      {
        q: 'Should the schedule be the same for every client?',
        a: 'Not necessarily. A long-term client may get a softer schedule, a new client a stricter one. Keep the same rules for similar clients so it stays fair.',
      },
    ],
    related: ['how-to-chase-a-late-paying-client', 'automatic-vs-manual-invoice-reminders'],
  },
  {
    slug: 'upi-payment-reminder-for-invoices',
    title: 'Invoice Payment Reminders With UPI',
    description:
      'How freelancers in India can include a UPI ID or QR code in invoice reminders so clients can pay in seconds, plus what to add for clients abroad.',
    h1: 'How do I send invoice payment reminders with UPI?',
    published: '2026-12-22',
    modified: '2026-12-22',
    answer:
      'Put your UPI ID or a UPI QR code inside every reminder, so the client can pay from any UPI app in seconds without asking you for details. PayNudge can show UPI, bank transfer, a Stripe link and a QR code together in the same reminder email.',
    body: `
<h2>What to include in the reminder</h2>
<ul>
<li>The invoice number, the amount and the due date.</li>
<li>Your UPI ID, written out so it can be copied.</li>
<li>A UPI QR code for clients who open the email on a laptop and pay from their phone.</li>
<li>A line asking the client to put the invoice number in the payment note, so you can match the payment.</li>
</ul>

<h2>Why it speeds up payment</h2>
<p>A reminder that says "please pay" makes the client search for your details. A reminder that already contains the UPI ID and QR code turns the reminder into the payment step.</p>

<h2>Clients outside India</h2>
<p>UPI mainly works for clients paying in India. For foreign clients, add a Stripe Payment Link or your bank transfer details. PayNudge lets you turn on several methods at once and shows each in its own block, so one email works for both kinds of client.</p>

<h2>Recording the payment</h2>
<p>When a UPI or bank payment reaches your account, record it against the invoice so reminders stop. If the client paid only part, record that amount and later reminders quote the remaining balance.</p>

<p><a href="/signup">Try PayNudge free during the beta</a> to send reminders that carry your payment options.</p>`,
    faq: [
      {
        q: 'Can one reminder show both UPI and a Stripe link?',
        a: 'Yes. In PayNudge you can enable Stripe, UPI, bank transfer and a QR code together, and each appears in its own block in the email.',
      },
      {
        q: 'Do I need a Stripe account to use PayNudge?',
        a: 'No. Stripe is optional. You can use UPI, bank transfer or a QR code alone.',
      },
    ],
    related: ['client-paid-part-of-invoice', 'automatic-vs-manual-invoice-reminders'],
  },
  {
    slug: 'client-paid-part-of-invoice',
    title: 'What to Do When a Client Part-Pays an Invoice',
    description:
      'How to handle a partial payment on an invoice: record it, thank the client, and ask for the remaining balance without confusing anyone.',
    h1: 'What should I do when a client pays only part of an invoice?',
    published: '2026-12-22',
    modified: '2026-12-22',
    answer:
      'Record the payment, thank the client, and ask for the remaining balance by amount and date. Do not resend the original total, because it makes the client think you ignored what they paid. PayNudge records partial payments and its reminders quote only the amount still due.',
    body: `
<h2>Step by step</h2>
<ol>
<li><strong>Record the payment</strong> against the invoice with the date and the amount received.</li>
<li><strong>Thank the client</strong> briefly. It confirms you received it.</li>
<li><strong>State the remaining balance</strong> as a number, not as "the rest".</li>
<li><strong>Give a new date</strong> for the balance, or keep the original due date if the terms are unchanged.</li>
<li><strong>Keep the reminders going</strong>, but quote the balance in each one.</li>
</ol>

<h2>Example message</h2>
<blockquote><p>Hi {client name},<br>Thank you for the payment of {amount paid} on invoice {number}. The remaining balance is {amount due}, due on {date}. You can pay here: {payment link}.<br>{your name}</p></blockquote>

<h2>Common mistakes</h2>
<ul>
<li>Sending the original total again, which looks like the payment was ignored.</li>
<li>Stopping reminders because "some money came in", so the balance is forgotten.</li>
<li>Not saying which invoice the payment was for.</li>
</ul>

<h2>How PayNudge handles it</h2>
<p>You can record one or more payments on an invoice. The status changes to partially paid, and the reminder emails reflect the amount still due instead of the original total.</p>`,
    faq: [
      {
        q: 'Should I stop reminders after a partial payment?',
        a: 'No. Keep them going, but change them to quote only the remaining balance.',
      },
      {
        q: 'Can a client make several partial payments?',
        a: 'Yes. Record each payment as it arrives. The balance goes down each time until the invoice is paid.',
      },
    ],
    related: ['how-to-chase-a-late-paying-client', 'upi-payment-reminder-for-invoices'],
  },
  {
    slug: 'automatic-vs-manual-invoice-reminders',
    title: 'Automatic vs Manual Invoice Reminders',
    description:
      'Should freelancers send invoice reminders by hand, use their invoicing software, or a reminder tool? A plain comparison of the three options.',
    h1: 'Should I send invoice reminders by hand or automatically?',
    published: '2026-12-22',
    modified: '2026-12-22',
    answer:
      'Sending by hand costs little at first but depends on you remembering, and the awkward ones get delayed. Automatic reminders follow a fixed schedule and stop when the invoice is paid. If you already invoice elsewhere, a tool like PayNudge adds the follow-up without replacing your invoicing.',
    body: `
<h2>The three common options</h2>
<table>
<thead><tr><th></th><th>By hand</th><th>Inside invoicing software</th><th>A reminder tool like PayNudge</th></tr></thead>
<tbody>
<tr><td>Setup</td><td>None</td><td>Part of the software you already use</td><td>Add each invoice you sent and set the schedule</td></tr>
<tr><td>Consistency</td><td>Depends on your memory</td><td>Follows the software's schedule</td><td>Follows your own schedule</td></tr>
<tr><td>Works with invoices from elsewhere</td><td>Yes</td><td>Usually only its own invoices</td><td>Yes. You invoice however you already do</td></tr>
<tr><td>Tone and timing</td><td>Fully yours</td><td>Depends on the software</td><td>Editable subject, body and timing per step</td></tr>
</tbody>
</table>

<h2>When doing it by hand is fine</h2>
<p>If you send a few invoices a month and rarely chase, a calendar reminder and a saved template may be enough.</p>

<h2>When to automate</h2>
<p>If you invoice many clients, chase often, or avoid the awkward emails, a fixed schedule removes the guesswork. It also keeps the tone consistent, so the first reminder is polite and the last is clear.</p>

<h2>What PayNudge does and does not do</h2>
<p>PayNudge tracks invoices you have already sent and emails reminders before and after the due date. It is not an invoicing or accounting app, so it does not create invoices. It is free during the beta. <a href="/signup">Join the beta</a>.</p>`,
    faq: [
      {
        q: 'Does PayNudge replace my invoicing software?',
        a: 'No. You keep invoicing the way you already do. PayNudge only tracks due dates and payment status and sends the follow-up.',
      },
      {
        q: 'Can automatic reminders damage a client relationship?',
        a: 'Not if the tone starts friendly and escalates only as the invoice gets later. Review the wording of each step before you turn them on.',
      },
    ],
    related: ['how-often-to-send-invoice-reminders', 'upi-payment-reminder-for-invoices'],
  },
]

import { BlogHtml } from "@/components/BlogHtml";

export const faqs = [
  {
    question: "What is advertising tracking?",
    answer: "It's the setup that links each ad click to what the visitor does on your site, using pixels, analytics events, and tagged links, so you can measure cost per signup or sale instead of only clicks.",
  },
  {
    question: "Do I need the Conversions API if I already have the Meta Pixel?",
    answer: "The pixel is enough to start, but the Conversions API recovers events that browsers block. If you add it, share one event ID between browser and server events so Meta can deduplicate them.",
  },
  {
    question: "What are UTM parameters?",
    answer: "They're tags on the end of a link (source, medium, campaign, and content) that tell GA4 where a visit came from. Use the same lowercase format on every paid link.",
  },
  {
    question: "How long before GA4 conversions show up in Google Ads?",
    answer: "It can take a day or two after you link the accounts and import the key event, so set it up before launch day.",
  },
  {
    question: "What is Meta Pixel Helper?",
    answer: "It's Meta's Chrome extension for checking that your pixel fires the right events once per action, and it's worth running every time you add a page or an event.",
  },
  {
    question: "Can I send marketing emails from my main inbox?",
    answer: "For small volume, probably. Once you pass about 50 sends a day I'd move to a separate warmed-up inbox so your everyday email isn't the one that ends up in spam.",
  },
] as const;

export const html = `<nav class="blog-toc" aria-label="On this page">
  <p>On this page</p>
  <ol>
    <li><a href="#what-does-advertising-tracking-setup-include-before-you-run-ads">What does advertising tracking setup include before you run ads?</a></li>
    <li><a href="#how-do-you-set-up-google-search-console-before-running-ads">How do you set up Google Search Console before running ads?</a></li>
    <li><a href="#where-should-your-blog-live-so-advertising-and-search-work-together">Where should your blog live so advertising and search work together?</a></li>
    <li><a href="#how-do-you-set-up-the-meta-pixel-on-a-single-page-app">How do you set up the Meta Pixel on a single-page app?</a></li>
    <li><a href="#do-you-need-the-conversions-api-as-well-as-the-meta-pixel">Do you need the Conversions API as well as the Meta Pixel?</a></li>
    <li><a href="#how-do-you-check-the-meta-pixel-with-meta-pixel-helper">How do you check the Meta Pixel with Meta Pixel Helper?</a></li>
    <li><a href="#how-do-you-set-up-ga4-conversion-tracking-for-ads">How do you set up GA4 conversion tracking for ads?</a></li>
    <li><a href="#what-are-utm-parameters-and-what-format-should-paid-traffic-use">What are UTM parameters and what format should paid traffic use?</a></li>
    <li><a href="#how-do-you-get-your-email-ready-before-the-ad-traffic-arrives">How do you get your email ready before the ad traffic arrives?</a></li>
    <li><a href="#what-should-you-check-the-day-before-launch">What should you check the day before launch?</a></li>
    <li><a href="#faq">Advertising tracking questions founders ask</a></li>
  </ol>
</nav>

<p>The most expensive mistake in paid advertising is also the easiest one to make, which is spending your first dollars before your website can tell you which ad produced which signup. Once the money is gone you can't get that data back, and a pixel that wasn't installed yet can't go back and collect the visitors you already paid for.</p>

<p>This week I put together a setup list for a client launching in January, and this post is that list rewritten for any founder getting ready for a first paid campaign in 2027. It covers Search Console, the Meta Pixel, GA4, UTM tags, and your email tool in the order I'd set them up, and by the end you'll know exactly what needs to be working before the first ad goes live.</p>

<p>I'm writing this for founders who run their own launch or manage an agency, because both need the same thing: a site where every signup can be traced back to its source within a few minutes. If all you have is a landing page and a waitlist form you still need every step below, just in a smaller version.</p>

<h3 id="what-does-advertising-tracking-setup-include-before-you-run-ads">What does advertising tracking setup include before you run ads?</h3>

<p>Advertising tracking is the setup that connects every ad click to what the visitor does next on your site, so you can see cost per signup instead of only clicks. For a launch it comes down to seven pieces, and the order matters because the early ones feed the later ones.</p>

<div class="table-wrap">
<table>
<thead>
<tr>
<th scope="col">Step</th>
<th scope="col">Piece</th>
<th scope="col">Where you do it</th>
<th scope="col">You're done when</th>
</tr>
</thead>
<tbody>
<tr>
<td>1</td>
<td>Search Console</td>
<td>Google Search Console</td>
<td>Your URL-prefix property is verified and your sitemap is submitted</td>
</tr>
<tr>
<td>2</td>
<td>Content home</td>
<td>Your site</td>
<td>Your blog lives in a subfolder like /learn/</td>
</tr>
<tr>
<td>3</td>
<td>Meta Pixel</td>
<td>Events Manager and your site's head</td>
<td>PageView and your signup event each show up once in Test Events</td>
</tr>
<tr>
<td>4</td>
<td>Conversions API</td>
<td>Your server</td>
<td>Browser and server events share one event ID</td>
</tr>
<tr>
<td>5</td>
<td>GA4</td>
<td>GA4 Admin</td>
<td>Signup is a key event and the property is linked to Google Ads</td>
</tr>
<tr>
<td>6</td>
<td>UTM format</td>
<td>Every ad link</td>
<td>One naming scheme is written down and used everywhere</td>
</tr>
<tr>
<td>7</td>
<td>Email</td>
<td>Your email tool</td>
<td>Your sending subdomain is verified and your flows are tested</td>
</tr>
</tbody>
</table>
</div>

<p>If you have to cut something for time, protect the Meta Pixel and the GA4 key event, because those two feed your ad platforms the signal they optimize toward.</p>

<h3 id="how-do-you-set-up-google-search-console-before-running-ads">How do you set up Google Search Console before running ads?</h3>

<p>Search Console is where you'll watch how Google sees your site while paid traffic comes in, and it's where you clean up bad inbound links before they get in your way. Search Console doesn't affect how your ads run, but it gives you the organic baseline to compare against and a way to track improvement over time. Set up the right kind of property from the start, because changing it later wastes a day.</p>

<ol>
  <li>Create a URL-prefix property for your main address (for example https://yourdomain.com/) instead of a Domain-only property. If it doesn't exist yet, whoever manages your DNS can verify it with a DNS record.</li>
  <li>Give whoever runs your marketing Owner access instead of Restricted. Google's disavow tool only works with Owner access on a URL-prefix property, and you don't want to learn that the week before launch.</li>
  <li>If spam domains are linking to your site, upload a disavow file that targets those and leaves your real PR and directory links alone. The client I mentioned had exactly this problem, so we prepared the file before launch.</li>
  <li>Submit your sitemap and run indexing checks on your landing pages, so you know Google can see the pages your ads and content point to.</li>
</ol>

<h3 id="where-should-your-blog-live-so-advertising-and-search-work-together">Where should your blog live so advertising and search work together?</h3>

<p>If you plan to publish content alongside your ads, put it in a subfolder on your main domain, like yourdomain.com/learn/, instead of a subdomain like blog.yourdomain.com. That's what I recommend because everything you publish then builds on the one domain you're already investing in, and the path itself can be learn, blog, or resources as long as you pick one and stick with it.</p>

<p>You'll also need to confirm how your site ships, since a custom React app usually needs a developer to add the new section. The last decision is how approvals work, meaning whether you review every topic before it's written or only the first batch before letting it run. For the client I mentioned the plan is one post a day with a backlink on roughly every other post, all written from approved Brand DNA so the posts match the product, pricing, and features.</p>

<h3 id="how-do-you-set-up-the-meta-pixel-on-a-single-page-app">How do you set up the Meta Pixel on a single-page app?</h3>

<p>If your site is a single-page app, the page doesn't fully reload when someone clicks around, so a pixel that only fires on first load will miss most of what happens after. It has to fire on route changes and on form success, and it needs to be live before you scale spend because the audience you retarget later only starts building the day the pixel does.</p>

<ol>
  <li>In Meta Events Manager, create a Pixel for your domain, or open the existing one if you already have it.</li>
  <li>Add the Pixel base code to the site's persistent head, which in a Vite or React build is usually index.html. Google Tag Manager works too if you already use it, but a direct install is simpler when you don't.</li>
  <li>Fire PageView on every route change in your router instead of only on the first page load.</li>
  <li>On a successful signup, fire the Lead event, and add CompleteRegistration if it fits the moment they finish signing up. Trigger it on form success and never on the button click, because a click doesn't mean the signup went through.</li>
  <li>In Business Manager, verify your domain with a DNS TXT record or a root HTML file.</li>
  <li>Test everything before the first ad runs, using the steps in the Pixel Helper section below.</li>
</ol>

<h3 id="do-you-need-the-conversions-api-as-well-as-the-meta-pixel">Do you need the Conversions API as well as the Meta Pixel?</h3>

<p>The Conversions API sends the same events from your server straight to Meta, so you still capture them when a browser blocks the pixel. When you run both, send the same event name and the same event ID from the browser and from the server, because Meta uses that ID to deduplicate them and without it a single signup can show up twice.</p>

<p>My honest answer is pixel first and server side second. The server-side setup is the fiddly part, and if you're working with an ads agency it's reasonable to let them own it, as long as it's on their launch checklist with a date next to it.</p>

<h3 id="how-do-you-check-the-meta-pixel-with-meta-pixel-helper">How do you check the Meta Pixel with Meta Pixel Helper?</h3>

<p>Meta Pixel Helper is Meta's Chrome browser extension, and I'd run it every time you add a landing page or a new event.</p>

<ol>
  <li>Install the extension, open your site, and click through your key pages, then confirm PageView fires once on each route.</li>
  <li>Complete a test signup and confirm Lead (and CompleteRegistration if you use it) fires once.</li>
  <li>Open the Test Events tool in Events Manager, enter your site address and confirm PageView and your signup events arrive within a few minutes.</li>
  <li>Look for duplicates. Multiple events for one action will ruin your data and muddle attribution, and the usual causes are a pixel installed in two places (index.html and Tag Manager, for example) or an event fired on both the click and the success.</li>
</ol>

<p>Repeat this every time you build a new landing page or add an event, because that's when pixels quietly break.</p>

<h3 id="how-do-you-set-up-ga4-conversion-tracking-for-ads">How do you set up GA4 conversion tracking for ads?</h3>

<p>If your site already loads a GA4 tag you probably don't need a new property, but confirm it's the one you want to use before anything else. Then work through these in order:</p>

<ol>
  <li>Confirm the Google tag fires on every route, including in-app navigation.</li>
  <li>Create an event for signup or waitlist completion and mark it as a key event in Admin under Events.</li>
  <li>If you'll run Google Ads, link GA4 to your Ads account (Tools, then Data manager, then Connect product), turn on auto-tagging and import that key event as a conversion. It can take a day or two to show up, so do this early.</li>
  <li>In Admin under Data collection, turn on Google signals if you're comfortable with it, since it helps with cross-device reporting.</li>
  <li>In Admin, under Data display, open Events, then Attribution settings. Review the reporting model, which channels can get credit and the lookback window, then save.</li>
  <li>Give your marketer or agency Analyst access on the property, which lets them check reporting and attribution without touching your settings.</li>
</ol>

<h3 id="what-are-utm-parameters-and-what-format-should-paid-traffic-use">What are UTM parameters and what format should paid traffic use?</h3>

<p>UTM parameters are tags you add to the end of a link so GA4 knows where a visitor came from. If every ad uses a different naming style your reports split into rows nobody can compare, so pick one format and use it on every paid link across Meta, Reddit, Google, and anything else.</p>

<div class="table-wrap">
<table>
<thead>
<tr>
<th scope="col">Parameter</th>
<th scope="col">What it holds</th>
<th scope="col">Example</th>
</tr>
</thead>
<tbody>
<tr>
<td>utm_source</td>
<td>The platform</td>
<td>meta, reddit, or google</td>
</tr>
<tr>
<td>utm_medium</td>
<td>The channel type</td>
<td>paid</td>
</tr>
<tr>
<td>utm_campaign</td>
<td>The campaign</td>
<td>jan-launch</td>
</tr>
<tr>
<td>utm_content</td>
<td>The ad or creative</td>
<td>founder-video-1</td>
</tr>
</tbody>
</table>
</div>

<p>A finished link then looks like <span style="overflow-wrap:anywhere">https://yourdomain.com/?utm_source=meta&amp;utm_medium=paid&amp;utm_campaign=jan-launch&amp;utm_content=founder-video-1</span>. Keep every value lowercase, because GA4 treats Meta and meta as two different sources.</p>

<h3 id="how-do-you-get-your-email-ready-before-the-ad-traffic-arrives">How do you get your email ready before the ad traffic arrives?</h3>

<p>Paid traffic gets you the signup and email is what turns that signup into a customer, so the follow-up has to be live before the first click. I use <a href="https://nitrosend.com/?via=nik" target="_blank" rel="noopener noreferrer">Nitrosend</a> for this (<a href="https://nitrosend.com/?via=nik" target="_blank" rel="noopener noreferrer">https://nitrosend.com/?via=nik</a>), though the steps are the same in any email tool.</p>

<ol>
  <li>Create an account and let the tool build your brand kit from your website.</li>
  <li>Connect a sending subdomain such as send.yourdomain.com and add the DNS records the tool gives you, because sending from your own domain lands in inboxes more reliably than the default address.</li>
  <li>If you'll send more than about 50 emails a day, use a separate warmed-up inbox just for marketing instead of your main one. Email reputation is easy to lose and slow to rebuild, and a large list makes that risk real, so your everyday email shouldn't be the one taking it.</li>
  <li>Import your signup list as a CSV with an email column.</li>
  <li>Build one flow for each segment of your list, triggered when someone is added to the list, with a pre-welcome, a welcome, and a follow-up email and waits between each step. Test it on yourself before you turn it on.</li>
  <li>Once the list is in, run a campaign to people who signed up earlier and haven't converted yet.</li>
</ol>

<h3 id="what-should-you-check-the-day-before-launch">What should you check the day before launch?</h3>

<p>Run this list the day before your first ad goes live, and treat any unchecked box as a reason to wait.</p>

<ul>
  <li>Search Console has a verified URL-prefix property and a submitted sitemap.</li>
  <li>Pixel Helper shows PageView once per route.</li>
  <li>A test signup fires Lead once and appears in Test Events.</li>
  <li>GA4 records the signup as a key event.</li>
  <li>If you're running Google Ads, the link, auto-tagging, and conversion import are all on.</li>
  <li>Every ad link carries your UTM format.</li>
  <li>Your sending domain is verified and the welcome flow works when you test it on yourself.</li>
</ul>

<p>My decision rule is to click one of your own tagged ads or links and sign up with a test email, then look for that signup in Meta Test Events and in GA4 with the right source. If you can't find it within a few minutes, don't spend yet. This setup also assumes your goal is signups, so if you sell products you'd swap Lead for Purchase and the same checks apply.</p>

<section class="blog-faq">
  <h2 id="faq">Advertising tracking questions founders ask</h2>
  <h3>What is advertising tracking?</h3>
  <p>It's the setup that links each ad click to what the visitor does on your site, using pixels, analytics events, and tagged links, so you can measure cost per signup or sale instead of only clicks.</p>
  <h3>Do I need the Conversions API if I already have the Meta Pixel?</h3>
  <p>The pixel is enough to start, but the Conversions API recovers events that browsers block. If you add it, share one event ID between browser and server events so Meta can deduplicate them.</p>
  <h3>What are UTM parameters?</h3>
  <p>They're tags on the end of a link (source, medium, campaign, and content) that tell GA4 where a visit came from. Use the same lowercase format on every paid link.</p>
  <h3>How long before GA4 conversions show up in Google Ads?</h3>
  <p>It can take a day or two after you link the accounts and import the key event, so set it up before launch day.</p>
  <h3>What is Meta Pixel Helper?</h3>
  <p>It's Meta's Chrome extension for checking that your pixel fires the right events once per action, and it's worth running every time you add a page or an event.</p>
  <h3>Can I send marketing emails from my main inbox?</h3>
  <p>For small volume, probably. Once you pass about 50 sends a day I'd move to a separate warmed-up inbox so your everyday email isn't the one that ends up in spam.</p>
</section>

<p>If you only get one thing done this week, make it the Meta Pixel, tested with Pixel Helper before your first ad is approved. Everything else on this list can be fixed in the middle of a campaign, but a pixel that wasn't running last month can't go back and collect last month's visitors. I hope this saves you a few wasted ad dollars!</p>

<p>If you'd like me to look over your setup before you launch, you can book a strategy session at <a href="https://cal.com/nik-vassev/30min" target="_blank" rel="noopener noreferrer">https://cal.com/nik-vassev/30min</a>.</p>

<p>Nik</p>
`;

export function PostBody() {
  return <BlogHtml html={html} />;
}

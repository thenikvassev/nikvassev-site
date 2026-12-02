import { BlogHtml } from "@/components/BlogHtml";

export const faqs = [
  {
    question: "What did Google actually add to Search Console?",
    answer: "Google announced four updates: AI query groups and impression share, AI clicks and CTR, generative AI reporting for platform properties, and a unified overview with property groups. It also said search profiles are rolling out worldwide and that Preferred Sources and Discover follows are merging into a feature called Favorites.",
  },
  {
    question: "Why will the click numbers look so small?",
    answer: "For a lot of sites they are. Barry Schwartz at Search Engine Roundtable looked at 10 sites with about 165 million AI impressions between them and counted roughly 250,000 clicks, a weighted CTR of 0.15%. Google says 50% of sites getting daily impressions in its AI features see a higher click-through rate from them than from Search overall.",
  },
  {
    question: "Which number should a founder actually watch?",
    answer: "AI impression share. Google defines it as the percentage of AI responses for a query group that included at least one link to your site, out of all AI responses for that group. It's shown as a range and only for query groups with more than 100 impressions.",
  },
  {
    question: "How do you turn missing query groups into a PR and content list?",
    answer: "List your top, trending up and trending down query groups, mark every group where your impression share sits in the 0 to 20% range and the question matters to a buyer, ask those questions in Google's AI Mode and note which sites get linked instead of you. Then decide whether you need a page of your own, coverage in the outlets that keep getting cited, or both.",
  },
  {
    question: "What do the social and video reports change?",
    answer: "They make founder content count. If your YouTube channel or your X posts show up in Google's AI answers, you'll see it in the same place as your website, and you can group those properties together for one view of how your brand shows up.",
  },
  {
    question: "What can't the report tell you yet?",
    answer: "You won't see the actual prompts, it only covers Google, impression share comes as a range for groups with more than 100 impressions, and Search Engine Land reported you can't split AI Overviews from AI Mode in the click data.",
  },
  {
    question: "What should you do this week?",
    answer: "Open the new reports, write down the three query groups where you show up least, and pick one page and one pitch that would change that.",
  },
] as const;

export const html = `<section class="blog-takeaways">
  <h2 id="key-takeaways">Key&nbsp;takeaways</h2>
  <ul>
    <li>AI impression share by query group is the number a founder should read in the new Search Console reports, not AI click-through&nbsp;rate.</li>
    <li>AI click-through rate mostly describes the kind of content you publish. Pages people still have to act on get clicked, and definitions and comparisons sit near the&nbsp;bottom.</li>
    <li>Mark every query group where your impression share sits in the 0 to 20% range and the question matters to a buyer. Those gaps become your PR and content&nbsp;list.</li>
    <li>The sites that get linked instead of you in Google's AI Mode are your media&nbsp;list.</li>
    <li>The report only covers Google, shows grouped topics instead of prompts, and gives impression share as a range for groups with more than 100&nbsp;impressions.</li>
  </ul>
</section>

<nav class="blog-toc" aria-label="On this page">
  <p>On this&nbsp;page</p>
  <ol>
    <li><a href="#key-takeaways">Key&nbsp;takeaways</a></li>
    <li><a href="#what-did-google-actually-add-to-search-console">What did Google actually add to Search&nbsp;Console?</a></li>
    <li><a href="#why-will-the-click-numbers-look-so-small">Why will the click numbers look so&nbsp;small?</a></li>
    <li><a href="#which-number-should-a-founder-actually-watch">Which number should a founder actually&nbsp;watch?</a></li>
    <li><a href="#how-do-you-turn-missing-query-groups-into-a-pr-and-content-list">How do you turn missing query groups into a PR and content&nbsp;list?</a></li>
    <li><a href="#what-do-the-social-and-video-reports-change">What do the social and video reports&nbsp;change?</a></li>
    <li><a href="#what-cant-the-report-tell-you-yet">What can't the report tell you&nbsp;yet?</a></li>
    <li><a href="#what-should-you-do-this-week">What should you do this&nbsp;week?</a></li>
    <li><a href="#sources">Sources</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ol>
</nav>

<p>Google finally started showing site owners how many clicks its AI sends them, and the new Search Console reports are the first real data most founders will get on how their company shows up in AI&nbsp;search.</p>

<p>The update went live on 1 December, and the headline number everyone is talking about is AI click-through rate. I think that's the least useful number in the report for a founder. The one worth your attention is AI impression share by query group, because it tells you which buyer questions you're part of and which ones you're&nbsp;missing.</p>

<p>Here's how I'd read each part, what to do with it, and what it still can't tell&nbsp;you.</p>

<h2 id="what-did-google-actually-add-to-search-console">What did Google actually add to Search&nbsp;Console?</h2>

<p>Google announced four updates on its <a href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights" target="_blank" rel="noopener noreferrer">Search Central&nbsp;blog</a>:</p>

<ul>
  <li>AI query groups and impression share. Similar AI searches are bundled into topics, and you see how often your site is linked in the AI answers for each&nbsp;one.</li>
  <li>AI clicks and CTR. The generative AI reports for Search and Discover now show clicks and average click-through rate next to&nbsp;impressions.</li>
  <li>Generative AI reporting for platform properties. You can track how your YouTube, Instagram, TikTok and X content performs in AI features on Search and&nbsp;Discover.</li>
  <li>A unified overview with property groups. Your website, social and video channels sit in one view of total Google Search traffic and AI&nbsp;performance.</li>
</ul>

<p>In the same announcement, Google said search profiles are rolling out worldwide and that Preferred Sources and Discover follows are merging into a feature called Favorites, which applies across Top Stories, AI features in Search and Discover. <a href="https://techcrunch.com/2026/12/01/google-expands-its-tools-for-publishers-as-search-traffic-dries-up/" target="_blank" rel="noopener noreferrer">TechCrunch covered the same&nbsp;news</a>.</p>

<figure>
  <img src="/blog/how-to-read-googles-new-ai-reports-in-search-console/gsc-ai-mode-search-type.png" alt="Search Console Performance report with the Search type filter open, listing Web, Image, Video and News, with red arrows pointing to the Search type button and to AI Mode" width="1502" height="1070" loading="lazy" decoding="async" />
  <figcaption>The Search type filter in Search Console, with AI Mode marked in red.</figcaption>
</figure>

<h2 id="why-will-the-click-numbers-look-so-small">Why will the click numbers look so&nbsp;small?</h2>

<p>Because for a lot of sites they are. Barry Schwartz at Search Engine Roundtable <a href="https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html" target="_blank" rel="noopener noreferrer">looked at 10 sites</a> with about 165 million AI impressions between them and counted roughly 250,000 clicks, a weighted CTR of <strong>0.15%</strong>, with single sites ranging from 0.09% to 4.74%. He also pointed out that one site made up 92.8% of the impressions, so a single big site can drag the average&nbsp;down.</p>

<p>Google's own framing is more positive. It says that among sites getting daily impressions in its AI features, <strong>50% see a higher click-through rate from those features than from Search overall</strong>. Both can be true, because one is a weighted average across impressions and the other counts sites. (<a href="https://blog.google/products-and-platforms/products/search/discovery-updates-insights/" target="_blank" rel="noopener noreferrer">Google&nbsp;blog</a>)</p>

<p>What actually drives the spread is the page type. Lily Ray, <a href="https://www.seroundtable.com/google-ai-mode-ai-overview-ctr-42658.html" target="_blank" rel="noopener noreferrer">quoted on Search Engine Roundtable</a>, found after going through 30+ sites that pages where people still have to do something on your site (free tools, templates, downloads, account and support pages) get clicked, while definitions, best-of lists and comparisons sit near the bottom because the AI answer already covers&nbsp;them.</p>

<p>I'd read your AI CTR as a description of what kind of content you publish, and stop treating it as a&nbsp;grade.</p>

<h2 id="which-number-should-a-founder-actually-watch">Which number should a founder actually&nbsp;watch?</h2>

<p>AI impression share. Google defines it as the percentage of AI responses for a query group that included at least one link to your site, out of all AI responses for that group. It's shown as a range (0 to 20%, 20 to 40% and so on up to 80 to 100%) and only for query groups with more than 100&nbsp;impressions.</p>

<p>That's basically share of voice for AI answers, which is the number I'd want in front of any founder or CMO, because it maps straight onto the questions buyers ask before they pick a&nbsp;vendor.</p>

<p>Google is rolling the query groups card out gradually to a global subset of properties first, so don't panic if you can't see it&nbsp;yet.</p>

<h2 id="how-do-you-turn-missing-query-groups-into-a-pr-and-content-list">How do you turn missing query groups into a PR and content&nbsp;list?</h2>

<p>This is the part I'd actually spend time on, and it takes about an hour the first&nbsp;time:</p>

<ol>
  <li>Open the Generative AI features card in Search Console Insights and list your top, trending up and trending down query&nbsp;groups.</li>
  <li>Mark every group where your impression share sits in the 0 to 20% range and the question matters to a&nbsp;buyer.</li>
  <li>Ask those questions in Google's AI Mode and note which sites get linked instead of&nbsp;you.</li>
  <li>For each one, decide whether you need a page of your own that answers it clearly, coverage in the outlets that keep getting cited, or&nbsp;both.</li>
  <li>Check the same groups again next month and see which ranges&nbsp;moved.</li>
</ol>

<p>The cited sites in step 3 are your media list. If the same trade publication keeps showing up for your buyer's questions, that's where your next pitch should go, because it's already the source Google trusts on that&nbsp;topic.</p>

<h2 id="what-do-the-social-and-video-reports-change">What do the social and video reports&nbsp;change?</h2>

<p>They make founder content count. If your YouTube channel or your X posts show up in Google's AI answers, you'll now see it in the same place as your website, and you can group those properties together for one view of how your brand shows&nbsp;up.</p>

<p>For a lot of early-stage companies the founder's own posts reach further than anything on the company site, so I'd connect those accounts as soon as you&nbsp;can.</p>

<h2 id="what-cant-the-report-tell-you-yet">What can't the report tell you&nbsp;yet?</h2>

<p>Quite a lot, so it's worth being honest about the&nbsp;limits:</p>

<ul>
  <li>You won't see the actual prompts. Google says so many AI queries are one-of-a-kind that it can't show individual queries and meet its privacy standards, so you get grouped topics&nbsp;instead.</li>
  <li>It only covers Google. ChatGPT, Claude, Perplexity and the other engines aren't in here, and they often cite very different&nbsp;sources.</li>
  <li>Impression share comes as a range, and only for groups with more than 100 impressions, so small sites may see very little at&nbsp;first.</li>
  <li><a href="https://searchengineland.com/google-search-console-adds-ai-click-data-query-groups-impression-share-more-503204" target="_blank" rel="noopener noreferrer">Search Engine Land reported</a> you can't split AI Overviews from AI Mode in the click data, only AI features against web&nbsp;results.</li>
</ul>

<p>Use it as your Google baseline, and keep running real buyer questions through the other engines&nbsp;yourself.</p>

<h2 id="what-should-you-do-this-week">What should you do this&nbsp;week?</h2>

<p>Open the new reports, write down the three query groups where you show up least, and pick one page and one pitch that would change that. If you want a simple monthly version of this, it goes out as a 20-minute check-in in this Thursday's Systems Over Hustle&nbsp;newsletter.</p>

<p><a href="/newsletter">Subscribe to Systems Over&nbsp;Hustle</a></p>

<h2 id="sources">Sources</h2>

<ul>
  <li><a href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights" target="_blank" rel="noopener noreferrer">Google Search Central, Deeper insights into your Search generative AI and property group performance in Search Console (1 Dec&nbsp;2026)</a></li>
  <li><a href="https://blog.google/products-and-platforms/products/search/discovery-updates-insights/" target="_blank" rel="noopener noreferrer">Google, New Google Search updates for audience and AI insights (1 Dec&nbsp;2026)</a></li>
  <li><a href="https://techcrunch.com/2026/12/01/google-expands-its-tools-for-publishers-as-search-traffic-dries-up/" target="_blank" rel="noopener noreferrer">TechCrunch, Google expands its tools for publishers as search traffic dries up (1 Dec&nbsp;2026)</a></li>
  <li><a href="https://www.seroundtable.com/google-ai-mode-ai-overview-ctr-42658.html" target="_blank" rel="noopener noreferrer">Search Engine Roundtable, Google AI Mode &amp; AI Overview Click Through Rates Aren't All Bad (2 Dec&nbsp;2026)</a></li>
  <li><a href="https://www.seroundtable.com/google-search-console-generative-ai-data-42650.html" target="_blank" rel="noopener noreferrer">Search Engine Roundtable, New Google Search Console Generative AI Click, Query &amp; Impression Share Data (1 Dec&nbsp;2026)</a></li>
  <li><a href="https://searchengineland.com/google-search-console-adds-ai-click-data-query-groups-impression-share-more-503204" target="_blank" rel="noopener noreferrer">Search Engine Land, Google Search Console adds AI click data, query groups, impression share and&nbsp;more</a></li>
</ul>

<section class="blog-faq">
  <h2 id="faq">FAQ</h2>
  <h3>What did Google actually add to Search&nbsp;Console?</h3>
  <p>Google announced four updates: AI query groups and impression share, AI clicks and CTR, generative AI reporting for platform properties, and a unified overview with property groups. It also said search profiles are rolling out worldwide and that Preferred Sources and Discover follows are merging into a feature called&nbsp;Favorites.</p>
  <h3>Why will the click numbers look so&nbsp;small?</h3>
  <p>For a lot of sites they are. Barry Schwartz at Search Engine Roundtable looked at 10 sites with about 165 million AI impressions between them and counted roughly 250,000 clicks, a weighted CTR of 0.15%. Google says 50% of sites getting daily impressions in its AI features see a higher click-through rate from them than from Search&nbsp;overall.</p>
  <h3>Which number should a founder actually&nbsp;watch?</h3>
  <p>AI impression share. Google defines it as the percentage of AI responses for a query group that included at least one link to your site, out of all AI responses for that group. It's shown as a range and only for query groups with more than 100&nbsp;impressions.</p>
  <h3>How do you turn missing query groups into a PR and content&nbsp;list?</h3>
  <p>List your top, trending up and trending down query groups, mark every group where your impression share sits in the 0 to 20% range and the question matters to a buyer, ask those questions in Google's AI Mode and note which sites get linked instead of you. Then decide whether you need a page of your own, coverage in the outlets that keep getting cited, or&nbsp;both.</p>
  <h3>What do the social and video reports&nbsp;change?</h3>
  <p>They make founder content count. If your YouTube channel or your X posts show up in Google's AI answers, you'll see it in the same place as your website, and you can group those properties together for one view of how your brand shows&nbsp;up.</p>
  <h3>What can't the report tell you&nbsp;yet?</h3>
  <p>You won't see the actual prompts, it only covers Google, impression share comes as a range for groups with more than 100 impressions, and Search Engine Land reported you can't split AI Overviews from AI Mode in the click&nbsp;data.</p>
  <h3>What should you do this&nbsp;week?</h3>
  <p>Open the new reports, write down the three query groups where you show up least, and pick one page and one pitch that would change&nbsp;that.</p>
</section>
`;

export function PostBody() {
  return <BlogHtml html={html} />;
}

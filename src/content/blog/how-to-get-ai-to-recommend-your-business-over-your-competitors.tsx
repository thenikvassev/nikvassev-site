import { BlogHtml } from "@/components/BlogHtml";

export const faqs = [
  {
    question: 'How fast is this really happening?',
    answer: 'Nearly every buyer is already doing it. 94% of business buyers used AI during their buying process, and 82% of B2B software buyers sourced recommendations from an AI chatbot in the last two years, with half of them saying it mattered most while they were narrowing down and comparing vendors.',
  },
  {
    question: 'What are you actually trying to win?',
    answer: "You'll hear people call this GEO, AEO or just AI visibility, and they all mean the same job, which is making sure the key facts about your business are easy for AI to find and get right. A smaller company wins by niching down and becoming truly the best for a specific audience it can actually deliver for.",
  },
  {
    question: 'Which questions are your buyers asking AI?',
    answer: 'Most companies write about what they want to announce, while customers research what they need to understand, and those two lists rarely match.',
  },
  {
    question: 'Can a stranger tell what you do in ten seconds?',
    answer: "Read your homepage as if you'd never heard of your company. Someone should be able to tell what you do, who it's for, where you work and why you're different almost right away.",
  },
  {
    question: 'What proof does AI actually trust?',
    answer: "A confident opinion on your own site doesn't prove much. Publish original insights and explain how you got your numbers, and when you share research, say where it came from and what it doesn't cover. Client results need the client's permission and the context behind them.",
  },
  {
    question: 'Why does PR matter more now?',
    answer: "Most of what AI cites is content you don't own. Muck Rack's latest study of 207 million AI citations found that more than 84% came from earned and third-party sources like journalism, encyclopedic sites, government pages and other companies' content, while paid and advertorial content made up just 0.3%.",
  },
  {
    question: "How do you know it's working?",
    answer: "Counting mentions is a start, but it won't tell you whether AI is picking you. I really like the framework Alisa Scharf at Seer Interactive uses, which tracks three stages: Be seen: how often AI names you when buyers ask about your category. Be believed: whether AI gets your facts and your message right. Be chosen: how often AI actually picks you, and whether branded search and demo requests grow alongside it.",
  },
  {
    question: 'When should you hold off?',
    answer: 'If almost nobody searches for or asks about what you sell yet, this is a slow build, and outbound and referrals will bring you customers faster in the meantime. And if your offer still changes every month, lock it down first, because whatever you publish now is what AI will repeat about you.',
  },
  {
    question: 'How do you earn the recommendation?',
    answer: 'For a lot of buyers in 2026, the first introduction to your company is an AI answer, and that answer gets assembled from what already exists: what you publish about yourself and what credible people say about you. If that material is thin or outdated, AI fills the gap with your competitors.',
  },
] as const;

export const html = `<section class="blog-takeaways">
  <h2 id="key-takeaways">Key takeaways</h2>
  <ul>
    <li>Your next customer has probably built a shortlist before they ever land on your website, and an AI built it for them.</li>
    <li>A smaller company wins by niching down and becoming truly the best for a specific audience it can actually deliver for.</li>
    <li>Most of what AI cites is content you don't own. More than 84% came from earned and third-party sources.</li>
    <li>Be seen: how often AI names you when buyers ask about your category. Be believed: whether AI gets your facts and your message right. Be chosen: how often AI actually picks you.</li>
    <li>If almost nobody searches for or asks about what you sell yet, this is a slow build. If your offer still changes every month, lock it down first.</li>
  </ul>
</section>

<nav class="blog-toc" aria-label="On this page">
  <p>On this page</p>
  <ol>
    <li><a href="#key-takeaways">Key takeaways</a></li>
    <li><a href="#how-fast-is-this-really-happening">How fast is this really happening?</a></li>
    <li><a href="#what-are-you-actually-trying-to-win">What are you actually trying to win?</a></li>
    <li><a href="#which-questions-are-your-buyers-asking-ai">Which questions are your buyers asking AI?</a></li>
    <li><a href="#can-a-stranger-tell-what-you-do-in-ten-seconds">Can a stranger tell what you do in ten seconds?</a></li>
    <li><a href="#what-proof-does-ai-actually-trust">What proof does AI actually trust?</a></li>
    <li><a href="#why-does-pr-matter-more-now">Why does PR matter more now?</a></li>
    <li><a href="#how-do-you-know-its-working">How do you know it's working?</a></li>
    <li><a href="#when-should-you-hold-off">When should you hold off?</a></li>
    <li><a href="#how-do-you-earn-the-recommendation">How do you earn the recommendation?</a></li>
    <li><a href="#sources">Sources</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ol>
</nav>

<p>Your next customer has probably built a shortlist before they ever land on your website, and an AI built it for them. In a vendor study by Citation Labs and Clickstream Solutions, 48 people researched big purchases in Google's AI Mode, and <a href="https://citationlabs.com/funnels-new-gatekeeper-google-search-ai-mode-shortlisting-behavioral-study/" target="_blank" rel="noopener noreferrer">74% of their final shortlists came straight from the AI's answer</a>, while 64% of them never clicked a single link.</p>

<p>If your company isn't in that answer, you never get the chance to pitch. My team at <a href="https://www.storylinepros.com" target="_blank" rel="noopener noreferrer">Storyline Pros</a> does this work for founders, so in this post I'll share what I've seen actually get a business recommended, starting with a choice most companies skip.</p>

<h2 id="how-fast-is-this-really-happening">How fast is this really happening?</h2>

<p>Nearly every buyer is already doing it. <a href="https://www.forrester.com/blogs/state-of-business-buying-2026/" target="_blank" rel="noopener noreferrer">94% of business buyers used AI during their buying process</a>, and <a href="https://company.g2.com/news/buyer-behavior-2026" target="_blank" rel="noopener noreferrer">82% of B2B software buyers sourced recommendations from an AI chatbot in the last two years</a>, with half of them saying it mattered most while they were narrowing down and comparing vendors.</p>

<p>At the same time the click is disappearing. <a href="https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/" target="_blank" rel="noopener noreferrer">68% of Google searches ended without a click</a> in the first four months of 2026, and when Google shows an AI summary, people <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer">click a regular result in 8% of visits compared with 15%</a> when there's no summary. Your website still matters a lot, but more and more buyers form their opinion of you before they ever see it.</p>

<h2 id="what-are-you-actually-trying-to-win">What are you actually trying to win?</h2>

<p>You'll hear people call this GEO, AEO or just AI visibility, and they all mean the same job, which is making sure the key facts about your business are easy for AI to find and get right.</p>

<p>Showing up in answers can happen pretty quickly, but becoming the company AI recommends over a bigger competitor takes real time and effort, and whatever the vendors in this space tell you, there's no magic formula for it.</p>

<p>A smaller company wins by niching down and becoming truly the best for a specific audience it can actually deliver for. Instead of fighting a giant for "best marketing agency," you go after something like "best bookkeeping firm for Shopify brands," where you can credibly be the pick. Once you've made that call, choose the prompts and keywords you want to own. Most companies skip this step and spend months trying to beat much bigger companies head to head.</p>

<p>I laid out how agents build that shortlist in <a href="/resources/how-to-market-to-ai-agents">how to market to AI agents</a>.</p>

<h2 id="which-questions-are-your-buyers-asking-ai">Which questions are your buyers asking AI?</h2>

<p>Most companies write about what they want to announce, while customers research what they need to understand, and those two lists rarely match.</p>

<p>Ask your sales and customer service people which questions come up on every call and which concerns stall deals. Then check those against real demand using AI visibility and keyword research tools, so you can see which prompts and searches actually get volume in your category.</p>

<p>If you want help seeing that demand, get a <a href="https://www.storylinepros.com/ai-visibility-audit" target="_blank" rel="noopener noreferrer">free AI Visibility Audit</a> from Storyline Pros.</p>

<p>Pick your top 20 prompts and top 20 keywords, then write real, well-researched answers to them on your site. A consulting firm, for example, could explain what a typical engagement includes and which companies are a good fit before anyone books a call.</p>

<p>Get specific, because buyers now <a href="https://searchengineland.com/seo-share-of-voice-ai-recommend-brand-501495" target="_blank" rel="noopener noreferrer">describe their whole situation to AI</a>, with details like company size, budget range and the tools they already use. The more specific your page is, the more of those prompts it can actually answer.</p>

<h2 id="can-a-stranger-tell-what-you-do-in-ten-seconds">Can a stranger tell what you do in ten seconds?</h2>

<p>Read your homepage as if you'd never heard of your company. Someone should be able to tell what you do, who it's for, where you work and why you're different almost right away.</p>

<p>A line like "transforming businesses through innovation" tells a buyer nothing. A plain description of the problem you solve and the work you do gives people and AI something they can repeat.</p>

<p>Keep founder bios, service pages, contact details and company facts current everywhere they live, including LinkedIn, directories and review profiles. When the facts match across the web, there's a lot less for anyone to guess about.</p>

<p>Then make the site easy for machines to read. Use semantic HTML and schema markup like JSON-LD and Open Graph tags, and make sure that markup matches what's actually visible on the page. An llms.txt file and Markdown versions of your key pages are cheap to add for other AI crawlers, but <a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer">Google doesn't need them for AI Overviews or AI Mode</a>, so don't expect them to move your Google visibility.</p>

<p>It's also worth claiming your business in ChatGPT. OpenAI <a href="https://openai.com/index/introducing-businesses-chatgpt/" target="_blank" rel="noopener noreferrer">opened Businesses in ChatGPT in beta on 10 November</a>, so you can claim your profile, keep your details current and see how often you're mentioned to the 1.2 billion people who use ChatGPT each week. The Business Agent feature is only open to eligible US ecommerce and online service businesses for now.</p>

<h2 id="what-proof-does-ai-actually-trust">What proof does AI actually trust?</h2>

<p>A confident opinion on your own site doesn't prove much. Publish original insights and explain how you got your numbers, and when you share research, say where it came from and what it doesn't cover. Client results need the client's permission and the context behind them.</p>

<p>Reviews do a lot of the heavy lifting. Review sites are now <a href="https://company.g2.com/news/buyer-behavior-2026" target="_blank" rel="noopener noreferrer">the top source shaping which vendors make a B2B software buyer's shortlist, at 38%</a>, just ahead of AI chatbots at 37%. Build up the platform that fits your business:</p>

<ul>
  <li>Local business: Google Business Profile</li>
  <li>Consumer brand: Trustpilot</li>
  <li>Service provider: Clutch</li>
  <li>Software company: G2</li>
</ul>

<p>Community content counts too. Wikipedia, YouTube and Reddit together made up <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer">15% of the sources linked in Google's AI summaries</a>. Reddit <a href="https://techcrunch.com/2026/11/03/reddit-tests-ads-in-search-results-as-traffic-declines-and-growth-concerns-mount/" target="_blank" rel="noopener noreferrer">started testing ads in its search results</a> on 3 November, but you can't buy your way into the threads people trust, so show up in the subreddits your buyers read with genuinely useful answers and your affiliation disclosed.</p>

<h2 id="why-does-pr-matter-more-now">Why does PR matter more now?</h2>

<p>Most of what AI cites is content you don't own. Muck Rack's latest study of 207 million AI citations found that <a href="https://www.globenewswire.com/news-release/2026/10/28/3390134/0/en/generative-pulse-earned-media-still-drives-more-than-84-of-ai-citations.html" target="_blank" rel="noopener noreferrer">more than 84% came from earned and third-party sources</a> like journalism, encyclopedic sites, government pages and other companies' content, while paid and advertorial content made up just 0.3%.</p>

<p>That's why your PR and your content plan need to tell the same story about what you're great at. A real interview or a contributed article puts your thinking in front of the right audience, and original research gives journalists and buyers something worth citing. Press releases help when there's real news behind them, because their clear headlines and structured facts get picked up by the news sites and wire services AI reads.</p>

<p>Getting that story to stay the same everywhere is the work I describe in <a href="/resources/what-is-narrative-engineering">what is narrative engineering</a>.</p>

<p>Budgets are already moving this way. <a href="https://www.inc.com/victoria-watters/gartner-says-pr-budgets-will-double-by-2027-ai-search-is-why/91345318" target="_blank" rel="noopener noreferrer">Gartner predicts earned media budgets will double by 2027</a> because of AI search.</p>

<p>I went further on what those engines trust in <a href="/resources/what-ai-search-actually-rewards">what AI search actually rewards</a>.</p>

<h2 id="how-do-you-know-its-working">How do you know it's working?</h2>

<p>Counting mentions is a start, but it won't tell you whether AI is picking you. I really like the framework <a href="https://searchengineland.com/seo-share-of-voice-ai-recommend-brand-501495" target="_blank" rel="noopener noreferrer">Alisa Scharf at Seer Interactive uses</a>, which tracks three stages:</p>

<ul>
  <li>Be seen: how often AI names you when buyers ask about your category</li>
  <li>Be believed: whether AI gets your facts and your message right</li>
  <li>Be chosen: how often AI actually picks you, and whether branded search and demo requests grow alongside it</li>
</ul>

<p>Run your real buyer prompts many times a month instead of checking once. When the same prompt ran twice in one day, <a href="https://www.globenewswire.com/news-release/2026/10/28/3390134/0/en/generative-pulse-earned-media-still-drives-more-than-84-of-ai-citations.html" target="_blank" rel="noopener noreferrer">ChatGPT repeated just 41% of the domains it cited</a>, so a single answer tells you very little.</p>

<h2 id="when-should-you-hold-off">When should you hold off?</h2>

<p>If almost nobody searches for or asks about what you sell yet, this is a slow build, and outbound and referrals will bring you customers faster in the meantime. And if your offer still changes every month, lock it down first, because whatever you publish now is what AI will repeat about you.</p>

<h2 id="how-do-you-earn-the-recommendation">How do you earn the recommendation?</h2>

<p>For a lot of buyers in 2026, the first introduction to your company is an AI answer, and that answer gets assembled from what already exists: what you publish about yourself and what credible people say about you. If that material is thin or outdated, AI fills the gap with your competitors.</p>

<p>The companies winning this treat it as ongoing communications work. They pick a niche they can really own and keep adding clear answers and outside proof around the questions that audience asks, and over time that weight shifts the answer in their favor.</p>

<p>Storyline Pros runs this ongoing work as an <a href="https://www.storylinepros.com/ai-visibility-boost" target="_blank" rel="noopener noreferrer">AI Visibility Boost</a>.</p>

<p>Your next customer is going to ask an AI who to hire, so give it every reason to name you. Hope this brings you many opportunities!</p>

<aside class="blog-offer">
  <p>Want to see where you stand? Get a <a href="https://www.storylinepros.com/ai-visibility-audit" target="_blank" rel="noopener noreferrer">free AI Visibility Audit</a> from Storyline Pros, or move the plan forward with an <a href="https://www.storylinepros.com/ai-visibility-boost" target="_blank" rel="noopener noreferrer">AI Visibility Boost</a>.</p>
</aside>

<p>If you want help getting your company into those answers, <a href="https://www.storylinepros.com/ai-visibility-audit" target="_blank" rel="noopener noreferrer">get an AI visibility audit from Storyline Pros</a>.</p>

<h2 id="sources">Sources</h2>

<ul>
  <li><a href="https://citationlabs.com/funnels-new-gatekeeper-google-search-ai-mode-shortlisting-behavioral-study/" target="_blank" rel="noopener noreferrer">Citation Labs, Xofu and Clickstream Solutions, AI Mode shortlisting study (2 Apr 2026)</a></li>
  <li><a href="https://www.forrester.com/blogs/state-of-business-buying-2026/" target="_blank" rel="noopener noreferrer">Forrester, The State Of Business Buying, 2026 (21 Jan 2026)</a></li>
  <li><a href="https://company.g2.com/news/buyer-behavior-2026" target="_blank" rel="noopener noreferrer">G2, 2026 Buyer Behavior Report announcement (22 Jul 2026)</a></li>
  <li><a href="https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/" target="_blank" rel="noopener noreferrer">SparkToro, In 2026, less than one third of Google searches still send a click</a></li>
  <li><a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener noreferrer">Pew Research Center, Google users are less likely to click on links when an AI summary appears (22 Jul 2025)</a></li>
  <li><a href="https://searchengineland.com/seo-share-of-voice-ai-recommend-brand-501495" target="_blank" rel="noopener noreferrer">Search Engine Land, Your SEO share of voice doesn't tell you if AI recommends your brand (13 Nov 2026)</a></li>
  <li><a href="https://openai.com/index/introducing-businesses-chatgpt/" target="_blank" rel="noopener noreferrer">OpenAI, Introducing Businesses in ChatGPT (10 Nov 2026)</a></li>
  <li><a href="https://techcrunch.com/2026/11/03/reddit-tests-ads-in-search-results-as-traffic-declines-and-growth-concerns-mount/" target="_blank" rel="noopener noreferrer">TechCrunch, Reddit tests ads in search results (3 Nov 2026)</a></li>
  <li><a href="https://www.globenewswire.com/news-release/2026/10/28/3390134/0/en/generative-pulse-earned-media-still-drives-more-than-84-of-ai-citations.html" target="_blank" rel="noopener noreferrer">Muck Rack / Generative Pulse, What Is AI Reading? October 2026 (28 Oct 2026)</a></li>
  <li><a href="https://www.inc.com/victoria-watters/gartner-says-pr-budgets-will-double-by-2027-ai-search-is-why/91345318" target="_blank" rel="noopener noreferrer">Inc., Gartner says PR budgets will double by 2027 (18 May 2026)</a></li>
  <li><a href="https://developers.google.com/search/docs/appearance/ai-features" target="_blank" rel="noopener noreferrer">Google Search Central, AI features and your website (updated 10 Dec 2025)</a></li>
</ul>

<section class="blog-faq">
  <h2 id="faq">FAQ</h2>
  <h3>How fast is this really happening?</h3>
  <p>Nearly every buyer is already doing it. 94% of business buyers used AI during their buying process, and 82% of B2B software buyers sourced recommendations from an AI chatbot in the last two years, with half of them saying it mattered most while they were narrowing down and comparing vendors.</p>
  <h3>What are you actually trying to win?</h3>
  <p>You'll hear people call this GEO, AEO or just AI visibility, and they all mean the same job, which is making sure the key facts about your business are easy for AI to find and get right. A smaller company wins by niching down and becoming truly the best for a specific audience it can actually deliver for.</p>
  <h3>Which questions are your buyers asking AI?</h3>
  <p>Most companies write about what they want to announce, while customers research what they need to understand, and those two lists rarely match.</p>
  <h3>Can a stranger tell what you do in ten seconds?</h3>
  <p>Read your homepage as if you'd never heard of your company. Someone should be able to tell what you do, who it's for, where you work and why you're different almost right away.</p>
  <h3>What proof does AI actually trust?</h3>
  <p>A confident opinion on your own site doesn't prove much. Publish original insights and explain how you got your numbers, and when you share research, say where it came from and what it doesn't cover. Client results need the client's permission and the context behind them.</p>
  <h3>Why does PR matter more now?</h3>
  <p>Most of what AI cites is content you don't own. Muck Rack's latest study of 207 million AI citations found that more than 84% came from earned and third-party sources like journalism, encyclopedic sites, government pages and other companies' content, while paid and advertorial content made up just 0.3%.</p>
  <h3>How do you know it's working?</h3>
  <p>Counting mentions is a start, but it won't tell you whether AI is picking you. I really like the framework Alisa Scharf at Seer Interactive uses, which tracks three stages: Be seen: how often AI names you when buyers ask about your category. Be believed: whether AI gets your facts and your message right. Be chosen: how often AI actually picks you, and whether branded search and demo requests grow alongside it.</p>
  <h3>When should you hold off?</h3>
  <p>If almost nobody searches for or asks about what you sell yet, this is a slow build, and outbound and referrals will bring you customers faster in the meantime. And if your offer still changes every month, lock it down first, because whatever you publish now is what AI will repeat about you.</p>
  <h3>How do you earn the recommendation?</h3>
  <p>For a lot of buyers in 2026, the first introduction to your company is an AI answer, and that answer gets assembled from what already exists: what you publish about yourself and what credible people say about you. If that material is thin or outdated, AI fills the gap with your competitors.</p>
</section>
`;

export function PostBody() {
  return <BlogHtml html={html} />;
}

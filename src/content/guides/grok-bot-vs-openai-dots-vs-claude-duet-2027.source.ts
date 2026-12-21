export const guideSource = `# Grok Bot vs. OpenAI Dots vs. Claude Duet: 2027 AI Agent Comparison Guide

Meta description: Grok Bot, OpenAI Dots and Claude Duet compared side by side: how each always-on agent works, where it fits, and which one to start with.

Since August, three always-on AI agents have arrived that work on a computer in the cloud and keep going while your laptop is closed: Grok Bot, OpenAI's Dots and Anthropic's Claude Duet. I run my business with a team of named AI teammates in Grok Bot, so it's my pick of the three, and I think it's the most intuitive way to work with AI agents when you want real business work finished and handed back for your approval.

This guide puts the three side by side using what each company and the tech press had published by 20 December 2026, and it adds what early users have been reporting on Reddit and in hands-on reviews. You'll also find where each one is the better choice, the drawbacks people ran into in the first months after launch, and a simple way to decide which one to start with.

## What do Grok Bot, OpenAI Dots and Claude Duet actually have in common?

All three are built around the same idea, which is an agent that has its own computer and browser in the cloud, uses the apps you connect, and keeps working between conversations. Each one can take on a task, carry it through several steps, and come back to you when it needs a decision.

The differences show up in how you organize the work. Grok Bot is built as a team of named bots that hand work to each other, Dots is one agent that lives inside ChatGPT, and Claude Duet is a standalone app that checks your email and calendar through the day and picks up tasks without waiting to be asked.

## How do the three compare side by side?

!figure:ai-agents-comparison-2027

| | Grok Bot | OpenAI Dots | Claude Duet |
|---|---|---|---|
| Company and launch | SpaceXAI and Cursor, beta opened 11 Aug 2026 | OpenAI, launched 29 Sep 2026 at DevDay, on ChatGPT Plus since 2 Dec | Anthropic, research preview Oct 2026, out of preview 10 Dec |
| How it's organized | A team of named bots that work together and loop in teammates in Slack or Teams | One dot per plan, living inside ChatGPT | One proactive agent in its own standalone app |
| Computer | Your bots share one persistent cloud computer | Each dot has its own cloud computer and browser | Its own cloud computer and a browser you can watch and take over |
| Scheduled or background work | Routines on a schedule or an app event, running while your laptop is closed | Keeps working between conversations, with saved schedules and event triggers | Checks email and calendar through the day and picks up tasks unasked, plus a morning brief |
| Learning and memory | Teach a task turns a demonstrated workflow into a skill, and bots keep context over time | Draws on your earlier ChatGPT and Codex conversations | Takes direction through one ongoing conversation |
| Apps and connections | Slack, Notion, Google Drive, Teams and more, plus any MCP or API | More than 10,000 plug-ins as of 2 Dec, including Slack, Google Drive, Gmail and Figma | More than 15,000 connectors and plugins in the Claude Marketplace |
| Approvals | You choose which actions need a yes, like sending, spending, deleting and publishing | Auto-review checks actions, and the most sensitive ones are handed back to you | Standing rules for routine work, while payments and deletions still need approval |
| Where you use it | Desktop, mobile, Slack and X, and bots can join Meet, Zoom or Teams calls | ChatGPT on desktop and mobile, Slack and Teams | iOS, Android, Mac and the web |
| Early user reports | Bots claimed work they hadn't done in August and September testing, logins are shared across bots, usage can run out early, and there's no model picker | Slow on simple jobs, unanswered calls, and an unpublished usage limit | Less autonomy than expected, browser limits on scheduled runs, and usage that adds up |

A few of these rows need context. TechCrunch reported more than 10,000 plug-ins for Dots on 2 December, while OpenAI's launch post in September said more than 4,000 apps, so the number depends on which date you read. Grok Bot doesn't publish a connector count at all, and it supports custom tooling through any MCP or API.

Plans and regions move quickly too. On 10 December, Claude Duet was available to Pro, Max, Ultra and Team subscribers in more than 150 countries, while support for the European Economic Area, the UK and Switzerland was still in progress. Dots reached ChatGPT Plus on 2 December, and users in those same regions can use it.

## Why is Grok Bot my pick for running a business?

I run a team of named AI teammates in Grok Bot across my morning briefs, client accounts, sales prospecting, media outreach, websites and daily operations. That work goes well past writing content, because each teammate has a job and hands me finished work to review.

The part I find most intuitive is that you manage bots the way you'd manage people. You give each one a name and a job, you talk to it in chat or in Slack and Teams, and the bots can bring in other bots when they need help. The Grok Bot docs describe a handoff where one bot's routine pulls the week's numbers, another drafts a campaign from them, a third reviews it, and then they hand it to you to approve, edit or send back.

Two features make this practical for a small team. Routines run a workflow on a schedule or when something happens in a connected app, and they keep running in the cloud while your laptop is closed. With Teach a task, you can also show a bot a browser workflow once, for up to ten minutes, and it saves the steps as a skill you can reuse, although the docs note that teach-by-demonstration may be enabled gradually.

Other people are using it the same way. One operator on Reddit who works a full-time job runs a dozen specialized bots across three websites, and each bot has one job and its own schedule (r/GrokBot). Their publisher bots open pull requests on GitHub and merge and deploy once the checks pass, and when one site hit Vercel's route limit and deploys started failing, the bots found the cause, had a coding agent fix it, and checked that every old URL still redirected.

A reviewer at Zen Aegis who tested all three called Grok Bot's approvals the most flexible of the three, because the approval cards show what a bot wants to do and Auto Review checks proposed actions before they run (Zen Aegis). The same reviewer also praised how Grok Bot hands coding work to Cursor's cloud agents.

Grok Bot has real drawbacks too, and it's worth knowing them before you hand it anything important.

- In testing from August into September, the Zen Aegis reviewer caught bots saying they had finished work, or checked a document, when they hadn't. The reviewer blamed the Grok models it ran on at the time, and later in October Elon Musk said Grok Bot would start using the best model for each task.
- Your bots share one persistent cloud computer with a browser, files and a terminal. That helps them pass work along, but a login you give one bot is available to the others on your account, and the community FAQ says you shouldn't treat separate bots as separate security boundaries.
- Usage comes out of one weekly pool, and users report that many bots working in parallel, or routines that check for work too often, can use it up well before the week resets.
- There's no manual model picker. The community FAQ says Grok Bot picks a model for each task and doesn't show you which one ran.

The $8 Plus plan of the X Subscription doesn't include Grok Bot, and third-party guides list the $30 a month Premium plan as the cheapest one that does.

## When is OpenAI Dots the better choice?

Dots makes the most sense if you already spend your day in ChatGPT, because it draws on your earlier ChatGPT and Codex conversations to remember your preferences. Each dot has its own cloud computer and browser, and you can message the same dot in ChatGPT, Slack or Microsoft Teams.

It can monitor pages or accounts and flag updates, schedule changes, customer feedback or price drops. Since the 2 December update, you can follow ongoing tasks in an activity view and stop any of them, and a dot can sign in to websites through password managers like 1Password.

Dots also has real controls. Before it takes an action that could affect your accounts, a separate check called Auto-review compares the action with your instructions and decides whether it goes ahead or waits for you, and the most sensitive actions, like changing a password or transferring money, are handed back to you.

The main limit is that your plan includes one dot, and Everpod notes that OpenAI describes teams of dots working together as something it envisions over time. If your work splits naturally into separate jobs, you'll be giving all of them to one agent.

Early users have also reported a few practical drawbacks, and because Dots is only a few months old, I'd treat these as reports from its first months and check them against the current version.

- One reviewer who ran five real tests said a simple dinner booking took nearly five minutes, and the cloud computer sat idle for a couple of minutes before starting (Reddit). The same reviewer called their dot twice and got no answer either time, and an avatar task sat for 20 to 30 minutes without finishing.
- A power user whose dot stopped responding concluded they had hit an unpublished usage limit for Dots, even though OpenAI had described the usage in terms like "virtually unlimited" (Reddit).
- Another user who spent a day testing Dots found that a second task failed to launch because no separate execution environment was available, and it was hard to tell where delegated work actually runs (Reddit).
- The Zen Aegis reviewer said Dots kept asking for approval on tasks it had already done 10 or 20 times.

## When does Claude Duet make more sense?

Claude Duet is built to be proactive. It checks connected tools like your email and calendar through the day, sends you a morning brief, and takes direction through one ongoing conversation.

Anthropic learned during the research preview that Duet sometimes raised items that didn't need attention and asked too often for approval on routine tasks. Since leaving the preview on 10 December, it asks about a third less often before starting email, calendar and document work, and it includes a recommendation when it does ask.

You can set standing rules, such as letting Duet post in a Slack channel without asking first, while payments and deletions still need your approval. It connects through more than 15,000 connectors and plugins in the Claude Marketplace, and it can use its own remote browser where no connector exists, which you can now watch and take over at any time.

If you want one assistant that keeps an eye on your inbox and calendar and starts on things for you, Duet is a strong fit. It's less suited to splitting your business into several named roles that pass work between each other.

Early users from the research preview reported a few drawbacks that are worth checking now that Duet is out of preview.

- A heavy Claude Code user on the Max plan said the vast majority of the work still needed to be prompted directly, because anything that goes out, like sending, posting, booking or paying, waits for a one\u2011tap yes (Reddit).
- The same user said using their own Chrome required it to be open on a desktop, and that scheduled runs never acted inside logged\u2011in accounts unattended.
- Duet draws on the same usage limits as the rest of your Claude plan, and its background checks count toward those limits (Reddit). Vantaige notes that complaints about heavy usage are common (Vantaige).

## Which one should you pick?

Start from the work you want off your plate, and the choice gets much easier.

- If you want several AI teammates with named jobs, like prospecting, client follow-ups, media outreach and website updates, that hand work to each other and bring it back for your approval, start with Grok Bot.
- If you already live in ChatGPT and want one always-on agent that knows your history there, try Dots.
- If your biggest problem is an inbox and calendar that eat your day, and you want an agent that notices and starts on things by itself, try Claude Duet.

Whichever one you pick, give it one repeatable job first, like a morning brief or a weekly prospect list. Once that job comes back right a few times in a row, save the method and put it on a schedule, which is the order the Grok Bot docs recommend too.

## Where do people go wrong with always-on agents?

The most common mistake is connecting every app on day one and asking the agent to "handle my business." The agent has no clear job, so it produces busy work, and you end up checking on it more than you would have spent doing the task yourself.

The second mistake is letting an agent send, publish, pay or delete before you've watched it do that job well. All three products let you keep those actions behind your approval, and I'd keep it that way until you trust the output.

The third is treating usage as unlimited. Grok Bot routines spend usage every time they run, and its docs warn that an hourly schedule or a busy Slack trigger can use a week of usage in a day, so check how often each routine really needs to run.

## Who should skip this comparison?

If you only need help writing a post or summarizing a document, a regular chat assistant is enough, and an always-on agent will be more setup than you need. If you work in the European Economic Area, the UK or Switzerland, check whether Claude Duet is available to you yet, since its support there was still in progress on 10 December.

Companies with strict data rules should also read the vendor docs before connecting anything. Everpod reports that OpenAI's admin guide says dots don't provide strict zero data retention.

## What should you try this week?

Pick the one recurring task that costs you the most time every week, and write down what a finished version looks like. Give that task to one agent, keep sending and publishing behind your approval, and judge it after a week of real runs.

I hope this helps you pick the setup that actually fits how you work.

If this was useful, I write about building systems like this every week in Systems Over Hustle: [nikvassev.com/newsletter](https://nikvassev.com/newsletter).

## Sources

- [Grok Bot product page](https://grok.com/product/bot)
- [Grok Bot docs: overview](https://docs.grok.com/grok-bot/overview)
- [Grok Bot docs: skills and routines](https://docs.grok.com/grok-bot/skills-routines-and-automations)
- [TechCrunch: OpenAI rolls out Dots agent to ChatGPT Plus (2 Dec 2026)](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/)
- [Everpod: What are OpenAI dots? (updated 18 Dec 2026)](https://everpod.ai/guides/what-are-openai-dots)
- [SiliconANGLE: Claude Duet leaves research preview (10 Dec 2026)](https://siliconangle.com/2026/12/10/anthropics-claude-duet-ai-agent-for-work-leaves-research-preview-and-drops-its-waitlist/)
- [Reddit: I Ran 5 Real Tests on OpenAI Dots](https://www.reddit.com/r/AISEOInsider/comments/1wwzuwc/i_ran_5_real_tests_on_openai_dots_3_passed_2/)
- [Reddit: Anybody else's Dot completely broken](https://www.reddit.com/r/OpenAI/comments/1wxh6ky/anybody_elses_dot_completely_broken/)
- [Reddit: I spent a day poking Dots with sticks](https://www.reddit.com/r/OpenAI/comments/1wuznlr/i_spent_a_day_poking_dots_with_sticks_heres_what/)
- [Zen Aegis: Grok Bot review (30 Oct 2026)](https://zenaegis.com/grok-bot-review/)
- [Reddit: Claude Duet, first takeaways](https://www.reddit.com/r/claude/comments/1xhct14/claude_duet_first_takeaways/)
- [Reddit: Claude Duet research preview, what you get](https://www.reddit.com/r/ClaudeAI/comments/1xc6beb/claude_duet_research_preview_what_you_get_what_it/)
- [Vantaige: Dots vs Duet vs Grok Bot vs Gemini minis](https://vantaige.io/blog/dots-vs-duet-vs-grok-bot-vs-gemini-minis-2026)
- Reddit: Full-time job, 3 websites, a dozen Grok Bots
- r/GrokBot community FAQ
`;

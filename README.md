# Bibu for AI agents

Bibu is the e-mail outreach infrastructure for AI agents. Bibu finds people and their checked work emails, provides the domains and sending addresses, sends the emails your agent writes and brings the replies back to it. Your agent does the thinking: whom to target, what to write, how to answer. Bibu has no AI model inside.

**Privacy in short:** Bibu returns work contact details only, from FullEnrich, another professional people database and public company registers.
It keeps them on its legitimate interest (GDPR, article 6(1)(f)) and never sells them.
Unsubscribed contacts are skipped: an unsubscribe, a bounce or a complaint puts the address on that sender's blocklist for good, and anyone can have their data removed by writing to arthur@meetbibu.com.

This repository gives your agent two things:

- **Bibu's MCP server** at `https://meetbibu.com/mcp`: one tool for each job (people, emails, sending addresses, campaigns, replies, the plan). Nothing runs on your computer.
- **38 outbound skills**: targeting, writing, replies, analysis. Each skill gives your agent the steps for one job, done with Bibu's tools.

You need a Bibu account: [meetbibu.com](https://meetbibu.com). Prices: [meetbibu.com/pricing](https://meetbibu.com/pricing).

## Privacy: data sources, legal basis, opt-out

Bibu returns named people's work details only: name, job title, company, city and country, work email, LinkedIn profile when known, and a direct work phone number when the client asks for it (`find_phones`). Bibu finds no personal email, home address, date of birth or private phone number. Bibu keeps the emails exchanged with each person.

- **Where the data comes from:** FullEnrich (work emails, work phone numbers, professional profiles); another professional people database; public company registers (France, UK, US) and US public filings; French public directories; Bibu's own records of earlier searches; and the lists a client brings itself. Anyone can ask Bibu where their data came from.
- **Legal basis for holding it:** Bibu keeps what its sources return on its legitimate interest (GDPR, article 6(1)(f)): not repeating the same searches and checks. It keeps it 3 years, then deletes it, and never sells it. Each client writes on its own legal basis: in France, usually its legitimate interest in presenting an offer to professionals, about their job.
- **How a listed person is removed:** they write to arthur@meetbibu.com to see, correct or delete their data, or to object. Bibu answers within a month, stops that sender's emails to the address and passes the request on to the sender.
- **How people are told:** Bibu's [privacy policy](https://meetbibu.com/privacy) describes all of this. Bibu writes to no prospect itself: each email is written by a client's agent, and the client must tell the person what the law asks. For each person, Bibu marks what their country's law requires each email to carry (`law.duties`: the sender's postal address, "<ADV>" in the subject, a line saying why they receive it and how to stop). By default, Bibu's law guard also holds the emails that the person's country's law forbids, when Bibu can tell for sure (for example where prior consent is required), and tells the agent why; only the account's owner can turn it off. Bibu adds nothing to an email by itself. Its terms make each client responsible for what each email must carry, and Bibu's writing skills follow these marks.
- **How people opt out:** a reply from the person stops their sequence. The unsubscribe link (`{{unsubscribe_url}}`, with the one-click unsubscribe header that mail apps show as a button), in each email that includes it, stops all that sender's campaign emails. Bibu's writing skills add the line saying how to stop, with this link, wherever the person's country's law asks for it. An address that unsubscribed, bounced or complained goes on the sender's blocklist, and the sender's campaigns never write to it again. Bibu tracks neither opens nor clicks.

## What the tools can do

Most tools only read. The others act:

- **Send email:** `start_campaign`, `add_people_to_campaign` (to a running campaign), `send_reply`, `send_test_email`.
- **Delete or stop:** `remove_people`, `stop_campaign`, `delete_webhook`, `change_webhook_secret` (the old secret stops working).
- **Use the plan's monthly counts:** `search_people`, `find_people`, `search_companies`, `find_companies`, `find_emails`, `find_phones`, `check_emails`. Each gives a free quote first (`quote_only: true`). No tool changes the plan or charges a card: only the person does, on Bibu's site.
- **Send data out:** `add_webhook` and `test_webhook` (to the client's own address); `check_crm_contact`, `add_crm_note` and `create_crm_task` (to the client's own CRM).
- **Change campaigns and settings:** `create_campaign`, `update_campaign`, `pause_campaign`, `pause_sending`, `stop_people`, `add_blocklist`, `remove_blocklist`, `update_deal`, `update_domain`, `update_mailbox`, `update_people_emails`, `import_people` (adds the client's own contacts to its account; sends nothing), and `contact_bibu` (a message to Bibu's team).
- **Access:** at sign-in the person chooses what the agent may do: read only, or also data, campaigns, sending and webhooks. No tool changes it.

## Install

**Claude Code**, in a terminal

```bash
claude plugin marketplace add arthurenard/bibu-plugin
claude plugin install bibu@bibu
```

**Codex**, in a terminal

```bash
codex plugin marketplace add arthurenard/bibu-plugin
codex plugin add bibu@bibu
```

**Gemini CLI**

```bash
gemini extensions install https://github.com/arthurenard/bibu-plugin
```

**GitHub Copilot CLI**

```bash
copilot plugin marketplace add arthurenard/bibu-plugin
copilot plugin install bibu@bibu
```

**VS Code**: [add Bibu's MCP server](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522bibu%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fmeetbibu.com%252Fmcp%2522%257D).

**Claude, ChatGPT, Grok Build (Cursor) and other assistants**: add the MCP server `https://meetbibu.com/mcp`. The steps for each assistant are in [Bibu's docs](https://meetbibu.com/docs). Each skill is also a download on [meetbibu.com/skills](https://meetbibu.com/skills).

## Sign in

The first tool call opens Bibu's sign-in page in your browser. There you choose what your agent may do: read only, or also data (finding people, emails and phone numbers), campaigns, sending and webhooks. You change it later on Bibu's "Connect your agent" page.

## Skills

<!-- skills:start -->

### Writing

- **Write the first email** (`bibu-copywriting-first-touch`): A first email for each prospect, written from their Bibu data, then loaded into a campaign.
- **Sequence for VPs** (`bibu-copywriting-vp-sequence`): Three emails per VP, follow-ups included, loaded into your Bibu campaign.
- **Sequence for team managers** (`bibu-copywriting-manager-sequence`): Three emails per manager, drawn from their team’s daily work, loaded into your Bibu campaign.
- **Sequence for individual contributors** (`bibu-copywriting-ic-sequence`): Three emails for the people who do the work: get their view or win an inside champion.
- **Follow up without repeating** (`bibu-copywriting-follow-up`): Follow-ups that each bring a new reason to reply, updated in Bibu before they go out.
- **Answer prospect replies** (`bibu-reply-handler`): Each reply read and sorted, a draft you approve, then the deal updated in Bibu.
- **The right closing ask** (`bibu-cta-designer`): An email ending that asks for a reply, not a meeting, fitted to each type of prospect.
- **List your value props** (`bibu-value-prop-lister`): The promises in your own material, ranked, each with its proof and its buyer.
- **LinkedIn messages after acceptance** (`bibu-linkedin-sequence`): Two LinkedIn messages you send yourself, in step with your Bibu emails, never on the same day.

### Analysis

- **Campaign diagnosis** (`bibu-outbound-analyst`): What holds your campaigns back, measured against your own history, and the fixes to make.
- **Pipeline dashboard** (`bibu-pipeline-analysis`): Your open deals in an interactive dashboard: replies waiting on you, cost per meeting.
- **Email analysis** (`bibu-copywriting-analyzer`): A score for your emails, set against your real campaign results, and the parts to rewrite.
- **Three campaign angles** (`bibu-campaign-angle-finder`): Three distinct angles for one buyer, each with its hook, proof, ask and audience size in Bibu.
- **In-depth account analysis** (`bibu-deep-company-analyser`): A full brief on one target company: priorities, triggers, decision makers and an angle for each.
- **Competitor map** (`bibu-competitor-finder`): Your competitors, angles that set you apart, and a lawful plan to reach their customers.
- **Market facts** (`bibu-market-research-edp`): Checked facts of your market that make your offer urgent, each tied to a target and an opening line.
- **Sources for niche markets** (`bibu-niche-data-finder`): 3 to 5 reliable sources for the companies the database covers poorly, and how to bring them into Bibu.
- **What your buyers say** (`bibu-persona-insights-analysis`): Your sales calls turned into a buyer profile, counted targeting and email angles in their own words.
- **Opportunities in your calls** (`bibu-call-opportunity-detector`): The buying signals in your calls, ranked and tied to your deals and to who to contact next.

### Strategy

- **Define your ideal customer** (`bibu-icp-definer`): 2 to 4 precise targets built from your best customers, as Bibu filters with counts.
- **Target the right people** (`bibu-persona-definer`): Who to contact in your target companies, as Bibu filters counted before any spend.
- **Shape your offer** (`bibu-offer-definer`): Your product rewritten as a short, credible offer, ready for your email sequences.
- **Pin down a company’s problems** (`bibu-pain-identifier`): A prospect’s likely problems, backed by evidence, with the first line of your email.
- **Find the right moment** (`bibu-trigger-finder`): The events that make a prospect ready to buy, found by your agent on the public web, with the right opening line.
- **Opening line from LinkedIn** (`bibu-linkedin-outbound-angle`): The strongest angle from a prospect’s LinkedIn profile, as a first email and follow-ups.

### Building

- **Find the right people** (`bibu-people-finder`): A shortlist of people who match your target, each one kept for a clear reason.
- **Find target companies** (`bibu-company-finder`): The companies worth targeting, a recent reason to write when there is one, then the right people to reach inside them.
- **Build a prospect list** (`bibu-list-builder`): Prospects picked one by one, each with a verified email and a reason to write, as a CSV or in a campaign.
- **Design the campaign** (`bibu-outbound-campaign-architect`): Segments, sequence, volume, sending addresses and start date worked out, then the campaign created in Bibu.
- **Extract the contacts of a website** (`bibu-website-scraper`): From a directory or exhibitor list, a clean file, imported free into Bibu.
- **Build an n8n workflow** (`bibu-n8n-workflow-builder`): An n8n workflow ready to import, that sends Bibu replies and deals into your tools.
- **Results deck** (`bibu-slide-deck-builder`): An editable PowerPoint deck of your campaigns, with the real figures of your Bibu account.
- **Briefs for your agent** (`bibu-prompt-engineering`): Clear briefs to target, sort, write and reply, tested on your real Bibu data.

### Calls

- **Cold call script** (`bibu-cold-call-script`): An HTML page that guides each call, with the lead’s Bibu context and their likely answers.

### Review

- **Email refiner** (`bibu-copywriting-refiner`): Every part of your email checked, then one corrected version that fixes it all at once.
- **Test a go-to-market idea** (`bibu-gtm-action-thinker`): Your go-to-market idea tested, improved, then turned into a costed plan in Bibu.
- **CRM and Bibu duplicates** (`bibu-crm-duplicate-detector`): Duplicates between your CRM and Bibu found, so nobody is emailed twice and no customer gets a cold pitch.
- **Fix an n8n workflow** (`bibu-n8n-debugger`): The exact cause of an n8n error on Bibu’s API or webhooks, and the fix, node by node.

<!-- skills:end -->

## Help

- Docs: [meetbibu.com/docs](https://meetbibu.com/docs)
- Contact: arthur@meetbibu.com
- [Privacy policy](https://meetbibu.com/privacy) and [terms of use](https://meetbibu.com/terms)

## License

The skills and the files of this repository are under the MIT license. Bibu's service is under its [terms of use](https://meetbibu.com/terms).

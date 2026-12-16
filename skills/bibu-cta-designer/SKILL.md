---
name: bibu-cta-designer
description: "Designs the closing ask of cold emails sent with Bibu: one low-effort, useful ask that earns a reply before asking for anyone's time, fitted to each persona (seniority, department) and to each step of the sequence, checked against the account's own replies, then written into the campaign's unsent emails with update_people_emails once the person approves. Use when the person says \"what should I ask at the end of my email\", \"my emails get no replies\", \"rewrite my call to action\", \"no meeting link in the first email\", \"par quelle question finir mes emails\", \"améliore l'appel à l'action de ma campagne Bibu\", \"mes emails ne génèrent pas de réponses\", \"change la demande en fin d'email\"."
---

# Designing the ask in Bibu cold emails

The last line of a cold email decides whether answering costs the reader five seconds or a slot in their week.
Bibu's own rule is one ask per email, and that ask is a reply, not a meeting link. This skill picks the right ask
for each persona and each step, writes it, and puts it into the emails a Bibu campaign has not sent yet.

## Inputs

You already know the person's business: never ask what they do, what they sell or to whom. Fill in the list below from
your memory, your earlier chats, their files and their website. Start your answer with what you know, clear and concise:
they will correct it if needed. Ask, in one message, only for what none of these holds.

- A Bibu campaign (id or name), or a set of emails about to be written.
- The offer and its proofs, from the person or from a bibu-value-prop-lister inventory.
- What the person can truly give away: a short teardown they would write by hand, a list, a sample, a comparison
  they have the data for, an introduction. Ask. Only offer what exists or what the person commits to making.

## Step 1: Read the campaign and its people

- `get_plan`: `send_test_email` and `start_campaign` need a paid plan; `past_due` means edits only.
- `list_campaigns` with `limit: 25`, then `get_campaign` with `campaign_id`: status, counts by status, emails due
  in the next 24 hours.
- `list_campaign_people` with `campaign_id`, `status: "scheduled"` (then `"waiting"`), `limit: 100` and
  `detail: "full"`, paging with `cursor`. For each person: every email with its `position`, `status`, `send_at`,
  subject and body. Only emails still `pending` or `scheduled` can change.
- Personas: `list_people` with `ids`, `limit: 100` and `detail: "concise"` gives `job_title`, `seniority`,
  `department` and the company. Group people by seniority band and department.
- Evidence: `list_conversations` with `campaign_id` and `limit: 100`, and `get_conversation` on a sample, to see
  which step people answered and which ask they answered to. Do the same for the account's other campaigns. Under
  about 20 replies, treat any pattern as a hint, not a result.

## Step 2: Pick the rung

Rank asks by what the reader has to give:

1. One word: a yes or no about their situation or about receiving something.
2. An opinion: correct or confirm a short hypothesis about their world.
3. A pointer: who owns this topic in their company.
4. A thing to receive: something made for their case, which exists.
5. Time: a call. Only after they have answered, or for someone who already showed interest.

Choosing:

- First email: rung 1 or 2, or rung 4 when a real asset is tied to their situation. No link, no calendar.
- A follow-up moves to another rung, or keeps the rung on a new topic; a person never meets the same
  question two emails running.
- When `why` shows only a broad title match and you doubt they own the topic, use rung 3.
- The last email of a sequence makes saying no easy, so silence turns into an answer either way.
- When something recent happened at their company, the question refers to that event and says when it happened.

By persona, using Bibu's values:

- `owner`, `founder`, `c_level`: a one-line yes or no about a business result; rung 3 works because they delegate.
- `vp`, `head`, `director`: an opinion on a trade-off they own; a comparison only if the person has data they may
  share.
- `manager`, `senior`: something practical they can use this week.
- `entry`, `intern`: rarely the buyer; ask who owns the topic, or leave them out.
- Within a band, let the department pick the topic of the question: what that team reports on each month. Any
  figure in it must come from the person or a source they can show.

## Step 3: Write and check the asks

For each persona and step, write two or three candidates. Each one:

- Is one sentence, under 20 words, with a single question mark.
- Names their situation; the product, if it appears at all, stays out of the question.
- Gets its answer from memory: nothing to open, look up or download first.
- Would sound odd sent to another persona: it carries their role, their company context or that event.

Keep one per persona and step; list the others as alternates. Then reread the sentence before the ask: if the
body does not lead to it, rewrite the last one or two sentences of the body too, not just the question. Keep the
whole email between 50 and 120 words, plain text, one idea.

## Step 4: Preview and apply

- Show three full emails, one per main persona, with the new ending, before and after.
- Optional: read one as received. `list_mailboxes` with `limit: 25` for a ready `mailbox_id`, then `send_test_email`
  with `mailbox_id`, `to` (the person's own address, a member of the account), `subject`, `body` and an
  `idempotency_key`. Ten a day per mailbox.
- Emails about to go: `list_campaign_people` with `campaign_id`, `due_before` (now plus two hours, UTC),
  `limit: 100` and `detail: "full"`. If some of them would leave with the old ending before you can apply the
  change, offer to pause: `pause_campaign` with `campaign_id`, on the person's yes.
- On the person's yes: `update_people_emails` with `campaign_id` and `people: [{person_id, emails}]`, up to 500
  people a call. Each `emails` list holds every email still to send for that person, in order, each with its
  `body`, its `wait_days`, and a `subject` only on a first email not yet sent. The list replaces everything unsent:
  an email left out is deleted. Sent emails stay as they are.
- If you paused it, resuming is `start_campaign` with `campaign_id` and an `idempotency_key`, after a separate yes.
- For changes closer to each send, propose `update_campaign` with `campaign_id` and
  `warn_before_follow_ups: true` (on the person's yes): Bibu then raises `follow_up.due` 24 hours before each
  follow-up, so you can still change its ask.
- A campaign not loaded yet: give the asks to whoever writes the emails (bibu-copywriting-first-touch,
  bibu-copywriting-follow-up); the people are added with `add_people_to_campaign` only after the person approves.

## Step 5: Measure

After enough emails have gone out, compare per ask: the share of people who replied and the stages of those
replies (`interested` and `meeting` against `not_interested`). Use `list_conversations` with `campaign_id`, and
`export_csv` with `what: "campaign_people"` and `campaign_id` for the full table. Name a winner only when the
numbers are large enough to mean something, and say how many people each ask reached.

## What you hand back

```
Campaign: <name> (<status>)   People with unsent emails: <n>

Persona: <seniority band, department>   (<n> people)
| Step | Ask | Rung | Why it fits | Alternates |

Changes to apply
- <n> people, <n> emails rewritten (steps <list>)
- Example, before: <old ending>   after: <new ending>
- Needs from you: <assets to confirm, a yes to update, a yes to resume>
```

## Guardrails

- One ask per email. No calendar link before they have answered; no link in a first email; at most one later.
- Never promise an asset, a benchmark or an introduction that does not exist.
- No results from other customers that the person cannot back.
- Every change to unsent emails is shown first; nothing new is sent and no campaign resumes without a yes.

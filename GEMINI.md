# Bibu

The `bibu` MCP server is Bibu, the e-mail outreach infrastructure for AI agents. It finds people and their checked work emails, provides the domains and sending addresses, sends the emails you write and brings the replies back. Bibu has no AI model: you choose whom to target, you write each email, you answer each reply.

- `get_account` gives the account, its plan and what is ready. Start with it.
- The resource `bibu://guide` gives the order of work and good practice for deliverability.
- `count_people` is free. Each tool that uses the plan or spends money takes `quote_only: true`: the quote is free.
- The `bibu-*` skills of this extension give the steps for each outbound job.
- The first call opens Bibu's sign-in page in the browser. The person chooses what you may do.

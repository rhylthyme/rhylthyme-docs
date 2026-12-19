# Privacy Policy

**Last updated:** December 19, 2026
**Effective date:** February 1, 2026

---

This Privacy Policy describes how Rhylthyme ("we," "us," or "our") collects, uses, and protects your information when you use the Rhylthyme website, web application, iOS application, command-line tools, and MCP connector (collectively, the "Service"). By using the Service, you agree to the collection and use of information as described in this policy.

## Information We Collect

### Account Information

When you create an account, we collect the information provided through your chosen authentication method:

- **Google OAuth:** Name, email address, and profile picture as provided by Google.
- **Apple Sign-In:** Name and email address as provided by Apple (you may choose to use Apple's private relay email).
- **Email Magic Link:** Email address only.

We do not collect or store passwords. Authentication is handled entirely through third-party providers or passwordless methods.

### User Content

We store the programs and workflows you create within the Service, including:

- Program JSON data (tracks, steps, durations, and other workflow definitions).
- Program metadata (titles, descriptions, creation dates).
- Shared program data, when you choose to make a program publicly accessible.
- Media files (images and videos) you attach to workflow steps, stored in Supabase Storage.

### Usage Data

We automatically collect certain technical information when you use the Service:

- Pages visited and features used.
- Device type, browser type, and operating system.
- IP address and approximate geographic location.
- Timestamps of interactions with the Service.

### AI Assistants and the MCP Connector

The Rhylthyme MCP connector (mcp.rhylthyme.com and its kitchen, lab, events and gym endpoints) lets an AI assistant app, such as ChatGPT, Claude or Claude Desktop, use Rhylthyme's tools for you. This section sets out what we receive, keep and send back when you use it.

**What we receive from the assistant.** We receive only the requests the assistant sends to our tools:

- the request itself: which tool, resource or prompt it wants, and the arguments it fills in, such as a search word, a program, a program or run ID, or text you asked it to import;
- the name and version the assistant app reports for itself, and the user agent and IP address of the connection (for an assistant that runs in the cloud, this is usually its provider's server rather than your device);
- if you connected your Rhylthyme account through the assistant's Connect flow (you sign in with Google, Apple or email and approve access), an access token for your Rhylthyme account, sent with each request. An app that cannot use Connect may instead pass a token you copied from our sign-in page.

We do not receive your conversation with the assistant, only what the assistant puts into a request to one of our tools. ChatGPT also attaches hints to its requests, such as your locale, an approximate location and anonymous IDs for you and the conversation. We do not read or store them.

**What we keep.** We record each request so we can see which tools are used and whether they work. Each record holds the time; the endpoint and the tool, resource or prompt requested; the name and version the assistant app reports for itself and the protocol version; the user agent; the country derived from the connection; whether the request succeeded, its error code and how long it took; and, for a tool call, the names of the arguments that were filled in (not their values) and a few setting values, such as which import source, action or environment type was chosen. To count distinct users without storing IP addresses, we keep a one-way salted hash of the IP address and user agent. If you are signed in, the record includes your account ID. We do not record what you asked for, the programs or text you send, what the tool sent back, or your access token. The token is used to act on your account for that request and is not kept.

When a request fails, a line describing the failure (the tool, the error message the tool returned, the user agent, the country and the first characters of the hash) is written to our hosting provider's log, and failures that suggest something is broken are also posted as an alert in our team chat. Neither includes your account ID. The error message can mention something from your request, such as the name of a step that failed validation.

Some tools store what you ask them to:

- `save_program` saves a program to your library, like saving it on the website.
- `visualize_schedule` and `publish_timeline_image` publish the program as a public share: anyone with the link can open it and its timeline image. The share is not linked to your account, so it is not deleted when you delete your account.
- Imports, enrichment and reviews keep the audit row described under [Text You Submit for Import](#text-you-submit-for-import) and [Import Review](#import-review).

**Who else receives it.**

- The assistant app and its provider (for example OpenAI for ChatGPT, Anthropic for Claude) receive what our tools send back and show it to you. What they keep is governed by their own privacy policies.
- Supabase stores the request records and your account data. Vercel hosts the connector and keeps its log. Failure alerts are posted to Slack.
- When you search or import from an external source, the search words, ID or address are sent to that source: TheMealDB, protocols.io, Spoonacular, your own Benchling tenant (through the connection you set up on the website; your Benchling credentials are never sent to the assistant), or the site at an address you give.
- Text sent for import, enrichment or review goes to the model providers described above.

**What the tools send back.** The tools that need no account (catalog search and loading, validation, analysis, previews, publishing a timeline, defining equipment) return program content, links and schedule calculations, and nothing about you or any other Rhylthyme user. `list_public_runs` returns contributed runs, which have no user ID (see [Execution Records](#execution-records-runs)).

Import tools (`import_text`, `import_from_source`, `review_program`) return the program built from the source, or the review. An imported program can include the source's author name and link as the source publishes them. A protocols.io search lists each protocol's author name, and a Benchling search names your Benchling tenant.

The tools that need your account return data from your own account only:

- `login`: how many programs you have saved.
- `list_my_programs`: for each saved program, its name, its program ID and library ID, its environment and the date it was last changed.
- `load_program`: the program's name and content (description, cover photo link, serving size, equipment, ingredients, steps and timings, source link and attribution) and its link.
- `save_program`: the saved program's name, IDs and link.
- `list_runs`: for each run of the program, its ID, when it started, its outcome, the actual and planned total time, time paused, the playback speed and clock mode, the runtime that recorded it and the number of steps.
- `load_run`: one run's ID, the program's ID and content hash, the start and end time, the outcome, the runtime and its version, the speed and clock mode, the answers you gave to the program's variance factors, and for each step its planned and actual duration, what ended it and how long it was paused. Step notes are not returned.
- `calibrate_program`, and `analyze_schedule` when you give it a program ID: durations worked out from your runs, with the number of runs used and the IDs of runs left out and why, and, if you accept them, the updated program.

No tool response includes your email address, your name, your profile, your account ID or your access token.

**Your controls.**

- The tools that need no account work without signing in. Their requests then carry no account ID.
- You choose whether to connect your account, and you can remove the Rhylthyme connector from the assistant app at any time. An access token expires after about an hour.
- Programs saved through the connector can be viewed, exported and deleted like any others (see [Your Rights](#your-rights)), and runs can be deleted as described under [Execution Records](#execution-records-runs).
- Deleting your account deletes the request records that carry your account ID.

### Profile Information

If you choose to set up a profile, you may provide:

- A display name.
- A profile picture (selected from your device's photo library).
- A short bio and interest selections.

Profile pictures are stored in Supabase Storage and associated with your account.

### AI Chat Data

When you use the AI chat feature, the messages you send are transmitted to the Anthropic API for processing. These messages may include program content you choose to share within the chat context.

### Text You Submit for Import

Some import features send text to a model to be read. When you paste a
recipe, protocol or run sheet into the **import text** feature (the
`import_text` MCP tool, or `POST /api/import` with `source: "llm-text"`),
or ask for an imported program to be **enriched** into parallel tracks,
that text — and, for enrichment, the imported program's step list — is
transmitted to the Anthropic API for processing. We do not store the
submitted text beyond the request: what is retained is the resulting
program, if you save it, and one audit row recording that the import
happened (your user id, the time, whether it succeeded and, if not, the
error, the model used, the address of the source for an enriched import,
and the resulting program id), which is what enforces the daily import
limit. The text itself is not written to that row.

### Import Review

When you ask for an imported program to be **reviewed** (the `review_program`
MCP tool, `rhylthyme import --review`, or the review shown on the website after
an import while you are signed in), the program and the source text it was
imported from are sent to a language model that reports what looks wrong. The
review runs on OpenAI's model through OpenRouter (or, if that is unavailable,
on the Anthropic API). As with import, we do not store the submitted text: we
keep one audit row (your user id, the time, whether it succeeded and, if not,
the error, the model used, and the source's address if you gave one), which
enforces the daily review limit. The review itself is returned to
you and not stored.

### Lab Instruments and Bridges

If you connect a lab machine with `rhylthyme bridge` (the rhylthyme-galago
integration with galago-tools), that machine keeps a few rows in your account
up to date so you can watch and steer its runs on the Bridges page: the
workcell's name, the name, type and status of each instrument, a heartbeat, and
the current run's steps, their status and any instrument error, plus the
commands you send from the page (pause, resume, retry, skip, abort, start) and
their outcome. Instrument network addresses, ports and configuration never
leave the lab machine, and error messages are scrubbed of them. These rows are
visible only to you. Run records written on the lab machine stay there unless
you upload them.

### Execution Records (Runs)

When you play a program in the live timeline player, the player records
what actually happened during that run and, if you are signed in, saves it
to your account beside the program. One record contains:

- the program's id and a content hash of the program JSON that was run;
- the planned start, end and duration of every step, frozen when you
  pressed Start, and the actual start and end of every step;
- what ended each step (you marking it done, a timer expiring, a hand-off
  from another step, or an abort), and how long the clock was paused while
  each step was running — including time the page spent in the background;
- which runtime recorded it (web player or terminal runner), its version,
  whether it used the wall clock, and the playback speed;
- a copy of the program's own metadata (for example serves and source URL)
  and, where a program's author declares them, the answers you give to
  variance factors at run start.

A run record contains no free text unless you type a note on a step, and no
location, contacts or device identifiers. **Runs are private to you**, even
for a program you have made public, and sharing a program does not share
its runs. You can delete any run at any time
(`DELETE /api/mcp/runs/<run_id>`); deleting a program deletes its runs with
it; deleting your account deletes them all.

If you play a program **without signing in**, the record is kept in your
browser's local storage (the newest 20 runs) and is not transmitted to us
at all. Signing in offers to upload those runs to your account; declining
leaves them in the browser, and clearing your browser data deletes them.

**Contributing a run to the public catalog is opt-in per run.** Under the
player there is a checkbox, *Contribute this run to the public catalog*,
which is off unless you turn it on and is remembered on that device only. It
is never on by default, and we never contribute a run you did not tick it
for.

With it on, finishing a run stores a second, narrower copy of the record in
a separate public table (`public_runs`). A contributed record contains
**exactly**:

- the canonical hash of the program JSON that was run — the only key the row
  is stored under — and the program's own `programId`;
- the run's id, schema version, start and end timestamps and outcome;
- the runtime that recorded it, its version, the clock mode and the speed;
- per step: the planned start, end and duration, the actual start and end,
  what ended the step, when its trigger fired, which steps it waited on, and
  how many seconds it was paused;
- `serves`, `actors`, `environmentType`, and your answers to the variance
  factors the program's author declared.

It contains **no user id** — the public table has no owner column at all —
no id of your library entry, and **no notes**: the one field of a run record
that can hold free text you typed is removed before the copy is made. No
other program metadata is carried either: no source URL, no title, no
ingredient list.

Because a contributed row identifies nobody, a contribution **cannot be
withdrawn**: deleting the run from your library, or deleting your account,
does not remove it. Contributed runs are readable by anyone
(`GET /api/public/runs?programHash=…`) and exist so that a program many
people run can be calibrated against what actually happens rather than
against its author's guess.

### Reports and Blocks

To keep the Service safe (see the [Community Guidelines](community-guidelines.md)), you can report content and block other users.

**When you report something**, we store:

- your account ID, if you are signed in (a report made while signed out has no reporter);
- what you reported: whether it is a program, a shared timeline or a profile, its ID, the account that posted it, and the link to the specific photo or video if you reported one;
- the reason you chose and any details you typed (up to 2,000 characters);
- the page you reported it from, the time, and what we decided (whether the report is open, acted on or dismissed, a note from the moderator, who resolved it and when).

We do not store your IP address with a report (it is used only, in memory, to limit how many reports can be sent per minute). A new report is sent to our moderators as an alert by email and in our team chat, with the reason, details, a link to the content and your account ID.

**When you block someone**, we store your account ID, theirs, and when you blocked them. We use this list only to hide their programs, shared timelines and profile from you and to stop either of you from following the other; following links between you are deleted when you block.

**Who sees this.** Reports are seen only by Rhylthyme's moderators. **The person you report is never told who reported them**, and they cannot see reports about their content. Your block list is visible to you (under **Blocked Users**) and to the Service; the person you block is not notified. If we remove content or suspend an account, we keep a record of what was removed, why, which report led to it, and who removed it.

### iOS Device Permissions

The iOS application may request access to the following device capabilities. Each is optional and only used when you engage the corresponding feature:

- **Microphone:** Used for voice commands (start, pause, stop) to control program playback. Audio is processed entirely on-device using Apple's Speech framework. No audio recordings are transmitted to our servers or any third party.
- **Speech Recognition:** Used in conjunction with the microphone to interpret voice commands. Processing is performed on-device by Apple's `SFSpeechRecognizer`. Only the recognized command keyword is used within the app.
- **Photo Library:** Used only if you choose to upload a profile picture. Only the image you select is accessed and uploaded.

You can revoke any of these permissions at any time through your device's Settings app.

### On-Device Processing

Voice command features in the iOS app use Apple's native on-device speech recognition. No audio data leaves your device for this feature. We do not collect, store, or transmit voice recordings.

## How We Use Your Information

We use collected information to:

- Provide, maintain, and improve the Service.
- Authenticate your identity and manage your account.
- Store and retrieve your programs and workflows.
- Enable sharing and collaboration features.
- Process AI chat requests through the Anthropic API.
- Run the tools an AI assistant calls for you through the MCP connector, and see which tools are used and whether they work.
- Analyze usage patterns to improve the Service.
- Communicate with you about the Service, including updates and security notices.

## Content Moderation

To maintain a safe environment for all users, media files (images and videos) uploaded to the Service are automatically screened for objectionable content before storage. This screening is performed by the Anthropic API (Claude), which analyzes uploaded images and video frames to detect content that violates our community guidelines, including but not limited to:

- Nudity or sexually explicit material.
- Graphic violence or gore.
- Hate symbols or extremist imagery.
- Content depicting illegal activity.
- Content harmful to minors.

Media that does not pass moderation is rejected and not stored. The media content is transmitted to Anthropic solely for this moderation purpose and is subject to Anthropic's data processing terms. We do not manually review uploaded media unless it is reported to us or review is required for safety or legal reasons.

Users can also report programs, shared timelines, profiles and individual photos or videos (see [Reports and Blocks](#reports-and-blocks)). Our moderators review reports within 24 hours and look at the reported content to do so. Content that breaks the [Community Guidelines](community-guidelines.md) is taken down so that other users can no longer see it, and the accounts of users who post objectionable content or abuse others can be suspended, which hides all of their public content.

## Data Storage and Security

### Where Your Data Is Stored

- **Account and program data** is stored in a Supabase-hosted PostgreSQL database with row-level security (RLS) policies to ensure users can only access their own data.
- **Shared programs** are stored in a separate table with public read access, accessible via share links.
- **The web application** is hosted on Vercel.

### Security Measures

We implement reasonable technical and organizational measures to protect your data, including:

- Encrypted data transmission (HTTPS/TLS).
- Row-level security policies on database tables.
- Token-based authentication with secure session management.
- Regular security updates to our infrastructure and dependencies.

No method of transmission over the Internet or electronic storage is completely secure. While we strive to protect your information, we cannot guarantee absolute security.

## Third-Party Services

We use the following third-party services to operate the Service:

| Service | Purpose | Their Privacy Policy |
|---------|---------|---------------------|
| **Supabase** | Authentication and database hosting | [supabase.com/privacy](https://supabase.com/privacy) |
| **Anthropic** | AI chat processing, and reading text you submit for import or enrichment (Claude API) | [anthropic.com/privacy](https://www.anthropic.com/privacy) |
| **OpenRouter** | Routing import review requests to the reviewing model | [openrouter.ai/privacy](https://openrouter.ai/privacy) |
| **OpenAI** | The model that reviews imported programs against their source | [openai.com/policies/privacy-policy](https://openai.com/policies/privacy-policy/) |
| **Vercel** | Web application and MCP connector hosting | [vercel.com/legal/privacy-policy](https://vercel.com/legal/privacy-policy) |
| **Google** | OAuth authentication provider | [policies.google.com/privacy](https://policies.google.com/privacy) |
| **Apple** | Sign-In authentication provider | [apple.com/privacy](https://www.apple.com/privacy/) |
| **Resend** | Sending email, including alerts about new reports to our moderators | [resend.com/legal/privacy-policy](https://resend.com/legal/privacy-policy) |
| **Slack** | Our team's chat, where alerts about new reports are posted for moderators, and alerts about MCP connector requests that fail | [slack.com/trust/privacy/privacy-policy](https://slack.com/trust/privacy/privacy-policy) |

These services may collect and process data according to their own privacy policies. We encourage you to review them.

## Information We Do Not Collect

We do not collect:

- Precise or coarse location data.
- Financial or payment information.
- Health or fitness data.
- Contacts or address book data.
- Browsing or search history.
- Advertising identifiers or device fingerprints.
- Audio recordings (voice commands are processed entirely on-device).

## Cookies and Tracking

We use minimal cookies, limited to:

- **Authentication tokens** to maintain your login session.
- **Session identifiers** necessary for the Service to function.

We use one advertising measurement tag so we can tell whether our own ads bring people to Rhylthyme: the Google Ads tag. It sets a cookie and records that you visited, and whether you signed up, so that Google can attribute that to an ad you saw. It does not receive your email, your programs, or any other account data. You can block it with any standard ad or tracker blocker without affecting the app. We do not use third-party analytics cookies beyond this and do not engage in cross-site tracking for other purposes.

## Data Sharing and Selling

**We do not sell, rent, or trade your personal information to third parties.**

We may share your information only in the following circumstances:

- **With your consent:** When you explicitly share a program via a public share link.
- **Service providers:** With the third-party services listed above, solely to operate the Service.
- **Legal requirements:** If required by law, regulation, legal process, or governmental request.
- **Safety:** To protect the rights, property, or safety of Rhylthyme, our users, or the public, including reporting illegal content to the authorities.

We never share who made a report with the person who was reported.

## Your Rights

You have the following rights regarding your personal data:

- **Access:** You can view your account information and programs at any time through the Service.
- **Export:** You can download your programs as JSON files at any time.
- **Correction:** You can update your account information through your authentication provider.
- **Deletion:** You can delete individual programs through the Service, and delete your whole account yourself: in the iOS app go to **Settings → Account → Delete Account**; on the website, open **Edit profile** and choose **Delete my account**. You can also ask us to do it at [privacy@rhylthyme.com](mailto:privacy@rhylthyme.com).
- **Portability:** Your programs are stored in standard JSON format and can be exported at any time.

We will respond to data rights requests within 30 days.

## Data Retention

- **Account data** is retained for as long as your account is active.
- **Program data** is retained until you delete it or request account deletion.
- **Media files** attached to steps are retained until you remove them or request account deletion.
- **Shared programs** remain accessible via their share links until you unshare or delete them.
- **Run records** are retained until you delete the run, delete the program it belongs to, or request account deletion. Runs kept in a signed-out browser are never transmitted to us.
- **Usage data** is retained in aggregate form and is not linked to individual accounts after 90 days.
- **Bridge data** (lab machines, their current run and the commands sent to them) is kept until you delete it or request account deletion; each bridge's run state is overwritten by its next run.
- **Import and review text** is not stored; only the audit row described above is kept, and it is deleted when you delete your account.
- **MCP connector request records** that carry your account ID are deleted when you delete your account. Access tokens sent by an assistant are not stored.
- **Timelines published through the MCP connector** (`visualize_schedule`, `publish_timeline_image`) are not linked to any account, so they are not deleted when you delete your account.
- **Reports** are kept for as long as we need them to deal with the report, to spot repeated abuse, and to keep a record of moderation decisions. When you delete your account, the reports you made are kept with your account ID removed, so they no longer identify you.
- **Blocks** are kept until you unblock the person, or either account is deleted; deleting your account deletes your block list and every block of you.
- **Moderation records** (what was removed or suspended, and why) are kept for as long as the removal is in force, and may be kept afterwards where we need them for safety or legal reasons.
- **AI chat messages** are not stored by us after your session ends. Anthropic's retention of API data is governed by their privacy policy and data processing terms.

Upon account deletion, we will remove your personal data within 30 days, except where retention is required by law. Reports you made stay, without your account ID, as described above; reports about your content stay with the moderation record.

## Children's Privacy

The Service is not directed at children under the age of 13. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete that information promptly. If you believe a child under 13 has provided us with personal information, please contact us at [privacy@rhylthyme.com](mailto:privacy@rhylthyme.com).

## International Data Transfers

Your information may be transferred to and processed in countries other than your country of residence, including the United States, where our service providers operate. By using the Service, you consent to the transfer of your information to these countries.

## Changes to This Policy

We may update this Privacy Policy from time to time. When we make changes, we will:

- Update the "Last updated" date at the top of this page.
- Notify you of material changes via email or a prominent notice within the Service.

Your continued use of the Service after changes are posted constitutes your acceptance of the revised policy. We encourage you to review this page periodically.

## Contact Us

If you have questions or concerns about this Privacy Policy or our data practices, please contact us at:

**Email:** [privacy@rhylthyme.com](mailto:privacy@rhylthyme.com)

---

*This privacy policy applies to the Rhylthyme website, web application, iOS application, command-line tools, and MCP connector.*

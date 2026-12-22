# HTTP API

Rhylthyme's web app serves a small HTTP API at `https://www.rhylthyme.com`. Use it to search and load the public catalog of recipes, lab protocols, events and workouts, read shared timelines and contributed runs, and check an environment. Signed in, you can also read your saved programs and manage your run records.

The complete contract is an OpenAPI 3.1 document: [`https://www.rhylthyme.com/openapi.json`](https://www.rhylthyme.com/openapi.json). It lists every parameter, every status code each operation can return, and an example of each response.

To build, validate, analyze or publish a schedule, use the hosted [MCP server](../getting-started/rhylthyme-and-rhylthyme-mcp.md) at `https://mcp.rhylthyme.com/mcp` or the [`rhylthyme` command](cli.md). The HTTP API is the read side of the catalog plus the library.

## Access and pricing

- **Free.** The HTTP API and the MCP server cost nothing, and there are no paid API plans.
- **No key for public operations.** Every operation outside `/api/mcp/` works without an account, a key or any registration.
- **Signed-in operations** (`/api/mcp/...`) need `Authorization: Bearer <access token>`. The token is the user's Rhylthyme access token. Assistants get one through OAuth: authorization code with PKCE and dynamic client registration, with the details in [`/.well-known/oauth-protected-resource`](https://mcp.rhylthyme.com/.well-known/oauth-protected-resource). A person can also copy one from [www.rhylthyme.com/mcp/auth](https://www.rhylthyme.com/mcp/auth) after signing in. Tokens expire after about an hour. They are not API keys, so don't store them.

## Operations

| Operation | Sign-in | What it does |
|---|---|---|
| `GET /api/public/search` | no | Keyword and faceted search of the public catalog |
| `GET /api/public/programs/{program_id}` | no | A public program, with its full JSON |
| `GET /api/programs/random` | no | A random public program, optionally from one environment |
| `GET /api/public/shares/{share_id}` | no | A shared timeline's program |
| `GET /api/public/runs` | no | Contributed runs of one program version (by `programHash`) |
| `GET /api/instrument-catalog` | no | Instruments and their default resource limits |
| `GET /api/importers` | no | The sources the importers understand |
| `POST /api/environments/validate` | no | Check an environment definition; problems come back in a 200 |
| `POST /api/mcp/programs` | yes | List your saved programs (a read, despite the verb) |
| `GET /api/mcp/programs/{program_id}` | yes | One of your saved programs |
| `GET /api/mcp/programs/{program_id}/runs` | yes | Your runs of a program |
| `POST /api/mcp/programs/{program_id}/runs` | yes | Store a run record |
| `GET /api/mcp/runs/{run_id}` | yes | One run record |
| `DELETE /api/mcp/runs/{run_id}` | yes | Delete a run record |

## Rate limits

Two operations are rate limited: storing a run (`POST /api/mcp/programs/{program_id}/runs`) and deleting one (`DELETE /api/mcp/runs/{run_id}`). Each allows 20 requests a minute per client IP. Their responses carry:

| Header | Meaning |
|---|---|
| `RateLimit-Limit` | Requests allowed per window |
| `RateLimit-Remaining` | Requests left in the current window |
| `RateLimit-Reset` | Seconds until the oldest counted request leaves the window |
| `Retry-After` | On a `429`: seconds to wait before retrying |

The count is kept per server instance, so read the headers as that instance's view. The other operations have no per-client limit. Search results are cached for five minutes; please cache on your side too, and don't poll.

## Errors

Every JSON error has one shape:

```json
{"error": "Program not found"}
```

A few errors add a field. `reason` is a machine-readable cause. `errors` lists schema failures when a run record doesn't validate: up to 20 entries, each `<json path>: <message>`, sorted by path.

Some errors are raised before a handler runs, and they are not JSON:

- `405` for the wrong method.
- `413` for a body over the platform limit, about 4.5 MB. A run record over 2,000,000 bytes gets a JSON `413` instead.
- `415` for a body that isn't `application/json`, and `400` for malformed JSON, on `POST /api/environments/validate`.
- An unexpected `500`.

## Retries and idempotency

- `GET` operations are safe to repeat.
- `DELETE /api/mcp/runs/{run_id}` leaves the same end state when repeated. The first call returns `200 {"deleted": true, "id": ...}`; a repeat returns `404 {"error": "Run not found"}`.
- `POST /api/mcp/programs/{program_id}/runs` stores a new row on every call, even with the same `runId`. Before you retry a store whose response you didn't get, list the program's runs and check whether it landed.

## Dry runs

Nothing in this API publishes or saves unless that is the operation's whole purpose. To check work before committing it:

- **Programs:** the MCP server's `validate_program` and `analyze_schedule` tools check and time a program without saving or publishing anything. `analyze_schedule` with `finishAt` gives the clock time each step starts.
- **Environments:** `POST /api/environments/validate` checks an environment and stores nothing.

## Deleting and undoing

- **Runs:** deleting a run is permanent; there is no undo. A copy you chose to contribute to the public run catalog stays there, without your account ID (see [Execution Records](../privacy.md#execution-records-runs)).
- **Saved programs:** delete them in the web app or the iOS app. Deleting a program deletes its runs.
- **Published timelines:** timelines published through the MCP server (`visualize_schedule`, `publish_timeline_image`) aren't linked to an account, so you can't delete one yourself. To have one taken down, write to [support@rhylthyme.com](mailto:support@rhylthyme.com) with its link.

## Security

Report a vulnerability to [support@rhylthyme.com](mailto:support@rhylthyme.com) and include the steps to reproduce it. Please don't test against other people's accounts or data. The same contact is published in [`/.well-known/security.txt`](https://www.rhylthyme.com/.well-known/security.txt).

## Discovery files

Directories and agents can find all of this without reading these pages:

| File | What it is |
|---|---|
| [`/openapi.json`](https://www.rhylthyme.com/openapi.json) | This API, as OpenAPI 3.1 |
| [`/.well-known/api-catalog`](https://www.rhylthyme.com/.well-known/api-catalog) | RFC 9727 index of the API and the MCP server |
| [`/.well-known/apis.json`](https://www.rhylthyme.com/.well-known/apis.json) | APIs.json index |
| [`/.well-known/api-onboarding`](https://www.rhylthyme.com/.well-known/api-onboarding) | How to get access (API Onboarding Descriptor) |
| [`/mcp/server-card`](https://mcp.rhylthyme.com/mcp/server-card) | MCP Server Card (also at `/.well-known/mcp/server-card.json`) |
| [`/.well-known/ai-catalog.json`](https://www.rhylthyme.com/.well-known/ai-catalog.json) | AI Catalog naming the server card |
| [`/.well-known/agent-skills/index.json`](https://www.rhylthyme.com/.well-known/agent-skills/index.json) | The Rhylthyme agent skill |
| [`/.well-known/security.txt`](https://www.rhylthyme.com/.well-known/security.txt) | Security contact |
| [`/llms.txt`](https://www.rhylthyme.com/llms.txt) | A short guide for AI assistants |

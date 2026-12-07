# Benchling

Connect your Benchling tenant to import its protocols as live timelines: paste
a protocol link into the app, or ask an assistant connected to Rhylthyme to
search your Benchling library.

There are two ways to connect:

| | Sign in with Benchling | Personal API token |
|---|---|---|
| What you do | Click a button and approve in Benchling | Create a token in Benchling and paste it |
| Needs | Your Benchling admin installed the Rhylthyme app | API access on your Benchling account |
| Rhylthyme can read | What you can read in Benchling | What you can read in Benchling |
| Lasts | Renews itself while you import at least every 30 days | Until the token expires or you revoke it |

Both need a Rhylthyme account, and both need an **enterprise** Benchling
tenant: Benchling makes API access and Benchling Apps available to enterprise
tenants only.

!!! warning "Where this stands"
    - **Personal API token:** available, but not yet confirmed on a live
      tenant. If Benchling refuses your token, please tell us.
    - **Sign in with Benchling:** not available yet. The Rhylthyme app isn't
      registered with Benchling, which takes an enterprise tenant, so the
      button stays hidden for now. The section below describes how it will
      work.
    - **A saved Benchling response** converts offline with the
      [`rhylthyme-import` command](https://github.com/rhylthyme/rhylthyme-importers/blob/main/docs/benchling.md#offline--cli-mode),
      with no Benchling account at all.

    Have an enterprise Benchling account? We'd like to hear from you:
    [support@rhylthyme.com](mailto:support@rhylthyme.com?subject=Benchling%20enterprise%20account).

The rest of this page covers both. The **Benchling (optional)** section is in
**Edit profile**: click the pen button next to your name in the sidebar
header.

## Sign in with Benchling

1. Open **Edit profile** and scroll to **Benchling (optional)**.
2. Type your **Tenant subdomain**: `acme` for `acme.benchling.com`.
3. Click **Sign in with Benchling**. Benchling asks you to approve
   Rhylthyme; if you have approved it before, it may skip straight back.
4. You return to Rhylthyme, which shows **Connected as** your name, with
   *(signed in with Benchling)*.

Rhylthyme then acts on your behalf: it can read only what your Benchling
account can read, and Benchling's audit log records the Rhylthyme app next to
your name.

The button appears only where the server is set up for it, which is nowhere
yet (see *Where this stands* above). Until then, use an API token.

!!! note "For Benchling admins"
    Sign in with Benchling uses a Benchling App. A tenant admin installs it
    once for the whole tenant, from the install link Rhylthyme gives you
    (`https://<your-tenant>.benchling.com/app-catalog/apps/<app-id>/install`).
    The app needs no data permissions of its own: each person's access is
    their own. Benchling offers this kind of sign-in only to apps in its
    current app format, which GxP tenants can't install; people on a GxP
    tenant connect with an API token. Uninstalling the app stops every
    sign-in on the tenant at once.

## Connect with a personal API token

1. In Benchling, create a personal API token (**Settings → Account → API
   tokens**). Copy it; Benchling shows it only once.
2. In Rhylthyme, open **Edit profile → Benchling (optional)**, enter your
   **Tenant subdomain**, paste the token into **Personal API token** and
   click **Connect Benchling**.

Rhylthyme checks the token with Benchling before saving it, and shows
**Connected as** your name with *(API token)*.

## Importing

Once connected:

- Paste a Benchling protocol, workflow task or notebook entry link into the
  web app (the same way as any other link) to load it as a timeline.
- Ask an assistant connected to Rhylthyme (see [MCP Server](mcp.md)) to
  search your Benchling protocols by name and import one.

Imports of an unchanged protocol come from a cache instead of asking
Benchling again.

## What Rhylthyme keeps

- Your tenant subdomain, your Benchling name and user id (for **Connected
  as**), and when the connection was last checked.
- The credential, encrypted (AES-GCM) with a key only the server has: the API
  token, or for a sign-in the access token (valid 15 minutes) and the refresh
  token Benchling issues with it (valid 30 days, replaced on every renewal).
- Converted programs from imports, in the import cache.

Rhylthyme never shows a stored credential back to you or anyone else. See the
[privacy policy](../privacy.md).

## Disconnecting

Click **Disconnect** next to **Connected as**. Rhylthyme deletes its copy of
the credential straight away.

- **API token:** also revoke the token in Benchling (**Settings → Account →
  API tokens**) if you no longer need it.
- **Sign in with Benchling:** Benchling has no way for an app to cancel a
  sign-in. The copy Rhylthyme deleted would have stopped working within 30
  days anyway; your Benchling admin can end every sign-in at once by
  uninstalling the app.

Connecting again, either way, replaces the previous connection. You can be
connected to one tenant at a time.

## Troubleshooting

| What you see | Why | What to do |
|---|---|---|
| No **Sign in with Benchling** button | Sign-in isn't available yet | Use an API token |
| "Benchling sign-in failed. Check that your admin installed the Rhylthyme app" | The app isn't installed on your tenant, or the tenant name is wrong | Ask your admin to install it, check the subdomain, or use an API token |
| "The Benchling sign-in took too long or was started in another browser" | More than 10 minutes passed, or the sign-in finished in a different browser from the one that started it | Start again from **Edit profile**, in the same browser |
| "Benchling sign-in was cancelled" | You declined on Benchling's page | Start again and approve |
| "Benchling rejected the credentials" | Wrong subdomain, or the API token was revoked or expired | Create a new token and connect again |
| "Your Benchling sign-in … has expired" in **Edit profile** | 30 days passed without an import, or your admin uninstalled the app | Click **Sign in with Benchling** again |
| "You haven't connected … yet, or your Benchling sign-in has expired" | No connection for that tenant, or the sign-in expired | Connect again |

## How a protocol becomes a timeline

Steps, durations, instruments and tracks are mapped as described in the
[Benchling field mapping](https://github.com/rhylthyme/rhylthyme-importers/blob/main/docs/benchling-field-mapping.md)
reference, and the importer's own
[documentation](https://github.com/rhylthyme/rhylthyme-importers/blob/main/docs/benchling.md)
covers the command line and offline use.

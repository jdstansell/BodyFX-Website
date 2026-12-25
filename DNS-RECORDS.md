# DNS records — check before moving DNS to Cloudflare

Looked up from public DNS (Google DNS) on 2026-12-10. A public lookup only finds
names that someone asks for, so **export the full zone from the current DNS host
before switching** and compare it with this list. Cloudflare's "scan existing
records" on import also helps, but can miss records too.

## bodyfxmelbourne.com (the website domain)

Current DNS host: **register.com** (dns040.c / dns224.b / dns083.d / dns163.a.register.com).
Square Online domains are often bought through Square and managed by register.com.
If you bought this domain through Square, change the nameservers in Square's domain
settings. Otherwise, change them at register.com.

### Keep: add these to Cloudflare exactly as they are now

| Type | Name | Value | Priority | Proxy | Why |
|---|---|---|---|---|---|
| MX | @ | aspmx.l.google.com | 1 | DNS only | Google Workspace email |
| MX | @ | alt1.aspmx.l.google.com | 5 | DNS only | Google Workspace email |
| MX | @ | alt2.aspmx.l.google.com | 5 | DNS only | Google Workspace email |
| MX | @ | alt3.aspmx.l.google.com | 10 | DNS only | Google Workspace email |
| MX | @ | alt4.aspmx.l.google.com | 10 | DNS only | Google Workspace email |
| TXT | @ | `google-site-verification=vDdzVo__QHkNF7Y7zt6gnSZXkvHgkyTBlG7S4noP8lg` | | | Google verification (Workspace and/or Search Console) |
| TXT | _dmarc | `v=DMARC1; p=none;` | | | DMARC policy |
| A | mail | 209.17.116.160 | | DNS only | Old register.com mail host. Keep until you confirm nothing uses it |

### Replace: these point at the old Square Online site

| Type | Name | Current value | New |
|---|---|---|---|
| A | @ | 199.34.228.160 | Delete; the Pages custom domain creates a CNAME to `bodyfx-website.pages.dev` |
| A | www | 199.34.228.160 | Delete; the Pages custom domain creates a CNAME to `bodyfx-website.pages.dev` |
| A | ftp | 199.34.228.160 | Square Online FTP, almost certainly unused. Delete after cutover |

The old A records for `@` and `www` clash with the CNAME records that Pages creates. Delete them
first, then add the custom domains in the Pages project (Custom domains tab).

### Not found (worth fixing, but not needed for the website)

- **No SPF record.** If anyone sends mail *from* an @bodyfxmelbourne.com address,
  add `TXT @ "v=spf1 include:_spf.google.com ~all"`.
- **No Google DKIM key** at `google._domainkey`. Generate one in Google Admin →
  Apps → Gmail → Authenticate email, then add the TXT record it gives you.
- No CAA, AAAA, autodiscover, or Microsoft 365 records.

## bodyfxfl.com (in the email signature)

DNS host: **DirectNIC** (ns0–ns3.directnic.com). `@` and `www` are A records to
104.143.9.210 / .211, which is DirectNIC's forwarding service. It currently forwards
to https://www.bodyfxmelbourne.com/. There are no MX or TXT records.

Nothing here has to change for the cutover. The forward keeps working because it
points at the domain name, not at Square.

## Cutover order

1. Deploy to Cloudflare Pages and check it at `bodyfx-website.pages.dev`.
2. Add bodyfxmelbourne.com to Cloudflare and re-create every **Keep** record above.
3. Change the nameservers at the registrar to the two Cloudflare gives you. Wait for the zone to show Active.
4. Delete the `@` and `www` A records. Add `bodyfxmelbourne.com` and `www.bodyfxmelbourne.com` as custom domains in the Pages project (`bodyfx-website` → Custom domains).
5. SSL/TLS → Edge Certificates: turn on **Always Use HTTPS**.
6. Add a Redirect Rule: `bodyfxmelbourne.com/*` → `https://www.bodyfxmelbourne.com/${1}` (301), so there is one canonical host. Google has indexed the www version.
7. Send a test email to and from the domain. Check that Search Console still verifies.
8. In Square, disconnect the domain from the Square Online site. Don't delete the Square site until the new one has been live for a while.

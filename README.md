# Handloom Connect

A website that helps connect weavers and customers directly.

## Publishing

The site is published from the `main` branch to GitHub Pages by `.github/workflows/pages.yml`.
The configured custom domain is `handloomconnect.com`.

To make the custom domain resolve, add these DNS records at the domain provider:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `vaishpatil185-ops.github.io` |

DNS changes can take time to propagate. Once the domain resolves to GitHub Pages, enable
**Enforce HTTPS** in the repository's Pages settings.

The current site runs in demo mode unless Supabase settings are provided via `HC_CONFIG`.
In demo mode, signups and product listings are stored only in the visitor's browser.

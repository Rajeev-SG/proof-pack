# Vendor Auth

Use native CLI auth checks before trying issue creation, deploys, or logs.

## GitHub

```bash
gh auth status
```

## Vercel

```bash
vercel whoami
```

## Cloudflare

Prefer a repo-local command if Wrangler is later added, for example:

```bash
pnpm wrangler whoami
```

## Google Cloud

```bash
gcloud auth list
```


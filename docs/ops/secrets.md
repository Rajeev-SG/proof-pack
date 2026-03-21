# Secrets Contract

## Source Of Truth

Infisical is the source of truth for app secrets for this repo.

## Default Project And Environments

- Project: `personal-agent-secrets`
- Local development: `dev`
- Preview or pre-release: `staging`
- Production: `prod`

## Expected Variables

- `OPENAI_API_KEY`: optional model-assisted analysis path if the implementation uses LLM summarization
- `NEXT_PUBLIC_APP_URL`: canonical deploy URL for browser proof and sharing

## Local Usage

Run local commands through Infisical when secrets are required:

```bash
infisical run --env=dev -- pnpm <command>
```

## Notes

- `.env.example` documents variable names only. Do not store real values in the repo.
- If the product ships a non-LLM fallback path, keep `OPENAI_API_KEY` optional rather than making it a hard bootstrap dependency.


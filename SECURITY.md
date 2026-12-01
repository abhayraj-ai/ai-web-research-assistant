# Security Policy

## Supported versions

Only the latest commit on `main` (and the deployment built from it) receives security fixes.

## Reporting a vulnerability

Please **do not open a public issue** for security problems.

- Preferred: use GitHub's private vulnerability reporting — **Security → Report a vulnerability** on this repository.
- Or email **raj.abhay6@gmail.com** with the subject line `Security: ai-web-research-assistant`.

Include steps to reproduce, the impact you observed, and any suggested fix. You can expect an acknowledgement within 3 business days and a status update within 10 business days.

## Handling secrets

- Never commit API keys, tokens or `.env` files. Use `.env.example` as the template and keep real values in your local `.env` or your hosting provider's secret store.
- If you find a committed secret, report it privately as above so it can be rotated.

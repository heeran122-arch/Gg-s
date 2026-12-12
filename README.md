# GGS Community

Source code for the GGS Community website.

## Project

- Frontend: React + Vite + TypeScript
- Styling: CSS
- Backend: AppDeploy server routes
- Live deployment: https://ggs-community-6halwe.v2.appdeploy.ai/
- Community YouTube: https://youtube.com/@officialggs

## Development note

The current live build uses AppDeploy's injected `@appdeploy/client` and `@appdeploy/sdk` packages for authentication, API routes, and role-based staff access. Those integrations must remain configured in the deployment environment. Do not put passwords, API keys, or other secrets in this repository.

## Staff identities

- Owner display handle: `ggs`
- Co-Owner display handle: `Heeran`

These are display handles, not standalone login credentials. Access is enforced through authenticated server-side roles.

# Helms AI project site

> [!IMPORTANT]
> **Scope Boundary — Lightweight `Helms-AI/project-sites` Only**
> This template (`helms-site-project-template`) is **only** for lightweight static project pages managed inside the private [`Helms-AI/project-sites`](https://github.com/Helms-AI/project-sites) publishing repository.
>
> For any **flagship product, app, or plugin website (`*.helms.ai`)**, do **NOT** use this template or `hallmark`. Instead:
> 1. Scaffold the embedded `site/` from [`Helms-AI/plugin-site-template`](https://github.com/Helms-AI/plugin-site-template) using `plugin-forge` + `helms-design` (`@helms-ai/tokens`, `@helms-ai/ui`, `@helms-ai/docs`).
> 2. Register the product identity, artwork, WebGPU runtime, and demo video (`.mp4`) in [`Helms-AI/design-assets`](https://github.com/Helms-AI/design-assets) (`v2/` + `integration/source/runtime.mts`).

This starter is derived from [plugin-site-template at 0f07d27](https://github.com/Helms-AI/plugin-site-template/tree/0f07d27321e5eac4a052fb2ff779bdfafe2e67f3). It keeps the React and Vite setup, font licenses, theme initialization, header measurement, strict TypeScript and shared Helms design packages. Project metadata replaces the plugin manifest, marketplace install flow and version coupling.

Use Node 24 and a GitHub Packages identity with read access to the Helms AI packages. Supply `NODE_AUTH_TOKEN` through your environment.

**Ask your harness**

> Do a clean install from the lockfile, run the type checks, tests and production build, then start the local development server and show me the URL.

<details>
<summary>CLI</summary>

```sh
npm ci
npm run check
npm run dev
```

</details>

The starter renders sbx. See [the adoption guide](docs/index.md) for the configuration, preview and release checks. The template role is `helms-site-project-template`. CI only validates the template. It has no production target.

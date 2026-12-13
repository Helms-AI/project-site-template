---
title: Adopt a project website
description: Prepare a standalone project site, verify the shared design and check hosting.
---

# Adopt a project website

## Choose a project

Start with a public Helms AI repository with the `project` role and read its instructions. Preserve any existing `website/` or `site/`. Keep the project console and the public website independent. An existing application can adopt individual design components without replacing its routing or build.

## Prepare content

Use [the example](../project.site.json) as a starting point. The template builds its own root file. To prepare another project, put a reviewed `project.site.json` in that project's root for initial scaffolding.

- Set `repository` to the exact `Helms-AI/<slug>`, then supply the matching lower-case `slug`, display `name`, one-sentence `summary` and short `overview`.
- Each feature needs a distinct `title` and a plain-language `description`. Each resource has a `label`, `description` and unique HTTPS `url`.
- Include a `quickstart` with a `title`, setup requirements in `description`, a task-specific `harnessPrompt` and the matching `command`. Default every example to **Ask your harness** with the exact command under **CLI**. Include a separate MCP variant for tool calls where available. The site displays the command for copying. It never runs it.
- The files in `examples/` are content samples only. Verify instructions, requirements and links against the project's current default branch before adoption.

## Scaffold and check

Use the Helms AI project site workflow to preview the sibling template and create a new `website/` only after review. Keep the project-specific content in `website/project.site.json` thereafter. The root input is a one-time draft. Remove it from the proposed project change after verifying the copy, unless the project independently uses that file. The generated package name is `<slug>-website`. The build package stays private.

**Ask your harness**

> From website/, install the locked dependencies, check the types, run the tests and build for production. Start the preview server and show me the URL.

<details>
<summary>CLI</summary>

```sh
cd website
npm ci
npm run check
npm run preview
```

</details>

Inspect the preview at desktop and narrow widths. The header should span the viewport with space for the brand and controls at both edges. Keep the content frame centered and check that all navigation links are reachable by keyboard. Test the skip link, keyboard feature selection, theme persistence, command tabs, copy behavior, resource links, title and description. Keep the shared UI and tokens in the lockfile and review updates with these same checks.

## Release separately

After the standard site reaches the project's default branch, preview the `helms-site-project` capability alongside `project`. A public listing on helms.ai is a separate decision. Verify a specific hosting account, domain, deployment workflow and permissions before publishing the output in `website/dist/`. Keep all hosting credentials outside source. Check the deployed revision and HTTPS page after an approved release.

## Maintenance

The template is a starting point. Keep project-specific content in its own repository. Use package updates for shared design fixes and review structural template changes as diffs. The template carries no automatic deployment, plugin registration, consumer registration, vault bootstrap or domain settings.

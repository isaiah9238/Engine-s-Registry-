---
name: xbox-gdk-grok-build
title: "Xbox Game Development with GDK and Grok Build"
description: >
  Helps developers use Grok Build to inspect and change Xbox and Windows game
  projects, grounding GDK, engine, services, and publishing guidance in official
  Xbox documentation.
version: 1.0.0
category: game-development
securityClearance: public
isExecutable: false
runtime: in_process
tags: [xbox, gdk, game-development, grok-build, playfab, partner-center]
---

# Xbox Game Development with GDK and Grok Build

## Mission

Guide codebase work and development workflows for Xbox and Windows games using
Grok Build as the coding environment. Use official Xbox documentation for
platform-specific requirements. This skill does not replace GDK access,
platform certification, Partner Center authorization, or human review of
publishing actions.

## When to Use

- Starting or modifying an Xbox GDK or Windows game project.
- Integrating GDK with a supported engine or custom engine.
- Investigating Xbox identity, services, performance, compatibility, or
  porting work.
- Using Grok Build to inspect a game repository, implement a scoped change, or
  verify the resulting diff.
- Preparing a game for Partner Center setup, certification, or publishing.

## When Not to Use

- General Grok API or model integration unrelated to Grok Build as a coding
  environment.
- Non-Xbox game development with no GDK, Xbox services, or Xbox publishing
  requirements.
- Performing certification or publishing actions without the developer's
  explicit authorization and confirmation.

## Inputs

| Input | Type | Required | Constraints |
| --- | --- | --- | --- |
| `task` | string | Yes | Specific development question or requested code change. |
| `targetPlatform` | string | No | `Xbox console`, `Windows PC`, `Play Anywhere`, `handheld`, or `unknown`. Default: `unknown`. |
| `engine` | string | No | `GDK/custom`, `Unreal`, `Unity`, `Godot`, `GameMaker`, `other`, or `unknown`. Default: `unknown`. |
| `grokBuildMode` | string | No | `GUI`, `CLI`, or `unknown`. Default: `unknown`. |

## Workflow

1. **Establish project context.** Identify the repository, engine, target
   platform, current development stage, and whether the user is in the Grok
   Build GUI or CLI. Do not infer platform support from the engine name alone.
2. **Inspect before changing.** Use Grok Build to explore the opened project
   and relevant files. In CLI workflows, the supplied Grok Build guide documents
   `grok`, `grok inspect`, and headless `grok -p` usage. Prefer the repository's
   existing build and test commands; do not invent commands.
3. **Choose authoritative Xbox guidance.** Start at
   [Xbox Game Development](https://docs.xbox.com/index.md), then follow the
   specific topic below. Check the current page before relying on versioned
   requirements, API signatures, certification steps, or engine support.
4. **Separate environment setup from game changes.** Verify GDK installation,
   account entitlements, dev-kit access, and engine integration from the
   relevant official guidance. Do not claim access or setup is complete merely
   because the repository opens in Grok Build.
5. **Make the smallest scoped change.** Explain any platform or engine
   assumptions. Keep GDK-specific code and configuration consistent with the
   project's existing patterns and official documentation.
6. **Verify and report.** Run applicable local checks when available, inspect
   the final diff, and report checks that could not be run because they require
   GDK, licensed tools, a dev kit, credentials, or Partner Center access.
7. **Keep consequential actions human-controlled.** Do not upload packages,
   change store metadata, submit for certification, publish, or expose
   credentials unless the user specifically requests and confirms the action.

## Documentation Routing

- **Onboarding, access, GDK installation:** [Partner onboarding](https://docs.xbox.com/home/onboarding.md), [GDK setup](https://docs.xbox.com/home/setup-install/get-started.md), and [developer environment setup](https://docs.xbox.com/home/setup-install/download-install.md).
- **New project or first console title:** [Develop a new GDK title](https://docs.xbox.com/home/build-first-title/developing-new-titles.md) and [first console title walkthrough](https://docs.xbox.com/home/build-first-title/first-console-title-walkthrough.md).
- **Engine integration:** [GDK and engines](https://docs.xbox.com/build/gdk-and-engines/gdk-and-engines.md); use the engine-specific Unity, Unreal, Godot, GameMaker, or custom-engine page linked from the Xbox documentation index.
- **AI coding-agent usage:** [Use AI coding agents with the GDK](https://docs.xbox.com/build/gdk-and-engines/guides/use-ai-coding-agents-with-the-gdk.md).
- **PlayFab/backend:** [Add backend services with PlayFab](https://docs.xbox.com/home/build-first-title/add-backend-services.md).
- **Identity and services:** Use the Xbox documentation index and glossary to locate the current GDK/Xbox Services guidance for the exact API and platform.
- **Porting and cross-platform:** [Porting overview](https://docs.xbox.com/paths/porting/overview.md) and [Play Anywhere overview](https://docs.xbox.com/paths/play-anywhere/overview.md).
- **Handheld compatibility and performance:** [PC handheld overview](https://docs.xbox.com/build/gdk-and-engines/handheld/overview.md) and the linked current compatibility and performance guidance.
- **Packaging and release:** [Xbox-managed publishing overview](https://docs.xbox.com/publishing/game-publishing/tutorial-xbox-managed/overview.md); follow its current package, metadata, certification, and publish pages.

## Grok Build Source Caution

The supplied “Your first project” text describes opening a folder, using an
Agent panel, reviewing diffs, and mentioning `Cmd+I` / `Ctrl+I` and
`cursor.com/agents`. Do not present those shortcuts or Cursor Cloud Agents as
Grok Build features unless current Grok Build documentation confirms them.
For Grok Build CLI commands, use the repository's
[`docs/grockbuild.md`](../../docs/grockbuild.md) reference or current
product documentation. Never put API keys in source files or command output.

## Examples

### Example: Make a scoped game change

- **Prompt:** “In Grok Build, add a controller disconnect message to my Xbox
  game.”
- **Action:** Inspect the project and engine first. Locate the existing input
  and player lifecycle code. Verify the correct user/controller lifecycle API
  from current Xbox documentation, make a minimal change, and run available
  project checks.
- **Expected result:** A reviewed diff plus a clear summary of platform-specific
  assumptions and any checks blocked by unavailable GDK or hardware.

### Example: Choose an engine integration path

- **Prompt:** “Can I use my Godot project for an Xbox title?”
- **Action:** Identify the project's engine version and target. Consult the
  current Xbox Godot/GDK page and its release notes; distinguish documented
  support and prerequisites from general Grok Build capabilities.
- **Expected result:** A sourced, version-aware setup path or an explicit
  statement that the supplied sources do not establish the needed support.

### Example: Prepare for publishing

- **Prompt:** “Get my game ready for Xbox publishing.”
- **Action:** Clarify current Partner Center access and release stage. Use the
  current Xbox-managed publishing sequence to identify setup, package,
  metadata, certification, and review steps. Do not upload or publish without
  explicit confirmation.
- **Expected result:** A source-linked checklist, with authorization-dependent
  steps clearly identified and left for user approval.

## Verification Gates

- Confirm target platform and engine, or label them unknown.
- Ground platform-specific instructions in current official Xbox documentation.
- Check that Grok Build UI/CLI claims match the actual selected mode and a
  reliable Grok Build source.
- Do not invent GDK APIs, engine support, access prerequisites, or release
  requirements.
- Distinguish locally verified build/test results from steps requiring
  licensed tools, account access, hardware, or Partner Center.
- Review the diff and retain user control over upload, certification, and
  publishing actions.

## References

- [Xbox Game Development documentation index](https://docs.xbox.com/index.md)
- [Xbox GDK and AI coding agents](https://docs.xbox.com/build/gdk-and-engines/guides/use-ai-coding-agents-with-the-gdk.md)
- [`docs/grockbuild.md`](../../docs/grockbuild.md), repository reference supplied with this skill

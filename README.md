# release-pipeline-demo

This is a demo, not a product. The app is a single window that shows its version and checks for updates. It's here to show how a tagged commit becomes a Windows installer and a macOS disk image that people can download and update.

## How it works

1. You push a version tag, such as `v1.0.1`.
2. GitHub Actions builds the Windows `.exe`, then the macOS `.dmg`, and uploads both to a draft release.
3. When both are uploaded, the release goes public.
4. Someone with an older version clicks **Check for updates**.
5. On Windows, the app downloads the update and installs it when they quit. On macOS, it tells them there's a new version to download from the Releases page.

The repo has to be public for update checks to work.

## Cut a release

```sh
npm version patch
git push --follow-tags
```

Use `minor` or `major` instead of `patch` for bigger changes.

## Run it locally

You need Node 22.12 or newer.

```sh
npm ci
npm start
npm run dist   # builds an installer for your system into release/
```

## What is missing for production

The installers aren't signed, so Windows and macOS both warn people before opening them.

**Windows code signing** needs a verified identity and one of these:

- Azure Artifact Signing, about $10 a month. It isn't available in every country.
- A certificate from a certificate authority, about $220 to $540 a year. The key has to live on a hardware token or in a cloud HSM, and only the cloud option works with GitHub's runners.

New apps can still get a SmartScreen warning until enough people have installed them.

**macOS signing and notarisation** needs an Apple Developer account, $99 a year. You sign the app with a Developer ID certificate, then send each build to Apple for an automated check, which is free. Automatic updates on macOS also need this, plus a `.zip` build next to the `.dmg`.

Prices are approximate, from December 2026.

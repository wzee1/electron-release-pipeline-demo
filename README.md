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

The installers aren't signed, so Windows and macOS both warn people before opening them. On Windows 11 PCs with Smart App Control turned on, unsigned apps are blocked completely.

**Windows code signing** needs a verified identity and one of these:

- **Amazon:** AWS KMS stores your signing key for about $1 a month. You also buy a certificate, and not every seller accepts keys kept there.
- **Azure:** Artifact Signing is about $10 a month, certificate included. It isn't available in every country.
- **Google:** Cloud KMS stores your signing key in an HSM for about $1 to $3 a month. You also buy a certificate.

The certificate for Amazon or Google comes from a certificate authority and costs about $220 to $540 a year.

New apps can still get a SmartScreen warning until enough people have installed them.

**macOS signing and notarisation** needs an Apple Developer account, $99 a year. You sign the app with a Developer ID certificate, then send each build to Apple for an automated check, which is free. Automatic updates on macOS also need this, plus a `.zip` build next to the `.dmg`.

Prices are approximate, from December 2026.

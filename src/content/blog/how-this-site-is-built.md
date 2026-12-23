---
title: How this site is built and deployed
description: Static HTML from Astro, a small window manager on top, and a self-hosted server that pulls each release and swaps a symlink.
date: 2026-11-07
updated: 2026-12-23
tags: [astro, javascript, deploys]
---

This site is styled as a Windows 98 desktop, but underneath it is a static site with a thin layer of JavaScript. This post covers how it's put together and how a release reaches the server.

## Build

[Astro](https://astro.build) renders every page to HTML at build time. There is no server-side rendering and no client framework. [98.css](https://jdan.github.io/98.css/) provides the widget styles. Icons are 16×16 pixel maps stored as text in the source and converted to SVG during the build, so there are no icon image files to manage.

Open Graph images are also generated at build time, one per page, using `resvg`.

## Windows without a single-page app

Each window is a normal page with its own URL. Without JavaScript, links navigate as usual, which keeps the site readable for search engines and screen readers.

With JavaScript enabled, a click on an internal link is intercepted. The script fetches the target page, extracts its window element, and adds it to the current desktop. It then calls `history.pushState`, so the URL, the back button and shared links all behave normally.

Interactive apps (Minesweeper, the MS-DOS prompt, Paint) are custom elements. They initialise themselves when inserted into the DOM, so they work regardless of which page they were loaded from.

On small screens the window manager is disabled and pages load normally.

The site has no analytics scripts and sets no cookies. The visitor counter is computed on the server from nginx logs.

## Releases

Production only changes when a version tag is pushed. Pushes to `main` and pull requests run a build check and nothing else.

```bash
npm run release:patch   # bumps package.json, tags, pushes
```

The tag triggers a GitHub Actions workflow that checks the tag matches `package.json`, builds the site, and attaches the build as a tarball to a GitHub Release.

## Deploys

The server has no public ports, so nothing pushes to it. Instead, a systemd timer on the server asks GitHub for the latest release every two minutes. When there is a new one, a script downloads the tarball, checks it against the SHA-256 digest GitHub recorded at upload, and unpacks it into a new directory under `releases/`. `current` is a symlink to the active release, and switching it is two commands:

```bash
ln -sfn "$rel" "$ROOT/current.tmp"
mv -Tf "$ROOT/current.tmp" "$ROOT/current"
```

`mv -T` performs a single `rename()` system call, which is atomic, so no request ever sees a half-copied release. The script then requests the homepage locally and looks for the new version number. If it isn't there, the symlink goes back to the previous release.

nginx serves `current`, and Cloudflare sits in front of it through a tunnel. The GitHub workflow finishes by waiting for the new version to appear on the public site.

## Why self-host

A managed platform would take less setup. I self-host because the server already runs my other tools, and keeping the site there means I understand every step between a commit and a response.

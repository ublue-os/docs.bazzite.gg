[![Ask DeepWiki](https://img.shields.io/badge/-Ask%20DeepWiki-007ec6?labelColor=black&logo=data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAPoAAAD6AG1e1JrAAACIUlEQVRYw%2B2XP2gUQRTGv7d3JhYWQawkIBaCVWzETos0gmAnVoKNTSoLK0E7EQQrC20sBVFBtLPQRgTBtBaKjYgIQUSxiJq7fT%2BLvCGPJZdNLt4dQj5Y3u7sznzfzLw%2Fs9IO%2FicANiniCujEfWdsQgBLxAbsbraPZcmBfcAt4DNwKQsZNfEUsAB8YRV12LfA6ZHuedg7AO7ed%2Fc%2BUBcbQhbiu%2B6wXIM6EnZWkszMJe2Ke0n6I2la0v51hFeSMLN6OwIK6jJwEBdUYb2MAxRSz6sY4geiahFgLe1Hwq6YWe3us8AN4FQQU4QM64SPY69Xyr43fADgNjAPXHb3peSsD4FDQ0VLEjAHvIhBPS6AHvA1bBO9JPAXcHFbIRtJ5yzwIQZ9CZwAusDJENIkLqsG8DpNyIZJwSUk9wLHgakcesC1JCCjiHm1kYDNOEjptCxpSVK%2F8f73OFLxPLAYM3oCzEX7MXf%2FlJbc%2F8kWpA4HgQdpYI9IWAbeh83whi84cHXL%2B58EPBoQhnmm94EzwE3gZ2p%2FDhzdbhg%2BTaRr01x7ftb4%2FjBwFzjXrCvDpmLW9crVLNeR9CaapoGemb2TdCERW1tNaBNQ8jktwmozqwtpqRNtdWAjARYk39IS12ZWRX7vmJmA71nQZgi36gN7gCvAj5xc3P0jcH7kx7Ik5IC73wsh14GZsZySow5002l4Jr0b6%2Bm4eSyvpAn8lEzsx2QHo8RfUrlN%2BuPq4ksAAAAASUVORK5CYII%3D)](https://deepwiki.com/bazzite-org/docs.bazzite.gg)

# Contributing to Bazzite MkDocs documentation

- [Contributing to Bazzite MkDocs documentation](#contributing-to-bazzite-mkdocs-documentation)
  - [Introduction](#introduction)
  - [Documentation Guidelines](#documentation-guidelines)
    - [1. Internal links](#1-internal-links)
    - [2. Avoid using h1 headers (`#`) in pages](#2-avoid-using-h1-headers--in-pages)
  - [What is MkDocs?](#what-is-mkdocs)
  - [Setup MkDocs Tooling](#setup-mkdocs-tooling)
    - [1. Create the markdown file where we will store our document.](#1-create-the-markdown-file-where-we-will-store-our-document)
    - [2. Set a proper page name](#2-set-a-proper-page-name)
  - [Translate Documentation](#translate-documentation)

## Introduction

This is a guide that will show you how to write documentation for the [Bazzite operating system](https://bazzite.gg).

## Documentation Guidelines

### 1. Internal links

Do not utilize absolute urls pointing to internal pages in the documentation (https://docs.bazzite.gg).

Instead:

- Use relative paths
  - `./index.md`
  - `../Handheld_and_HTPC_edition/Steam_Gaming_Mode.md`
- Use absolute paths
  - `/General/Installation_Guide/Installing_Bazzite_for_Handheld_PCs.md`

<small>Absolute paths are relative to the `docs_dir` declared in [mkdocs.yml](./mkdocs.yml). In this case, `src/`.</small>

### 2. Avoid using h1 headers (`#`) in pages

Instead, use h2 headers (`##`).

If you really need to, use `#` only and exclusively for page titles, and only once per page.

## What is MkDocs?

> _MkDocs is a fast, simple and downright gorgeous static site generator that's geared towards building project documentation. Documentation source files are written in Markdown, and configured with a single YAML configuration file._
>
> Source ~ https://www.mkdocs.org/

**TL;DR**: It's a fancy tool that allows us to create a documentation website with basic [Markdown](https://commonmark.org/help/).

The essential part that can't be missing in a mdBook is the `mkdocs.yml` file.

`mkdocs.yml` acts as our main configuration file. One of its main tasks is to configure the **Table of Contents** and to configure translation files.

## Setup MkDocs Tooling

> ⚠️ WARNING ⚠️
>
> This step is **required** in order to setup previews of the resulting MkDocs.

To install our dependencies, run this:

```sh
bash utils/install-deps.sh
```

<details>
<summary>
<big>Dependencies list</big><br>
<sup>Ignore if using install-deps.sh</sup>
</summary>

- [uv](https://docs.astral.sh/uv/) (can be installed with Homebrew)
- [Just](https://just.systems/man/en/) (preinstalled in all [Universal Blue](https://universal-blue.org/) images)

</details>

To run the MkDocs dev-server to preview the Bazzite documentation, run this:

```sh
just mkdocs serve
```

For faster rebuilds while editing, you can preview a single language with `just serve_fast` (English) or `just serve_fast <locale>`, using a locale code from `mkdocs.yml`. Other languages and the language switcher won't work in this mode.

You will need other tools as well, like:

- A markdown compatible code editor (ex.: **Visual Studio Code**)
- **git** (comes preinstalled in most Linux distributions)

### 1. Create the markdown file where we will store our document

> ⚠️ WARNING
>
> Just remember, ⚠️**DO NOT USE SPACES IN THE FILE NAME!**⚠️ Spaces in filenames are going to bite us later in the future.
> Instead, use underscores `_`

### 2. Set a proper page name

You can add more explicit page titles (used by the browser tab names) by using YAML metadata.

Adding this at the start of the markdown file will change the tab name to "Hello world":

```yaml
---
title: "Hello world"
---
```

## Translate Documentation

Translating documentation is as straightforward as it can be.
Let's say we want to translate `index.md` to Spanish. All you would have to do is make a copy of the file with the name `index.es.md` and start translating.

Perhaps you can't see your translation with `just mkdocs serve`.
Chances are we need to configure MkDocs to do so.

Open `mkdocs.yml`, look for the field `languages`, should look something like this:

```yaml
languages:
   - locale: en
      default: true
      name: English
      build: true
```

Add your language, in our case is Spanish:

```yaml
languages:
   - locale: en
      default: true
      name: English
      build: true
   - locale: es
      name: Spanish
      build: true
```

MkDocs should show a language selector in the top bar.

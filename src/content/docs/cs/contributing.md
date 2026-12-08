---
title: Přispívání k dokumentaci Bazzite
---

# Přispívání k dokumentaci Bazzite

## Lokální prostředí

Nainstalujte Node.js 22 nebo novější a [Bun](https://bun.sh/). V kořenové složce
úložiště nainstalujte závislosti a spusťte vývojový server:

```sh
bun install
bun run dev
```

## Úpravy dokumentace

Stránky dokumentace jsou v `src/content/docs/`. Při přidávání stránky uložte
Markdown nebo MDX soubor do odpovídající složky a přidejte potřebná metadata,
například:

```yaml
---
title: Název stránky
---
```

Překlady patří do složek pojmenovaných podle jazyka, například
`src/content/docs/cs/`. Zachovávejte názvy souborů a cesty stránek, abyste
neporušili existující odkazy.

Před odesláním změn ověřte, že se web sestaví:

```sh
bun run build
```

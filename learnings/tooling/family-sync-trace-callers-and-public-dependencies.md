---
title: "Synchronizace rodiny musi sledovat volajici, ne jen vlastni adresar"
date: 2026-08-18
category: tooling
component: general
tags: [git, upstream-sync, plugins, callers, generated-artifacts]
file_type: checklist
---

# Synchronizace rodiny musi sledovat volajici, ne jen vlastni adresar

Pri synchronizaci forkove funkcionality nestaci dokazat, ze vlastni pluginovy adresar ma stejne soubory nebo blob hash. Chovani muze byt rozbite ve sdilenem volajicim nebo ve verejne zavislosti, i kdyz vsechny lokalni unit testy pluginu prochazeji.

## Prakticky postup

1. Zaznamenej oddelene anotovany tag object, jeho peeled commit, cilovy retained commit a kanonicky source commit.
2. Porovnej oba stromy pres `git ls-tree` a primy path diff.
3. Pro kazdy verejny handler dohledat produkcniho volajiciho a pro kazdy import overit aktualni export v cilovem stromu.
4. Spust focused testy i build. Prime unit testy mohou handler volat rucne a skryt chybejici produkcni dispatch.
5. Generated docs, lockfile a matice klasifikuj az po jejich kanonickem manifestu nebo registru.

## Proc je to dulezite

V Family 13 bylo 33 z 35 souboru Deliberation byte-equivalentnich a focused suite mela 292 zelenych testu. Presto cil chybel broadcast `inbound_claim` volajici a build selhal na odstraneny `readMessagesDiscord` SDK export. Strom pluginu tedy vypadal temer kompletne, ale realna intake cesta mohla zpravu pouze umlcet bez jejiho ulozeni.

Pri dalsim upstream syncu udrzuj maly seznam sdilenych seam cest vedle pluginoveho adresare: dispatch owner, hook mapper/types/runner, verejne SDK exporty, owner plugin runtime artifact, loader/activation a build wiring.

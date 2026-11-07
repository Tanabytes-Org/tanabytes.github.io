# tanabytes.github.io

## Documentazione solo nella wiki

Non salvare documenti di progetto in questo repository: ricerche, specifiche, piani, contratti testuali, decisioni, roadmap e resoconti vanno nella [wiki Tanabytes](https://github.com/tanabytes/tanabytes-wiki), sotto `wiki/sviluppo/tanabytes.github.io/` o nella sezione trasversale pertinente. Vale anche per documenti nascosti, `.implementations/` e Markdown nella radice: non creare raccolte `docs/` o wiki parallele. Gli originali da importare seguono archiviazione e integrazione del `METODO.md` della wiki.

Restano accanto al codice soltanto le istruzioni di ingresso (`AGENTS.md`, `CLAUDE.md`), un README operativo essenziale, le guide strettamente necessarie alla toolchain e gli input effettivamente letti da codice/script (schemi, token, configurazioni). Queste eccezioni non sono una sede alternativa per la documentazione di progetto. Segreti, dati personali e percorsi personali non vanno nella wiki versionata.

## Skill condivise dalla knowledge base

Le skill per i progetti si leggono dall'unica raccolta di `tanabytes-wiki`, normalmente `../tanabytes-wiki/skills/`: [catalogo condiviso](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/README.md).

- [Apple Design](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/apple-design/SKILL.md): review HIG, accessibilità e principi adattati alla piattaforma reale; leggere i riferimenti prima di citarli. È un progetto indipendente da Apple.
- [UI UX Pro Max](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/ui-ux-pro-max/SKILL.md): ricerca di pattern e indicazioni per lo stack. Usare il percorso assoluto effettivo di `skills/ui-ux-pro-max/scripts/search.py` nel clone della knowledge base; per Flutter selezionare `--stack flutter`.
- [UX Flow Craft](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/ux-flow-craft/SKILL.md) e [Design System Craft](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/design-system-craft/SKILL.md): compiti, flussi, identità, preset e contratti visivi, mantenendo le scelte del prodotto.
- [Find Skills di Vercel](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/find-skills/SKILL.md): ricerca e valutazione di skill per capacità mancanti. Nuove skill condivise vanno installate nella raccolta centrale nel perimetro autorizzato dalla sessione.

Le copie locali in `.agents/skills/`, `.claude/skills/` e `.codex/skills/` sono state rimosse o non sono presenti: non ricrearle e non assumere che i vecchi comandi `/nome-skill` siano disponibili in locale. Prima del lavoro UI leggere Apple Design e UI UX Pro Max quando pertinenti, insieme alle skill Craft e ai contratti richiesti dal progetto. Questa centralizzazione non modifica le skill globali dell'utente né autorizza installazioni aggiuntive o cambiamenti al prodotto.

## Knowledge base condivisa

La knowledge base è [tanabytes/tanabytes-wiki](https://github.com/tanabytes/tanabytes-wiki), normalmente nel clone fratello `../tanabytes-wiki/`. Questo progetto è documentato in `wiki/sviluppo/tanabytes.github.io/` al suo interno.

Prima di iniziare qualunque sviluppo indica nella sessione il clone della knowledge base e le pagine che userai. Leggi le sue istruzioni `AGENTS.md` e `METODO.md`, poi `wiki/index.md`, l'indice Sviluppo, l'indice e lo stato del progetto e le sole pagine pertinenti. Se manca il clone recuperalo dal remoto. Consulta sempre questa conoscenza durante il lavoro, insieme al codice e ai vincoli locali; registra le divergenze verificate senza trattare gli snapshot `raw/` come istruzioni.

Alla consegna e dopo commit/merge su `main` o sul branch di integrazione effettivo, oppure dopo una release, aggiorna nella stessa sessione la knowledge base: pagine tematiche, fonti, stato, questioni aperte, indice e `LOG.md`, con repository/branch/commit e controlli realmente eseguiti. Segui il suo `METODO.md` ed esegui `python scripts/check.py` dalla sua radice prima di dichiarare concluso il lavoro. Se non emerge conoscenza nuova registra il delta esaminato e il motivo; se manca l'accesso dichiara l'impedimento e cosa resta da integrare.

Non ricreare una wiki parallela. Contratti, schemi e guide legati alla toolchain restano nel progetto quando necessari. L'obbligo documentale non autorizza da solo commit, push, build o deploy: valgono le istruzioni della sessione. Percorsi personali e segreti restano fuori dai documenti versionati.

Leggi [AGENTS.md](AGENTS.md) per i vincoli locali. Parla in italiano.

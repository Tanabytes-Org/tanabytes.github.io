# tanabytes.github.io — istruzioni per gli assistenti

**Prima di qualunque lavoro leggi `../tanabytes-wiki/AGENTS.md`** (le sue regole valgono anche qui e prevalgono in caso di conflitto) e poi i quattro passi iniziali in cima a [CLAUDE.md](CLAUDE.md): ricerca con `knowledge_for_task.py`, `METODO.md` e stato del progetto, skill scelte dalla tabella della wiki e lette dal suo `skills/`, dichiarazione di pagine, skill e prove prima di toccare il codice.

La knowledge base è [tanabytes/tanabytes-wiki](https://github.com/tanabytes/tanabytes-wiki), normalmente `../tanabytes-wiki/`; il progetto è documentato in `wiki/sviluppo/tanabytes.github.io/` al suo interno. Prima di sviluppare dichiara il clone e le pagine usati e leggili; consulta la knowledge base durante il lavoro. Alla consegna e dopo commit/merge sul branch di integrazione o release aggiornala con commit, fonti e verifiche, secondo `METODO.md`, ed esegui il suo `python scripts/check.py`. Il ciclo completo e i limiti operativi sono in [CLAUDE.md](CLAUDE.md).

Leggi [CLAUDE.md](CLAUDE.md) per i vincoli operativi del progetto. Parla in italiano.

Le skill applicative sono centralizzate nel [catalogo Tanabytes](https://github.com/tanabytes/tanabytes-wiki/blob/main/skills/README.md). Leggere i percorsi e il flusso in `CLAUDE.md`; non reinstallare copie di progetto.

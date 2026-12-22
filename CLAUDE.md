# ManipulateDocuments — NexusMD

> *Stub* creato dall'indice di PersonalProjects (2026-12-08). Arricchiscilo quando lavori qui:
> comandi, architettura, insidie trovate.

**Cos'è:** NexusMD, editor Markdown desktop leggero con live preview stile Obsidian, schede, salvataggio solo con Ctrl+S e recupero delle modifiche non salvate.

**Stack:** Tauri 2 + Rust (`src-tauri/`), frontend TypeScript + CodeMirror 6 + Vite (`src/`), test in `tests/`.

**Note cloud:** percorsi `cloud:/Nome.md`, sincronizzate con [NexusServer](../NexusServer/CLAUDE.md).
- Rust (`main.rs`): `read_file`/`write_file`/`list_dir` riconoscono il prefisso `cloud:/` e parlano col server (ureq).
  La rete sta qui e non nel frontend per non allargare la CSP (i documenti aperti non sono fidati).
- Frontend (`main.ts`, sezione *cloud notes*): `syncCloud()` ogni 3 s, solo se c'è una nota cloud aperta: salva le modifiche
  da sola, prende quelle degli altri, usa il banner dei conflitti dei file. `Tab.mtime` è la versione sul server.
- La sessione tiene sempre il testo delle note cloud (si aprono anche offline) e url/token del server.

**Provare l'app vera senza toccare la sessione dell'utente:**
`npx tauri build --debug --no-bundle --config '{"identifier":"com.canada87.nexusmd.test"}'`; con la variabile
`WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port=9331` si pilota via CDP.

**Da dove partire:** `README.md`, `ROADMAP.md`, `handoff/` (note di passaggio tra sessioni).

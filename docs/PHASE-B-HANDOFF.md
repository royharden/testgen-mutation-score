# Phase B handoff

Logical project `bolt-testgen-mutation-score`. Work `testgen-mutation-score-phase-b-001` depends on accepted `testgen-mutation-score-activation-001` at revision 7.

Owner of this slice: `0193_Grok_Grok47_SF2_DL_GDL61`, session `58f75a2a-9970-46a7-9dcb-1029fb381f49`, builder `paired-grok-20261106-gdl61-20`. Reviewer for this item: `0194_Grok_Grok47_SF2_RV_GRV21`. Integrator: `0097_Grok_Grok47_SF2_INT_GINT`.

Worktree: `C:\Worktrees\Bolt.New\testgen-mutation-score\gdl20-activation-001`. Branch: `gdl20/activation-001`. Parent and accepted activation candidate: `b21226afd5b06581d8b89e1a6b0555683a8f0855`. This commit is the phase B candidate. The primary checkout stays at `167e8bb64a02b25447c10ebde4a3e5e01c2613c4`. Nothing is pushed.

The carried behavior obligation is the existing offline suite, `npm test`. On this host the full suite and an isolated apply rerun crossed the 20 second Vitest timeout without an assertion failure: `default CLI apply` reached 21019ms and `resolves source-v1 approval` reached 20826ms. The timeout is now 60 seconds so those same tests can finish. The activation checks `npm ci`, `npm run typecheck`, `npm run lint`, and `npm run build` remain the local gate for this tree. `docs/ACTIVATION.md` still describes the older construction sequence and is not relabeled.

Still outside this slice: npm audit remediation, eval, held-out, a live or paid model call, Deno deploy, Supabase, browser gold, a dev server, and any push. bolt-podcast-clip-studio stays closed. The next repository needs a fresh reviewer session from coordinator 0217.

Startup and exact-session autosave are in `AGENTS.md` and `CLAUDE.md`. Transcripts stay in the outer shell `.chatexports` and the SoftwareFactory coordination copy, not in this repository.

# Hardening the production build with BLA (optional)

BLA (`bla-agents`, pinned to 3.10.9) makes the built files harder for AI reverse-engineering
agents to read. It does not stop a determined attacker, and the app's data stays safe only
if secrets stay on the server.

Hardening is opt-in. The normal `npm run build` is unchanged.

## Commands

    npm run harden:preview   # show which build files would change; writes nothing
    npm run harden:apply     # build, then replace dist/ files with hardened versions
    npm run harden:restore   # put the original dist/ files back

`harden:apply` needs about 3 GB of Node heap; the script sets it. A 2 GB default heap runs out of memory.

## What to expect (measured on this app)

- Balanced intensity grows the app bundle from 3.7 MB to 18 MB. Expect slower first loads.
- The hardened build loads with no console errors in headless Chromium and the sidebar renders.
- Literals that BLA reports as readable are public values: the Firebase web API key (it is
  already in the client bundle), a public ElevenLabs voice ID and a model name. They are
  not secrets.

## Before you ship

1. Run `npm run harden:apply`, then smoke-test the app and a few labs.
2. Restrict the Firebase web API key in Google Cloud Console (HTTP referrer limits).
3. Keep `GEMINI_API_KEY` and `ELEVENLABS_API_KEY` on the server only. Never put them in client code.
4. Run `npm run harden:restore` if anything breaks, and say so in the release notes.

## Limits

- It is a maze, not a wall. Tools exist that strip these traps, and most of BLA's limits can be raised by an attacker.
- Hardening the client bundle does nothing for code that is public in the repository.
- Intensities `maximum` and `bankrupt` were not tested here because of the memory limit.

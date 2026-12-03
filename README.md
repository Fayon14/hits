# HITS

A pack-opening card battler for the browser. Rip foil packs, pull one-of-a-kind
cards with real serial numbers, grade your duplicates, build a 12-card deck,
trade with friends, and duel them live (duel table ships in the next drop).

## Play

Live: https://hits.fayon14.workers.dev

The whole game is one self-contained HTML file (`game.html`). Download it from
the in-game shop (or `/download`) and open it from your desktop: it keeps
talking to the live server, and your binder follows you, because collections
live server-side.

## How it works

- `game.html` · the entire client: UI, procedural card art, pack-rip animation,
  and a hand-built foley-style sound kit (WebAudio, no stock sounds).
- `cards.json` · set 1 "Fresh Print": 60 unique cards across four factions
  (Flea Market, Board Shop, Arcade, Drive-In).
- `worker.js` · the Cloudflare Worker: serves the game and runs the whole API.
  All pack rolls, grading, decks, and trades are server-authoritative; the
  client only draws what the server says. Finishes: BASE /999, FOIL /250,
  HOLO /100, LIMITED /50, with pity guarantees (foil-or-better per pack, holo
  every 10 packs at worst, limited every 21 packs at worst).

## Architecture

One Worker + KV namespace + workers.dev route. No build step: the HTML is
embedded base64 in the worker. Cards live in a JSON set file, so set 2 is a
pull request, not a rebuild.

## Economy (play-earned only, no real money)

- Mail day: +75 credit every day
- Duel win: +50 credit (once duels ship)
- Fresh Pack: 100 credit, 5 cards
- Grading: burn a duplicate, permanently boost the remaining copy (+1/+1 per
  grade, up to PSA 9.5)

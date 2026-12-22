# The 3D birds

The birds come from the [aviary](https://github.com/reclinerhead/aviary): its model, its painted plumage and its poses. `flock.js` puts them on the game's feeder, and `build.mjs` bundles them with three.js into `public/`. The results are committed, so the site still deploys with nothing to install or build.

After refining a bird in the aviary, bring it into the game with the aviary checked out beside this repository:

```
cd birds3d
npm install
npm run build
```

If the aviary is somewhere else, set `AVIARY` to its path. Then raise `BIRDS_VERSION` in `public/game.js` and the `game.js?v=` number in `public/index.html`, so browsers fetch the new files, and commit what changed in `public/`.

To add a species to the game, give its row in `BIRDS` (`public/game.js`) the scientific name as `sci`, and build again.

`flock.js` steers the aviary's `BirdStage` from outside, including some fields it marks private. If a build after a big aviary change misbehaves, look there first.

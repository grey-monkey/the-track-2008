# The Track: 2008 - Build 183

[Play](https://grey-monkey.github.io/the-track-2008/) | [Previous build](build182/playtest182.html?v=182.3)

Smoother on phones. Loading no longer locks up a phone's browser: shaders are
prepared a few at a time, the world is built in short steps, and a progress
line shows on the loading card. While riding, scenery that never moves is no
longer recomputed every frame, off-screen and pin-sized scenery is skipped,
shadows draw a lighter copy of each shape, and a phone whose graphics chip
can't keep up lowers its drawing resolution a little until it can. Starting a
ride and the first wipeout compile nothing. Sally's push now follows the Speed
setting. Build assets are shared across builds instead of copied into each one.

[Release notes](RELEASE-183.txt)

Editable source: game/ (npm install, npm run build, npm start).

Earlier builds remain available.

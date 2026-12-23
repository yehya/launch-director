# The viewer

One page to judge a film in: play, a timeline, a button for each scene, and "Watch before" and "Watch
after" for every change on trial. It needs no installs and no video export.

Try the example:

```sh
node build.mjs film.js example.html
```

Open `example.html` and press play.

## Use it for your film

Copy this folder next to your film and replace `film.js`. It sets `window.FILM`:

| Name | What it is |
|---|---|
| `title`, `width`, `height`, `seconds` | the film's name, size and length |
| `firstBeat`, `beat` | the time of the first beat and the length of one beat, in seconds |
| `scenes` | `[beat, name]` for each scene button; the first one starts on beat 0 |
| `tries` | the changes being judged: `{ id, name, from, to }`, with the beats to replay |
| `music` | a file name beside `film.js`, or a function that makes the sound |
| `ready(stage)` | optional: set up the stage, load fonts and pictures |
| `draw(seconds, stage)` | draws that moment, with nothing remembered between frames |

## Put a change on trial

1. Add it to `tries`.
2. In `draw`, keep the old way and add the new one behind `window.isTrying('its-id')`.
3. Build the page, watch before and after with sound, and answer keep or drop.
4. **Keep:** delete the old way. **Drop:** delete the new one. Either way, take it out of `tries`.

"Watch before" also leaves that change off for the rest of the film, until you press "Watch after".

---
name: launch-director
description: Directs launch films, promos and marketing videos cut to music. Use when planning, making, changing or reviewing a launch video, promo, product film or any animated video with text.
---

# Launch Director

**Hit on the beat, then hold still so it can be read.**

Most generated videos fail the same way: everything moves, all the time, so nothing is seen. These
rules do the opposite. They come from directing a real launch film one change at a time, with a person
saying keep or drop to each one.

They are defaults. The person directing the video wins over every rule here.

- Making a video from nothing: start with the next section, then follow parts 1 to 5 as you build.
- Changing a video that exists: go to part 6 first. Its look and timing are already decided.

## Making one from scratch

1. **Say it in one sentence.** What should someone remember an hour later? If there are two answers,
   it is two videos.
2. **Collect what is true.** The real product, real screens, real words, real artwork. Anything that
   can't be shown honestly stays out.
3. **Pick the music before the pictures.** Find the first beat, the beat length, the silences and the
   drops. The biggest moment of the story goes on the biggest drop.
4. **Write a beat map as text.** One line per scene: which beat it starts on, the few words on screen,
   what moves, and how it leaves. Agree on the words here, while changing them is free.
5. **Draw a still of each scene** in the brand's own fonts, colours and icons. Fix the look before
   anything moves.
6. **Build it so any moment can be drawn from its time.** One function, `draw(seconds)`, with no timers
   and nothing remembered between frames. Then any moment can be checked, compared and replayed.
7. **Let the music be the clock.** Read the time from the sound that is playing and draw that moment. A
   separate clock drifts.
8. **Put it in the viewer** ([viewer/](viewer/README.md)): play, a timeline, a button for each scene, and
   before and after for each change. Watch it with sound, then polish it as in part 6.

```js
const FIRST_BEAT = 0.44; // seconds, measured from the track
const BEAT = 60 / 128;
const at = (beat) => FIRST_BEAT + beat * BEAT;

function draw(seconds) {
  const beat = (seconds - FIRST_BEAT) / BEAT;
  const scene = SCENES.findLast((one) => beat >= one.startsOn) ?? SCENES[0];
  scene.draw(seconds - at(scene.startsOn)); // each scene only knows how long it has been on
}
```

## 1. Steer the eyes

Eyes go where the movement is. Use that on purpose.

**To carry the eyes from one place to another, move one thing between them.** For example, a shape breaks
into small pieces that fly over and land as the next shape. Use it only where the eyes have to travel. It
leaves on a beat and lands on a beat, and it never crosses words someone is reading.

- **What matters is what moves.** Everything else is still by the time it arrives.
- **One thing moves at a time.** If two things start together, let one finish, then start the other
  on the next beat.
- **One thing to read at a time.** Hold it until a first-time viewer has read it.
- **Words that must be read don't travel.** They appear where they will be read, with a small rise at
  most. Never make the eye chase a line of text. The exception is a run of single big words, one per beat:
  a short, fast slide gives each its own hit, and holding them still felt flat.
- **Don't scroll the whole screen** to bring in the next message or card. Cut the old one away on the
  beat and let the new one appear in place.
- **Every effect needs a reason.** A glow or a pop belongs where something is easy to miss. Where the moment is
  already clear, it is decoration, and clean is better.
- **When everything changes at once, make the words land.** If a line changes together with the colours or the
  scene, let it start a little bigger and settle, or it is missed.
- **One accent per hit.** One ring, one flash or one pop. A glow, a jump and an outline together is too much. Not another on every beat while people are
  reading.

Test: at any moment, name the one thing that should be looked at. If something else is moving more,
fix that first.

## 2. Use the music

- **Write down the beat grid first:** the time of the first beat and the length of a beat. Every
  entrance, cut and hit gets a beat number, never a loose time in seconds.
- **The hit lands on the beat; it does not start there.** A wave that crosses the frame crosses the
  middle on the beat.
- **Never land between beats.** Words and big moments arrive on a beat. If two things need to be apart,
  move the second one a whole beat, not half.
- **Start on the first beat.** The opening hits from beat one, not after a warm-up.
- **Come in the way the music does.** A drop smacks, so cut to it hard on the beat, with nothing sliding
  or growing in. A silence arrives smoothly, so ease into it.
- **When the music stops, the picture stops.** The quieter the silence, the harder the drop.
- **Arrive early, then hold.** Whatever comes in is home well before the next change. Three objects that took
  more than a beat felt slow; half a beat felt right.
- **An effect starts with its cause, never before it.** If the answer changes the room, the room changes as
  the answer lands.
- **Hard stops and stillness are tools,** not mistakes.
- **Shake and thump only on real drum hits,** as strong as the drum is, and only in a few chosen
  places.
- **A change that improves the movement but loosens the sync is not an improvement.**

## 3. Get from one screen to the next

- **Mask it.** The old screen is wiped away and the new one is already there behind the edge.
- **Or cut cleanly on the beat.** Both are fine. A slow crossfade is usually neither.
- **Never show a blank or one-colour screen** between two scenes.
- **Keep a question and its answer on one screen** long enough to follow, like a chat. If the switch
  feels too fast, keep both visible longer before you slow anything down.
- **Don't let an arriving shape sit on its own colour.** Uncover it once the background has changed.

## 4. Keep it alive, quietly

- **Things that are alive in the real world keep moving:** clouds and water drift slowly and never stop
  dead. Slow and at the edges, they don't steal the eye.
- **A very slow push in** keeps a held screen from feeling frozen.
- **Film grain and softly shaded edges** belong on the whole film at one level, or not at all.
- **When the colours or the content change, let the objects stay put.** Moving, fanning out and zooming in on
  top of that is too much. One slow push in is enough.
- **Bring things in whole.** An object that arrives as an empty shape, with its content and shadow popping on
  later, reads as a flicker even when nobody can say why. Step through the first frames to find it.
- **Small text shimmers in a slow zoom** if it is drawn again at every size. Draw it once, then scale the picture.
- **No blurred objects flying at the viewer, and no piles** of things landing on each other.

## 5. Keep one look

- **The original look wins.** Polish how things move. Don't swap the icons, colours, fonts, sizes or
  layout unless asked.
- **No added complexity.** If a simple version works, an extra layer makes it worse.
- **Reuse the real artwork.** If the brand already has a sky, an icon set or an illustration, use that
  one. A quick lookalike drawn in code looks cheap beside it. Empty space is better than a cheap drawing.
- **Generic stock icons give it away.** An icon that doesn't match its set, or doesn't clearly show the
  thing, comes out.
- **Centre what matters,** and check it by measuring, not by eye alone.
- **Let a scene change how it feels.** Start under pressure and end in relief: dark to light, crowded
  to empty, loud to calm. The feeling is the point, the effect is only how you get there.
- **Lay it out for every screen it plays on.** People watch on a phone, in a feed and on a laptop. Don't shrink
  the wide picture into a tall one, and don't crop it. Give upright screens their own layout: words on two lines,
  a mark above its word instead of beside it, one big phone instead of three small ones. Everything should use
  the space it has. Movement, words and beats stay the same in every shape.
- **Leave room at the edges.** Filling a tall screen is not touching its sides. Keep words, cards and bars to
  about three quarters of the width. Only things that are meant to run off the frame may reach the edge.
- **The last frame steps down.** The name first, one line under it, then the link, small and faded. If all three
  shout, none is read. Readable is enough for the link; it doesn't need to compete with the name.
- **In a chat, each side keeps its own edge.** Yours sits towards the right, the answer towards the left. Pulled towards the
  middle on a narrow screen, both look like they come from the same person.
- **Keep small print off the film.** Notes and explanations go beside it. That only works if what is on
  screen is honest to begin with.

## 6. Polish without breaking it

This part is for whoever does the work, person or AI.

### The loop: show, keep or drop, next

This is the recommended way to edit. The director watches and decides. They never have to read code or
wait for an export.

1. **Put the film in the viewer** ([viewer/](viewer/README.md)), and send the same link or file every time.
2. **Suggest one small change** and say in a sentence what the viewer will see. A few unrelated ones can
   wait side by side, each with its own buttons.
3. **Put it on trial.** The old way and the new way are both in the film, behind one switch. "Watch before"
   and "Watch after" replay only that moment, with sound.
4. **Get one word: keep or drop.** No reason is needed. "It's a feeling thing" is a real answer.
5. **Keep:** the new way becomes the film and the old code goes. **Drop:** the new code goes and the film is
   exactly as it was. Never leave a dropped idea half in.
6. **Write it down,** the drops too, so nobody suggests them again.
7. **Turn it into a rule.** If the answer taught you something, add it to these rules now, not at the end.
8. **Then show the next one.**

- **A drop often holds a better idea.** "Before is better, it happens too early" is a timing note. Put the
  same idea back on trial with that fixed.
- **When the director names the exact change, just make it.** Trials are for suggestions and for doubts.
- **Know when to stop.** When "before" keeps winning, the film is nearly done. Suggest one full watch
  with sound, and fix only what still bothers them.

### Rules for every change

- **Change only what was named.** A comment on one scene is not permission to redesign another.
- **Never drop a detail silently.** If a zoom, a grain or a sound cue has to go, say so.
- **Liking an idea is not asking for it.** "I like that" about a rule or a suggestion doesn't put it in
  the film. Ask, or show it as the next thing to judge.
- **When someone says "it was better before", compare with the old version frame by frame.** Don't
  rebuild it from memory. "The same as before" means exactly the same: timing, place, size and colour.
- **Fix the cause, everywhere it happens.** If one transition is wrong, check every other place that
  uses it, and say which ones you changed.
- **Take things out before adding things.** Most fixes here removed movement.
- **Watch it with sound, at full speed.** Stills show layout. They don't show timing.
- **Check the sound every time.** Play, pause, jump and replay. A film that sometimes opens silent is
  broken.
- **Export a video, or make other shapes and sizes, only when asked.** A live page can be judged in seconds.
- **Explain in plain words.** When asked what a moment does, say what the viewer sees, in order. Skip
  the code and the screenshots.
- **Say so when a request would make it worse,** give the reason, then do what the director decides.
- **Show new wording as text first,** before it goes on screen.
- **Never invent proof.** No made-up numbers, quotes or features on screen.

## Starting numbers

These worked in one 55 second film at 128 beats a minute. Adjust by eye.

| What | Start with |
|---|---|
| A message or card appearing | 0.2 to 0.3 s, fast then soft, rising 40 to 70 px on a 1080 px high frame |
| A big word settling | from 106% to 100% size in 0.25 s |
| A wipe between screens | 0.15 to 0.25 s |
| A second thing following the first | on the next beat |
| Slow push in | about 1% a second |
| Film grain | 3 to 4% strength |

## A before and after switch, in code

If the film is drawn from a time (`draw(seconds)`), one flag is enough:

```js
// Off is the film as it was. On is the one change being judged.
const rings = window.isTrying('rings') ? 1 : 4;
```

The [viewer](viewer/README.md) has the two buttons ready. Each sets the flag, jumps to a moment before the
change and stops shortly after it. Give every change its own name, `window.isTrying('rings')`, and take it
out once it is kept or dropped.

## Review checklist

- [ ] At every beat, the thing that matters is the thing that moves.
- [ ] No text has to be chased.
- [ ] Every hit lands on its beat, checked with sound.
- [ ] The picture is quiet where the music is quiet.
- [ ] No blank screen between scenes.
- [ ] Nothing was lost while polishing, and nothing unasked was added.
- [ ] It fills the frame on a phone, in a 4:5 feed and on a wide screen, and the last line can be read on each.
- [ ] Every icon and picture belongs to the same set.
- [ ] Sound plays from the first beat, and after a jump.
- [ ] Every claim on screen is true.

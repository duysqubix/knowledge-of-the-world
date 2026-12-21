# Knowledge of the World

Short, interactive tutorials for curious people. Search the collection by topic or jump to a chapter. Saved tutorials and reading progress stay in your browser.

[Open the interactive library](https://duysqubix.github.io/knowledge-of-the-world/)

[Kids’ science question checklist](QUESTIONS.md) · 21 questions for ages 6–10, organized by subject.

## Why does the Moon change shape?

[Fly from Earth into space](https://duysqubix.github.io/knowledge-of-the-world/tutorials/moon/) and see why the Moon looks different as it orbits Earth. Scrub through the phases and compare the same moment from both viewpoints.

## How Earth was made

[Travel through 4.6 billion years](https://duysqubix.github.io/knowledge-of-the-world/tutorials/earth/) in 19 stops. Drag the sky or globe, move the timeline or press Play. Try finding the third orbit before the camera moves in. Use Explore for the science sources and limits of the model.

## How Pokémon cards are made

[Run the live factory](https://duysqubix.github.io/knowledge-of-the-world/tutorials/pokepress/). Tilt the original sample, separate its layers and run it through printing, cutting and packing. The companion guide follows a Pokémon card from the design studio through the printing press to a buyer. It takes about eight minutes to explore all nine chapters.

- Switch printing inks on and off and inspect an uncut sheet.
- Compare the same Pokémon as a holo and reverse holo. See how the white ink mask controls the shine.
- Try a print run, change the contents of an example booster and compare the odds of pulling a rarity tier with the odds of pulling a specific card.

The tutorial uses the English Pokémon TCG expansion *Scarlet & Violet—151*. Its Sources panel identifies which examples come from factory footage, physical cards and third-party pack data. The foil and allocation models are simplified illustrations.

## Run locally

Serve the repository root over HTTP so that the color simulation can read its image pixels.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit [the library](http://127.0.0.1:8000/) or go straight to the [Holo lab](http://127.0.0.1:8000/tutorials/pokepress/index.html#chapter-4). The collection is a static site. The root directory can also be served by GitHub Pages.

## Add a tutorial

With Node.js 18 or later, create a draft and its catalog entry in one step.

```sh
node manage.mjs new sound-waves "How sound travels" "Physics"
```

1. Complete the lesson in `tutorials/sound-waves/index.html`. Add any media inside that folder.
2. Fill in the description, time, search terms, chapter links and optional cover images in `catalog.js`. The library builds its entries from this file.
3. Run `node manage.mjs check`. Open the local library, test the new lesson on a narrow screen and follow its return link. Check the sources and credits before publishing.

You can also add a folder and edit the catalog directly. Follow [the contribution guide](AGENTS.md) for conventions.

## Credits

PokéPress is an independent educational project. Pokémon names, card art and the expansion logo belong to their respective owners. The [tutorial credits](tutorials/pokepress/README.md) list image sources and font licenses. The collection includes no analytics or account system.

[How big is a Minecraft world?](https://duysqubix.github.io/knowledge-of-the-world/tutorials/science/#minecraft) uses original drawings, not game art. Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.

## Family reading

[How did religion become so diverse?](https://duysqubix.github.io/knowledge-of-the-world/tutorials/religion/) includes a theme selector, timeline and interactive population chart. [Lesson review](REVIEW.md) describes an experiment for each title.

## Recording and print

The Transcript link on each card opens printable text with a plain text download. The scripts are in tutorials/science/recordings.js. Keep them aligned with the main story. Experiments, sources and extra reading are optional.

Run node narrate.mjs to validate scripts without using any credits. For ElevenLabs, store a limited Text to Speech key as the repository Actions secret ELEVENLABS_API_KEY. Run ElevenLabs narration on master with a lesson id and a voice ID. Sample uses only the first section. Record uses one complete script and saves a timed MP3 and cue data in the workflow artifact. Both modes consume credits. Only run one full lesson at a time and review its audio before publishing the MP3 and updated recordings.js together in tutorials/science. Never commit a key. A visitor playing an existing file makes no paid requests.

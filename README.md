# Rationem

*A reason for the hope within you · 1 Peter 3:15*

A biblical apologetics research app. The name is the Latin word for "a reason" in 1 Peter 3:15.

Ask a question about the Christian faith and see the well-established positions, a side panel of less accepted views, and the arguments for and against each one. Answers cite passages from a library of 61 public-domain works by apologists and critics.

The app runs as a page on claude.ai, which provides the live answers, saved answers and Word downloads. Opened anywhere else, it still offers the example answer and the searchable library.

## What is here

- `site/`: the app (`index.html`, `app.js`, `text.js`), its stained-glass artwork and icons (`glass.js`) and the link preview picture (`thumb.png`)
- `build/build.js`: turns the books into the searchable library
- `build/books.tsv` and `build/fetch.sh`: the book list and the script that downloads it
- `build/example.json`: the example answer shown when the app opens
- `build/q.js` and `build/show.js`: search the library or print a passage from the command line

The downloaded books and the generated library (about 50 MB) are not stored here. To recreate them you need Git, curl and Node.js:

```sh
build/fetch.sh
node build/build.js sources
```

Then serve the `site` folder with any web server.

## Adding books

Saved answers store passage numbers. Add new works at the end of the list `W` in `build/build.js`, or older saved answers will point to the wrong passages.

## Text sources

- Project Gutenberg books, through the GITenberg copies on GitHub
- Church fathers from HistoricalChristianFaith/Writings-Database
- Berean Standard Bible (public domain) and King James Version from scrollmapper/bible_databases

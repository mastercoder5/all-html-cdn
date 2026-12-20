<h1>A collection of offline HTML games.</h1>

A repo filled with 352 offline games that each run on a single file. No CDNs are used.

Most of these games are from the [Ultimate Game Stash](https://docs.google.com/document/d/1_FmH3BlSBQI7FGgAQL59-ZPe8eCxs35wel6JUyVaG8Q) but turned offline.

**Usage:** Under the Code button, select Download ZIP. It may take a while to download. After, extract the zip by right clicking on it and selecting Extract All. Now you have the repo containing the games all in a folder. You can also clone the repository using git.


The downside of inlining everything is the file size. If you're running the files via a code editor, it's better to use **single-file.html**. It lets you fetch the files from the web or import your own.


<br>

# Use as a CDN (`<ub-g>`)

Embed any game on your own page with one script and one tag:

```html
<script src="https://cdn.jsdelivr.net/gh/mastercoder5/all-html-cdn@master/ub-g.js"></script>
<ub-g game="cookieclicker"></ub-g>
```

- `game` ignores case, spaces, dashes and punctuation (`cookieclicker`, `cookie-clicker`, `Cookie Clicker`). A unique partial name like `cookie` also works.
- Optional attributes: `lazy` (load when scrolled into view), `src` (any single-file HTML game URL), `base` (load from your own copy of `offline/`).
- Size it with CSS: `ub-g { height: 80vh; }` (default is 100% wide, 600px tall).
- Events: `ub-load` and `ub-error`. `UBG.games()` lists every available name.
- Games over 20 MB are loaded from raw.githubusercontent.com because jsDelivr refuses larger files.
- After adding or removing a game in `offline/`, run `python3 ub-g-build.py` to refresh the lookup table.

<br>

# For **Chromebooks** - See [chromeOS.md](methods/chromeOS.md)



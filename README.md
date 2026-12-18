# Bob's Radio

A calm, ad-free classical radio for someone with low vision. It has big buttons, big
high-contrast text and nothing else on screen.

It's a website that installs to the phone's home screen like an app (a "PWA"). It opens
full-screen, has its own icon, and shows play/pause on the lock screen. There's no App
Store and no developer fee. A native iOS app can come later (see [Roadmap](#roadmap)).

## Where the music comes from

The app itself never adds ads. The stations were chosen because they play little or no
advertising:

| Station | Source | Ads? |
| --- | --- | --- |
| **Calm Orchestra** | 47 slow movements and gentle orchestral pieces (about 5½ hours): Brahms, Beethoven, Mozart, Dvořák, Tchaikovsky, Vivaldi and more. Shuffled by the app. | Never |
| **Quiet Strings & Piano** | 57 gentle piano and string-quartet pieces (about 5 hours): Chopin nocturnes, Schubert, Schumann, Bach, Beethoven and more. Shuffled by the app. | Never |
| **Opera Favorites** | 61 famous arias, choruses, intermezzi and overtures (about 5 hours): Mozart, Verdi, Puccini, Bizet, Rossini, Donizetti, Wagner and more. Shuffled by the app. | Never |
| **Opera Live** | [WQXR Operavore](https://www.wqxr.org/), New York public radio's 24-hour opera stream | None / rare station breaks |
| **Spanish Classics** | 33 pieces by Spanish composers (about 2¼ hours): Albéniz, Granados, Tárrega, Falla, Sarasate, Soler, Sor and Boccherini, plus Spanish-inspired Chabrier and Debussy. Shuffled by the app. | Never |
| **Relax Radio** | [YourClassical Relax](https://www.yourclassical.org/), a public radio stream | None / rare station breaks |
| **Swiss Classic** | [Radio Swiss Classic](https://www.radioswissclassic.ch/), Swiss public radio | None, very little talk |
| **The Classical Station** | [WCPE](https://theclassicalstation.org/), listener-supported | Commercial-free (has hosts) |
| **Venice Classic** | [Venice Classic Radio](https://www.veniceclassicradio.eu/), Italy | None |
| **Chamber Music** | [YourClassical Chamber Music](https://www.yourclassical.org/), public radio | None / rare station breaks |

### Where the playlist recordings come from

- **Calm Orchestra** and **Quiet Strings & Piano**: [Musopen](https://musopen.org/) recordings, public
  domain or CC0, via the Internet Archive
  ([main collection](https://archive.org/details/MusopenCollectionAsFlac),
  [complete Chopin](https://archive.org/details/musopen-chopin)) and
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Musopen).
- **Opera Favorites**: public-domain recordings on Wikimedia Commons: Musopen, the
  U.S. Marine Band, 1950s LP transfers (Fricsay's *Figaro* and *Magic Flute*, Krips's
  *Don Giovanni*) and 78 rpm transfers from the
  [Swiss Foundation Public Domain](https://commons.wikimedia.org/wiki/Category:Swiss_Foundation_Public_Domain).
  The 78s (Gigli, Schipa, Caruso, Ponselle and others) are mono and slightly crackly.
- **Spanish Classics**: public-domain and CC0 recordings on Wikimedia Commons, four
  early acoustic recordings (1912–1923) on the Internet Archive, and the Creative Commons
  recordings credited below.

#### Credits for Creative Commons recordings

These recordings may be shared with credit. Each is streamed unchanged from Wikimedia Commons.

| Piece | Performer / author | Licence |
| --- | --- | --- |
| Massenet: *Thaïs*, Méditation | Bomsori Kim, violin; Premiere Performances of Hong Kong | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| Albéniz: Asturias (Leyenda) | David Hernando Vitores, guitar | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Albéniz: Tango, Op. 165 No. 2 | Wasei Duo (David Hernando Vitores, Kayoko Morimoto) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Albéniz: *Iberia*, El Albaicín | ESMUC (Escola Superior de Música de Catalunya) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Albéniz: Zortziko | Flopinot2012 (Wikimedia Commons) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| Tárrega: Recuerdos de la Alhambra | Carlo Alberto Boni | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Sarasate: Romanza andaluza | Carrie Rehkopf, violin | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Falla: *La vida breve*, Spanish Dance | Carrie Rehkopf, violin | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Falla: *Suite populaire espagnole*, El paño moruno and Nana | John Michel, cello | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| Sor: Studies Op. 35 No. 17 and Op. 11 No. 2 | Jujutacular (Wikimedia Commons) | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |

Live stations can change their policies or addresses over time. Check them with:

```bash
python3 scripts/check_streams.py
```

To add, remove or reorder stations, edit [`web/stations.js`](web/stations.js).

## Features

- One giant **Play / Pause** button, plus **Previous / Next station**.
- **Skip this piece** on the recording stations.
- Tap any station in the list to switch to it straight away.
- **Colors**: Yellow on black (default, low glare for glaucoma) or Black on cream.
- **Text size**: Large, Larger (default) or Largest. Both settings are remembered.
- Volume is left to the device: the phone's side buttons, or the computer's volume keys.
- Lock-screen and headphone controls. Next/previous on the lock screen change station.
- Reconnects on its own if a stream drops, and tries a backup address when it has one.
- Keyboard: Space plays or pauses, ← → change station.

## Installing on an iPhone or iPad

1. Open the site's address in **Safari**.
2. Tap the **Share** button, then **Add to Home Screen**, then **Add**.
3. Open **Bob's Radio** from the home screen. Tip: drag it to the dock so it's easy to find.

## Running it locally

There's no build step. It's plain HTML, CSS and JavaScript.

```bash
python3 -m http.server 8080 --directory web
```

Then open <http://localhost:8080>.

## Hosting

**Live site: <https://bobtheheart.github.io/bobs-radio/>**

Every push to `main` publishes the `web/` folder to GitHub Pages automatically
(see [`.github/workflows/pages.yml`](.github/workflows/pages.yml)). The update shows up
about a minute later.

The site is plain static files, so any other host (Netlify, Cloudflare Pages) would work
too. It must be served over **https** for the home-screen install to work.

## Project layout

```
web/                  the app (deploy this folder)
  index.html
  styles.css
  app.js              player logic
  stations.js         station list
  sw.js               service worker (makes the app open fast; never caches music)
  manifest.webmanifest
  icons/
scripts/
  check_streams.py    checks every station link
  make_icons.py       regenerates the app icons
```

When you change any file in `web/`, bump `VERSION` in `web/sw.js` so installed copies
pick up the update.

## Roadmap

- [ ] Show "now playing" titles for the live stations.
- [ ] More public-domain recordings.
- [ ] Native iOS app (SwiftUI) for Siri ("Hey Siri, play Bob's Radio"), CarPlay and
      steadier background playback. It would reuse the same station list.

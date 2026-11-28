// The station list for Bob's Radio.
//
// Two kinds of stations:
//   "playlist" – free public-domain recordings we shuffle ourselves. Never any ads.
//   "live"     – real internet radio stations that are listener- or publicly-funded
//                and play little or no advertising.
//
// To add or remove a station, edit this file. Run `python3 scripts/check_streams.py`
// afterwards to make sure every link still works.

const MUSOPEN = "https://archive.org/download/MusopenCollectionAsFlac/";

// Gentle pieces and slow movements from the Musopen collection on the Internet Archive.
// Public domain (https://creativecommons.org/publicdomain/mark/1.0/).
const CALM_ORCHESTRA = [
  ["Edvard Grieg", "Peer Gynt: Morning", "Greig_PeerGynt/EdvardGrieg-PeerGyntSuiteNo.1Op.46-01-Morning.mp3"],
  ["Edvard Grieg", "Peer Gynt: Aase's Death", "Greig_PeerGynt/EdvardGrieg-PeerGyntSuiteNo.1Op.46-02-AasesDeath.mp3"],
  ["Edvard Grieg", "Peer Gynt: Anitra's Dream", "Greig_PeerGynt/EdvardGrieg-PeerGyntSuiteNo.1Op.46-03-AnitrasDream.mp3"],
  ["Felix Mendelssohn", "The Hebrides (Fingal's Cave)", "Mendelssohn_Hebrides/FelixMendelssohn-HebridesOvertureFingalsCave.mp3"],
  ["Felix Mendelssohn", "Scottish Symphony: Adagio", "Mendelssohn_ScottishSymphony/FelixMendelssohn-SymphonyNo.3InAMinorscottishOp.56-03-Adagio.mp3"],
  ["Felix Mendelssohn", "Italian Symphony: Andante", "Mendelssohn_ItalianSymphony/FelixMendelssohn-SymphonyNo.4InAMajorOp.90italian-02-AndanteConMoto.mp3"],
  ["Johannes Brahms", "Symphony No. 1: Andante", "Brahms_SymphonyNo.1inCMinor/JohannesBrahms-SymphonyNo.1InCMinorOp.68-02-AndanteSostenuto.mp3"],
  ["Johannes Brahms", "Symphony No. 1: Allegretto", "Brahms_SymphonyNo.1inCMinor/JohannesBrahms-SymphonyNo.1InCMinorOp.68-03-UnPocoAllegrettoEGrazioso.mp3"],
  ["Johannes Brahms", "Symphony No. 2: Adagio", "Brahms_SymphonyNo.2inDMajor/JohannesBrahms-SymphonyNo.2InDMajorOp.73-02-AdagioNonToppo.mp3"],
  ["Johannes Brahms", "Symphony No. 2: Allegretto", "Brahms_SymphonyNo.2inDMajor/JohannesBrahms-SymphonyNo.2InDMajorOp.73-03-AllegrettoGraziosotake1.mp3"],
  ["Johannes Brahms", "Symphony No. 3: Andante", "Brahms_SymphonyNo.3inFMajor/JohannesBrahms-SymphonyNo.3InFMajorOp.90-02-Andante.mp3"],
  ["Johannes Brahms", "Symphony No. 3: Poco allegretto", "Brahms_SymphonyNo.3inFMajor/JohannesBrahms-SymphonyNo.3InFMajorOp.90-03-PocoAllegretto.mp3"],
  ["Johannes Brahms", "Symphony No. 4: Andante", "Brahms_SymphonyNo.4inEMinor/JohannesBrahms-SymphonyNo.4InEMinorOp.98-02-AndanteModerato.mp3"],
  ["Wolfgang Amadeus Mozart", "Symphony No. 40: Andante", "Mozart_SymphonyNo.40inGMinor/WolfgangAmadeusMozart-SymphonyNo.40InGMinorK.550-02-Andante.mp3"],
  ["Bedřich Smetana", "The Moldau (Vltava)", "Smetana_Vltava/BedichSmetana-MVlast-Vltava.mp3"],
  ["Josef Suk", "Meditation", "Suk_Meditation/JosefSuk-Meditation.mp3"],
  ["Alexander Borodin", "In the Steppes of Central Asia", "Borodin_InTheSteppesOfCentralAsia/AlexanderBorodin-InTheSteppesOfCentralAsia.mp3"],
  ["Pyotr Ilyich Tchaikovsky", "Symphony No. 6: Allegro con grazia", "Tchaikovsky_SymphonyPathetique/PyotrIlyichTchaikovsky-SymphonyNo.6InBMinorOp.74pathtique-02-AllegroConGracia.mp3"],
];

const STRINGS_AND_PIANO = [
  ["Johann Sebastian Bach", "Goldberg Variations: Aria", "Bach_GoldbergVariations/JohannSebastianBach-01-GoldbergVariationsBwv.988-Aria.mp3"],
  ["Johann Sebastian Bach", "Goldberg Variations: Variation 13", "Bach_GoldbergVariations/JohannSebastianBach-14-GoldbergVariationsBwv.988-Variation13.mp3"],
  ["Johann Sebastian Bach", "Goldberg Variations: Aria da capo", "Bach_GoldbergVariations/JohannSebastianBach-32-GoldbergVariationsBwv.988-AriaDaCapo.mp3"],
  ["Ludwig van Beethoven", "String Quartet No. 6: Adagio", "Beethoven_StringQuartetNo.6inBFlatMajorOp.18/LudwigVanBeethoven-StringQuartetNo.6InBFlatMajorOp.18No.6-02-AdagioMaNonTroppo.mp3"],
  ["Alexander Borodin", "String Quartet No. 2: Nocturne", "Borodin_StringQuartetNo.2inDMajor/AlexanderBorodin-StringQuartetNo.2InDMajor-03-NocturneAndante.mp3"],
  ["Antonín Dvořák", "American Quartet: Lento", "Dvorak_StringQuartetNo.12inFMajorOp.96/AntonnDvorak-StringQuartetNo.12InFMajorOp.96American-02-Lento.mp3"],
  ["Antonín Dvořák", "String Quartet No. 10: Romanza", "Dvorak_StringQuartetNo.10inEFlatOp.51/AntonnDvorak-StringQuartetNo.10InEFlatOp.51-03-Romanza.mp3"],
  ["Joseph Haydn", "Lark Quartet: Adagio cantabile", "Haydn_StringQuartetInDMajorOp.64/JosephHaydn-StringQuartetInDOp.645H363Lark-02-AdagioCantabile.mp3"],
  ["Wolfgang Amadeus Mozart", "String Quartet No. 19: Andante cantabile", "Mozart_StringQuartetNo.19inCMajorK465/WolfgangAmadeusMozart-StringQuartetNo.19InCK465Dissonance-02-AndanteCantabile.mp3"],
  ["Wolfgang Amadeus Mozart", "String Quartet No. 15: Andante", "Mozart_StringQuartetNo.15inDMinorK421/WolfgangAmadeusMozart-StringQuartetNo.15InDMinorK421-02-Andante.mp3"],
  ["Felix Mendelssohn", "String Quartet No. 6: Adagio", "Mendelssohn_StringQuartetNo.6inFMinorOp.80/FelixMendelssohn-StringQuartetNo.6InFMinorOp.80-03-Adagio.mp3"],
  ["Franz Schubert", "Piano Sonata D. 664: Andante", "Schubert_SonataInAMajorD.664/FranzSchubert-SonataInAMajorD.664-02-Andante.mp3"],
  ["Franz Schubert", "Piano Sonata D. 958: Adagio", "Schubert_SonataInCMinorD.958/FranzSchubert-SonataInCMinorD.958-02-Adagio.mp3"],
  ["Franz Schubert", "Piano Sonata D. 959: Andantino", "Schubert_SonataInAMinorD.959/FranzSchubert-SonataInAMinorD.959-02-Andantino.mp3"],
  ["Josef Suk", "Meditation", "Suk_Meditation/JosefSuk-Meditation.mp3"],
];

const toTracks = (list) =>
  list.map(([composer, title, path]) => ({ composer, title, url: MUSOPEN + path }));

export const STATIONS = [
  {
    id: "calm-orchestra",
    kind: "playlist",
    name: "Calm Orchestra",
    tagline: "Gentle symphonies. Never any ads.",
    source: "Musopen recordings, public domain",
    tracks: toTracks(CALM_ORCHESTRA),
  },
  {
    id: "strings-piano",
    kind: "playlist",
    name: "Quiet Strings & Piano",
    tagline: "Soft quartets and piano. Never any ads.",
    source: "Musopen recordings, public domain",
    tracks: toTracks(STRINGS_AND_PIANO),
  },
  {
    id: "yc-relax",
    kind: "live",
    name: "Relax Radio",
    tagline: "Peaceful classical, all day and night.",
    source: "YourClassical Relax, public radio (Minnesota)",
    urls: ["https://relax.stream.publicradio.org/relax.mp3"],
  },
  {
    id: "swiss-classic",
    kind: "live",
    name: "Swiss Classic",
    tagline: "Classical music with almost no talking.",
    source: "Radio Swiss Classic, Swiss public radio",
    urls: [
      "https://stream.srg-ssr.ch/srgssr/rsc_de/mp3/128",
      "https://stream.srg-ssr.ch/srgssr/rsc_fr/mp3/128",
    ],
  },
  {
    id: "wcpe",
    kind: "live",
    name: "The Classical Station",
    tagline: "Commercial-free classical from North Carolina.",
    source: "WCPE, listener-supported",
    urls: ["https://audio-mp3.ibiblio.org/wcpe.mp3"],
  },
  {
    id: "venice-classic",
    kind: "live",
    name: "Venice Classic",
    tagline: "Classical music, no ads and no chatter.",
    source: "Venice Classic Radio, Italy",
    urls: ["https://uk2.streamingpulse.com/ssl/vcr1"],
  },
  {
    id: "yc-chamber",
    kind: "live",
    name: "Chamber Music",
    tagline: "Small ensembles, strings and piano.",
    source: "YourClassical Chamber Music, public radio",
    urls: ["https://chambermusic.stream.publicradio.org/chambermusic.mp3"],
  },
];

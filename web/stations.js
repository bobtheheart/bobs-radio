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

// Gentle pieces and slow movements. Every recording is public domain or CC0:
//  - Musopen collection on the Internet Archive (https://archive.org/details/MusopenCollectionAsFlac)
//  - Musopen's complete Chopin on the Internet Archive (https://archive.org/details/musopen-chopin)
//  - Wikimedia Commons, Category:Musopen (https://commons.wikimedia.org/wiki/Category:Musopen)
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
  // More slow movements and gentle pieces, from Wikimedia Commons (public domain / CC0).
  ["Antonín Dvořák", "New World Symphony: Largo", "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c3/Antonin_Dvorak_-_symphony_no._9_in_e_minor_%27from_the_new_world%27%2C_op._95_-_ii._largo.ogg/Antonin_Dvorak_-_symphony_no._9_in_e_minor_%27from_the_new_world%27%2C_op._95_-_ii._largo.ogg.mp3"],
  ["Tomaso Albinoni", "Oboe Concerto in D minor: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/da/Albinoni%2C_Concerto_for_Oboe_and_Strings_No._2_in_D_minor%2C_Op._9%2C_II._Adagio.ogg/Albinoni%2C_Concerto_for_Oboe_and_Strings_No._2_in_D_minor%2C_Op._9%2C_II._Adagio.ogg.mp3"],
  ["Felix Mendelssohn", "A Midsummer Night's Dream: Nocturne", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/de/A_Midsummer_Night%27s_Dream%2C_Op._61_-_Nocturne.ogg/A_Midsummer_Night%27s_Dream%2C_Op._61_-_Nocturne.ogg.mp3"],
  ["Ludwig van Beethoven", "Pastoral Symphony: Arrival in the Country", "https://upload.wikimedia.org/wikipedia/commons/transcoded/d/d5/Ludwig_van_Beethoven_-_symphony_no._6_in_f_major_%27pastoral%27%2C_op._68_-_i._allegro_non_troppo.ogg/Ludwig_van_Beethoven_-_symphony_no._6_in_f_major_%27pastoral%27%2C_op._68_-_i._allegro_non_troppo.ogg.mp3"],
  ["Ludwig van Beethoven", "Pastoral Symphony: Scene by the Brook", "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a9/Ludwig_van_Beethoven_-_symphony_no._6_in_f_major_%27pastoral%27%2C_op._68_-_ii._andante_molto_mosso.ogg/Ludwig_van_Beethoven_-_symphony_no._6_in_f_major_%27pastoral%27%2C_op._68_-_ii._andante_molto_mosso.ogg.mp3"],
  ["Ludwig van Beethoven", "Pastoral Symphony: Shepherd's Song", "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/67/Ludwig_van_Beethoven_-_symphony_no._6_in_f_major_%27pastoral%27%2C_op._68_-_v._allegretto.ogg/Ludwig_van_Beethoven_-_symphony_no._6_in_f_major_%27pastoral%27%2C_op._68_-_v._allegretto.ogg.mp3"],
  ["Ludwig van Beethoven", "Symphony No. 4: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8c/Ludwig_van_Beethoven_-_symphony_no._4_in_b_flat_major%2C_op._60_-_ii._adagio.ogg/Ludwig_van_Beethoven_-_symphony_no._4_in_b_flat_major%2C_op._60_-_ii._adagio.ogg.mp3"],
  ["Ludwig van Beethoven", "Symphony No. 5: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Ludwig_van_Beethoven_-_symphony_no._5_in_c_minor%2C_op._67_-_ii._andante_con_moto.ogg/Ludwig_van_Beethoven_-_symphony_no._5_in_c_minor%2C_op._67_-_ii._andante_con_moto.ogg.mp3"],
  ["Ludwig van Beethoven", "Piano Concerto No. 1: Largo", "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b4/Ludwig_van_Beethoven_-_piano_concerto_no._1_in_c_major%2C_op._15_-_ii._largo.ogg/Ludwig_van_Beethoven_-_piano_concerto_no._1_in_c_major%2C_op._15_-_ii._largo.ogg.mp3"],
  ["Ludwig van Beethoven", "Wind Sextet: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/46/Ludwig_van_Beethoven_-_wind_sextet_in_e_flat%2C_op._71_-_ii._adagio.ogg/Ludwig_van_Beethoven_-_wind_sextet_in_e_flat%2C_op._71_-_ii._adagio.ogg.mp3"],
  ["Edvard Grieg", "Piano Concerto: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/9d/Edvard_Grieg_-_piano_concerto_in_a_minor%2C_op._16_-_ii._adagio.ogg/Edvard_Grieg_-_piano_concerto_in_a_minor%2C_op._16_-_ii._adagio.ogg.mp3"],
  ["Sergei Rachmaninoff", "Piano Concerto No. 2: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a5/Sergei_Rachmaninoff_-_piano_concerto_no._2_in_c_minor%2C_op._18_-_ii._adagio_sostenuto.ogg/Sergei_Rachmaninoff_-_piano_concerto_no._2_in_c_minor%2C_op._18_-_ii._adagio_sostenuto.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Piano Concerto No. 17: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ef/Mozart_-_Concerto_No.17_in_G_-_II._Andante.ogg/Mozart_-_Concerto_No.17_in_G_-_II._Andante.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Piano Concerto No. 15: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/eb/Mozart_Piano_Concerto_No._15_in_B_flat_major_K450_II._Andante_%28Mozart%29_European_Archive.ogg/Mozart_Piano_Concerto_No._15_in_B_flat_major_K450_II._Andante_%28Mozart%29_European_Archive.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Eine kleine Nachtmusik: Romanze", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/40/Mozart_-_Serenade_No._13_for_strings_in_G_major%2C_K._525_-_Romanze.ogg/Mozart_-_Serenade_No._13_for_strings_in_G_major%2C_K._525_-_Romanze.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Haffner Symphony: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a1/Symphony_no._35_in_D_%27Haffner%27_K._385_II._Andante_%28Mozart%29_European_Archive.ogg/Symphony_no._35_in_D_%27Haffner%27_K._385_II._Andante_%28Mozart%29_European_Archive.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Symphony No. 34: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/4a/Mozart_Symphony_No.34_C_major_II._Andante_di_molto_%28Mozart%29_European_Archive.ogg/Mozart_Symphony_No.34_C_major_II._Andante_di_molto_%28Mozart%29_European_Archive.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Violin Concerto No. 1: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/76/Violin_Concerto_no._1_in_B_flat_major_K._207_II._Adagio_%28Mozart%29_European_Archive.ogg/Violin_Concerto_no._1_in_B_flat_major_K._207_II._Adagio_%28Mozart%29_European_Archive.ogg.mp3"],
  ["Pyotr Ilyich Tchaikovsky", "Piano Concerto No. 1: Andantino", "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e2/Tchaikovsky%2C_Concerto_No.1_in_B-flat_minor_Op.23%2C_II._Andantino.ogg/Tchaikovsky%2C_Concerto_No.1_in_B-flat_minor_Op.23%2C_II._Andantino.ogg.mp3"],
  ["Pyotr Ilyich Tchaikovsky", "Symphony No. 3: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Tchaikovsky_Symphony_No.3_in_D_major_III._Andante_%28Tchaikovsky%29_European_Archive.ogg/Tchaikovsky_Symphony_No.3_in_D_major_III._Andante_%28Tchaikovsky%29_European_Archive.ogg.mp3"],
  ["Pyotr Ilyich Tchaikovsky", "Symphony No. 4: Andantino", "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/P.I._Tchalkovsky_Symphony_No.4_in_F_Minor_Op.36_II._Andantino_%28Tchaikovsky%29_European_Archive.ogg/P.I._Tchalkovsky_Symphony_No.4_in_F_Minor_Op.36_II._Andantino_%28Tchaikovsky%29_European_Archive.ogg.mp3"],
  ["Johannes Brahms", "Double Concerto: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/47/Johannes_Brahms_-_concerto_in_a_minor%2C_op._102_%27double_concerto%27_-_ii._andante.ogg/Johannes_Brahms_-_concerto_in_a_minor%2C_op._102_%27double_concerto%27_-_ii._andante.ogg.mp3"],
  ["Camille Saint-Saëns", "Cello Concerto No. 1: Allegretto", "https://upload.wikimedia.org/wikipedia/commons/transcoded/9/97/Camille_Saint-Saens_-_cello_concerto_no._1_in_a_minor%2C_op._33_-_ii._allegretto_con_mot.ogg/Camille_Saint-Saens_-_cello_concerto_no._1_in_a_minor%2C_op._33_-_ii._allegretto_con_mot.ogg.mp3"],
  ["Antonio Vivaldi", "Spring: Largo", "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/39/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Spring%2C_RV_269_-_II._Largo.ogg/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Spring%2C_RV_269_-_II._Largo.ogg.mp3"],
  ["Antonio Vivaldi", "Autumn: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/83/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Autumn%2C_RV_293_-_II._Adagio_molto.ogg/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Autumn%2C_RV_293_-_II._Adagio_molto.ogg.mp3"],
  ["Antonio Vivaldi", "Winter: Largo", "https://upload.wikimedia.org/wikipedia/commons/transcoded/8/8b/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Winter%2C_RV_297_-_II._Largo.ogg/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Winter%2C_RV_297_-_II._Largo.ogg.mp3"],
  ["Antonio Vivaldi", "Bassoon Concerto in A minor: Larghetto", "https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a7/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Bassoon_Concerto_in_A_minor%2C_RV_498_-_II._Larghetto.ogg/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Bassoon_Concerto_in_A_minor%2C_RV_498_-_II._Larghetto.ogg.mp3"],
  ["Antonio Vivaldi", "Concerto for Four Violins: Largo", "https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5c/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_L%27estro_armonico%2C_Concerto_No._10%2C_RV_580_-_II._Largo-Larghetto.ogg/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_L%27estro_armonico%2C_Concerto_No._10%2C_RV_580_-_II._Largo-Larghetto.ogg.mp3"],
  ["Antonio Vivaldi", "Concerto for Two Mandolins: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/b/b3/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Concerto_for_2_Mandolins_in_G_major%2C_RV_532_-_II._Andante.ogg/The_Modena_Chamber_Orchestra_-_Vivaldi%27s_Concerto_for_2_Mandolins_in_G_major%2C_RV_532_-_II._Andante.ogg.mp3"],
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
  // Chopin (Musopen, CC0), plus more piano and strings from Musopen and Wikimedia Commons.
  ["Frédéric Chopin", "Nocturne in B-flat minor, Op. 9 No. 1", "https://archive.org/download/musopen-chopin/NocturneOp.9No.1InBFlatMinor.mp3"],
  ["Frédéric Chopin", "Nocturne in E-flat, Op. 9 No. 2", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%209%20no.%202%20in%20E%20flat%20major.mp3"],
  ["Frédéric Chopin", "Nocturne in F, Op. 15 No. 1", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%2015%20no.%201%20In%20F%20major.mp3"],
  ["Frédéric Chopin", "Nocturne in D-flat, Op. 27 No. 2", "https://archive.org/download/musopen-chopin/NocturneOp27No2.mp3"],
  ["Frédéric Chopin", "Nocturne in B, Op. 32 No. 1", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%2032%20no.%201%20in%20B%20major.mp3"],
  ["Frédéric Chopin", "Nocturne in A-flat, Op. 32 No. 2", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%2032%20no.%202%20in%20A%20flat%20major.mp3"],
  ["Frédéric Chopin", "Nocturne in F minor, Op. 55 No. 1", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%2055%20no.%201%20in%20F%20minor.mp3"],
  ["Frédéric Chopin", "Nocturne in E-flat, Op. 55 No. 2", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%2055%20no.%202%20in%20E%20flat%20major.mp3"],
  ["Frédéric Chopin", "Nocturne in E, Op. 62 No. 2", "https://archive.org/download/musopen-chopin/Nocturne%20Op.%2062%20no.%202%20in%20E%20major.mp3"],
  ["Frédéric Chopin", "Nocturne in E minor, Op. 72 No. 1", "https://archive.org/download/musopen-chopin/NocturneOp.72No.1InEMinor.mp3"],
  ["Frédéric Chopin", "Nocturne in C-sharp minor (Lento)", "https://archive.org/download/musopen-chopin/Nocturne%20B.%2049%20in%20C%20sharp%20minor%20%27Lento%20con%20gran%20espressione%27%20%281%29.mp3"],
  ["Frédéric Chopin", "Prelude No. 15 'Raindrop'", "https://archive.org/download/musopen-chopin/Prelude%20Op.%2028%20no.%2015.mp3"],
  ["Frédéric Chopin", "Prelude No. 13", "https://archive.org/download/musopen-chopin/Prelude%20Op.%2028%20no.%2013.mp3"],
  ["Frédéric Chopin", "Prelude No. 17", "https://archive.org/download/musopen-chopin/Prelude%20Op.%2028%20no.%2017.mp3"],
  ["Frédéric Chopin", "Prelude No. 6", "https://archive.org/download/musopen-chopin/Prelude%20Op.%2028%20no.%206.mp3"],
  ["Frédéric Chopin", "Prelude No. 21", "https://archive.org/download/musopen-chopin/Prelude%20Op.%2028%20no.%2021.mp3"],
  ["Frédéric Chopin", "Waltz in A-flat, Op. 69 No. 1", "https://archive.org/download/musopen-chopin/Waltz%20Op.%2069%20no.%201%20in%20A%20flat%20major.mp3"],
  ["Frédéric Chopin", "Waltz in B minor, Op. 69 No. 2", "https://archive.org/download/musopen-chopin/Waltz%20Op.%2069%20no.%202%20in%20B%20minor.mp3"],
  ["Frédéric Chopin", "Waltz in C-sharp minor, Op. 64 No. 2", "https://archive.org/download/musopen-chopin/Waltz%20Op.%2064%20no.%202%20in%20C%20sharp%20minor.mp3"],
  ["Frédéric Chopin", "Waltz in A minor, Op. 34 No. 2", "https://archive.org/download/musopen-chopin/WaltzOp.34No.2InAMinor.mp3"],
  ["Frédéric Chopin", "Waltz in F minor, Op. 70 No. 2", "https://archive.org/download/musopen-chopin/Waltz%20Op.%2070%20no.%202%20in%20F%20minor.mp3"],
  ["Frédéric Chopin", "Cello Sonata: Largo", "https://archive.org/download/musopen-chopin/Sonata%20for%20Piano%20and%20Cello%20in%20G%20Minor%2C%20Op.%2065%20-%20III.%20Largo.mp3"],
  ["Ludwig van Beethoven", "Moonlight Sonata: Adagio sostenuto", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/48/Ludwig_van_Beethoven_-_sonata_no._14_in_c_sharp_minor_%27moonlight%27%2C_op._27_no._2_-_i._adagio_sostenuto.ogg/Ludwig_van_Beethoven_-_sonata_no._14_in_c_sharp_minor_%27moonlight%27%2C_op._27_no._2_-_i._adagio_sostenuto.ogg.mp3"],
  ["Ludwig van Beethoven", "Pathétique Sonata: Adagio cantabile", "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/63/Beethoven%2C_Sonata_No._8_in_C_Minor_Pathetique%2C_Op._13_-_II._Adagio_cantabile.ogg/Beethoven%2C_Sonata_No._8_in_C_Minor_Pathetique%2C_Op._13_-_II._Adagio_cantabile.ogg.mp3"],
  ["Ludwig van Beethoven", "Pastorale Sonata: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/49/Ludwig_van_Beethoven_-_sonata_no._15_in_d_major%2C_op._28_%27pastorale%27_-_ii._andante.ogg/Ludwig_van_Beethoven_-_sonata_no._15_in_d_major%2C_op._28_%27pastorale%27_-_ii._andante.ogg.mp3"],
  ["Franz Schubert", "Piano Sonata D. 960: Andante sostenuto", "https://upload.wikimedia.org/wikipedia/commons/transcoded/e/e3/Franz_Schubert_-_sonata_in_b_flat%2C_d._960_-_ii._andante_sostenuto.ogg/Franz_Schubert_-_sonata_in_b_flat%2C_d._960_-_ii._andante_sostenuto.ogg.mp3"],
  ["Franz Schubert", "Piano Sonata D. 845: Andante", "https://archive.org/download/MusopenCollectionAsFlac/Schubert_SonataInAMinorD.845/FranzSchubert-SonataInAMinorD.845-02-AndantePocoMosso.mp3"],
  ["Franz Schubert", "Piano Sonata D. 568: Andante molto", "https://archive.org/download/MusopenCollectionAsFlac/Schubert_SonataInEFlatMajorD.568/FranzSchubert-SonataInEFlatMajorD.568-02-AndanteMolto.mp3"],
  ["Franz Schubert", "Piano Sonata D. 784: Andante", "https://archive.org/download/MusopenCollectionAsFlac/Schubert_SonataInAMinorD.784/FranzSchubert-SonataInAMinorD.784-02-Andante.mp3"],
  ["Robert Schumann", "Scenes from Childhood: Dreaming", "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/06/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_vii._dreaming.ogg/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_vii._dreaming.ogg.mp3"],
  ["Robert Schumann", "Scenes from Childhood: Child Falling Asleep", "https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fa/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_xii._child_falling_asleep.ogg/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_xii._child_falling_asleep.ogg.mp3"],
  ["Robert Schumann", "Scenes from Childhood: The Poet Speaks", "https://upload.wikimedia.org/wikipedia/commons/transcoded/4/42/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_xiii._the_poet_speaks.ogg/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_xiii._the_poet_speaks.ogg.mp3"],
  ["Robert Schumann", "Scenes from Childhood: Of Foreign Lands", "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/ce/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_i._of_foreign_lands_and_peoples.ogg/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_i._of_foreign_lands_and_peoples.ogg.mp3"],
  ["Robert Schumann", "Scenes from Childhood: At the Fireside", "https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0a/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_viii._at_the_fireside.ogg/Robert_Schumann_-_scenes_from_childhood%2C_op._15_-_viii._at_the_fireside.ogg.mp3"],
  ["Johannes Brahms", "Intermezzo in A, Op. 118 No. 2", "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/7e/Johannes_Brahms_-_klavierstucke%2C_op._118_-_ii._intermezzo.ogg/Johannes_Brahms_-_klavierstucke%2C_op._118_-_ii._intermezzo.ogg.mp3"],
  ["Wolfgang Amadeus Mozart", "Piano Sonata K. 333: Andante cantabile", "https://upload.wikimedia.org/wikipedia/commons/transcoded/7/78/Wolfgang_Amadeus_Mozart_-_sonata_no._13_in_b_flat_major%2C_k.333_-_ii._andante_cantabile.ogg/Wolfgang_Amadeus_Mozart_-_sonata_no._13_in_b_flat_major%2C_k.333_-_ii._andante_cantabile.ogg.mp3"],
  ["Johann Sebastian Bach", "Italian Concerto: Andante", "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c4/J._S._Bach_-_Italian_Concerto%2C_BWV._971_-_2._Andante.ogg/J._S._Bach_-_Italian_Concerto%2C_BWV._971_-_2._Andante.ogg.mp3"],
  ["George Frideric Handel", "Keyboard Suite in F: Adagio", "https://upload.wikimedia.org/wikipedia/commons/transcoded/6/66/Handel_-_Suite_Vol.1_No._2_in_F_major_HWV_427_-_1._Adagio.oga/Handel_-_Suite_Vol.1_No._2_in_F_major_HWV_427_-_1._Adagio.oga.mp3"],
  ["Johann Sebastian Bach", "Goldberg Variations: Variation 15", "https://archive.org/download/MusopenCollectionAsFlac/Bach_GoldbergVariations/JohannSebastianBach-16-GoldbergVariationsBwv.988-Variation15.CanonOnTheFifth.mp3"],
  ["Johann Sebastian Bach", "Goldberg Variations: Variation 21", "https://archive.org/download/MusopenCollectionAsFlac/Bach_GoldbergVariations/JohannSebastianBach-22-GoldbergVariationsBwv.988-Variation21.CanonOnTheSeventh.mp3"],
  ["Johann Sebastian Bach", "Goldberg Variations: Variation 25", "https://archive.org/download/MusopenCollectionAsFlac/Bach_GoldbergVariations/JohannSebastianBach-26-GoldbergVariationsBwv.988-Variation25.mp3"],
  ["Alexander Borodin", "String Quartet No. 1: Andante", "https://archive.org/download/MusopenCollectionAsFlac/Borodin_StringQuartetNo.1inAMajor/AlexanderBorodin-StringQuartetNo.1InAMajor-02-AndanteConMoto.mp3"],
];

// Each entry is [composer, title, link]. A link without "https://" is a path in the
// Musopen collection above; anything else is used as-is.
const toTracks = (list) =>
  list.map(([composer, title, link]) => ({
    composer,
    title,
    url: link.startsWith("https://") ? link : MUSOPEN + link,
  }));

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
    tagline: "Soft piano and string quartets. Never any ads.",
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

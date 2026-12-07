/* A1 curriculum and published practice. */
(function (data) {
  data.levels.A1 = [
  {
    "id": "a1-grammar-01",
    "level": "A1",
    "section": "grammar",
    "name": "Sich vorstellen",
    "vocab": [
      "heißen",
      "wohnen",
      "kommen"
    ],
    "grammar": "Personalpronomen und Verbkonjugation"
  },
  {
    "id": "a1-grammar-02",
    "level": "A1",
    "section": "grammar",
    "name": "Im Alltag",
    "vocab": [
      "Kaffee",
      "Uhrzeit",
      "Einkaufen"
    ],
    "grammar": "Artikel: der, die, das"
  },
  {
    "id": "a1-grammar-03",
    "level": "A1",
    "section": "grammar",
    "name": "Unterwegs",
    "vocab": [
      "Bahnhof",
      "links",
      "geradeaus"
    ],
    "grammar": "Fragen mit wo und wohin"
  }
];
  const media = 'media/a1/sich-vorstellen/';
  data.levels.A1[0].tasks = [
    {
      date: -10101,
      type: 'Richtig / Falsch',
      title: 'Video: Lena und Amir',
      video_url: media + 'dialog.mp4',
      content: 'Lena wohnt in Aalen.|richtig\nAmir kommt aus Deutschland.|falsch\nAmir wohnt in Ulm.|richtig'
    },
    {
      date: -10102,
      type: 'Kategorisierung',
      title: 'Bild: Name, Herkunft oder Wohnort?',
      image_url: media + 'steckbrief.png',
      image_alt: 'Steckbriefe: Lena kommt aus der Ukraine und wohnt in Aalen. Amir kommt aus Syrien und wohnt in Ulm.',
      content: 'Name: Lena,Amir; Herkunftsland: Ukraine,Syrien; Wohnort: Aalen,Ulm'
    },
    {
      date: -10103,
      type: 'Lückentext',
      title: 'Ergänze die Verben',
      content: 'Ich [[heiße]] Lena.\nDu [[wohnst]] in Aalen.\nEr [[kommt]] aus Syrien.'
    },
    {
      date: -10104,
      type: 'Fehlerkorrektur',
      title: 'Finde die falschen Verbformen',
      content: 'Ich [[heißt|heiße]] Lena. Du [[wohne|wohnst]] in Ulm.'
    },
    {
      date: -10105,
      type: 'Chat-Simulator',
      title: 'Im Sprachkurs: Antworte im Chat',
      content: 'Hallo! Wie heißt du? => Ich wohne in Aalen. | Ich heiße Lena.*\nWoher kommst du? => Ich komme aus der Ukraine.* | Ich wohne in Ulm.\nWo wohnst du? => Ich heiße Lena. | Ich wohne in Aalen.*'
    },
    {
      date: -10106,
      type: 'Schreiben',
      title: 'Stell dich im Kurschat vor',
      data: {
        writingContext: 'Schreibe drei kurze Sätze für deinen Kurschat.',
        writingPoints: 'Wie heißt du?\nWoher kommst du?\nWo wohnst du?',
        writingModel: 'Ich heiße Lena. Ich komme aus der Ukraine. Ich wohne in Aalen.'
      }
    },
    {
      date: -10107,
      type: 'Sprechen',
      title: 'Hör zu und sprich nach',
      audio_url: media + 'lena.mp3',
      content: 'Hallo! Ich heiße Lena. Ich komme aus der Ukraine. Ich wohne in Aalen.'
    }
  ].map(task => ({ ...task, section: 'A1', level: 'A1', topic: 'Sich vorstellen' }));
})(window.DeutschraumData);

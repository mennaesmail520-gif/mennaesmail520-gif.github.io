/* ============================================================
   Placement test item bank — English Pearls
   Every item is written for this test. Nothing is copied from a
   coursebook, a test or a website.
   Each item carries the CEFR level it is written to and the
   descriptor it is meant to sample, so the level decision can be
   checked item by item.
   Pictures: drawn for this site (art.js) or Twemoji, CC BY 4.0.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- the picture path: no reading at all ---------- */

  var point = [
    { id: 'p1', level: 'Pre-A1', word: 'apple', art: 'art:apple',
      options: [{ w: 'apple', a: 'art:apple' }, { w: 'banana', a: '🍌' }, { w: 'cake', a: '🍰' }], answer: 0,
      descriptor: 'Pre-A1 · recognises a familiar concrete noun when it is spoken' },
    { id: 'p2', level: 'Pre-A1', word: 'fish', art: 'art:fish',
      options: [{ w: 'grapes', a: '🍇' }, { w: 'fish', a: 'art:fish' }, { w: 'bread', a: '🍞' }], answer: 1,
      descriptor: 'Pre-A1 · recognises a familiar concrete noun when it is spoken' },
    { id: 'p3', level: 'Pre-A1', word: 'sun', art: 'art:sun',
      options: [{ w: 'moon', a: 'art:moon' }, { w: 'tree', a: 'art:tree' }, { w: 'sun', a: 'art:sun' }], answer: 2,
      descriptor: 'Pre-A1 · recognises a familiar concrete noun when it is spoken' },
    { id: 'p4', level: 'Pre-A1', word: 'car', art: '🚗',
      options: [{ w: 'car', a: '🚗' }, { w: 'train', a: '🚂' }, { w: 'bicycle', a: '🚲' }], answer: 0,
      descriptor: 'Pre-A1 · recognises a familiar concrete noun when it is spoken' },
    { id: 'p5', level: 'Pre-A1', word: 'hat', art: 'art:hat',
      options: [{ w: 'shoes', a: '👟' }, { w: 'hat', a: 'art:hat' }, { w: 'house', a: '🏠' }], answer: 1,
      descriptor: 'Pre-A1 · recognises a familiar concrete noun when it is spoken' },
    { id: 'p6', level: 'A1', word: 'elephant', art: '🐘',
      options: [{ w: 'rabbit', a: '🐰' }, { w: 'snake', a: '🐍' }, { w: 'elephant', a: '🐘' }], answer: 2,
      descriptor: 'A1 · recognises everyday vocabulary beyond the first words' },
    { id: 'p7', level: 'A1', word: 'butterfly', art: '🦋',
      options: [{ w: 'butterfly', a: '🦋' }, { w: 'fish', a: 'art:fish' }, { w: 'tree', a: 'art:tree' }], answer: 0,
      descriptor: 'A1 · recognises everyday vocabulary beyond the first words' },
    { id: 'p8', level: 'A1', word: 'guitar', art: '🎸',
      options: [{ w: 'piano', a: '🎹' }, { w: 'guitar', a: '🎸' }, { w: 'violin', a: '🎻' }], answer: 1,
      descriptor: 'A1 · recognises everyday vocabulary beyond the first words' },
    { id: 'p9', level: 'A1', word: 'volcano', art: '🌋',
      options: [{ w: 'house', a: '🏠' }, { w: 'tree', a: 'art:tree' }, { w: 'volcano', a: '🌋' }], answer: 2,
      descriptor: 'A1 · recognises everyday vocabulary beyond the first words' },
    { id: 'p10', level: 'A1', word: 'telescope', art: '🔭',
      options: [{ w: 'telescope', a: '🔭' }, { w: 'key', a: '🔑' }, { w: 'paintbrush', a: '🖌️' }], answer: 0,
      descriptor: 'A1 · recognises everyday vocabulary beyond the first words' }
  ];

  /* same first sound: three pictures, three options, so a guess is one in three */
  var sound = [
    { id: 's1', level: 'Pre-A1', target: 'sun', sound: 's',
      options: [{ w: 'snake', a: '🐍' }, { w: 'train', a: '🚂' }, { w: 'moon', a: 'art:moon' }], answer: 0,
      descriptor: 'Pre-A1 · hears that two words begin with the same sound' },
    { id: 's2', level: 'Pre-A1', target: 'fish', sound: 'f',
      options: [{ w: 'key', a: '🔑' }, { w: 'fork', a: 'art:fork' }, { w: 'bed', a: '🛏️' }], answer: 1,
      descriptor: 'Pre-A1 · hears that two words begin with the same sound' },
    { id: 's3', level: 'Pre-A1', target: 'cake', sound: 'k',
      options: [{ w: 'house', a: '🏠' }, { w: 'water', a: '💧' }, { w: 'car', a: '🚗' }], answer: 2,
      descriptor: 'Pre-A1 · hears that two words begin with the same sound' },
    { id: 's4', level: 'Pre-A1', target: 'moon', sound: 'm',
      options: [{ w: 'milk', a: '🥛' }, { w: 'grapes', a: '🍇' }, { w: 'tree', a: 'art:tree' }], answer: 0,
      descriptor: 'Pre-A1 · hears that two words begin with the same sound' },
    { id: 's5', level: 'Pre-A1', target: 'bed', sound: 'b',
      options: [{ w: 'sun', a: 'art:sun' }, { w: 'bread', a: '🍞' }, { w: 'fish', a: 'art:fish' }], answer: 1,
      descriptor: 'Pre-A1 · hears that two words begin with the same sound' }
  ];

  /* first letter: only for a child who already knows the letters; skippable */
  var letter = [
    { id: 'l1', word: 'sun', options: ['s', 'm', 't'], answer: 0 },
    { id: 'l2', word: 'dog', options: ['b', 'd', 'p'], answer: 1 },
    { id: 'l3', word: 'fish', options: ['v', 's', 'f'], answer: 2 },
    { id: 'l4', word: 'moon', options: ['m', 'n', 'w'], answer: 0 },
    { id: 'l5', word: 'key', options: ['g', 'q', 'k'], answer: 2 }
  ];

  /* ---------- the reading path: four blocks of eight ---------- */

  var reading = {
    'Pre-A1': [
      { id: 'b1-1', skill: 'vocabulary', stem: 'Which picture shows a fish?',
        options: [{ t: '🐟 fish' }, { t: '🍎 apple' }, { t: '🚗 car' }], answer: 0,
        descriptor: 'Pre-A1 · links a familiar written word to its picture' },
      { id: 'b1-2', skill: 'sounds', stem: 'Which word begins with the sound /s/?',
        options: [{ t: 'sun' }, { t: 'cat' }, { t: 'dog' }], answer: 0,
        descriptor: 'Pre-A1 · recognises the first sound of a familiar word' },
      { id: 'b1-3', skill: 'grammar', stem: '___ am a student.',
        options: [{ t: 'I' }, { t: 'He' }, { t: 'They' }], answer: 0,
        descriptor: 'Pre-A1 · verb be, first person' },
      { id: 'b1-4', skill: 'grammar', stem: 'This ___ my book.',
        options: [{ t: 'is' }, { t: 'are' }, { t: 'am' }], answer: 0,
        descriptor: 'Pre-A1 · verb be with this' },
      { id: 'b1-5', skill: 'vocabulary', stem: 'Which picture shows a hat?',
        options: [{ t: '👟 shoes' }, { t: '🎩 hat' }, { t: '🏠 house' }], answer: 1,
        descriptor: 'Pre-A1 · links a familiar written word to its picture' },
      { id: 'b1-6', skill: 'grammar', stem: 'She ___ my teacher.',
        options: [{ t: 'is' }, { t: 'am' }, { t: 'are' }], answer: 0,
        descriptor: 'Pre-A1 · verb be, third person' },
      { id: 'b1-7', skill: 'vocabulary', stem: 'Which word is a colour?',
        options: [{ t: 'blue' }, { t: 'table' }, { t: 'run' }], answer: 0,
        descriptor: 'Pre-A1 · sorts familiar words by meaning' },
      { id: 'b1-8', skill: 'grammar', stem: 'I have two ___.',
        options: [{ t: 'cats' }, { t: 'cat' }, { t: 'cates' }], answer: 0,
        descriptor: 'Pre-A1 · regular plural after a number' }
    ],
    'A1': [
      { id: 'b2-1', skill: 'vocabulary', stem: 'We have breakfast in the ___.',
        options: [{ t: 'morning' }, { t: 'night' }, { t: 'week' }], answer: 0,
        descriptor: 'A1 · everyday vocabulary in a familiar phrase' },
      { id: 'b2-2', skill: 'grammar', stem: 'She ___ to school every day.',
        options: [{ t: 'goes' }, { t: 'go' }, { t: 'going' }], answer: 0,
        descriptor: 'A1 · present simple, third person -s' },
      { id: 'b2-3', skill: 'grammar', stem: 'I ___ swim, but I can\'t drive.',
        options: [{ t: 'can' }, { t: 'can\'t' }, { t: 'am' }], answer: 0,
        descriptor: 'A1 · can for ability' },
      { id: 'b2-4', skill: 'grammar', stem: 'There ___ two apples on the table.',
        options: [{ t: 'are' }, { t: 'is' }, { t: 'be' }], answer: 0,
        descriptor: 'A1 · there is / there are with a plural' },
      { id: 'b2-5', skill: 'reading', stem: 'Sara has a red bag. It is on the chair.\n\nWhat colour is Sara\'s bag?',
        options: [{ t: 'red' }, { t: 'blue' }, { t: 'green' }], answer: 0,
        descriptor: 'A1 · finds one piece of information in two short sentences' },
      { id: 'b2-6', skill: 'vocabulary', stem: 'The opposite of "hot" is ___.',
        options: [{ t: 'cold' }, { t: 'big' }, { t: 'fast' }], answer: 0,
        descriptor: 'A1 · basic antonym pairs' },
      { id: 'b2-7', skill: 'grammar', stem: 'He ___ football on Fridays.',
        options: [{ t: 'plays' }, { t: 'play' }, { t: 'playing' }], answer: 0,
        descriptor: 'A1 · present simple, third person -s' },
      { id: 'b2-8', skill: 'reading', stem: 'Tom gets up at seven. He has milk and bread, then he walks to school.\n\nWhat does Tom have for breakfast?',
        options: [{ t: 'milk and bread' }, { t: 'rice and fish' }, { t: 'an apple' }], answer: 0,
        descriptor: 'A1 · finds one piece of information in three short sentences' }
    ],
    'A2': [
      { id: 'b3-1', skill: 'grammar', stem: 'Yesterday we ___ to the park.',
        options: [{ t: 'went' }, { t: 'go' }, { t: 'going' }], answer: 0,
        descriptor: 'A2 · past simple, irregular verb' },
      { id: 'b3-2', skill: 'grammar', stem: 'This book is ___ than that one.',
        options: [{ t: 'more interesting' }, { t: 'interestinger' }, { t: 'most interesting' }], answer: 0,
        descriptor: 'A2 · comparative with a long adjective' },
      { id: 'b3-3', skill: 'grammar', stem: 'Look! It ___ outside.',
        options: [{ t: 'is raining' }, { t: 'rains' }, { t: 'rain' }], answer: 0,
        descriptor: 'A2 · present continuous for what is happening now' },
      { id: 'b3-4', skill: 'vocabulary', stem: 'The opposite of "expensive" is ___.',
        options: [{ t: 'cheap' }, { t: 'rich' }, { t: 'heavy' }], answer: 0,
        descriptor: 'A2 · antonym pairs in everyday topics' },
      { id: 'b3-5', skill: 'vocabulary', stem: 'If you do not know a word, you can look it up in a ___.',
        options: [{ t: 'dictionary' }, { t: 'notebook' }, { t: 'calendar' }], answer: 0,
        descriptor: 'A2 · chooses the word that fits a definition' },
      { id: 'b3-6', skill: 'reading', stem: 'Nadia wanted the eight o\'clock bus. She left home at ten to eight, but the traffic was terrible and she reached the stop at five past eight.\n\nWhat happened?',
        options: [{ t: 'She missed the bus.' }, { t: 'She caught the bus.' }, { t: 'She walked home again.' }], answer: 0,
        descriptor: 'A2 · works out a simple consequence from a short text' },
      { id: 'b3-7', skill: 'grammar', stem: 'She has lived here ___ 2019.',
        options: [{ t: 'since' }, { t: 'for' }, { t: 'from' }], answer: 0,
        descriptor: 'A2 · since / for with the present perfect' },
      { id: 'b3-8', skill: 'reading', stem: 'Our class is making a garden. Everyone brings something: Omar brings seeds, Lina brings a small spade, and the teacher brings gloves for us all. We will start on Monday.\n\nWhat is the class going to do?',
        options: [{ t: 'make a garden' }, { t: 'buy some gloves' }, { t: 'visit a farm' }], answer: 0,
        descriptor: 'A2 · finds the main idea of a short paragraph' }
    ],
    'B1': [
      { id: 'b4-1', skill: 'grammar', stem: 'I ___ never been to London.',
        options: [{ t: 'have' }, { t: 'has' }, { t: 'had' }], answer: 0,
        descriptor: 'B1 · present perfect with never' },
      { id: 'b4-2', skill: 'grammar', stem: 'If it ___ tomorrow, we will stay at home.',
        options: [{ t: 'rains' }, { t: 'will rain' }, { t: 'rained' }], answer: 0,
        descriptor: 'B1 · first conditional' },
      { id: 'b4-3', skill: 'grammar', stem: 'The letters ___ every morning.',
        options: [{ t: 'are delivered' }, { t: 'deliver' }, { t: 'delivering' }], answer: 0,
        descriptor: 'B1 · passive voice, present simple' },
      { id: 'b4-4', skill: 'vocabulary', stem: 'After the long journey she felt completely ___.',
        options: [{ t: 'exhausted' }, { t: 'exciting' }, { t: 'interested' }], answer: 0,
        descriptor: 'B1 · chooses the adjective that fits the meaning' },
      { id: 'b4-5', skill: 'vocabulary', stem: 'We need to ___ a decision before Friday.',
        options: [{ t: 'make' }, { t: 'do' }, { t: 'take' }], answer: 0,
        descriptor: 'B1 · common verb and noun collocation' },
      { id: 'b4-6', skill: 'reading', stem: 'The library closes at six, but the notice on the door says the reading room stays open until nine on weekdays. Students who need a quiet place in the evening now have one.\n\nWhat does the notice tell students?',
        options: [{ t: 'The reading room is open later in the evening.' }, { t: 'The whole library closes at nine.' }, { t: 'The library is closed at the weekend.' }], answer: 0,
        descriptor: 'B1 · understands the main point of a short factual text' },
      { id: 'b4-7', skill: 'grammar', stem: 'He suggested ___ a taxi.',
        options: [{ t: 'taking' }, { t: 'to take' }, { t: 'take' }], answer: 0,
        descriptor: 'B1 · verb + -ing after suggest' },
      { id: 'b4-8', skill: 'reading', stem: 'When I was small, my grandmother kept every letter anyone sent her in a biscuit tin. Years later we read them together, and the tin turned out to hold the story of her whole life.\n\nWhy does the writer mention the biscuit tin?',
        options: [{ t: 'It kept something the family later valued.' }, { t: 'It was where the family kept biscuits.' }, { t: 'It was lost for many years.' }], answer: 0,
        descriptor: 'B1 · understands why a detail is mentioned in a short text' }
    ]
  };

  window.GM_PLACEMENT_ITEMS = {
    version: '1.0',
    point: point, sound: sound, letter: letter, reading: reading
  };
})();

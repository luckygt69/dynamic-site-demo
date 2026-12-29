/* Curated data for Lakshya's personal sanctuary demo.
   Only publicly published writing/reading items are included (no private notes). */

window.HOME_DATA = {
  pieces: [
    {
      id: 'winter-chills',
      title: 'Winter Chills',
      category: 'short-story',
      categoryLabel: 'Short Story',
      date: 'Dec 2026',
      order: 4,
      readMin: 3,
      color: 'var(--accent-1)',
      url: 'https://my-site-thinkers7.vercel.app/essays/winter-chills.html',
      summary: 'A boy sets out to savour the winter cold without a sweater, only to be drawn back to the warmth of a bonfire.',
      paragraphs: [
        '“No, Mom, I don’t want to wear a sweater. I want the chills. I want to shiver uncontrollably, all the while trying not to. I want to feel the pressure build up in my chest while chilled air runs through my nostrils,” said the boy to his mother — a boy who will start to be called a young man in the upcoming years.',
        'He has just realised he never actually remembers how cold it gets in winter, as he is used to dressing himself in the warmest of clothes even before the days start to shorten.',
        'But today, he notices the chill breeze blowing past him as though a flock of white pigeons had flown past, carrying words of hope and affection to someone of a great deal of importance.',
        'As in winter, nothing relaxes you quite like a bonfire.'
      ]
    },
    {
      id: 'the-last-prima-ballerina',
      title: 'The Last Prima Ballerina',
      category: 'short-story',
      categoryLabel: 'Short Story',
      date: 'Dec 2026',
      order: 3,
      readMin: 2,
      color: 'var(--rose)',
      url: 'https://my-site-thinkers7.vercel.app/essays/the-last-prima-ballerina.html',
      summary: 'A monologue from a prima ballerina trembling backstage, torn between the weight of judgement and her love for the stage.',
      paragraphs: [
        'Everything is ready, the stage is set, the audience cheering as there isn’t much time left for their favourite performer to come on stage.',
        '“I have never felt like this in my whole career, as I rose through the ranks from corps de ballet to prima ballerina. This easy climb could also be attributed to there not being anyone competent enough, but with this fall, it feels as though I’ve fallen through rock bottom and am somehow still going.”',
        '“All of them knew about it, and they knew it was going to affect the performance, and it was not like it was over for me forever, and I would’ve come back with my place still unoccupied.”'
      ]
    },
    {
      id: 'soliloquies',
      title: 'Soliloquies by Saint Augustine',
      category: 'philosophy',
      categoryLabel: 'Philosophy · Book Review',
      date: 'Dec 2026',
      order: 2,
      readMin: 3,
      color: 'var(--sage)',
      url: 'https://my-site-thinkers7.vercel.app/essays/soliloquies.html',
      summary: 'A brief review and teaser of Augustine’s dialogues with Reason on God, the soul, falsity, and eternal truth.',
      paragraphs: [
        'St. Augustine, Bishop of Hippo, lived from 354 to 430 AD. He was born into an African family, where his father was a pagan and his mother a Christian devotee. During his early life, Augustine was not very saintlike, and it was only around age 31, in 386 AD, that he became a Christian.',
        'The Soliloquies was written when Augustine was 33 years old — while he was on vacation with his mother and some close friends. He was sick and needed to recover, so he used the time to philosophise with them.',
        'Both volumes consist of a dialogue between Augustine and Reason as they go back and forth, with Reason providing Augustine answers using the “Socratic method.”'
      ]
    },
    {
      id: 'my-view-on-metaphysics',
      title: 'My View on Metaphysics and Other Things',
      category: 'philosophy',
      categoryLabel: 'Philosophy',
      date: 'Dec 2026',
      order: 1,
      readMin: 5,
      color: 'var(--accent-2)',
      url: 'https://my-site-thinkers7.vercel.app/essays/my-view-on-metaphysics.html',
      summary: 'Thoughts on pre-Socratic questions, misplaced anger, and letting go of what you can’t control.',
      paragraphs: [
        'So to provide a starting point, the metaphysics I am talking about is the “what is everything, what is it made up of, how do things behave to change” — basically the matters which the pre-Socratics were mostly concerned with.',
        'In this day and age of modern science, thinking about what everything is made up of and searching for answers to the questions about the basic properties of things around you on your own is not sensible, as using modern science we can answer every question about everything which we are surrounded with or will ever be in our life.',
        'Why does plastic turn white upon bending — questions once purely philosophical now sit inside physics and chemistry textbooks, leaving room for deeper questions about how we live.'
      ]
    }
  ],

  books: [
    { title: 'A History of Western Philosophy', author: 'C. Stephen Evans', status: 'reading-now', label: 'Reading Now', color: 'var(--accent-1)', note: 'From the Pre-Socratics to Postmodernism' },
    { title: 'White Nights', author: 'Fyodor Dostoevsky', status: 'finished', label: 'Finished', color: 'var(--sage)', note: 'Dreamers, solitude, St. Petersburg' },
    { title: 'The Metamorphosis and Other Stories', author: 'Franz Kafka', status: 'finished', label: 'Finished', color: 'var(--sage)', note: 'Schocken Kafka Library edition' },
    { title: 'Soliloquies', author: 'Saint Augustine', status: 'finished', label: 'Finished', color: 'var(--sage)', note: 'Reviewed on the writing page' },
    { title: 'The Last Days of Socrates', author: 'Plato', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent-2)', note: 'Euthyphro, Apology, Crito, Phaedo' },
    { title: 'Meditations', author: 'Marcus Aurelius', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent-2)', note: 'Stoic private journal' },
    { title: 'The Stranger', author: 'Albert Camus', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent-2)', note: 'Absurdism & indifference' },
    { title: 'Notes from Underground', author: 'Fyodor Dostoevsky', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent-2)', note: 'Psychological rebellion' },
    { title: 'The Problems of Philosophy', author: 'Bertrand Russell', status: 'want-to-read', label: 'Want to Read', color: 'var(--accent-2)', note: 'Epistemology & appearance' }
  ],

  thinkers: [
    { name: 'Pre-Socratics', era: '6th c. BC', x: 60, q: 'What is everything made of, and how does anything change?', shelf: 'In Your Essay', color: 'var(--accent-2)' },
    { name: 'Plato', era: '427–347 BC', x: 164, q: 'How do we live an examined life even under condemnation?', shelf: 'Want to Read', color: 'var(--accent-2)' },
    { name: 'Marcus Aurelius', era: '121–180 AD', x: 268, q: 'How do we stay steady amid what we cannot control?', shelf: 'Want to Read', color: 'var(--rose)' },
    { name: 'Saint Augustine', era: '354–430 AD', x: 372, q: 'Dialogues with Reason on God, the soul, falsity, and eternal truth.', shelf: 'Finished', color: 'var(--accent-1)' },
    { name: 'Dostoevsky', era: '1821–1881', x: 476, q: 'What survives inside loneliness, pride, and longing?', shelf: 'Finished', color: 'var(--sage)' },
    { name: 'Kafka & Camus', era: '20th c.', x: 580, q: 'How does meaning hold up inside an absurd or alien world?', shelf: 'Finished / Queued', color: 'var(--sage)' }
  ],

  chords: {
    Cmaj9: { freqs: [261.63, 329.63, 392.00, 493.88, 587.33], label: '261 Hz', mood: 'Open' },
    Am9:   { freqs: [220.00, 261.63, 329.63, 392.00, 493.88], label: '220 Hz', mood: 'Wistful' },
    Fmaj7: { freqs: [174.61, 220.00, 261.63, 329.63, 440.00], label: '175 Hz', mood: 'Warm' },
    G13:   { freqs: [196.00, 246.94, 349.23, 392.00, 440.00], label: '196 Hz', mood: 'Drift' },
    Dm9:   { freqs: [146.83, 220.00, 261.63, 329.63, 349.23], label: '147 Hz', mood: 'Nocturne' }
  },

  /* Default JEE Class 11–12 starter radar (editable right in the browser, saved in localStorage) */
  defaultSyllabus: [
    // Physics
    { id: 'p-kin', subject: 'Physics', name: 'Kinematics', cls: '11', weight: 'Medium', stage: 3, mins: 290, daysAgo: 12 },
    { id: 'p-nlm', subject: 'Physics', name: 'Laws of Motion & Friction', cls: '11', weight: 'High', stage: 2, mins: 340, daysAgo: 3 },
    { id: 'p-wep', subject: 'Physics', name: 'Work, Energy & Power', cls: '11', weight: 'High', stage: 2, mins: 260, daysAgo: 5 },
    { id: 'p-rot', subject: 'Physics', name: 'Rotational Motion', cls: '11', weight: 'High', stage: 1, mins: 125, daysAgo: 1 },
    { id: 'p-grav', subject: 'Physics', name: 'Gravitation', cls: '11', weight: 'Medium', stage: 1, mins: 85, daysAgo: 8 },
    { id: 'p-shm', subject: 'Physics', name: 'SHM & Waves', cls: '11', weight: 'Medium', stage: 0, mins: 0, daysAgo: null },
    { id: 'p-thm', subject: 'Physics', name: 'Thermodynamics & KTG', cls: '11', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'p-ele', subject: 'Physics', name: 'Electrostatics', cls: '12', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'p-mod', subject: 'Physics', name: 'Modern Physics', cls: '12', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    // Chemistry
    { id: 'c-mol', subject: 'Chemistry', name: 'Mole Concept & Stoichiometry', cls: '11', weight: 'High', stage: 3, mins: 245, daysAgo: 14 },
    { id: 'c-atm', subject: 'Chemistry', name: 'Atomic Structure', cls: '11', weight: 'High', stage: 2, mins: 210, daysAgo: 9 },
    { id: 'c-per', subject: 'Chemistry', name: 'Periodic Properties', cls: '11', weight: 'Medium', stage: 2, mins: 160, daysAgo: 6 },
    { id: 'c-bnd', subject: 'Chemistry', name: 'Chemical Bonding', cls: '11', weight: 'High', stage: 1, mins: 140, daysAgo: 4 },
    { id: 'c-thm', subject: 'Chemistry', name: 'Chemical Thermodynamics', cls: '11', weight: 'High', stage: 1, mins: 90, daysAgo: 11 },
    { id: 'c-eql', subject: 'Chemistry', name: 'Equilibrium', cls: '11', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'c-goc', subject: 'Chemistry', name: 'GOC & Isomerism', cls: '11', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'c-coo', subject: 'Chemistry', name: 'Coordination Compounds', cls: '12', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    // Mathematics
    { id: 'm-log', subject: 'Maths', name: 'Basic Maths & Quadratics', cls: '11', weight: 'Medium', stage: 3, mins: 280, daysAgo: 10 },
    { id: 'm-seq', subject: 'Maths', name: 'Sequences & Series', cls: '11', weight: 'High', stage: 2, mins: 230, daysAgo: 2 },
    { id: 'm-trg', subject: 'Maths', name: 'Trigonometry', cls: '11', weight: 'Medium', stage: 2, mins: 215, daysAgo: 7 },
    { id: 'm-str', subject: 'Maths', name: 'Straight Lines & Circles', cls: '11', weight: 'High', stage: 1, mins: 150, daysAgo: 2 },
    { id: 'm-con', subject: 'Maths', name: 'Conic Sections', cls: '11', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'm-pnc', subject: 'Maths', name: 'Permutations & Binomial', cls: '11', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'm-cal', subject: 'Maths', name: 'Limits & Differentiation', cls: '12', weight: 'High', stage: 0, mins: 0, daysAgo: null },
    { id: 'm-vec', subject: 'Maths', name: 'Vectors & 3D Geometry', cls: '12', weight: 'High', stage: 0, mins: 0, daysAgo: null }
  ],

  defaultPlan: [
    { id: 't1', text: '20 PYQs on Laws of Motion (pulley + friction)', chapterId: 'p-nlm', mins: 45, done: false },
    { id: 't2', text: 'Revise VSEPR shapes & hybridization notes', chapterId: 'c-bnd', mins: 25, done: false },
    { id: 't3', text: '12 Straight Lines locus problems', chapterId: 'm-str', mins: 40, done: false },
    { id: 't4', text: 'Evening reflection + 15 pages of C. Stephen Evans', chapterId: 'p-rot', mins: 25, done: true }
  ],

  defaultMocks: [
    { id: 'mk1', label: 'Test 01', score: 138, total: 300, gap: 'Rotational concepts', silly: 16, date: 'Nov 12' },
    { id: 'mk2', label: 'Test 02', score: 154, total: 300, gap: 'Bonding exceptions', silly: 20, date: 'Nov 26' },
    { id: 'mk3', label: 'Test 03', score: 149, total: 300, gap: 'Time panic in Maths', silly: 24, date: 'Dec 10' },
    { id: 'mk4', label: 'Test 04', score: 172, total: 300, gap: 'Friction direction', silly: 12, date: 'Dec 22' }
  ]
};

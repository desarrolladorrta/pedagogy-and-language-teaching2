/* =============================================================
   RED · The History of TEFL — content
   Everything editable lives in this file.
   Source: TEFL Iberia (2024), "The History of TEFL".
   ============================================================= */
(function (w) {
  'use strict';

  /* ---------- 1. ERAS ---------- */
  const ERAS = [
    {
      id: 'classical',
      span: 'Pre-19th century',
      short: 'Classical',
      title: 'The development of language learning',
      claim: 'Language is a body of knowledge to be decoded.',
      lead:
        'The threads of language education stretch back to the mid-1700s. The lingering influence of the ' +
        'Byzantine and Greek worlds kept Latin and Greek in place as the lingua franca of learned Europe — ' +
        'the common languages of the time, much as English is today. Proficiency was not merely a skill; it was ' +
        'a marker of intellect and social class.',
      body: [
        'This <em>Classic Method</em> became known as the <strong>Grammar-Translation Method</strong>. It emphasised the ' +
          'memorisation of grammar rules for translation: students were pushed to know adjectives, prepositions and ' +
          'vocabulary well enough to craft sentences of formal eloquence.',
        'Yet the method, focused as it was on structure, did not necessarily equip anyone to communicate in a foreign ' +
          'language colloquially — or even effectively.',
        'As Latin eventually surrendered its linguistic dominance, Grammar-Translation persisted, stepping seamlessly ' +
          'from the classical languages to the modern ones. Its foundations still shape language education today, and ' +
          'the gap it left — the inability to <em>speak</em> — set the scene for everything that followed.'
      ],
      markers: ['Latin & Greek as lingua franca', 'Grammar-Translation Method', 'Translation over conversation'],
      methods: ['grammar-translation']
    },
    {
      id: 'reform',
      span: '19th century',
      short: 'Reform',
      title: 'Refining the approach',
      claim: 'Language is acquired the way a child acquires it.',
      lead:
        'In the late 19th century the French linguist François Gouin documented his own language-learning failures in ' +
        '<em>The Art of Teaching and Studying Languages</em>. Having tried and failed to master German through pure ' +
        'grammar memorisation, his epiphany came on returning to France: his three-year-old nephew had cheerfully ' +
        'acquired French through ordinary conversation.',
      body: [
        'That insight produced the <strong>Series Method</strong> — teaching learners a series of connected, easily ' +
          'understandable sentences describing a single sequence of actions.',
        'The Series Method gave way to the <strong>Direct Method</strong>, championed by the Berlitz schools. This time ' +
          'the method deliberately mirrored first-language acquisition: oral interaction, spontaneous language use, and ' +
          'minimal analysis of grammatical rules.',
        'Around the same time the <strong>International Phonetic Association</strong> stressed the importance of teaching ' +
          'pronunciation and oral skills — precisely the aspects that traditional Grammar-Translation had neglected. ' +
          'Together these developments marked a paradigm shift: language education began to recognise practical, ' +
          'everyday use as its purpose.'
      ],
      markers: ['François Gouin', 'Series Method', 'Direct Method', 'International Phonetic Association (1886)'],
      methods: ['series', 'direct']
    },
    {
      id: 'esl',
      span: '1930s – 1950s',
      short: 'ESL rises',
      title: 'English & ESL gain prominence',
      claim: 'Language is a set of habits, drilled to automaticity.',
      lead:
        'From the 16th century, England’s growing empire and trade had already made English the foreign language of ' +
        'choice for anyone doing business with the British. But the real transformation of <strong>English as a Second ' +
        'Language</strong> took place in the late 1800s and early 1900s, fuelled by mass migration to the United States.',
      body: [
        'In the early 20th century Americans embraced the <strong>Reading Method</strong>, which prevailed until the ' +
          'Second World War, to teach English to non-native speakers.',
        'War changed the demand. The military’s urgent need for spoken proficiency prompted the ' +
          '<strong>Audiolingual Method</strong>: listening and speaking first, no recourse to the learners’ first ' +
          'language, mechanical repetition, and accuracy above all. It was an answer to the pressures of wartime.',
        'It declined after 1964, its weaknesses exposed by <strong>Wilga Rivers</strong>: the overemphasis on relentless ' +
          'drilling neglected the role of context and world knowledge in language learning.',
        'Britain, meanwhile, developed the <strong>Situational Approach</strong>, organising language by its function in ' +
          'particular situations and encouraging learners to acquire useful chunks alongside grammar and vocabulary.'
      ],
      markers: ['Reading Method', 'Audiolingual Method', 'Wilga Rivers’ critique (1964)', 'Situational Approach'],
      methods: ['reading', 'audiolingual', 'situational']
    },
    {
      id: 'tefl',
      span: '1960s – 21st century',
      short: 'TEFL born',
      title: 'The emergence of TEFL & certification',
      claim: 'Language is meaning negotiated between people.',
      lead:
        'Demand grew for language teaching tailored to specific purposes — academia, engineering, business — and the ' +
        '<strong>Communicative Approach</strong> emerged to meet it. It addressed the limitations of every earlier ' +
        'method by prioritising real-world communication over rote learning.',
      body: [
        'As it gained ground, learners were encouraged into a more <em>real</em> style of communication, often in situ or ' +
          'alongside authentic props and materials.',
        'In 1962 <strong>John Haycraft</strong> pioneered a beginner course for English teachers. He assimilated every ' +
          'approach up to that point into a single course that would equip teachers with the basic methodologies and ' +
          'theories needed to teach English as a foreign language. His course was the precursor to the TEFL and CELTA ' +
          'certifications we have today.',
        'From the 1970s onwards specific certifications began to appear, alongside the popular adoption of the acronym ' +
          '<strong>TEFL</strong>. Trinity College London had been running English language assessments since 1938, but ' +
          'the Trinity CertTESOL was not inaugurated until <strong>1980</strong> — designed to prepare aspiring teachers ' +
          'for a first ESOL post through the theory and practice of English teaching, and through an understanding of ' +
          'teacher–student dynamics.'
      ],
      markers: ['Communicative Approach', 'Haycraft’s course (1962)', 'The acronym “TEFL” (1970s)', 'Trinity CertTESOL (1980)'],
      methods: ['communicative']
    },
    {
      id: 'digital',
      span: 'Present & future',
      short: 'Digital',
      title: 'TEFL transforming in the digital age',
      claim: 'Language teaching is a global, mediated, cross-cultural practice.',
      lead:
        'TEFL today stands at the intersection of cultural exchange, linguistic proficiency and technology. The ' +
        'digitisation of education — accelerated by a global pandemic and now by artificial intelligence — has ' +
        'transformed the field, as the blend of traditional and digital challenges established approaches once again.',
      body: [
        'These technological advances have lowered geographical barriers, making quality English instruction available ' +
          'to anyone with a stable internet connection. Virtual classrooms, supported by video-conferencing tools, have ' +
          'extended TEFL’s reach globally and let learners from every kind of background take part.',
        'TEFL has also gone beyond being merely a profession. It is now widely recognised as a way to travel while ' +
          'contributing to cross-cultural understanding — a sought-after pathway for those seeking both adventure and ' +
          'meaningful connection while passing language skills on to others.'
      ],
      markers: ['Online & hybrid classrooms', 'AI-assisted teaching', 'Global access', 'Cross-cultural exchange'],
      methods: ['digital']
    }
  ];

  /* ---------- 2. METHODS ---------- */
  const METHODS = [
    {
      id: 'grammar-translation',
      name: 'Grammar-Translation Method',
      alias: 'The “Classic Method”',
      era: 'classical',
      eraLabel: 'Pre-19th century',
      period: 'c. 1750 onwards',
      tone: 'a',
      tagline: 'Learn the rules, then translate the text.',
      theory:
        'Language is a body of grammatical knowledge. Mastering it means mastering its rules, and the proof of mastery ' +
        'is an accurate written translation. Proficiency in Latin and Greek was a badge of intellect and social class ' +
        'long after either language was spoken.',
      design:
        'Instruction is delivered in the learners’ own language. The syllabus is a sequence of grammar points, each ' +
        'accompanied by a vocabulary list. Written literary texts supply the material; the classical canon supplies ' +
        'the goal.',
      techniques: [
        'Memorisation of grammar rules and paradigms',
        'Bilingual vocabulary lists learned by heart',
        'Translation of literary passages into and out of the target language',
        'Deductive grammar explanation in the first language',
        'Written sentence construction for formal eloquence'
      ],
      strength:
        'It builds a precise, explicit metalanguage for talking about grammar, and it gives access to written texts ' +
        'that would otherwise be closed. Its logic still underpins much published grammar practice today.',
      critique:
        'It does not necessarily equip anyone to communicate colloquially — or even effectively. Speaking and ' +
        'listening are barely addressed.',
      syllabus: 'Grammatical',
      focus: 'Reading & writing',
      l1: 'Medium of instruction',
      accuracy: 'Accuracy'
    },
    {
      id: 'series',
      name: 'The Series Method',
      alias: 'Gouin’s sequences',
      era: 'reform',
      eraLabel: '19th century',
      period: 'Late 1800s',
      tone: 'b',
      tagline: 'One connected sequence of actions, told in simple sentences.',
      theory:
        'Language is learned the way François Gouin watched his three-year-old nephew learn French: through ' +
        'meaningful, connected speech about events, not through memorised paradigms. Gouin reached this conclusion ' +
        'after failing to master German by grammar memorisation alone.',
      design:
        'Content is organised into “series” — chains of short sentences describing the successive steps of a single ' +
        'familiar action, so that meaning is carried by the logic of the sequence rather than by translation.',
      techniques: [
        'Teacher narrates a sequence of actions while performing them',
        'Learners repeat the sequence in order, then reproduce it',
        'Chains of connected, easily understandable sentences',
        'Meaning conveyed through action and context, not translation',
        'Verbs as the organising centre of each series'
      ],
      strength:
        'It anchors new language in visible, ordered events, so learners can infer meaning without a dictionary. ' +
        'It was the first widely-argued case that natural acquisition should be a model for instruction.',
      critique:
        'The technique is labour-intensive, hard to extend beyond concrete physical actions, and offers little for ' +
        'abstract or academic language.',
      syllabus: 'Sequential / situational',
      focus: 'Listening & speaking',
      l1: 'Avoided',
      accuracy: 'Meaning'
    },
    {
      id: 'direct',
      name: 'The Direct Method',
      alias: 'The Berlitz method',
      era: 'reform',
      eraLabel: '19th century',
      period: 'Late 1800s – early 1900s',
      tone: 'b',
      tagline: 'No translation. Speak from the first minute.',
      theory:
        'A second language should be acquired as the first one was. Grammatical rules need not be analysed; exposure ' +
        'and use are enough. The approach was popularised commercially through the Berlitz schools.',
      design:
        'Everything happens in the target language. Vocabulary is taught through demonstration, objects and pictures; ' +
        'grammar is met inductively. Small classes and intensive oral practice are the norm.',
      techniques: [
        'Question-and-answer exchanges entirely in the target language',
        'Demonstration with realia, pictures and mime instead of translation',
        'Inductive grammar: learners infer the rule from examples',
        'Pronunciation work from the first lesson',
        'Spontaneous, unscripted oral interaction'
      ],
      strength:
        'It restored speaking and listening to the centre of the lesson and proved that a class can run without the ' +
        'first language. The International Phonetic Association reinforced the same priorities from 1886.',
      critique:
        'It depends heavily on the teacher’s own fluency, and its rejection of explicit grammar can leave learners ' +
        'without tools to self-correct.',
      syllabus: 'Topical / lexical',
      focus: 'Speaking & pronunciation',
      l1: 'Forbidden',
      accuracy: 'Fluency'
    },
    {
      id: 'reading',
      name: 'The Reading Method',
      alias: 'Reading approach',
      era: 'esl',
      eraLabel: 'Early 20th century',
      period: 'c. 1920s – 1940s',
      tone: 'c',
      tagline: 'Comprehension first; grammar comes from the page.',
      theory:
        'For most learners in the United States, the realistic and most useful goal was reading comprehension. ' +
        'Grammatical patterns could be absorbed from written text rather than drilled in isolation.',
      design:
        'A graded reading syllabus controls vocabulary and structure. Learners work through progressively harder ' +
        'texts, with grammar noticed in context and vocabulary expanded systematically.',
      techniques: [
        'Extensive reading of graded texts',
        'Controlled vocabulary expansion',
        'Grammar patterns identified inside authentic sentences',
        'Comprehension questions and summary writing',
        'Limited oral work'
      ],
      strength:
        'Efficient and scalable: it required no fluent teacher and few resources, and it matched the actual needs of ' +
        'many immigrant and academic learners.',
      critique:
        'It prepared nobody to hold a conversation — a fatal weakness once the Second World War made spoken ' +
        'proficiency a strategic necessity.',
      syllabus: 'Graded reading',
      focus: 'Reading',
      l1: 'Tolerated',
      accuracy: 'Comprehension'
    },
    {
      id: 'audiolingual',
      name: 'The Audiolingual Method',
      alias: 'The “Army Method”',
      era: 'esl',
      eraLabel: '1940s – 1960s',
      period: 'c. 1942 – 1964',
      tone: 'c',
      tagline: 'Hear it, repeat it, until it becomes automatic.',
      theory:
        'Language is a system of habits. Correct patterns, reinforced through repetition, become automatic; incorrect ' +
        'ones must be prevented from forming at all. Wartime military demand for rapid spoken proficiency drove its ' +
        'development.',
      design:
        'A tightly structured, graded sequence of sentence patterns. Listening and speaking are prioritised; the ' +
        'learners’ first language is deliberately avoided; language laboratories support mass repetition.',
      techniques: [
        'Repetition and mimicry drills',
        'Substitution and transformation drills',
        'Memorised dialogues performed in pairs',
        'Immediate correction to prevent error habits',
        'Language-laboratory practice'
      ],
      strength:
        'It produced fast, accurate control of high-frequency patterns under time pressure — exactly what its ' +
        'wartime commissioners had asked for.',
      critique:
        'It faced a sharp decline after 1964, its weaknesses exposed by Wilga Rivers: the overemphasis on grinding ' +
        'drill neglected the role of context and world knowledge in language learning. Learners could produce ' +
        'patterns without being able to use them.',
      syllabus: 'Structural',
      focus: 'Listening & speaking',
      l1: 'Avoided',
      accuracy: 'Accuracy'
    },
    {
      id: 'situational',
      name: 'The Situational Approach',
      alias: 'Situational Language Teaching',
      era: 'esl',
      eraLabel: '1930s – 1960s',
      period: 'British tradition',
      tone: 'c',
      tagline: 'Language organised by the situation it belongs to.',
      theory:
        'The British counterpart to audiolingualism. Language is best organised by the function it performs in ' +
        'recognisable situations, so learners acquire useful chunks alongside grammar and vocabulary.',
      design:
        'Structures are selected and graded, then presented inside a concrete situation — at the post office, on the ' +
        'telephone, at the doctor’s. Meaning is established by the situation before the form is practised.',
      techniques: [
        'Presentation of new structures inside a clear situation',
        'Guided oral practice before free use',
        'Situational role-play (shop, station, surgery)',
        'Useful lexical chunks taught as wholes',
        'Visual aids and objects to establish meaning'
      ],
      strength:
        'It kept structural rigour while giving language a recognisable purpose, and its situational syllabus fed ' +
        'directly into the functional syllabuses of the 1970s.',
      critique:
        'Situations are finite and unpredictable; learners prepared for the post office may still be stranded ' +
        'anywhere else.',
      syllabus: 'Situational',
      focus: 'Speaking in context',
      l1: 'Avoided',
      accuracy: 'Accuracy'
    },
    {
      id: 'communicative',
      name: 'The Communicative Approach',
      alias: 'CLT',
      era: 'tefl',
      eraLabel: '1960s onwards',
      period: 'c. 1970s – present',
      tone: 'd',
      tagline: 'If it does not communicate something, it is not language use.',
      theory:
        'Language exists to make meaning between people. Growing demand for teaching tailored to specific purposes — ' +
        'academia, engineering, business — exposed the limits of rote learning and produced an approach built on ' +
        'real-world communication.',
      design:
        'The learner is placed at the centre. Syllabuses may be notional-functional or structural, but the aim is ' +
        'communicative competence. Materials are authentic wherever possible; accuracy is addressed in service of ' +
        'meaning.',
      techniques: [
        'Information-gap and opinion-gap tasks',
        'Role-play, often in situ or with authentic props',
        'Discussion, debate and problem-solving',
        'Authentic texts, audio and video',
        'Delayed correction and feedback on meaning'
      ],
      strength:
        'It became the dominant approach in mainstream language education and remains the backbone of TEFL and CELTA ' +
        'training, which employ a balanced variety of classroom activities to develop language skills.',
      critique:
        'Its openness invites eclecticism: techniques are frequently borrowed because they work in the room rather ' +
        'than because they follow from a principle.',
      syllabus: 'Notional-functional',
      focus: 'All four skills',
      l1: 'Selective use',
      accuracy: 'Fluency'
    },
    {
      id: 'digital',
      name: 'Digital & AI-mediated TEFL',
      alias: 'The present blend',
      era: 'digital',
      eraLabel: 'Present day',
      period: '2020s onwards',
      tone: 'e',
      tagline: 'The classroom is wherever the connection reaches.',
      theory:
        'TEFL now sits at the intersection of cultural exchange, linguistic proficiency and technology. Digitisation ' +
        '— accelerated by a global pandemic and by artificial intelligence — is challenging established approaches ' +
        'once again.',
      design:
        'Synchronous and asynchronous learning are combined. Communicative principles are retained, but delivery, ' +
        'materials, feedback and assessment are increasingly mediated by software.',
      techniques: [
        'Virtual classrooms via video conferencing',
        'Asynchronous tasks on learning platforms',
        'AI tools for generation, correction and feedback',
        'Digital authentic materials and multimodal texts',
        'Cross-border, mixed-nationality online groups'
      ],
      strength:
        'Geographical barriers have fallen: quality English instruction is now available to anyone with a stable ' +
        'internet connection, and learners from all sorts of backgrounds can take part.',
      critique:
        'Access still depends on connectivity and device ownership, and the pedagogical value of automated feedback ' +
        'is still being established.',
      syllabus: 'Blended / modular',
      focus: 'All four skills',
      l1: 'Selective use',
      accuracy: 'Fluency'
    }
  ];

  /* ---------- 3. KEY FIGURES ---------- */
  const FIGURES = [
    {
      name: 'François Gouin',
      role: 'French linguist',
      when: '1831 – 1896',
      what:
        'Documented his failure to learn German through grammar memorisation in <em>The Art of Teaching and Studying ' +
        'Languages</em>, then watched his three-year-old nephew acquire French through ordinary conversation. The ' +
        'insight produced the Series Method.',
      tag: 'Series Method'
    },
    {
      name: 'The Berlitz schools',
      role: 'Commercial language schools',
      when: 'from 1878',
      what:
        'Championed the Direct Method: teaching that mirrors first-language acquisition, emphasising oral interaction, ' +
        'spontaneous use and minimal analysis of grammatical rules.',
      tag: 'Direct Method',
      note:
        'The source article credits “Charles Berlitz”. The Direct Method was in fact developed through the schools ' +
        'founded by <strong>Maximilian D. Berlitz</strong> (1852–1921); Charles Berlitz (1913–2003) was his grandson, ' +
        'a linguist and author of a later generation.'
    },
    {
      name: 'International Phonetic Association',
      role: 'Scholarly association',
      when: 'founded 1886',
      what:
        'Stressed the importance of teaching pronunciation and oral skills, addressing precisely the aspects that the ' +
        'traditional Grammar-Translation Method had neglected.',
      tag: 'Pronunciation & oral skills'
    },
    {
      name: 'Wilga Rivers',
      role: 'Applied linguist, Harvard',
      when: '1919 – 2007',
      what:
        'Exposed the weaknesses of the Audiolingual Method: its overemphasis on mechanical drilling neglected the role ' +
        'of context and world knowledge in language learning. The method declined after 1964.',
      tag: 'Critique of audiolingualism'
    },
    {
      name: 'John Haycraft',
      role: 'Teacher trainer',
      when: '1962',
      what:
        'Pioneered a beginner course for English teachers, assimilating every approach up to that point into a single ' +
        'programme of basic methodology and theory. It was the precursor to today’s TEFL and CELTA certifications.',
      tag: 'First TEFL training course'
    },
    {
      name: 'Trinity College London',
      role: 'Awarding body',
      when: '1938 · 1980',
      what:
        'Began awarding English language assessments as far back as 1938, but the Trinity CertTESOL certification was ' +
        'not inaugurated until 1980 — designed to prepare aspiring teachers for a first ESOL post.',
      tag: 'CertTESOL'
    }
  ];

  /* ---------- 4. MILESTONES ---------- */
  const MILESTONES = [
    { year: '16th c. →', label: 'English follows trade', note: 'England’s expanding empire and commerce make English the foreign language of business.' },
    { year: 'c. 1750', label: 'Grammar-Translation established', note: 'Latin and Greek remain the languages of learning; translation defines competence.' },
    { year: '1880s', label: 'The reform generation', note: 'Gouin’s Series Method, the Direct Method and the International Phonetic Association (1886).' },
    { year: '1900s', label: 'ESL takes shape in the USA', note: 'Mass migration turns teaching English to non-native speakers into a national concern.' },
    { year: '1920s–40s', label: 'The Reading Method prevails', note: 'Comprehension is the realistic goal — until the war changes the requirement.' },
    { year: '1938', label: 'Trinity begins assessments', note: 'Trinity College London starts awarding English language assessments.' },
    { year: '1939–45', label: 'War demands speech', note: 'Military need for spoken proficiency produces the Audiolingual Method.' },
    { year: '1962', label: 'Haycraft’s teacher course', note: 'The first beginner course for English teachers — precursor to TEFL and CELTA.' },
    { year: '1964', label: 'Audiolingualism declines', note: 'Wilga Rivers exposes the neglect of context and world knowledge.' },
    { year: '1970s', label: 'Certification & the acronym', note: 'Specific certifications appear alongside the popular adoption of “TEFL”.' },
    { year: '1980', label: 'Trinity CertTESOL inaugurated', note: 'A qualification designed for a first ESOL post: theory, practice and classroom dynamics.' },
    { year: '2020s', label: 'Digitisation and AI', note: 'Virtual classrooms and artificial intelligence challenge established approaches once again.' }
  ];

  /* ---------- 5. ACTIVITY 1 — chronological ordering ---------- */
  const ORDER = [
    { id: 'o1', text: 'Latin and Greek serve as the lingua franca; the Grammar-Translation Method takes hold.', hint: 'Pre-19th century' },
    { id: 'o2', text: 'François Gouin publishes his insight and develops the Series Method.', hint: 'Late 19th century' },
    { id: 'o3', text: 'The International Phonetic Association stresses pronunciation and oral skills.', hint: '1886' },
    { id: 'o4', text: 'The Reading Method prevails in the United States for teaching non-native speakers.', hint: 'Early 20th century' },
    { id: 'o5', text: 'Wartime demand for spoken proficiency produces the Audiolingual Method.', hint: '1940s' },
    { id: 'o6', text: 'Wilga Rivers’ critique triggers the decline of audiolingualism.', hint: '1964' },
    { id: 'o7', text: 'John Haycraft pioneers the first beginner course for English teachers.', hint: '1962' },
    { id: 'o8', text: 'The Trinity CertTESOL certification is inaugurated.', hint: '1980' },
    { id: 'o9', text: 'Digitisation and artificial intelligence reshape how TEFL is delivered.', hint: '2020s' }
  ];
  // Correct chronological order (note: 1962 precedes 1964).
  const ORDER_KEY = ['o1', 'o2', 'o3', 'o4', 'o5', 'o7', 'o6', 'o8', 'o9'];

  /* ---------- 6. ACTIVITY 2 — matching ---------- */
  const MATCH = [
    { id: 'm1', left: 'Meaning is carried by a chain of connected sentences describing one sequence of actions.', right: 'Series Method' },
    { id: 'm2', left: 'Rules and bilingual vocabulary lists are applied to written translation.', right: 'Grammar-Translation Method' },
    { id: 'm3', left: 'Mechanical repetition and immediate correction build automatic patterns.', right: 'Audiolingual Method' },
    { id: 'm4', left: 'Structures are presented inside a concrete setting such as a shop or a station.', right: 'Situational Approach' },
    { id: 'm5', left: 'Grammar is met inductively and the first language is never used.', right: 'Direct Method' },
    { id: 'm6', left: 'Learners negotiate meaning through role-play, discussion and problem-solving.', right: 'Communicative Approach' },
    { id: 'm7', left: 'Comprehension of graded written texts is the realistic goal.', right: 'Reading Method' }
  ];

  /* ---------- 7. ACTIVITY 3 — quiz ---------- */
  const QUIZ = [
    {
      q: 'What does TEFL stand for in practice?',
      a: [
        'Teaching English to native speakers who need academic support',
        'Teaching English to non-native speakers, typically where English is not the first language',
        'Translating English texts for foreign literature courses',
        'Testing English fluency for immigration purposes'
      ],
      c: 1,
      why: 'TEFL is teaching English to non-native English speakers — technically, in places where English is not the first language.'
    },
    {
      q: 'The Grammar-Translation Method was originally shaped by the study of…',
      a: ['French and German', 'Latin and Greek', 'Spanish and Italian', 'Arabic and Hebrew'],
      c: 1,
      why: 'Latin and Greek were the lingua franca of learned Europe, and proficiency in them signalled intellect and class. The “Classic Method” grew out of teaching them.'
    },
    {
      q: 'What triggered François Gouin’s insight into language learning?',
      a: [
        'A university experiment comparing two classes',
        'Watching his three-year-old nephew acquire French through conversation',
        'A commission from the French Ministry of Education',
        'His success in mastering German through grammar memorisation'
      ],
      c: 1,
      why: 'Gouin had failed to master German through pure grammar memorisation. On returning to France he found his nephew had acquired French through natural conversation — and the Series Method followed.'
    },
    {
      q: 'Which principle defines the Direct Method?',
      a: [
        'Written translation of literary passages',
        'Oral interaction and spontaneous use, with minimal analysis of grammar rules',
        'Graded reading with controlled vocabulary',
        'Explicit rule presentation in the learners’ first language'
      ],
      c: 1,
      why: 'The Direct Method mirrored first-language acquisition: oral interaction, spontaneous language use and minimal grammatical analysis.'
    },
    {
      q: 'What did the International Phonetic Association contribute to language teaching?',
      a: [
        'A standardised grammar syllabus',
        'Emphasis on teaching pronunciation and oral skills',
        'The first teacher certification',
        'A method based on graded reading'
      ],
      c: 1,
      why: 'The IPA stressed pronunciation and oral skills — exactly the aspects neglected by the traditional Grammar-Translation Method.'
    },
    {
      q: 'What prompted the development of the Audiolingual Method?',
      a: [
        'The spread of the internet',
        'The military’s need for language proficiency during the Second World War',
        'The founding of Trinity College London',
        'Mass migration to Britain in the 1960s'
      ],
      c: 1,
      why: 'The Reading Method prevailed until the war; the military’s need for spoken proficiency then produced the Audiolingual Method, built on mechanical repetition and accuracy.'
    },
    {
      q: 'Why did the Audiolingual Method decline after 1964?',
      a: [
        'Language laboratories became too expensive',
        'Wilga Rivers showed that its heavy drilling neglected context and world knowledge',
        'It was banned by awarding bodies',
        'It produced learners who could read but not write'
      ],
      c: 1,
      why: 'Wilga Rivers exposed the weakness: the overemphasis on grinding drill neglected the role of context and world knowledge in language learning.'
    },
    {
      q: 'How did Britain’s Situational Approach organise language?',
      a: [
        'By historical period',
        'By its function in various situations, teaching useful chunks alongside grammar and vocabulary',
        'By alphabetical vocabulary lists',
        'By the learners’ first language'
      ],
      c: 1,
      why: 'The Situational Approach organised language by function in situations, encouraging learners to acquire useful chunks as well as grammar and vocabulary.'
    },
    {
      q: 'What drove the emergence of the Communicative Approach?',
      a: [
        'Growing demand for language tailored to purposes such as academia, engineering and business',
        'A shortage of qualified teachers',
        'The invention of the language laboratory',
        'The decline of English as a language of trade'
      ],
      c: 0,
      why: 'Demand for teaching tailored to specific purposes exposed the limits of earlier methods, and the Communicative Approach emphasised real-world communication over rote learning.'
    },
    {
      q: 'Who pioneered the beginner course for English teachers that preceded TEFL and CELTA?',
      a: ['Wilga Rivers', 'François Gouin', 'John Haycraft', 'Charles Berlitz'],
      c: 2,
      why: 'In 1962 John Haycraft assimilated the approaches developed up to that point into a single course for new teachers — the precursor to today’s certifications.'
    },
    {
      q: 'When was the Trinity CertTESOL certification inaugurated?',
      a: ['1938', '1962', '1970', '1980'],
      c: 3,
      why: 'Trinity College London had been giving English language assessments since 1938, but the CertTESOL itself was not inaugurated until 1980.'
    },
    {
      q: 'Which statement best describes TEFL today?',
      a: [
        'It has returned to grammar-translation as its core method',
        'It sits at the intersection of cultural exchange, linguistic proficiency and technology',
        'It is restricted to face-to-face classrooms in English-speaking countries',
        'It no longer requires any certification'
      ],
      c: 1,
      why: 'Digitisation — accelerated by the pandemic and by AI — has lowered geographical barriers and extended TEFL’s reach globally, while making it a route to cross-cultural understanding as well as a profession.'
    }
  ];

  /* ---------- 8. GLOSSARY ---------- */
  const GLOSSARY = [
    { t: 'TEFL', d: 'Teaching English as a Foreign Language. Teaching English to non-native speakers, technically in places where English is not the first language.' },
    { t: 'ESL', d: 'English as a Second Language. Teaching English to non-native speakers who are living in an English-speaking environment — the term rose to prominence with migration to the United States in the late 1800s and early 1900s.' },
    { t: 'ESOL', d: 'English for Speakers of Other Languages. The umbrella term used by awarding bodies such as Trinity College London, and the context a CertTESOL prepares teachers to work in.' },
    { t: 'CertTESOL', d: 'The Certificate in Teaching English to Speakers of Other Languages awarded by Trinity College London, inaugurated in 1980 and designed to prepare aspiring teachers for a first ESOL post.' },
    { t: 'CELTA', d: 'Certificate in English Language Teaching to Adults. One of the certifications descended from the teacher-training course John Haycraft pioneered in 1962.' },
    { t: 'Lingua franca', d: 'A common language adopted by speakers of different first languages. Latin and Greek held this role in learned Europe much as English does globally today.' },
    { t: 'Grammar-Translation Method', d: 'The “Classic Method”: memorisation of grammar rules and vocabulary applied to written translation, taught through the learners’ own language.' },
    { t: 'Series Method', d: 'Gouin’s method of teaching learners a series of connected, easily understandable sentences describing a single sequence of actions.' },
    { t: 'Direct Method', d: 'A method mirroring first-language acquisition, emphasising oral interaction, spontaneous language use and minimal analysis of grammatical rules.' },
    { t: 'Reading Method', d: 'The American approach that prevailed until the Second World War, treating comprehension of graded written texts as the realistic goal and letting grammar be absorbed from text.' },
    { t: 'Audiolingual Method', d: 'A wartime method prioritising listening and speaking while avoiding the learners’ first language, relying on mechanical repetition and accuracy.' },
    { t: 'Drill', d: 'A controlled repetition exercise — repetition, substitution or transformation — used to make a pattern automatic. The signature technique of audiolingualism.' },
    { t: 'Situational Approach', d: 'The British tradition of organising language by its function in various situations, teaching useful chunks alongside grammar and vocabulary.' },
    { t: 'Communicative Approach', d: 'An approach emphasising real-world communication over rote learning, in which learners engage in a more “real” style of communication, often in situ or with authentic props.' },
    { t: 'Communicative competence', d: 'The ability to use language appropriately and effectively in real situations, not merely to produce correct forms. The stated aim of the Communicative Approach.' },
    { t: 'Notional-functional syllabus', d: 'A syllabus organised around meanings (notions) and purposes (functions) such as requesting, apologising or comparing, rather than around grammatical structures.' },
    { t: 'Language acquisition', d: 'The largely unconscious process by which a first language is picked up through exposure and interaction — the process the Series and Direct Methods tried to imitate.' },
    { t: 'Authentic materials', d: 'Texts, audio and objects produced for real communication rather than for teaching. Central to communicative practice and abundant in the digital era.' }
  ];

  w.RED = { ERAS, METHODS, FIGURES, MILESTONES, ORDER, ORDER_KEY, MATCH, QUIZ, GLOSSARY };
})(window);

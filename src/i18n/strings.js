// ---------------------------------------------------------------------------
// UI text in English and Hindi.
//
// ADDING A STRING
//   1. Add the key to `en` below, in the block for the page it belongs to.
//   2. Add the same key to `hi`. If you leave it out, the English text is used
//      instead - a missing translation never blanks the screen.
//
// The Hindi here is written the same way the English is: short sentences,
// everyday words, nothing a 7-year-old would need an adult to unpick. It is
// written text, not a replacement for Indian Sign Language - the ISL video is
// the first language on this site and does not change with this setting.
// ---------------------------------------------------------------------------

import { experienceEn, experienceHi } from './experience.js'

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en-IN' },
  { code: 'hi', label: 'हिन्दी', short: 'हि', htmlLang: 'hi-IN' },
]

export const DEFAULT_LANGUAGE = 'en'

const en = {
  // ---------------------------------------------------------------- chrome
  'nav.home': 'Home',
  'nav.lessons': 'Lessons',
  'nav.careers': 'Career paths',
  'nav.schemes': 'Schemes',
  'nav.teachers': 'Teachers',
  'nav.mission': 'Our mission',
  'teachers.onThisPage': 'On this page',
  'teachers.guide': 'Teaching guide',
  'teachers.combinedLead': 'Guidance for using {site}, settings for this device, and accessibility information, together in one place.',
  'mission.heading': 'Money skills. More independence.',
  'mission.lead': 'We want Deaf and Hard-of-Hearing learners to understand money, ask questions, and make everyday choices with confidence.',
  'mission.image.alt': 'Illustration of a child with a notebook and pencil at a classroom desk.',
  'mission.opportunity': 'Financial education alone cannot end poverty. Our aim is to be one part of a wider path: helping learners understand their choices, find support they may be entitled to, and build greater independence alongside access to education and work.',
  'mission.why.heading': 'Helping break the cycle of poverty.',
  'mission.why.text': 'Amanat aims to support Deaf and Hard-of-Hearing children in India, especially those growing up in low-income families. We want to help them build money skills and open up possibilities for a future less constrained by poverty. Understanding money should not depend on hearing or on what a family can afford.',
  'mission.principles': 'What guides us',
  'mission.access.heading': 'Access comes first',
  'mission.access.text': 'Our goal is Indian Sign Language alongside captions, written explanations, and clear visuals. English and Hindi interface options help more families find their way.',
  'mission.practice.heading': 'Decisions, not just definitions',
  'mission.practice.text': 'Stories and everyday situations turn rupees, saving, budgeting, and staying safe into choices learners can think through. Getting an answer wrong is a chance to try again.',
  'mission.pace.heading': 'A pace of your own',
  'mission.pace.text': 'Levels follow difficulty, not age. Learners can revisit ideas, build confidence, and explore with support from a parent or teacher.',
  'mission.progress.heading': 'Still being built, openly',
  'mission.progress.text': 'The learning activities are available, but lesson videos and captions are still placeholders, signed lesson videos still need recording, and some content still needs Hindi translation. Review by Deaf learners and educators is also still needed. These are unfinished parts of our mission, not promises already fulfilled.',
  'mission.progress.link': 'Read our accessibility information and known gaps',
  'mission.impact.eyebrow': 'Our impact so far',
  'mission.impact.heading': 'Money skills that lead to real jobs.',
  'mission.impact.placed.heading': 'Students placed at People Finance',
  'mission.impact.placed.text': 'Two of our students are now employed at People Finance, a registered non-banking financial company (NBFC). They work in the industry Amanat teaches about, using the money skills they learned in sign language.',
  'mission.impact.close': 'This is why Amanat exists: to turn understanding into independence, one learner at a time.',
  'mission.partners.eyebrow': 'Our partners',
  'mission.partners.heading': 'Built with the Deaf community, not just for it.',
  'mission.partners.lead': 'We work with organisations that have spent years educating and training Deaf and Hard-of-Hearing learners. Their experience shapes what we teach and how we teach it.',
  'mission.partners.teach.name': 'TEACH',
  'mission.partners.teach.full': 'Training and Educational Centre for Hearing Impaired',
  'mission.partners.teach.text': 'TEACH educates and trains Deaf and Hard-of-Hearing students for skilled careers, and connects them with employers. Together we bring sign-language financial education to young people who are getting ready for work.',
  'mission.partners.teach.map': 'Find TEACH on Google Maps',
  'partner.eyebrow': 'Work with us',
  'partner.heading': 'Help more Deaf young people learn money and find work.',
  'partner.lead': 'Amanat is free, and it grows through partners. If you teach, train or employ Deaf and Hard-of-Hearing people, we would like to hear from you.',
  'partner.ngo.title': 'NGOs and schools',
  'partner.ngo.text': 'Use Amanat with your learners, run a pilot with one class, or help us adapt the lessons into your sign language.',
  'partner.employer.title': 'Employers',
  'partner.employer.text': 'Offer apprenticeships, site visits or mentoring, and get advice on making alarms, safety briefings and training accessible.',
  'partner.signer.title': 'Deaf signers and educators',
  'partner.signer.text': 'Record or review Indian Sign Language clips for the lessons, or check that what we teach is clear and correct.',
  'partner.cta': 'Email us about a partnership',
  'partner.subject': 'Partnership with Amanat',
  'partner.whatsapp': 'Message us on WhatsApp',
  'mission.lessons': 'Explore the lessons',
  'mission.teachers': 'For families and teachers',
  'nav.label': 'Main',
  'nav.current': '(current page)',
  'skip.link': 'Skip to the main part of the page',
  // Named as an action rather than a state. The button is a single icon, so
  // this sentence is its whole accessible name and its tooltip - "Dark" alone
  // would be read by some people as where they are and by others as where the
  // button goes, and a verb removes that.
  'theme.toDark': 'Switch to dark page colours',
  'theme.toLight': 'Switch to light page colours',
  'storage.blocked': 'This device cannot save your progress. You can still watch every lesson.',
  'footer.blurb': 'Amanat - free money lessons for Deaf and Hard-of-Hearing children.',
  'footer.accessibility': 'Accessibility statement',
  'footer.teachers': 'For parents and teachers',
  'site.tagline': 'Money, in your hands',

  // ----------------------------------------------------------------- cover
  'cover.badge': 'Made with {sign} first',
  'cover.title1': 'Money,',
  'cover.title2': 'in your hands',
  // No age number here on purpose - see the levels array in config/site.js.
  // Sorted by difficulty and not by age for the same reason: reading level and
  // age come apart often among Deaf and Hard-of-Hearing children, and a number
  // in the very first line a reader sees would undo that before they ever
  // reach the level picker.
  'cover.lead':
    'Watch. Read. Answer picture questions. Amanat teaches Deaf and Hard-of-Hearing children how money works - with sign language, captions and pictures on every single lesson. Start at your own level and move up whenever you are ready.',
  'cover.promise.sign': '{signShort} video',
  'cover.promise.captions': 'Captions on every lesson',
  'cover.promise.sound': 'No sound needed',
  'cover.cta.start': 'Start learning',
  'cover.cta.careers': 'Explore career paths',
  // The mark is the only picture on the cover, so it is described rather than
  // hidden - it carries the tagline for a reader who cannot yet read it.

  // ------------------------------------------------------------------ home
  // home.lessons.* and home.level.* lived here once, for a level-picker
  // section this page no longer has - see the note above the CTA band in
  // Home.jsx. Removed rather than left unused, so nobody translates or edits
  // a string that nothing reads.
  'home.free': 'Amanat is free. It never asks for your name, your school or any money.',

  // ------------------------------------------------------------ stats band
  'home.stat.lessons': 'lessons',
  'home.stat.levels': 'levels of difficulty',
  'home.stat.careers': 'career paths to explore',
  'home.stat.cost': 'cost, for ever',
  'home.stat.free': 'Free',

  // ----------------------------------------------------------- how it works
  'home.how.eyebrow': 'How it works',
  'home.how.heading': 'Three things, then the next lesson opens',
  'home.how.lead': 'Every lesson is built the same way, so you always know what to expect.',
  'home.how.1.title': 'Watch',
  'home.how.1.text':
    'A short video with captions, a written transcript beside it, and a panel for the {sign} clip.',
  'home.how.2.title': 'Answer',
  'home.how.2.text':
    'Picture questions, not written tests. A wrong answer gives a hint and lets you try again.',
  'home.how.3.title': 'Climb',
  'home.how.3.text':
    'Finish a lesson and the next one opens. Your place is kept on this device.',

  // -------------------------------------------------------------- built for

  // ------------------------------------------------------------- curriculum
  'home.topics.eyebrow': 'The curriculum',
  'home.topics.heading': '{count} topics, written three times over',
  'home.topics.lead':
    'The same topic at each level, from coins in a hand to compound interest and what you can claim.',

  // ------------------------------------------------------------ lessons page
  'lessons.title': 'Lessons',
  'lessons.eyebrow': 'The whole course',
  'lessons.heading': 'Every lesson, at your level',
  'lessons.lead':
    'The same eleven topics are written three times over, once at each level of difficulty. Pick the level that fits, and work down the list.',
  'lessons.levels.heading': 'Choose a level',
  'lessons.levels.lead': 'Start at 1 if you are not sure. You can move up or down any time.',
  'lessons.topics.heading': 'The {count} topics',
  'lessons.topics.lead': 'Every level covers all of these, in this order.',

  // ------------------------------------------------------------ resume card
  'home.resume.eyebrow': 'Welcome back',
  'home.resume.heading': 'Carry on where you stopped',
  'home.resume.lesson': 'Lesson {n} · {title}',
  'home.resume.progress': '{done} of {total} done in {level}',
  'home.resume.cta': 'Continue this lesson',
  'home.resume.done.heading': 'You have finished {level}',
  'home.resume.done.text': 'Every lesson here is complete. Try a harder level, or go over any lesson again.',
  'home.resume.done.cta': 'See these lessons again',

  // --------------------------------------------------------- featured lesson
  'home.featured.eyebrow': 'Start here',
  'home.featured.heading': 'Lesson 1 · What is Money?',
  'home.featured.text':
    'Why money works at all: what trading was like before it, and what really moves when you pay by UPI. By Level 3 the same lesson asks who decides how much money exists, and why prices keep rising.',
  'home.featured.cta': 'Open the first lesson',
  'home.featured.meta': 'Written three times · one for each level',

  // ---------------------------------------------------------- what you claim
  'home.claim.eyebrow': 'Know what you are owed',
  'home.claim.heading': 'Money you may already be entitled to',
  'home.claim.lead':
    'Being Deaf costs money that hearing people never spend. These exist to offset that - and most go unclaimed simply because nobody knew.',
  'home.claim.udid.title': 'The UDID card',
  'home.claim.udid.text': 'Free. The card almost every other scheme asks for first.',
  'home.claim.adip.title': 'ADIP',
  'home.claim.adip.text': 'Hearing aids and cochlear implants, free or subsidised.',
  'home.claim.scholarship.title': 'Scholarships',
  'home.claim.scholarship.text': 'School to postgraduate. Fees, hostel and books. Never repaid.',
  'home.claim.tax.title': 'Section 80U',
  'home.claim.tax.text': '₹75,000 off taxable income, or ₹1,25,000 if severe. No receipts.',
  'home.claim.cta': 'See all the schemes',
  'home.claim.note': 'Rules and amounts change. Every figure is checked before it is taught.',

  'home.careers.eyebrow': 'Beyond the classroom',
  'home.careers.heading': 'Where could your skills take you?',
  'home.careers.lead': 'Explore real types of work, from ports and logistics to chip production, energy, electronics and service. Compare the training, conditions and costs before you choose a path.',
  'home.careers.cta': 'Explore career paths',

  // ------------------------------------------------------------- careers
  'careers.pageTitle': 'Career paths',
  'careers.eyebrow': 'Work and income',
  'careers.heading': 'Explore a path to work',
  'careers.lead': 'These are examples of industries and roles, not job offers. Find out what each role involves, what training it asks for, and whether the workplace is accessible to you.',
  'careers.pathsHeading': 'Five paths to investigate',
  'careers.rolesLabel': 'Example roles',
  'careers.startLabel': 'First step',
  'careers.source': 'Explore {name}',
  'careers.newTab': '(opens in a new tab)',
  'careers.featuredBadge': 'Path 1 · Our top pick',
  'careers.logistics.title': 'Ports, logistics and warehousing',
  'careers.logistics.short': 'Moving, storing, checking and tracking the goods that pass through India’s ports, container terminals and warehouses.',
  'careers.logistics.roles': 'Warehouse associate, inventory and stock controller, documentation and data-entry executive, quality and damage inspector, dispatch coordinator. Much of this work is done by looking: scanners, labels, screens and checklists.',
  'careers.logistics.start': 'Look at the Logistics Sector Skill Council job roles and apprenticeships, and ask your college placement cell which logistics employers near you take apprentices. Ask each employer how alarms and safety briefings work for Deaf staff.',
  'careers.logistics.whyHeading': 'Why it is path number 1',
  'careers.logistics.why1': 'The work is visual. Barcode scanners, labels, stock screens, colour codes and written checklists carry the information, not the spoken word.',
  'careers.logistics.why2': 'It is a large and growing part of India’s economy. The National Logistics Policy (2022) calls for more skilled people in ports, warehouses and freight.',
  'careers.logistics.why3': 'There are ways in at different education levels, including apprenticeships, and room to move up from the floor into stock control, documentation or supervision.',
  'careers.logistics.why4': 'Sites with clear procedures can be made accessible with visual alarms, picture safety signs and ISL at induction, so one employer partnership can open the door for many learners.',
  'careers.logistics.enableHeading': 'How Amanat gets you ready',
  'careers.logistics.enable1': 'Teaches in Indian Sign Language with pictures and captions, so you learn workplace money ideas in your own language.',
  'careers.logistics.enable2': 'Builds the habits logistics work rewards: counting, checking numbers, reading a table and spotting what does not match.',
  'careers.logistics.enable3': 'Prepares you for a first job: opening a bank account, reading a payslip, understanding PF and ESI, and planning a monthly budget.',
  'careers.logistics.enable4': 'Gives teachers and placement cells a shared starting point, so a learner arrives at an apprenticeship already knowing the money basics.',
  'careers.logistics.learnHeading': 'What you will learn here',
  'careers.logistics.learnLead': 'Start with these lessons. Each one connects to something you will use in a first logistics job.',
  'careers.logistics.lesson.how-banks-work': 'How banks work: where your salary goes',
  'careers.logistics.lesson.earning-money': 'Earning money: wages, payslips and deductions',
  'careers.logistics.lesson.simple-budgeting': 'Simple budgeting: a month on a first salary',
  'careers.logistics.lesson.staying-safe': 'Staying safe: job and money scams',
  'careers.logistics.lesson.udid-and-benefits': 'UDID and benefits: support you can claim',
  'careers.semiconductor.title': 'Semiconductor manufacturing',
  'careers.semiconductor.short': 'Making, packaging and testing the chips used in electronics.',
  'careers.semiconductor.roles': 'Packaging, testing, cleanroom and equipment roles. A chip factory and an electronics assembly line are different workplaces with different entry requirements.',
  'careers.semiconductor.start': 'Check a specific role and its qualification first. Ask the college placement cell about real openings and training partners; some roles require technical education.',
  'careers.electronics.title': 'Electronics and battery plants',
  'careers.electronics.short': 'Assembly, inspection and maintenance across electronics and batteries.',
  'careers.electronics.roles': 'Assembly operator, battery-system assembly, quality inspection or machine maintenance.',
  'careers.electronics.start': 'Look at the Electronics Sector Skills Council apprenticeship roles and compare their entry requirements with your qualifications.',
  'careers.energy.title': 'Solar and wind energy',
  'careers.energy.short': 'Installing, operating and maintaining renewable-energy equipment.',
  'careers.energy.roles': 'Solar PV technician and wind-power technician are examples. Some jobs involve electrical work, heights or outdoor sites.',
  'careers.energy.start': 'Check Suryamitra or Vayumitra training requirements and whether a centre is currently taking applications. Suryamitra normally requires Class 10 plus a relevant ITI trade.',
  'careers.service.title': 'Service and office work',
  'careers.service.short': 'Work in hospitality, records, purchasing and other operations.',
  'careers.service.roles': 'Record keeping, purchasing, housekeeping and other hotel operations are among the roles the Jaipur college has explored with employers.',
  'careers.service.start': 'Ask the college Employment or Placement Cell about current workshops, employers and application support. A past job fair is evidence of a route, not a promise of a vacancy today.',
  'careers.compareHeading': 'Compare the actual offer, not just the job title',
  'careers.compareLead': 'A promising industry is only useful if the job fits your needs and pays enough after the costs of taking it.',
  'careers.compare1': 'What is the take-home pay after deductions, travel, meals and housing?',
  'careers.compare2': 'What training, certificate, equipment or relocation does it require, and who pays?',
  'careers.compare3': 'Are instructions, alarms and emergency procedures accessible without hearing?',
  'careers.compare4': 'What are the shifts, contract terms and chances to learn or progress?',
  'careers.payCaution': 'Semiconductor or energy work may pay well in a particular offer, but no industry guarantees the highest pay or a job. Compare dated offers for the same place and experience level.',
  'careers.nextHeading': 'Turn interest into a next step',
  'careers.nextLead': 'Speak with your college placement cell, explore the government training and employment portal, and check which support schemes you may qualify for. For a business idea, test demand and repayment ability before considering a loan.',
  'careers.daksh': 'Explore PM-DAKSH',
  'careers.schemes': 'Check support schemes',
  'careers.dateNote': 'Training batches, vacancies, pay and scheme rules change. Check the official source before applying. External sites need an internet connection.',
  'lesson.careersHeading': 'What could this lead to?',
  'lesson.careersText': 'Explore work in ports and logistics, semiconductor, electronics, energy and service roles. Compare the training, take-home pay and workplace conditions before you apply.',
  'lesson.careersCta': 'Explore career paths',

  // ------------------------------------------------------------ closing CTA
  'home.cta.heading': 'Start with the first lesson',
  'home.cta.text': 'No account, no password. Pick a level and go.',
  'home.cta.button': 'Choose a level',

  // -------------------------------------------------------------- age tiers
  'level.label': 'Level {n}',
  'level.level-1.name': 'Start',
  'level.level-2.name': 'Build',
  'level.level-3.name': 'Stretch',
  'level.level-1.blurb': 'Plan money across a month. Banks, income and trade-offs.',
  'level.level-2.blurb': 'Percentages, compounding, inflation and reading the risk.',
  'level.level-3.blurb': 'How the system works: the RBI, loans, tax, scams and your rights.',
  'level.start': 'Start here',
  'level.keepGoing': 'Keep going',
  'level.doneOf': '{done} of {total} done',

  // ------------------------------------------------------------------ notes
  'lang.lessonNote':
    'Some lessons are written in Hindi already. The rest are still in English - each one says so before it starts.',
  'lesson.notTranslated':
    'This lesson has not been written in Hindi yet. It will show in English below.',

  // ----------------------------------------------------------- video player
  'video.watchLabel': 'Video: {title}',
  'intro.heading': 'Welcome to {name}',
  'intro.lead': 'A short welcome video, with captions and a sign language interpreter.',
  'intro.close': 'Close',
  'intro.open': 'Play the welcome video',
  'intro.soon': 'The welcome video is coming soon',
  'intro.soonText': 'It is being recorded with a sign language interpreter. Come back and tap here again soon.',
  'video.playError': 'This video could not be played. Please tell your teacher.',
  'video.notAvailable': 'This video is not available yet.',
  'video.unsupported': 'Your browser cannot show this video. Please tell your teacher.',
  'video.interpreterAria': '{sign} interpreter',
  'video.signVideoLabel': '{signShort} video',
  'video.comingSoon': 'coming soon',
  'video.playing': 'Video is playing',
  'video.paused': 'Video is paused',
  'video.play': 'Play',
  'video.pause': 'Pause',
  'video.back10': 'Back 10s',
  'video.restart': 'Start again',
  'video.captionsOn': 'Captions on',
  'video.captionsOff': 'Captions off',
  'video.captionWords': 'Caption words',
  'video.speed': 'Speed',
  'video.speedNormal': 'Normal',
  'video.signPanelOn': '{signShort} panel on',
  'video.signPanelOff': '{signShort} panel off',
  'video.biggerPanel': 'Bigger panel',
  'video.smallerPanel': 'Smaller panel',
  'video.soundOn': 'Sound on',
  'video.soundOff': 'Sound off',
  'video.fullscreen': 'Full screen',
  'video.seekAria': 'Move through the video',
  'video.seekValueText': '{current} of {duration}',

  // -------------------------------------------------------------- transcript
  'transcript.heading': 'Read the words',
  'transcript.version': 'Version',
  'transcript.searchLabel': 'Find a word in the transcript',
  'transcript.searchPlaceholder': 'Find a word',
  'transcript.followVideo': 'Scroll with the video',
  'transcript.loading': 'Loading the words…',
  'transcript.error':
    'The transcript could not be loaded. The lesson summary below has the same information.',
  'transcript.empty': 'No transcript for this video yet.',
  'transcript.noMatch': 'No line has the word “{query}”.',
  'transcript.now': 'now',

  // -------------------------------------------------------------------- quiz
  'quiz.defaultTitle': 'Show what you know',
  'quiz.finishedHeading': 'Quiz finished',
  'quiz.resultSummary': 'You answered {right} of {total} right on the first try.',
  'quiz.allCorrect': 'Every question is now correct. You can try the quiz again any time.',
  'quiz.tryAgain': 'Try the quiz again',
  'quiz.questionOf': 'Question {n} of {total}',
  'quiz.correctFirstTry': 'Correct. First try.',
  'quiz.correctRetry': 'Correct. Well done for trying again.',
  'quiz.incorrect': 'Not this one. Try again.',
  'quiz.nextQuestion': 'Next question',
  'quiz.finishQuiz': 'Finish quiz',
  'quiz.badgeRight': 'Right',
  'quiz.badgeNo': 'No',
  'quiz.scenario': 'Imagine this',
  'quiz.decisionStep': 'Part 1 of 2: Make a decision',
  'quiz.reasoningStep': 'Part 2 of 2: Explain your choice',
  'quiz.yourDecision': 'Your decision:',
  'quiz.explainChoice': 'Explain my choice',

  // ---------------------------------------------------------- lesson picker
  'path.backHome': 'Back to home',
  'path.viewGroupLabel': 'Choose how the lessons are shown',
  'path.viewMap': 'Journey map',
  'path.viewList': 'Simple list',
  'path.unlockAll': 'Open every lesson (for teachers)',
  'path.allLessonsHeading': 'All lessons - {done} of {total} done',
  'path.switchHeading': 'Too easy, or too hard?',
  'path.switchText': 'Move up or down. The eleven topics are the same at every level.',

  // ------------------------------------------------------------- lesson card
  'lessoncard.lessonN': 'Lesson {n}',
  'lessoncard.locked': 'Locked',
  'lessoncard.complete': 'Complete',
  'lessoncard.start': 'Start',
  'lessoncard.lockedHint': 'Finish the lesson before this one first.',
  'lessoncard.lockedSr': '{title} is locked. Finish lesson {n} to open it.',
  'lessoncard.ariaLabel': '{status} lesson {n}: {title}',

  // ------------------------------------------------------------ progress map
  'progressmap.heading': 'Your journey',
  'progressmap.doneOfTotal': '{done} of {total} lessons done',
  'progressmap.stopN': 'Stop {n}',
  'progressmap.locked': 'Locked',
  'progressmap.done': 'Done',
  'progressmap.open': 'Open',
  'progressmap.lockedSr': 'Locked. Finish stop {n} to open this lesson.',
  'progressmap.stopAriaLabel': 'Stop {n}, {title}, {state}',

  // -------------------------------------------------------------- lesson page
  'lesson.padlockTitle': 'A padlock',
  'lesson.lockedHeading': 'This lesson is not open yet',
  'lesson.lockedMessage': 'Finish {title} in {level} first. Then this one will open.',
  'lesson.lockedNote':
    'Every level has its own path. Finishing a lesson in one level does not open it in another.',
  'lesson.goTo': 'Go to {title}',
  'lesson.backToAll': 'All lessons',
  'lesson.backToAllLessons': 'Back to all lessons',
  'lesson.eyebrow': 'Lesson {n} · {level}',
  'lesson.whatThisSays': 'What this lesson says',
  'lesson.schemesHeading': 'Every scheme, with the details',
  'lesson.schemesText':
    'Amounts, income limits, where to apply and what to watch out for - all on one page, with the source for every figure.',
  'lesson.schemesCta': 'Open the schemes page',
  'lesson.completeHeading': 'Lesson complete',
  'lesson.completeText': 'Finishing the quiz opened the next lesson. You can watch this one again any time.',
  'lesson.quizScore': 'Quiz: {right} of {total} right on the first try.',
  'lesson.finishedHeading': 'Finished this lesson?',
  'lesson.finishedAlready': 'You have already finished this lesson. You can watch it again any time.',
  'lesson.finishedPrompt': 'Press the button when you are done. The next lesson will open.',
  'lesson.alreadyComplete': 'Already complete',
  'lesson.markComplete': 'Mark as complete',
  'lesson.navLabel': 'Move between lessons',
  'lesson.celebrationMessage': '{title} complete',
  'lesson.pageTitleFallback': 'Lesson',

  // The lesson is three steps, one screen each. Named with the same verbs the
  // home page promises (home.how.*), so the promise and the page agree.
  'lesson.steps.label': 'Lesson steps',
  'lesson.steps.status': 'Step {n} of {total}',
  'lesson.step.watch': 'Watch',
  'lesson.step.read': 'Read',
  'lesson.step.answer': 'Answer',
  'lesson.step.next': 'Next: {step}',
  'lesson.step.back': 'Back: {step}',
  'lesson.step.skip': 'Skip to questions',
  'lesson.step.hint.watch': 'Watch to the end, or move on whenever you are ready.',
  'lesson.step.hint.read': 'Read the story and examples, then answer the questions.',
  'lesson.step.hint.answer': 'Finish the questions and the next lesson opens.',

  // ------------------------------------------------------------- celebration
  'celebration.defaultMessage': 'Lesson complete',
  'celebration.nextOpen': 'The next lesson is now open.',

  // ------------------------------------------------------------- not found
  'notfound.pageTitle': 'Page not found',
  'notfound.iconAlt': 'A question mark',
  'notfound.heading': 'This page is not here',
  'notfound.text':
    'The link may be old, or a word in it may be spelled differently. Go back to the home page and start again.',
  'notfound.cta': 'Go to the home page',

  // ------------------------------------------------------------- schemes page
  'schemes.pageTitle': 'Schemes and what you can claim',
  'schemes.eyebrow': 'Know what you are owed',
  'schemes.heading': 'Schemes you may already be entitled to',
  'schemes.lead':
    'Being Deaf costs money that hearing people never spend. These exist to offset that, not to give anyone an advantage. Most go unclaimed simply because nobody knew about them.',
  'schemes.firstHeading': 'Get the UDID card first',
  'schemes.firstText':
    'Almost every scheme below asks for it. Without it, most of this page is closed; with it, most of it opens. It is free, and it is the single most useful thing on this page.',
  'schemes.howMuch': 'How much',
  'schemes.who': 'Who',
  'schemes.howToApply': 'How to apply',
  'schemes.worthKnowing': 'Worth knowing',
  'schemes.newTab': '(opens in a new tab)',
  'schemes.checked': 'Checked {when}. Check against the source before acting on a figure:',
  'schemes.absentHeading': 'What is not on this page, and why',
  'schemes.absentLead':
    'A list that only says what exists is not much use. These are the things you may read about elsewhere and wonder why they are missing.',
  'schemes.courseHeading': 'These are taught in the course too',
  'schemes.courseText':
    'This page is the reference. Lessons 10 and 11 are where the same material is taught properly, at your level, with the reasoning behind it and a quiz at the end.',
  'schemes.courseCta': 'Go to the lessons',
  'schemes.disclaimer':
    'Rules and amounts change, and most of these are revised every year. Every figure here was checked in {when} and carries the source it came from - check it against that source before acting on it. Nothing here is financial or legal advice, and nobody who wrote it is a licensed adviser or a lawyer.',

  // ------------------------------------------------------------ teachers page
  'teachers.pageTitle': 'For parents and teachers',
  'teachers.heading': 'For parents and teachers',
  'teachers.lead':
    '{site} teaches money skills to Deaf and Hard-of-Hearing children. The lessons are sorted by difficulty rather than by age, so place a child by what they can read and reason with, not by the year they were born. There is no sign-up and no login. Nothing a child does here leaves their device.',

  'teachers.use.heading': 'How to use it in a lesson',
  'teachers.use.step1':
    'Pick a level from the Lessons tab. The eleven topics stay the same at every level; the wording, the maths and how much is left for the child to work out change. A child who finishes Level 1 can climb, and one who is stuck can drop a level without being told they are in the wrong age group.',
  'teachers.use.step2':
    'Play the video with captions on. The transcript beside the video can be projected or printed for the class.',
  'teachers.use.step3':
    'Pause after the summary and ask the class to sign back one sentence in their own words.',
  'teachers.use.step4':
    'Let each child do the picture quiz on their own device. A wrong answer gives a hint and lets them retry, so nobody is stuck.',
  'teachers.use.step5':
    'Finishing the quiz opens the next lesson on that device automatically - there is nothing to click afterwards.',

  'teachers.topics.heading': 'The eleven topics',
  'teachers.topics.lead': 'Each topic is written three times, once at each level of difficulty.',
  'teachers.topics.caption': 'Lesson topics and the levels they are written for',
  'teachers.topics.colTopic': 'Topic',
  'teachers.topics.available': 'Available',
  'teachers.topics.notWritten': 'Not written yet',

  'teachers.sign.heading': 'About the {sign} videos',
  'teachers.sign.reserved':
    'Every lesson reserves a panel for signed interpretation. Where a lesson clip has not been filmed yet, the space says so plainly rather than hiding.',
  'teachers.sign.regional':
    'Sign language is regional. These lessons are written for {sign}. If you teach in another sign language, the interpreter clips can be swapped without changing any of the written content.',
  'teachers.sign.pending': 'Signed lesson videos have not been recorded yet. Do not present the sample videos as signed lessons.',

  'teachers.settings.heading': 'Settings on this device',
  'teachers.settings.unlockTitle': 'Open every lesson',
  'teachers.settings.unlockText':
    'Lessons normally open one at a time. Turn this on to jump to any topic.',
  'teachers.progress.heading': 'Progress on this device',
  'teachers.progress.line': '{label}: {done} of {total} lessons done',
  'teachers.progress.save': 'Save progress to a file',
  'teachers.progress.load': 'Load progress from a file',
  'teachers.progress.replaceAsk':
    'Replace progress on this device with {name}? Progress currently on this device will be gone.',
  'teachers.progress.replaceYes': 'Yes, replace it',
  'teachers.progress.replaceNo': "No, keep this device's progress",
  'teachers.progress.errParse': "That file isn't a progress file - it couldn't be read as one at all.",
  'teachers.progress.errFormat':
    "That file doesn't match a progress file Amanat recognises. It may be from a much older version, or a different file entirely.",
  'teachers.progress.dismiss': 'Dismiss',
  'teachers.progress.eraseAsk': 'Erase all progress on this device?',
  'teachers.progress.eraseYes': 'Yes, erase it',
  'teachers.progress.eraseNo': 'No, keep it',
  'teachers.progress.erase': 'Erase all progress',

  'teachers.privacy.heading': 'Privacy',
  'teachers.privacy.text':
    'There are no accounts and no analytics, and nothing about a child is ever sent anywhere. Progress is stored in the browser on the device itself, and clearing the browser data clears it. One exception, until the real lesson videos are filmed: the placeholder videos are streamed from an outside host, so opening a lesson does fetch a file from it.',
  'teachers.privacy.link': 'Read the accessibility statement',

  // -------------------------------------------------------- accessibility page
  // The WCAG criterion references (the "1.4.3 Contrast (Minimum)" strings) are
  // deliberately NOT translated. They are formal identifiers into an English
  // standard, quoted the same way in conformance claims worldwide, and an
  // evaluator checking this page needs the string they can search for.
  'a11y.pageTitle': 'Accessibility statement',
  'a11y.heading': 'Accessibility statement',
  'a11y.lead':
    '{site} is built for children who are Deaf or Hard of Hearing. It aims to meet WCAG 2.2 Level AA, and follows several Level AAA criteria where they matter most for this audience.',
  'a11y.reviewed': 'Last reviewed: 1 August 2026.',

  'a11y.sound.group': 'Sound is never the only channel',
  'a11y.sound.p1':
    'Every lesson video carries at least one caption track, and a second "simple words" track where the language is harder.',
  'a11y.sound.p2':
    'A full written transcript sits beside every video. It can be searched, and clicking a line jumps the video to that moment.',
  'a11y.sound.p3': 'No video autoplays, so nothing ever starts making sound on its own.',
  'a11y.sound.p4': 'A panel is reserved on every video for a {sign} interpreter.',
  'a11y.sound.p5':
    'Quiz feedback, the completion celebration and every alert are visual. The site plays no sound at all.',

  'a11y.colour.group': 'Not by colour alone',
  'a11y.colour.p1': 'Locked, open and complete lessons each carry an icon, a word and a colour.',
  'a11y.colour.p2':
    'A right answer shows a tick, the word "Right" and gold. A wrong answer shows a cross, the word "No" and red.',
  'a11y.colour.p3':
    'The line currently playing in the transcript is marked with a thick left border and the word "now".',

  'a11y.contrast.group': 'Contrast and text size',
  'a11y.contrast.p1':
    'The page comes in light and dark. It starts in light appearance. You can switch at the top of any page, and your choice is remembered on this device.',
  'a11y.contrast.p2':
    'Body text is about 16.4:1 in the light theme and 16.6:1 in the dark one. The minimum for AA is 4.5:1.',
  'a11y.contrast.p3': 'Muted text is about 5.6:1 in the light theme and 7.4:1 in the dark one.',
  'a11y.contrast.p4':
    'Every button colour was picked to clear 4.5:1 against its own text, in both themes. Text and graphic colour pairings are measured automatically, and a pairing that fails in either theme stops the site being published.',
  'a11y.contrast.p5':
    'Layout is built in relative units, so 200% browser zoom reflows instead of clipping. At 400% the page becomes a single column with no sideways scrolling.',

  'a11y.keyboard.group': 'Keyboard and focus',
  'a11y.keyboard.p1':
    'Everything works from the keyboard alone. There is no mouse-only control and no keyboard trap.',
  'a11y.keyboard.p2':
    'A thick focus ring in the accent colour is always visible and is never removed. It clears 3:1 against the page in both themes.',
  'a11y.keyboard.p3':
    'A "skip to the main part of the page" link is the first thing the keyboard reaches.',
  'a11y.keyboard.p4':
    'When the page changes, focus moves to the top of the new page, because a single-page app does not do this on its own.',
  'a11y.keyboard.p5':
    'Inside a quiz, focus moves to the next question heading when the child presses Next.',

  'a11y.target.group': 'Target size',
  'a11y.target.p1':
    'Every button, link and menu is at least 44 by 44 pixels, well above the 24 by 24 minimum for AA.',
  'a11y.target.p2':
    'Checkboxes are 28 pixels, and the whole label row next to them is 44 pixels tall and also toggles them.',
  'a11y.target.p3': 'The video seek bar is a full 44 pixels tall, so it can be dragged on a tablet.',

  'a11y.motion.group': 'Motion',
  'a11y.motion.p1':
    'The system "reduce motion" setting is respected. Animations are cut to almost nothing and the confetti is not drawn at all.',
  'a11y.motion.p2': 'No animation loops forever and nothing moves without the child starting it.',
  'a11y.motion.p3':
    'The celebration message is what carries the meaning. The confetti is decoration on top of it.',

  'a11y.plain.group': 'Plain language',
  'a11y.plain.p1': 'Sentences are short and hold one idea each.',
  'a11y.plain.p2':
    'Idioms and metaphors are avoided throughout, because they are a known barrier for readers whose first language is a sign language.',
  'a11y.plain.p3': 'Stories and examples explain money ideas in context; learners can revisit a lesson whenever they need to.',
  'a11y.plain.p4': 'Money amounts use rupees and everyday Indian examples.',

  'a11y.structure.group': 'Structure and naming',
  'a11y.structure.p1':
    'Real landmarks are used: header, nav, main, footer. Headings run in order with no levels skipped.',
  'a11y.structure.p2': 'The journey map is a real ordered list, so the order is announced correctly.',
  'a11y.structure.p3': 'The browser tab title changes with each page.',
  'a11y.structure.p4':
    'Quiz results, search result counts and the play state are announced through polite live regions, without stealing focus.',
  'a11y.structure.p5':
    'Toggle buttons report their state with aria-pressed, and progress bars report their value.',

  'a11y.gaps.heading': 'What is not finished',
  'a11y.gaps.p1':
    'The lesson videos are public-domain placeholders. Their captions and transcripts are placeholder text and do not describe the real content yet.',
  'a11y.gaps.p2':
    'No {sign} interpreter clips have been filmed. Every place one belongs is marked so, rather than left blank.',
  'a11y.gaps.p3':
    'The site has been checked against the WCAG 2.2 AA criteria listed above by inspection. It has not yet been tested with Deaf children or with a screen reader user, which is the test that matters most.',

  'a11y.feedback.heading': 'Tell us about a problem',
  'a11y.feedback.text':
    'If any part of this site is hard to use, that is a fault in the site and not in the reader. Please tell the teacher or the person who gave you this link, and describe what you were trying to do.',
}

const hi = {
  // ---------------------------------------------------------------- chrome
  'nav.home': 'होम',
  'nav.lessons': 'पाठ',
  'nav.careers': 'करियर के रास्ते',
  'nav.schemes': 'योजनाएँ',
  'nav.teachers': 'शिक्षक',
  'nav.mission': 'हमारा उद्देश्य',
  'teachers.onThisPage': 'इस पेज पर',
  'teachers.guide': 'पढ़ाने की मार्गदर्शिका',
  'teachers.combinedLead': '{site} इस्तेमाल करने की सलाह, इस डिवाइस की सेटिंग और सुलभता की जानकारी, सब एक ही जगह।',
  'mission.heading': 'पैसे की समझ। अपने फैसले खुद।',
  'mission.lead': 'हम चाहते हैं कि बधिर और कम सुनने वाले विद्यार्थी पैसे को समझें, सवाल पूछें और रोज़मर्रा के फैसले भरोसे के साथ ले सकें।',
  'mission.image.alt': 'कक्षा की मेज़ पर कॉपी और पेंसिल के साथ बैठे बच्चे का चित्र।',
  'mission.opportunity': 'सिर्फ़ पैसे की शिक्षा से गरीबी खत्म नहीं होती। हमारा उद्देश्य एक बड़े प्रयास का हिस्सा बनना है: विद्यार्थियों को अपने विकल्प समझने, पात्रता के अनुसार सहायता ढूँढने और शिक्षा व काम के अवसरों के साथ अधिक आत्मनिर्भर बनने में मदद करना।',
  'mission.why.heading': 'गरीबी के चक्र को तोड़ने में मदद।',
  'mission.why.text': 'अमानत भारत के बधिर और कम सुनने वाले बच्चों की मदद करना चाहता है, खासकर कम आय वाले परिवारों के बच्चों की। हम चाहते हैं कि वे पैसे की समझ बढ़ाएँ और ऐसे भविष्य की ओर बढ़ सकें जिसमें गरीबी उनके अवसरों को सीमित न करे। पैसे को समझना सुनने की क्षमता या परिवार की आर्थिक स्थिति पर निर्भर नहीं होना चाहिए।',
  'mission.principles': 'हमारी सोच',
  'mission.access.heading': 'पहले सबकी पहुँच',
  'mission.access.text': 'हमारा लक्ष्य है भारतीय सांकेतिक भाषा के साथ कैप्शन, लिखित समझाइश और साफ़ चित्र देना। अंग्रेज़ी और हिन्दी में मेन्यू और बटन अधिक परिवारों को वेबसाइट इस्तेमाल करने में मदद करते हैं।',
  'mission.practice.heading': 'सिर्फ़ परिभाषाएँ नहीं, फैसले भी',
  'mission.practice.text': 'कहानियों और रोज़मर्रा की स्थितियों से विद्यार्थी रुपये, बचत, बजट और सुरक्षा से जुड़े फैसलों पर सोच सकते हैं। गलत जवाब सीखने और फिर कोशिश करने का मौका है।',
  'mission.pace.heading': 'अपनी रफ़्तार से सीखें',
  'mission.pace.text': 'स्तर कठिनाई के हिसाब से हैं, उम्र के हिसाब से नहीं। विद्यार्थी बातों को दोहरा सकते हैं, भरोसा बढ़ा सकते हैं और माता-पिता या शिक्षक की मदद से सीख सकते हैं।',
  'mission.progress.heading': 'काम जारी है, जानकारी साफ़ है',
  'mission.progress.text': 'सीखने की गतिविधियाँ उपलब्ध हैं, लेकिन पाठों के वीडियो और कैप्शन अभी नमूने हैं। पाठों के सांकेतिक वीडियो रिकॉर्ड होने बाकी हैं और कुछ सामग्री का हिन्दी अनुवाद भी बाकी है। बधिर विद्यार्थियों और शिक्षकों से समीक्षा करवाना भी अभी बाकी है। ये हमारे उद्देश्य के अधूरे हिस्से हैं, पूरे हो चुके वादे नहीं।',
  'mission.progress.link': 'सुलभता और बाकी काम के बारे में पढ़ें',
  'mission.impact.eyebrow': 'अब तक का असर',
  'mission.impact.heading': 'पैसे की समझ, जो असली नौकरी तक पहुँचाए।',
  'mission.impact.placed.heading': 'विद्यार्थी People Finance में नौकरी पर',
  'mission.impact.placed.text': 'हमारे दो विद्यार्थी अब People Finance में काम करते हैं, जो एक पंजीकृत गैर-बैंकिंग वित्तीय कंपनी (NBFC) है। वे उसी क्षेत्र में काम कर रहे हैं जिसके बारे में अमानत पढ़ाता है, और सांकेतिक भाषा में सीखी पैसे की समझ का इस्तेमाल कर रहे हैं।',
  'mission.impact.close': 'अमानत इसीलिए है: समझ को आत्मनिर्भरता में बदलना, एक-एक विद्यार्थी के साथ।',
  'mission.partners.eyebrow': 'हमारे साझेदार',
  'mission.partners.heading': 'बधिर समुदाय के साथ मिलकर बनाया गया।',
  'mission.partners.lead': 'हम उन संस्थाओं के साथ काम करते हैं जो वर्षों से बधिर और कम सुनने वाले विद्यार्थियों को पढ़ा और प्रशिक्षित कर रही हैं। उनका अनुभव तय करता है कि हम क्या और कैसे पढ़ाते हैं।',
  'mission.partners.teach.name': 'TEACH',
  'mission.partners.teach.full': 'Training and Educational Centre for Hearing Impaired',
  'mission.partners.teach.text': 'TEACH बधिर और कम सुनने वाले विद्यार्थियों को कुशल करियर के लिए पढ़ाता और प्रशिक्षित करता है, और उन्हें नियोक्ताओं से जोड़ता है। हम मिलकर काम की तैयारी कर रहे युवाओं तक सांकेतिक भाषा में वित्तीय शिक्षा पहुँचाते हैं।',
  'mission.partners.teach.map': 'Google Maps पर TEACH देखें',
  'partner.eyebrow': 'हमारे साथ काम करें',
  'partner.heading': 'और बधिर युवाओं को पैसे की समझ और काम तक पहुँचने में मदद करें।',
  'partner.lead': 'अमानत मुफ़्त है और साझेदारों के साथ बढ़ता है। अगर आप बधिर और कम सुनने वाले लोगों को पढ़ाते, प्रशिक्षित करते या नौकरी देते हैं, तो हम आपसे जुड़ना चाहेंगे।',
  'partner.ngo.title': 'NGO और स्कूल',
  'partner.ngo.text': 'अपने विद्यार्थियों के साथ अमानत का इस्तेमाल करें, एक कक्षा के साथ पायलट चलाएँ, या पाठों को अपनी सांकेतिक भाषा में ढालने में मदद करें।',
  'partner.employer.title': 'नियोक्ता',
  'partner.employer.text': 'अप्रेंटिसशिप, कार्यस्थल भ्रमण या मार्गदर्शन दें, और अलार्म, सुरक्षा जानकारी और प्रशिक्षण को सुलभ बनाने पर सलाह पाएँ।',
  'partner.signer.title': 'बधिर साइनर और शिक्षक',
  'partner.signer.text': 'पाठों के लिए भारतीय सांकेतिक भाषा के वीडियो रिकॉर्ड करें या जाँचें, या देखें कि हम जो पढ़ाते हैं वह साफ़ और सही है।',
  'partner.cta': 'साझेदारी के लिए ईमेल करें',
  'partner.subject': 'अमानत के साथ साझेदारी',
  'partner.whatsapp': 'WhatsApp पर संदेश भेजें',
  'mission.lessons': 'पाठ देखें',
  'mission.teachers': 'परिवारों और शिक्षकों के लिए',
  'nav.label': 'मुख्य',
  'nav.current': '(यही पन्ना खुला है)',
  'skip.link': 'सीधे पन्ने के मुख्य भाग पर जाएँ',
  'theme.toDark': 'पन्ने के रंग गहरे कीजिए',
  'theme.toLight': 'पन्ने के रंग उजले कीजिए',
  'storage.blocked':
    'यह डिवाइस आपकी प्रगति सहेज नहीं सकता। फिर भी आप हर पाठ देख सकते हैं।',
  'footer.blurb': 'अमानत - बहरे और कम सुनने वाले बच्चों के लिए मुफ़्त पैसे के पाठ।',
  'footer.accessibility': 'सुलभता वक्तव्य',
  'footer.teachers': 'माता-पिता और शिक्षकों के लिए',
  'site.tagline': 'पैसा, आपके हाथों में',

  // ----------------------------------------------------------------- cover
  'cover.badge': 'सबसे पहले {sign} में बना',
  'cover.title1': 'पैसा,',
  'cover.title2': 'आपके हाथों में',
  'cover.lead':
    'देखिए। पढ़िए। तस्वीर वाले सवालों के जवाब दीजिए। अमानत बहरे और कम सुनने वाले बच्चों को सिखाता है कि पैसा कैसे काम करता है - हर पाठ में सांकेतिक भाषा, कैप्शन और तस्वीरें। अपने स्तर से शुरू कीजिए, और जब तैयार हों तब आगे बढ़िए।',
  'cover.promise.sign': '{signShort} वीडियो',
  'cover.promise.captions': 'हर पाठ में कैप्शन',
  'cover.promise.sound': 'सुनने की ज़रूरत नहीं',
  'cover.cta.start': 'सीखना शुरू करें',
  'cover.cta.careers': 'करियर के रास्ते देखें',

  // ------------------------------------------------------------------ home
  'home.free': 'अमानत मुफ़्त है। यह कभी आपका नाम, आपका स्कूल या पैसे नहीं माँगता।',

  // ------------------------------------------------------------ stats band
  'home.stat.lessons': 'पाठ',
  'home.stat.levels': 'कठिनाई के स्तर',
  'home.stat.careers': 'करियर के रास्ते',
  'home.stat.cost': 'ख़र्च, हमेशा',
  'home.stat.free': 'मुफ़्त',

  // ----------------------------------------------------------- how it works
  'home.how.eyebrow': 'यह कैसे चलता है',
  'home.how.heading': 'तीन काम, फिर अगला पाठ खुल जाता है',
  'home.how.lead': 'हर पाठ एक ही तरह से बना है, ताकि आपको हमेशा पता रहे कि आगे क्या आएगा।',
  'home.how.1.title': 'देखिए',
  'home.how.1.text':
    'छोटा वीडियो, कैप्शन के साथ। बग़ल में लिखा हुआ पूरा पाठ, और {sign} की क्लिप के लिए जगह।',
  'home.how.2.title': 'जवाब दीजिए',
  'home.how.2.text':
    'तस्वीर वाले सवाल, लिखित परीक्षा नहीं। ग़लत जवाब पर इशारा मिलता है और फिर से कोशिश कर सकते हैं।',
  'home.how.3.title': 'आगे बढ़िए',
  'home.how.3.text':
    'एक पाठ पूरा कीजिए और अगला खुल जाएगा। आपकी जगह इसी डिवाइस पर सहेजी जाती है।',

  // -------------------------------------------------------------- built for

  // ------------------------------------------------------------- curriculum
  'home.topics.eyebrow': 'पाठ्यक्रम',
  'home.topics.heading': '{count} विषय, तीन-तीन बार लिखे गए',
  'home.topics.lead':
    'हर स्तर पर वही विषय - हाथ में रखे सिक्कों से लेकर चक्रवृद्धि ब्याज और आपके अधिकारों तक।',

  // ------------------------------------------------------------ lessons page
  'lessons.title': 'पाठ',
  'lessons.eyebrow': 'पूरा पाठ्यक्रम',
  'lessons.heading': 'हर पाठ, आपके स्तर पर',
  'lessons.lead':
    'वही ग्यारह विषय तीन बार लिखे गए हैं, हर कठिनाई स्तर के लिए एक बार। जो स्तर ठीक लगे उसे चुनिए, और सूची के क्रम से आगे बढ़िए।',
  'lessons.levels.heading': 'एक स्तर चुनिए',
  'lessons.levels.lead': 'पक्का न हो तो स्तर 1 से शुरू कीजिए। आप कभी भी ऊपर या नीचे जा सकते हैं।',
  'lessons.topics.heading': '{count} विषय',
  'lessons.topics.lead': 'हर स्तर इन सभी को इसी क्रम में पढ़ाता है।',

  // ------------------------------------------------------------ resume card
  'home.resume.eyebrow': 'वापस स्वागत है',
  'home.resume.heading': 'जहाँ रुके थे, वहीं से आगे बढ़िए',
  'home.resume.lesson': 'पाठ {n} · {title}',
  'home.resume.progress': '{level} में {total} में से {done} पूरे',
  'home.resume.cta': 'यह पाठ जारी रखिए',
  'home.resume.done.heading': 'आपने {level} पूरा कर लिया',
  'home.resume.done.text': 'यहाँ के सभी पाठ पूरे हो चुके हैं। कोई कठिन स्तर आज़माइए, या किसी भी पाठ को दोबारा देखिए।',
  'home.resume.done.cta': 'ये पाठ दोबारा देखिए',

  // --------------------------------------------------------- featured lesson
  'home.featured.eyebrow': 'यहाँ से शुरू करें',
  'home.featured.heading': 'पाठ 1 · पैसा क्या है?',
  'home.featured.text':
    'पैसा काम क्यों करता है: उससे पहले लेन-देन कैसे होता था, और UPI से भुगतान करने पर असल में क्या आगे बढ़ता है। स्तर 3 पर यही पाठ पूछता है कि कितना पैसा होगा यह कौन तय करता है, और दाम बढ़ते क्यों रहते हैं।',
  'home.featured.cta': 'पहला पाठ खोलिए',
  'home.featured.meta': 'तीन बार लिखा गया · हर स्तर के लिए एक',

  // ---------------------------------------------------------- what you claim
  'home.claim.eyebrow': 'जो आपका हक़ है, उसे जानिए',
  'home.claim.heading': 'वह पैसा जिस पर शायद पहले से आपका हक़ है',
  'home.claim.lead':
    'बहरा होने पर वह ख़र्च आता है जो सुनने वालों को कभी नहीं करना पड़ता। ये योजनाएँ उसी की भरपाई हैं - और ज़्यादातर सिर्फ़ इसलिए बिना माँगे रह जाती हैं क्योंकि किसी को पता ही नहीं था।',
  'home.claim.udid.title': 'UDID कार्ड',
  'home.claim.udid.text': 'मुफ़्त। लगभग हर दूसरी योजना सबसे पहले यही माँगती है।',
  'home.claim.adip.title': 'ADIP',
  'home.claim.adip.text': 'श्रवण यंत्र और कॉक्लियर इम्प्लांट, मुफ़्त या कम दाम पर।',
  'home.claim.scholarship.title': 'छात्रवृत्ति',
  'home.claim.scholarship.text': 'स्कूल से स्नातकोत्तर तक। फ़ीस, हॉस्टल और किताबें। कभी लौटानी नहीं।',
  'home.claim.tax.title': 'धारा 80U',
  'home.claim.tax.text': 'कर योग्य आय में ₹75,000 की छूट, गंभीर दिव्यांगता पर ₹1,25,000। कोई रसीद नहीं।',
  'home.claim.cta': 'सभी योजनाएँ देखिए',
  'home.claim.note': 'नियम और रक़में बदलती रहती हैं। हर आँकड़ा पढ़ाने से पहले जाँचा जाता है।',

  'home.careers.eyebrow': 'कक्षा के आगे',
  'home.careers.heading': 'आपका हुनर आपको कहाँ ले जा सकता है?',
  'home.careers.lead': 'बंदरगाह और लॉजिस्टिक्स, चिप उत्पादन, ऊर्जा, इलेक्ट्रॉनिक्स और सेवा क्षेत्र में काम के रास्ते देखिए। रास्ता चुनने से पहले प्रशिक्षण, काम की शर्तें और खर्च समझिए।',
  'home.careers.cta': 'करियर के रास्ते देखें',

  // ------------------------------------------------------------- careers
  'careers.pageTitle': 'करियर के रास्ते',
  'careers.eyebrow': 'काम और कमाई',
  'careers.heading': 'काम तक पहुँचने के रास्ते',
  'careers.lead': 'ये उद्योगों और काम के उदाहरण हैं, नौकरी के प्रस्ताव नहीं। जानिए हर काम में क्या करना होता है, किस प्रशिक्षण की ज़रूरत है और कार्यस्थल आपके लिए सुलभ है या नहीं।',
  'careers.pathsHeading': 'जाँचने के लिए पाँच रास्ते',
  'careers.rolesLabel': 'काम के उदाहरण',
  'careers.startLabel': 'पहला कदम',
  'careers.source': '{name} पर जानकारी देखें',
  'careers.newTab': '(नया टैब खुलेगा)',
  'careers.featuredBadge': 'रास्ता 1 · हमारी पहली पसंद',
  'careers.logistics.title': 'बंदरगाह, लॉजिस्टिक्स और गोदाम',
  'careers.logistics.short': 'भारत के बंदरगाहों, कंटेनर टर्मिनलों और गोदामों से गुज़रने वाले सामान को रखना, जाँचना और ट्रैक करना।',
  'careers.logistics.roles': 'वेयरहाउस एसोसिएट, इन्वेंटरी और स्टॉक कंट्रोलर, दस्तावेज़ और डेटा-एंट्री एग्ज़ीक्यूटिव, गुणवत्ता और नुकसान जाँचने वाले, डिस्पैच कोऑर्डिनेटर। इनमें बहुत-सा काम देखकर होता है: स्कैनर, लेबल, स्क्रीन और चेकलिस्ट।',
  'careers.logistics.start': 'लॉजिस्टिक्स सेक्टर स्किल काउंसिल के जॉब रोल और अप्रेंटिसशिप देखिए, और कॉलेज के प्लेसमेंट सेल से पूछिए कि आपके पास कौन-से लॉजिस्टिक्स नियोक्ता अप्रेंटिस लेते हैं। हर नियोक्ता से पूछिए कि बधिर कर्मचारियों के लिए अलार्म और सुरक्षा जानकारी कैसे दी जाती है।',
  'careers.logistics.whyHeading': 'यह रास्ता नंबर 1 क्यों है',
  'careers.logistics.why1': 'काम दृश्य है। जानकारी बारकोड स्कैनर, लेबल, स्टॉक स्क्रीन, रंग-कोड और लिखी चेकलिस्ट से मिलती है, बोलकर नहीं।',
  'careers.logistics.why2': 'यह भारत की अर्थव्यवस्था का बड़ा और बढ़ता हिस्सा है। राष्ट्रीय लॉजिस्टिक्स नीति (2022) बंदरगाहों, गोदामों और माल-ढुलाई में ज़्यादा कुशल लोगों की बात करती है।',
  'careers.logistics.why3': 'अलग-अलग पढ़ाई के स्तर से शुरुआत हो सकती है, अप्रेंटिसशिप से भी, और आगे स्टॉक कंट्रोल, दस्तावेज़ या सुपरविज़न तक बढ़ने का मौका है।',
  'careers.logistics.why4': 'साफ़ नियमों वाले कार्यस्थलों को दिखने वाले अलार्म, चित्र वाले सुरक्षा संकेत और शुरुआती प्रशिक्षण में ISL से सुलभ बनाया जा सकता है, इसलिए एक नियोक्ता साझेदारी कई सीखने वालों के लिए रास्ता खोल सकती है।',
  'careers.logistics.enableHeading': 'अमानत आपको कैसे तैयार करता है',
  'careers.logistics.enable1': 'भारतीय सांकेतिक भाषा, चित्रों और कैप्शन में पढ़ाता है, ताकि आप काम से जुड़े पैसे के विचार अपनी भाषा में सीखें।',
  'careers.logistics.enable2': 'वे आदतें बनाता है जो लॉजिस्टिक्स में काम आती हैं: गिनना, संख्याएँ जाँचना, तालिका पढ़ना और जो मेल न खाए उसे पहचानना।',
  'careers.logistics.enable3': 'पहली नौकरी के लिए तैयार करता है: बैंक खाता खोलना, पे-स्लिप पढ़ना, PF और ESI समझना, और महीने का बजट बनाना।',
  'careers.logistics.enable4': 'शिक्षकों और प्लेसमेंट सेल को एक साझा शुरुआत देता है, ताकि सीखने वाला पैसे की बुनियादी बातें जानकर अप्रेंटिसशिप में पहुँचे।',
  'careers.logistics.learnHeading': 'यहाँ आप क्या सीखेंगे',
  'careers.logistics.learnLead': 'इन पाठों से शुरू कीजिए। हर पाठ पहली लॉजिस्टिक्स नौकरी में काम आने वाली बात से जुड़ा है।',
  'careers.logistics.lesson.how-banks-work': 'बैंक कैसे काम करते हैं: आपकी तनख़्वाह कहाँ जाती है',
  'careers.logistics.lesson.earning-money': 'पैसा कमाना: मज़दूरी, पे-स्लिप और कटौती',
  'careers.logistics.lesson.simple-budgeting': 'आसान बजट: पहली तनख़्वाह पर एक महीना',
  'careers.logistics.lesson.staying-safe': 'सुरक्षित रहना: नौकरी और पैसे के धोखे',
  'careers.logistics.lesson.udid-and-benefits': 'UDID और लाभ: आप कौन-सी मदद ले सकते हैं',
  'careers.semiconductor.title': 'सेमीकंडक्टर निर्माण',
  'careers.semiconductor.short': 'इलेक्ट्रॉनिक्स में इस्तेमाल होने वाली चिप बनाना, पैक करना और जाँचना।',
  'careers.semiconductor.roles': 'पैकेजिंग, जाँच, क्लीनरूम और मशीनों से जुड़े काम। चिप फैक्टरी और इलेक्ट्रॉनिक्स असेंबली लाइन अलग जगहें हैं; योग्यता भी अलग हो सकती है।',
  'careers.semiconductor.start': 'पहले किसी खास पद और उसकी योग्यता को जाँचिए। असली रिक्तियों और प्रशिक्षण के बारे में कॉलेज के प्लेसमेंट सेल से पूछिए; कुछ पदों के लिए तकनीकी शिक्षा चाहिए।',
  'careers.electronics.title': 'इलेक्ट्रॉनिक्स और बैटरी संयंत्र',
  'careers.electronics.short': 'इलेक्ट्रॉनिक्स और बैटरी से जुड़ी असेंबली, जाँच और मशीनों का रखरखाव।',
  'careers.electronics.roles': 'असेंबली ऑपरेटर, बैटरी सिस्टम असेंबली, गुणवत्ता जाँच या मशीन रखरखाव।',
  'careers.electronics.start': 'इलेक्ट्रॉनिक्स सेक्टर स्किल्स काउंसिल के अप्रेंटिसशिप पद देखिए और उनकी योग्यता से अपनी पढ़ाई की तुलना कीजिए।',
  'careers.energy.title': 'सौर और पवन ऊर्जा',
  'careers.energy.short': 'नवीकरणीय ऊर्जा के उपकरण लगाना, चलाना और उनका रखरखाव करना।',
  'careers.energy.roles': 'सोलर पीवी तकनीशियन और पवन ऊर्जा तकनीशियन उदाहरण हैं। कुछ काम बिजली, ऊँचाई या खुले कार्यस्थल से जुड़े होते हैं।',
  'careers.energy.start': 'सूर्यमित्र या वायुमित्र प्रशिक्षण की योग्यता और मौजूदा बैच जाँचिए। सूर्यमित्र के लिए आम तौर पर दसवीं और संबंधित आईटीआई ट्रेड चाहिए।',
  'careers.service.title': 'सेवा और कार्यालय का काम',
  'careers.service.short': 'होटल, रिकॉर्ड, खरीद और दूसरे संचालन में काम।',
  'careers.service.roles': 'रिकॉर्ड रखना, खरीद, हाउसकीपिंग और होटल के दूसरे काम उन पदों में हैं जिनके बारे में जयपुर कॉलेज ने नियोक्ताओं के साथ जानकारी ली है।',
  'careers.service.start': 'मौजूदा कार्यशालाओं, नियोक्ताओं और आवेदन में मदद के लिए कॉलेज के रोज़गार या प्लेसमेंट सेल से पूछिए। पुराना जॉब फेयर आज नौकरी मिलने की गारंटी नहीं है।',
  'careers.compareHeading': 'सिर्फ़ पद नहीं, असली प्रस्ताव की तुलना करें',
  'careers.compareLead': 'कोई उद्योग तभी आपके काम का है जब नौकरी आपकी ज़रूरतों के अनुकूल हो और खर्च निकालने के बाद पर्याप्त कमाई दे।',
  'careers.compare1': 'कटौतियों, यात्रा, भोजन और रहने का खर्च निकालने के बाद कितना पैसा बचेगा?',
  'careers.compare2': 'कौन-सा प्रशिक्षण, प्रमाणपत्र, उपकरण या दूसरे शहर जाना ज़रूरी है, और खर्च कौन देगा?',
  'careers.compare3': 'क्या निर्देश, चेतावनी और आपातकालीन प्रक्रिया सुनने के बिना भी समझ में आएँगे?',
  'careers.compare4': 'काम की पाली, अनुबंध की शर्तें और आगे सीखने या बढ़ने के अवसर क्या हैं?',
  'careers.payCaution': 'किसी खास नौकरी में सेमीकंडक्टर या ऊर्जा क्षेत्र की कमाई अच्छी हो सकती है, लेकिन कोई भी उद्योग सबसे ज़्यादा वेतन या नौकरी की गारंटी नहीं देता। एक ही जगह और अनुभव स्तर के मौजूदा प्रस्तावों की तुलना करें।',
  'careers.nextHeading': 'अब अगला कदम तय करें',
  'careers.nextLead': 'कॉलेज के प्लेसमेंट सेल से बात कीजिए, सरकारी प्रशिक्षण और रोज़गार पोर्टल देखिए और जाँचिए कि कौन-सी सहायता योजना आपके लिए है। व्यवसाय के लिए कर्ज लेने से पहले ग्राहक और किस्त चुकाने की क्षमता जाँचिए।',
  'careers.daksh': 'पीएम-दक्ष देखें',
  'careers.schemes': 'सहायता योजनाएँ देखें',
  'careers.dateNote': 'प्रशिक्षण बैच, रिक्तियाँ, वेतन और योजनाओं के नियम बदलते हैं। आवेदन से पहले आधिकारिक स्रोत जाँचिए। बाहरी वेबसाइटों के लिए इंटरनेट चाहिए।',
  'lesson.careersHeading': 'यह आगे किस काम आ सकता है?',
  'lesson.careersText': 'बंदरगाह और लॉजिस्टिक्स, सेमीकंडक्टर, इलेक्ट्रॉनिक्स, ऊर्जा और सेवा क्षेत्र के काम देखें। आवेदन से पहले प्रशिक्षण, हाथ में आने वाला वेतन और काम की शर्तें जाँचिए।',
  'lesson.careersCta': 'करियर के रास्ते देखें',

  // ------------------------------------------------------------ closing CTA
  'home.cta.heading': 'पहले पाठ से शुरू कीजिए',
  'home.cta.text': 'कोई खाता नहीं, कोई पासवर्ड नहीं। एक स्तर चुनिए और चल पड़िए।',
  'home.cta.button': 'स्तर चुनिए',

  // -------------------------------------------------------------- age tiers
  'level.label': 'स्तर {n}',
  'level.level-1.name': 'शुरुआत',
  'level.level-2.name': 'अभ्यास',
  'level.level-3.name': 'गहराई',
  'level.level-1.blurb': 'महीने भर के पैसे की योजना। बैंक, कमाई और चुनाव।',
  'level.level-2.blurb': 'प्रतिशत, चक्रवृद्धि ब्याज, महँगाई और ख़तरे को पहचानना।',
  'level.level-3.blurb': 'पूरी व्यवस्था कैसे चलती है: RBI, क़र्ज़, टैक्स, धोखाधड़ी और आपके अधिकार।',
  'level.start': 'यहाँ से शुरू करें',
  'level.keepGoing': 'आगे बढ़ें',
  'level.doneOf': '{total} में से {done} पूरे',

  // ------------------------------------------------------------------ notes
  'lang.lessonNote':
    'कुछ पाठ पहले से हिन्दी में लिखे जा चुके हैं। बाकी अभी अंग्रेज़ी में हैं - हर पाठ शुरू होने से पहले यह बता देता है।',
  'lesson.notTranslated':
    'यह पाठ अभी हिन्दी में नहीं लिखा गया है। नीचे यह अंग्रेज़ी में दिखेगा।',

  // ----------------------------------------------------------- video player
  // NEW 6 Aug 2026 - drafted, not yet checked by a fluent Hindi speaker.
  'video.watchLabel': 'वीडियो: {title}',
  'intro.heading': '{name} में आपका स्वागत है',
  'intro.lead': 'एक छोटा स्वागत वीडियो, कैप्शन और सांकेतिक भाषा दुभाषिए के साथ।',
  'intro.close': 'बंद करें',
  'intro.open': 'स्वागत वीडियो चलाइए',
  'intro.soon': 'स्वागत वीडियो जल्द आ रहा है',
  'intro.soonText': 'इसे सांकेतिक भाषा दुभाषिए के साथ रिकॉर्ड किया जा रहा है। जल्द ही यहाँ फिर से टैप कीजिए।',
  'video.playError': 'यह वीडियो नहीं चल पाया। कृपया अपने शिक्षक को बताएँ।',
  'video.notAvailable': 'यह वीडियो अभी उपलब्ध नहीं है।',
  'video.unsupported': 'आपका ब्राउज़र यह वीडियो नहीं दिखा सकता। कृपया अपने शिक्षक को बताएँ।',
  'video.interpreterAria': '{sign} दुभाषिया',
  'video.signVideoLabel': '{signShort} वीडियो',
  'video.comingSoon': 'जल्द आ रहा है',
  'video.playing': 'वीडियो चल रहा है',
  'video.paused': 'वीडियो रुका हुआ है',
  'video.play': 'चलाएँ',
  'video.pause': 'रोकें',
  'video.back10': '10 सेकंड पीछे',
  'video.restart': 'फिर से शुरू करें',
  'video.captionsOn': 'कैप्शन चालू',
  'video.captionsOff': 'कैप्शन बंद',
  'video.captionWords': 'कैप्शन के शब्द',
  'video.speed': 'गति',
  'video.speedNormal': 'सामान्य',
  'video.signPanelOn': '{signShort} पैनल चालू',
  'video.signPanelOff': '{signShort} पैनल बंद',
  'video.biggerPanel': 'बड़ा पैनल',
  'video.smallerPanel': 'छोटा पैनल',
  'video.soundOn': 'आवाज़ चालू',
  'video.soundOff': 'आवाज़ बंद',
  'video.fullscreen': 'पूरी स्क्रीन',
  'video.seekAria': 'वीडियो में आगे-पीछे जाएँ',
  'video.seekValueText': '{duration} में से {current}',

  // -------------------------------------------------------------- transcript
  'transcript.heading': 'शब्द पढ़िए',
  'transcript.version': 'संस्करण',
  'transcript.searchLabel': 'लिखे हुए पाठ में कोई शब्द ढूँढिए',
  'transcript.searchPlaceholder': 'कोई शब्द ढूँढिए',
  'transcript.followVideo': 'वीडियो के साथ स्क्रॉल करें',
  'transcript.loading': 'शब्द लोड हो रहे हैं…',
  'transcript.error':
    'लिखा हुआ पाठ लोड नहीं हो सका। नीचे पाठ का सार भी यही जानकारी देता है।',
  'transcript.empty': 'इस वीडियो के लिए अभी कोई लिखा हुआ पाठ नहीं है।',
  'transcript.noMatch': '“{query}” शब्द वाली कोई पंक्ति नहीं मिली।',
  'transcript.now': 'अभी',

  // -------------------------------------------------------------------- quiz
  'quiz.defaultTitle': 'आप क्या जानते हैं, दिखाइए',
  'quiz.finishedHeading': 'क्विज़ पूरी हुई',
  'quiz.resultSummary': 'आपने पहली बार में {total} में से {right} सही जवाब दिए।',
  'quiz.allCorrect': 'अब हर सवाल सही है। आप जब चाहें क्विज़ फिर से आज़मा सकते हैं।',
  'quiz.tryAgain': 'क्विज़ फिर से आज़माइए',
  'quiz.questionOf': 'सवाल {n}, {total} में से',
  'quiz.correctFirstTry': 'सही जवाब। पहली बार में।',
  'quiz.correctRetry': 'सही जवाब। फिर से कोशिश करने के लिए शाबाश।',
  'quiz.incorrect': 'यह सही नहीं है। फिर से कोशिश कीजिए।',
  'quiz.nextQuestion': 'अगला सवाल',
  'quiz.finishQuiz': 'क्विज़ पूरी करें',
  'quiz.badgeRight': 'सही',
  'quiz.badgeNo': 'नहीं',
  'quiz.scenario': 'इस स्थिति के बारे में सोचिए',
  'quiz.decisionStep': 'भाग 1 / 2: फ़ैसला कीजिए',
  'quiz.reasoningStep': 'भाग 2 / 2: अपने फ़ैसले की वजह बताइए',
  'quiz.yourDecision': 'आपका फ़ैसला:',
  'quiz.explainChoice': 'अपने फ़ैसले की वजह बताऊँ',

  // ---------------------------------------------------------- lesson picker
  'path.backHome': 'होम पर वापस जाएँ',
  'path.viewGroupLabel': 'पाठ कैसे दिखाई दें, यह चुनिए',
  'path.viewMap': 'यात्रा का नक़्शा',
  'path.viewList': 'आसान सूची',
  'path.unlockAll': 'हर पाठ खोल दीजिए (शिक्षकों के लिए)',
  'path.allLessonsHeading': 'सभी पाठ - {total} में से {done} पूरे',
  'path.switchHeading': 'बहुत आसान, या बहुत मुश्किल?',
  'path.switchText': 'ऊपर या नीचे जाइए। ग्यारह विषय हर स्तर पर वही रहते हैं।',

  // ------------------------------------------------------------- lesson card
  'lessoncard.lessonN': 'पाठ {n}',
  'lessoncard.locked': 'बंद',
  'lessoncard.complete': 'पूरा',
  'lessoncard.start': 'शुरू करें',
  'lessoncard.lockedHint': 'पहले इससे पहले वाला पाठ पूरा कीजिए।',
  'lessoncard.lockedSr': '{title} अभी बंद है। इसे खोलने के लिए पाठ {n} पूरा कीजिए।',
  'lessoncard.ariaLabel': '{title}, पाठ {n}, {status}',

  // ------------------------------------------------------------ progress map
  'progressmap.heading': 'आपकी यात्रा',
  'progressmap.doneOfTotal': '{total} में से {done} पाठ पूरे',
  'progressmap.stopN': 'पड़ाव {n}',
  'progressmap.locked': 'बंद',
  'progressmap.done': 'पूरा',
  'progressmap.open': 'खुला',
  'progressmap.lockedSr': 'बंद है। इस पाठ को खोलने के लिए पड़ाव {n} पूरा कीजिए।',
  'progressmap.stopAriaLabel': 'पड़ाव {n}, {title}, {state}',

  // -------------------------------------------------------------- lesson page
  'lesson.padlockTitle': 'एक ताला',
  'lesson.lockedHeading': 'यह पाठ अभी नहीं खुला है',
  'lesson.lockedMessage': 'पहले {level} में {title} पूरा कीजिए। फिर यह पाठ खुल जाएगा।',
  'lesson.lockedNote':
    'हर स्तर का अपना रास्ता है। एक स्तर में पाठ पूरा करने से वह दूसरे स्तर में नहीं खुलता।',
  'lesson.goTo': '{title} पर जाइए',
  'lesson.backToAll': 'सभी पाठ',
  'lesson.backToAllLessons': 'सभी पाठों पर वापस जाएँ',
  'lesson.eyebrow': 'पाठ {n} · {level}',
  'lesson.whatThisSays': 'यह पाठ क्या कहता है',
  'lesson.schemesHeading': 'हर योजना, पूरी जानकारी के साथ',
  'lesson.schemesText':
    'रक़में, आय की सीमाएँ, आवेदन कहाँ करें और किन बातों का ध्यान रखें - सब एक ही पन्ने पर, हर आँकड़े के स्रोत के साथ।',
  'lesson.schemesCta': 'योजनाओं वाला पन्ना खोलिए',
  'lesson.completeHeading': 'पाठ पूरा हुआ',
  'lesson.completeText': 'क्विज़ पूरी करने से अगला पाठ खुल गया। आप इसे जब चाहें फिर से देख सकते हैं।',
  'lesson.quizScore': 'क्विज़: पहली बार में {total} में से {right} सही।',
  'lesson.finishedHeading': 'यह पाठ पूरा हुआ?',
  'lesson.finishedAlready': 'आप यह पाठ पहले ही पूरा कर चुके हैं। इसे जब चाहें फिर से देख सकते हैं।',
  'lesson.finishedPrompt': 'पूरा होने पर बटन दबाइए। अगला पाठ खुल जाएगा।',
  'lesson.alreadyComplete': 'पहले से पूरा',
  'lesson.markComplete': 'पूरा हुआ बताइए',
  'lesson.navLabel': 'पाठों के बीच जाएँ',
  'lesson.celebrationMessage': '{title} पूरा हुआ',
  'lesson.pageTitleFallback': 'पाठ',

  'lesson.steps.label': 'पाठ के चरण',
  'lesson.steps.status': 'चरण {n}, {total} में से',
  'lesson.step.watch': 'देखिए',
  'lesson.step.read': 'पढ़िए',
  'lesson.step.answer': 'जवाब दीजिए',
  'lesson.step.next': 'आगे: {step}',
  'lesson.step.back': 'पीछे: {step}',
  'lesson.step.skip': 'सीधे सवालों पर जाइए',
  'lesson.step.hint.watch': 'पूरा वीडियो देखिए, या जब तैयार हों तब आगे बढ़िए।',
  'lesson.step.hint.read': 'कहानी और उदाहरण पढ़िए, फिर सवालों के जवाब दीजिए।',
  'lesson.step.hint.answer': 'सवाल पूरे कीजिए और अगला पाठ खुल जाएगा।',

  // ------------------------------------------------------------- celebration
  'celebration.defaultMessage': 'पाठ पूरा हुआ',
  'celebration.nextOpen': 'अगला पाठ अब खुल गया है।',

  // ------------------------------------------------------------- not found
  'notfound.pageTitle': 'पन्ना नहीं मिला',
  'notfound.iconAlt': 'एक प्रश्नचिह्न',
  'notfound.heading': 'यह पन्ना यहाँ नहीं है',
  'notfound.text':
    'हो सकता है लिंक पुराना हो, या उसमें कोई शब्द अलग तरह से लिखा हो। होम पन्ने पर वापस जाइए और फिर से शुरू कीजिए।',
  'notfound.cta': 'होम पन्ने पर जाइए',

  // ------------------------------------------------------------- schemes page
  'schemes.pageTitle': 'योजनाएँ और आपका हक़',
  'schemes.eyebrow': 'जो आपका हक़ है, उसे जानिए',
  'schemes.heading': 'वे योजनाएँ जिन पर शायद पहले से आपका हक़ है',
  'schemes.lead':
    'बहरा होने में वह ख़र्च होता है जो सुनने वाले कभी नहीं करते। ये योजनाएँ उसी की भरपाई के लिए हैं, किसी को बढ़त देने के लिए नहीं। ज़्यादातर सिर्फ़ इसलिए बिना माँगे रह जाती हैं क्योंकि किसी को इनके बारे में पता ही नहीं था।',
  'schemes.firstHeading': 'सबसे पहले UDID कार्ड बनवाइए',
  'schemes.firstText':
    'नीचे दी लगभग हर योजना सबसे पहले यही माँगती है। इसके बिना इस पन्ने का ज़्यादातर हिस्सा बंद है; इसके साथ खुल जाता है। यह मुफ़्त है, और इस पन्ने पर सबसे काम की चीज़ यही है।',
  'schemes.howMuch': 'कितना',
  'schemes.who': 'किसके लिए',
  'schemes.howToApply': 'आवेदन कैसे करें',
  'schemes.worthKnowing': 'जानने लायक़ बात',
  'schemes.newTab': '(नए टैब में खुलता है)',
  'schemes.checked': '{when} में जाँचा गया। किसी आँकड़े पर क़दम उठाने से पहले स्रोत से मिला लीजिए:',
  'schemes.absentHeading': 'इस पन्ने पर क्या नहीं है, और क्यों',
  'schemes.absentLead':
    'सिर्फ़ यह बताने वाली सूची कि क्या मौजूद है, बहुत काम की नहीं होती। ये वे चीज़ें हैं जिनके बारे में आप कहीं और पढ़कर सोच सकते हैं कि ये यहाँ क्यों नहीं हैं।',
  'schemes.courseHeading': 'ये पाठों में भी पढ़ाई जाती हैं',
  'schemes.courseText':
    'यह पन्ना जानकारी के लिए है। पाठ 10 और 11 में यही सामग्री आपके स्तर पर, पूरी वजह के साथ और अंत में एक क्विज़ के साथ पढ़ाई जाती है।',
  'schemes.courseCta': 'पाठों पर जाइए',
  'schemes.disclaimer':
    'नियम और रक़में बदलती रहती हैं, और इनमें से ज़्यादातर हर साल संशोधित होती हैं। यहाँ हर आँकड़ा {when} में जाँचा गया था और अपने स्रोत के साथ है - उस पर क़दम उठाने से पहले स्रोत से मिला लीजिए। यहाँ कुछ भी वित्तीय या क़ानूनी सलाह नहीं है, और इसे लिखने वाला कोई लाइसेंसधारी सलाहकार या वकील नहीं है।',

  // ------------------------------------------------------------ teachers page
  'teachers.pageTitle': 'माता-पिता और शिक्षकों के लिए',
  'teachers.heading': 'माता-पिता और शिक्षकों के लिए',
  'teachers.lead':
    '{site} बहरे और कम सुनने वाले बच्चों को पैसे की समझ सिखाता है। पाठ उम्र से नहीं, कठिनाई से क्रम में लगे हैं - इसलिए बच्चे को उसकी उम्र से नहीं, बल्कि वह क्या पढ़ और समझ सकता है उससे स्तर दीजिए। कोई साइन-अप नहीं, कोई लॉगिन नहीं। बच्चा यहाँ जो कुछ करता है, वह उसके डिवाइस से बाहर नहीं जाता।',

  'teachers.use.heading': 'कक्षा में इसका उपयोग कैसे करें',
  'teachers.use.step1':
    'पाठ टैब से एक स्तर चुनिए। ग्यारह विषय हर स्तर पर वही रहते हैं; शब्द, गणित और बच्चे को कितना ख़ुद सोचना है - यह बदलता है। स्तर 1 पूरा करने वाला बच्चा ऊपर चढ़ सकता है, और जो अटक गया हो वह नीचे आ सकता है, बिना यह सुने कि वह ग़लत उम्र-वर्ग में है।',
  'teachers.use.step2':
    'वीडियो कैप्शन चालू करके चलाइए। वीडियो के बगल का लिखित पाठ कक्षा के लिए प्रोजेक्ट या प्रिंट किया जा सकता है।',
  'teachers.use.step3':
    'सारांश के बाद रोकिए और कक्षा से कहिए कि एक वाक्य अपने शब्दों में साइन करके बताएँ।',
  'teachers.use.step4':
    'हर बच्चे को अपने डिवाइस पर तस्वीर वाली क्विज़ करने दीजिए। ग़लत जवाब पर संकेत मिलता है और दोबारा कोशिश का मौक़ा - कोई अटकता नहीं।',
  'teachers.use.step5':
    'क्विज़ पूरी होते ही उस डिवाइस पर अगला पाठ अपने आप खुल जाता है - बाद में कुछ दबाने की ज़रूरत नहीं।',

  'teachers.topics.heading': 'ग्यारह विषय',
  'teachers.topics.lead': 'हर विषय तीन बार लिखा गया है, हर कठिनाई स्तर के लिए एक बार।',
  'teachers.topics.caption': 'पाठ के विषय और वे किन स्तरों के लिए लिखे गए हैं',
  'teachers.topics.colTopic': 'विषय',
  'teachers.topics.available': 'उपलब्ध',
  'teachers.topics.notWritten': 'अभी लिखा नहीं गया',

  'teachers.sign.heading': '{sign} वीडियो के बारे में',
  'teachers.sign.reserved':
    'हर पाठ में सांकेतिक अनुवाद के लिए एक जगह रखी गई है। जहाँ पाठ की क्लिप अभी नहीं बनी, वहाँ यह साफ़ बताया जाता है।',
  'teachers.sign.regional':
    'सांकेतिक भाषा क्षेत्र के हिसाब से बदलती है। ये पाठ {sign} के लिए लिखे गए हैं। अगर आप किसी और सांकेतिक भाषा में पढ़ाते हैं, तो लिखित सामग्री बदले बिना अनुवादक की क्लिप बदली जा सकती हैं।',
  'teachers.sign.pending': 'पाठों के सांकेतिक वीडियो अभी रिकॉर्ड नहीं हुए हैं। नमूने वाले वीडियो को सांकेतिक पाठ बताकर न दिखाएँ।',

  'teachers.settings.heading': 'इस डिवाइस की सेटिंग',
  'teachers.settings.unlockTitle': 'हर पाठ खोल दीजिए',
  'teachers.settings.unlockText':
    'पाठ आम तौर पर एक-एक करके खुलते हैं। किसी भी विषय पर जाने के लिए इसे चालू कीजिए।',
  'teachers.progress.heading': 'इस डिवाइस पर प्रगति',
  'teachers.progress.line': '{label}: {total} में से {done} पाठ पूरे',
  'teachers.progress.save': 'प्रगति को फ़ाइल में सहेजिए',
  'teachers.progress.load': 'फ़ाइल से प्रगति लाइए',
  'teachers.progress.replaceAsk':
    'क्या इस डिवाइस की प्रगति की जगह {name} रख दें? इस डिवाइस पर अभी जो प्रगति है, वह चली जाएगी।',
  'teachers.progress.replaceYes': 'हाँ, बदल दीजिए',
  'teachers.progress.replaceNo': 'नहीं, इस डिवाइस की प्रगति रहने दीजिए',
  'teachers.progress.errParse': 'यह फ़ाइल प्रगति की फ़ाइल नहीं है - इसे पढ़ा ही नहीं जा सका।',
  'teachers.progress.errFormat':
    'यह फ़ाइल किसी ऐसी प्रगति फ़ाइल से मेल नहीं खाती जिसे अमानत पहचानता हो। हो सकता है यह बहुत पुराने संस्करण की हो, या कोई और फ़ाइल हो।',
  'teachers.progress.dismiss': 'हटाइए',
  'teachers.progress.eraseAsk': 'क्या इस डिवाइस की सारी प्रगति मिटा दें?',
  'teachers.progress.eraseYes': 'हाँ, मिटा दीजिए',
  'teachers.progress.eraseNo': 'नहीं, रहने दीजिए',
  'teachers.progress.erase': 'सारी प्रगति मिटाइए',

  'teachers.privacy.heading': 'निजता',
  'teachers.privacy.text':
    'कोई खाता नहीं, कोई एनालिटिक्स नहीं, और बच्चे के बारे में कुछ भी कहीं नहीं भेजा जाता। प्रगति डिवाइस के ब्राउज़र में ही रखी जाती है, और ब्राउज़र का डेटा साफ़ करने पर वह मिट जाती है। असली वीडियो बनने तक एक अपवाद है: पाठ के अस्थायी वीडियो बाहर के सर्वर से आते हैं, इसलिए पाठ खोलने पर वहाँ से एक फ़ाइल मँगाई जाती है।',
  'teachers.privacy.link': 'सुलभता वक्तव्य पढ़िए',

  // -------------------------------------------------------- accessibility page
  'a11y.pageTitle': 'सुलभता वक्तव्य',
  'a11y.heading': 'सुलभता वक्तव्य',
  'a11y.lead':
    '{site} बहरे और कम सुनने वाले बच्चों के लिए बनाया गया है। इसका लक्ष्य WCAG 2.2 Level AA पूरा करना है, और जहाँ इस पाठक-वर्ग के लिए सबसे ज़्यादा मायने रखता है वहाँ यह Level AAA के कई मानक भी निभाता है।',
  'a11y.reviewed': 'अंतिम समीक्षा: 1 अगस्त 2026।',

  'a11y.sound.group': 'आवाज़ कभी अकेला माध्यम नहीं',
  'a11y.sound.p1':
    'हर पाठ के वीडियो में कम से कम एक कैप्शन ट्रैक है, और जहाँ भाषा कठिन है वहाँ "आसान शब्द" वाला दूसरा ट्रैक भी।',
  'a11y.sound.p2':
    'हर वीडियो के बगल में पूरा लिखित पाठ है। उसे खोजा जा सकता है, और किसी पंक्ति पर क्लिक करने से वीडियो उसी जगह पहुँच जाता है।',
  'a11y.sound.p3': 'कोई वीडियो अपने आप नहीं चलता, इसलिए आवाज़ कभी अपने आप शुरू नहीं होती।',
  'a11y.sound.p4': 'हर वीडियो में {sign} अनुवादक के लिए एक जगह रखी गई है।',
  'a11y.sound.p5':
    'क्विज़ का जवाब, पाठ पूरा होने का जश्न और हर चेतावनी - सब दिखाई देते हैं। साइट कोई आवाज़ नहीं बजाती।',

  'a11y.colour.group': 'सिर्फ़ रंग से नहीं',
  'a11y.colour.p1': 'बंद, खुले और पूरे हो चुके पाठ - हर एक के साथ एक चिह्न, एक शब्द और एक रंग है।',
  'a11y.colour.p2':
    'सही जवाब पर सही का निशान, "सही" शब्द और सुनहरा रंग दिखता है। ग़लत जवाब पर क्रॉस, "नहीं" शब्द और लाल रंग।',
  'a11y.colour.p3':
    'लिखित पाठ में जो पंक्ति अभी चल रही है, उसे बाईं ओर मोटी लकीर और "अभी" शब्द से चिह्नित किया जाता है।',

  'a11y.contrast.group': 'रंग-अंतर और अक्षरों का आकार',
  'a11y.contrast.p1':
    'पन्ना उजले और गहरे, दोनों रंगों में आता है। पहली बार साइट उजले रंग में खुलती है। आप किसी भी पन्ने के ऊपर से रंग बदल सकते हैं, और आपकी पसंद इस डिवाइस पर याद रखी जाती है।',
  'a11y.contrast.p2':
    'मुख्य लिखाई का रंग-अंतर उजले रंग में लगभग 16.4:1 और गहरे में 16.6:1 है। AA के लिए कम से कम 4.5:1 चाहिए।',
  'a11y.contrast.p3': 'हल्की लिखाई उजले में लगभग 5.6:1 और गहरे में 7.4:1 है।',
  'a11y.contrast.p4':
    'हर बटन का रंग इस तरह चुना गया है कि अपनी लिखाई के मुक़ाबले 4.5:1 पार करे, दोनों रंग-रूपों में। लिखाई और दृश्य संकेतों के रंग-जोड़े अपने आप नापे जाते हैं, और किसी भी एक रंग-रूप में फ़ेल होने वाला जोड़ा साइट को प्रकाशित नहीं होने देता।',
  'a11y.contrast.p5':
    'लेआउट सापेक्ष इकाइयों में बना है, इसलिए 200% ज़ूम पर लिखाई कटती नहीं, फिर से सज जाती है। 400% पर पन्ना एक ही कॉलम बन जाता है और अगल-बगल स्क्रॉल नहीं करना पड़ता।',

  'a11y.keyboard.group': 'कीबोर्ड और फ़ोकस',
  'a11y.keyboard.p1':
    'सब कुछ अकेले कीबोर्ड से चलता है। कोई ऐसा नियंत्रण नहीं जो सिर्फ़ माउस से चले, और कहीं कीबोर्ड फँसता नहीं।',
  'a11y.keyboard.p2':
    'ऐक्सेंट रंग का मोटा फ़ोकस घेरा हमेशा दिखता है और कभी हटाया नहीं जाता। यह दोनों रंग-रूपों में पन्ने के मुक़ाबले 3:1 पार करता है।',
  'a11y.keyboard.p3': '"पन्ने के मुख्य हिस्से पर जाइए" लिंक वह पहली चीज़ है जहाँ कीबोर्ड पहुँचता है।',
  'a11y.keyboard.p4':
    'पन्ना बदलने पर फ़ोकस नए पन्ने के ऊपर चला जाता है, क्योंकि सिंगल-पेज ऐप यह अपने आप नहीं करता।',
  'a11y.keyboard.p5': 'क्विज़ में "आगे" दबाने पर फ़ोकस अगले सवाल के शीर्षक पर चला जाता है।',

  'a11y.target.group': 'दबाने की जगह का आकार',
  'a11y.target.p1':
    'हर बटन, लिंक और मेन्यू कम से कम 44 गुणा 44 पिक्सल का है - AA के 24 गुणा 24 के न्यूनतम से काफ़ी ऊपर।',
  'a11y.target.p2':
    'चेकबॉक्स 28 पिक्सल के हैं, और उनके बगल की पूरी पंक्ति 44 पिक्सल ऊँची है और उसे दबाने पर भी वे बदलते हैं।',
  'a11y.target.p3': 'वीडियो की सीक पट्टी पूरे 44 पिक्सल ऊँची है, ताकि टैबलेट पर खींची जा सके।',

  'a11y.motion.group': 'हलचल',
  'a11y.motion.p1':
    'सिस्टम की "हलचल कम कीजिए" सेटिंग का पालन होता है। तब हलचल लगभग शून्य हो जाती है और रंगीन कतरनें बनती ही नहीं।',
  'a11y.motion.p2': 'कोई हलचल हमेशा के लिए नहीं दोहराती, और बच्चे के शुरू किए बिना कुछ नहीं हिलता।',
  'a11y.motion.p3': 'मतलब जश्न के संदेश से आता है। रंगीन कतरनें उसके ऊपर सिर्फ़ सजावट हैं।',

  'a11y.plain.group': 'सरल भाषा',
  'a11y.plain.p1': 'वाक्य छोटे हैं और हर वाक्य में एक ही बात है।',
  'a11y.plain.p2':
    'मुहावरों और रूपकों से पूरी तरह बचा गया है, क्योंकि जिनकी पहली भाषा सांकेतिक है उनके लिए ये एक जानी-मानी रुकावट हैं।',
  'a11y.plain.p3': 'कहानियाँ और उदाहरण पैसे की बातें संदर्भ के साथ समझाते हैं; ज़रूरत हो तो विद्यार्थी पाठ दोबारा देख सकते हैं।',
  'a11y.plain.p4': 'पैसे की रक़में रुपयों में और रोज़मर्रा के भारतीय उदाहरणों के साथ हैं।',

  'a11y.structure.group': 'ढाँचा और नामकरण',
  'a11y.structure.p1':
    'असली लैंडमार्क इस्तेमाल हुए हैं: header, nav, main, footer। शीर्षक क्रम में चलते हैं, कोई स्तर छोड़ा नहीं जाता।',
  'a11y.structure.p2': 'यात्रा का नक़्शा एक असली क्रमबद्ध सूची है, इसलिए क्रम सही बोला जाता है।',
  'a11y.structure.p3': 'ब्राउज़र टैब का शीर्षक हर पन्ने के साथ बदलता है।',
  'a11y.structure.p4':
    'क्विज़ के नतीजे, खोज के परिणामों की गिनती और चलने की स्थिति - सब विनम्र लाइव रीजन से बोले जाते हैं, फ़ोकस छीने बिना।',
  'a11y.structure.p5':
    'टॉगल बटन अपनी स्थिति aria-pressed से बताते हैं, और प्रगति पट्टियाँ अपना मान बताती हैं।',

  'a11y.gaps.heading': 'जो अभी पूरा नहीं हुआ',
  'a11y.gaps.p1':
    'पाठ के वीडियो सार्वजनिक-डोमेन की अस्थायी फ़ाइलें हैं। उनके कैप्शन और लिखित पाठ भी अस्थायी हैं और असली सामग्री नहीं बताते।',
  'a11y.gaps.p2':
    '{sign} अनुवादक की कोई क्लिप अभी नहीं बनी है। जहाँ-जहाँ वह आनी है, वहाँ खाली छोड़ने के बजाय ऐसा लिखा गया है।',
  'a11y.gaps.p3':
    'साइट को ऊपर दिए WCAG 2.2 AA मानकों के विरुद्ध जाँच कर देखा गया है। इसे अभी तक बहरे बच्चों या स्क्रीन रीडर इस्तेमाल करने वाले किसी व्यक्ति के साथ नहीं परखा गया - और यही सबसे ज़रूरी परीक्षा है।',

  'a11y.feedback.heading': 'कोई दिक़्क़त हो तो बताइए',
  'a11y.feedback.text':
    'अगर इस साइट का कोई हिस्सा इस्तेमाल करने में कठिन है, तो ग़लती साइट की है, पढ़ने वाले की नहीं। कृपया अपने शिक्षक को या जिसने आपको यह लिंक दिया है उसे बताइए, और यह भी बताइए कि आप क्या करने की कोशिश कर रहे थे।',
}

export const strings = { en: { ...en, ...experienceEn }, hi: { ...hi, ...experienceHi } }

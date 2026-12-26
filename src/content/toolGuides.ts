// Long-form, crawlable copy that sits below each tool: what it does, how to
// use it, worked examples and an FAQ (also emitted as FAQPage schema).

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface ToolGuideContent {
  title: string;
  steps: string[];
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  related: string[];
  readMore?: { label: string; path: string }[];
}

export const TOOL_GUIDES: Record<string, ToolGuideContent> = {
  'word-counter': {
    title: 'How to use the word counter',
    steps: [
      'Paste or type your text into the editor. Counts update instantly as you type.',
      'Read the top row for words, characters, sentences, paragraphs, reading time and speaking time.',
      'Check the Social Safeguards panel to see whether your text fits X, Instagram, LinkedIn or a meta description.',
      'Use the keyword chart to spot words you repeat too often.',
    ],
    sections: [
      {
        heading: 'How words are counted',
        paragraphs: [
          'A word is any group of characters separated by spaces that contains at least one letter or number. Hyphenated words such as "well-known" count as one word, and contractions such as "it\'s" count as one word. Standalone dashes, bullets and emoji are not counted as words. This matches how Google Docs and Microsoft Word count, so your number should line up with your teacher\'s or editor\'s.',
          'Sentences are counted at full stops, question marks and exclamation marks. Common abbreviations (Dr., Mr., e.g., i.e., U.S.) and decimals such as 3.5 do not end a sentence.',
        ],
      },
      {
        heading: 'Typical word counts',
        list: [
          'Tweet or X post: 25 to 50 words (280 characters)',
          'Instagram caption: 50 to 150 words for strong engagement',
          'High school essay: 300 to 1,000 words',
          'College application essay: 250 to 650 words',
          'Blog post: 1,000 to 2,000 words',
          'Undergraduate dissertation: 8,000 to 12,000 words',
        ],
      },
    ],
    faqs: [],
    related: ['character-counter', 'word-frequency', 'readability-scorer', 'sentence-length'],
    readMore: [
      { label: 'Essay word count requirements', path: '/blog/word-count-requirements/' },
      { label: 'How to count words in Google Docs', path: '/blog/count-words-google-docs/' },
    ],
  },

  'character-counter': {
    title: 'How to use the character counter',
    steps: [
      'Paste or type your text into the box.',
      'Read characters with spaces and without spaces at the top.',
      'Check the platform bars: each one turns amber near the limit and red once you go over it.',
      'Trim your text until every platform you post to shows green.',
    ],
    sections: [
      {
        heading: 'Characters with spaces vs. without spaces',
        paragraphs: [
          'Most platforms (X, Instagram, LinkedIn, SMS, Google search snippets) count every character, including spaces and line breaks. Some school and publishing requirements ask for characters without spaces. The counter shows both so you can use the one your limit is based on.',
          'Emoji and accented letters count as one character here, the way you see them on screen. A few platforms count some emoji as two characters, so leave a little headroom if your text is right at the limit.',
        ],
      },
      {
        heading: 'Character limits by platform (2026)',
        list: [
          'X (Twitter) post: 280 characters (longer for Premium accounts)',
          'Instagram caption: 2,200 characters, about 125 shown before "more"',
          'LinkedIn post: 3,000 characters, about 210 shown before "see more"',
          'Facebook post: 63,206 characters',
          'TikTok caption: 4,000 characters',
          'YouTube title: 100 characters; description: 5,000 characters',
          'Meta description: about 155 to 160 characters before Google cuts it off',
          'Title tag: about 60 characters',
          'SMS message: 160 characters per segment',
        ],
      },
    ],
    faqs: [
      { q: 'Does the character count include spaces?', a: 'The main count includes spaces, because that is how X, Instagram, LinkedIn and most other platforms count. The "without spaces" count is shown next to it for limits that exclude spaces.' },
      { q: 'How many characters is a tweet?', a: 'A standard X (Twitter) post allows 280 characters, including spaces. Links always count as 23 characters no matter how long they are.' },
      { q: 'How long should a meta description be?', a: 'Aim for 140 to 160 characters. Google usually truncates descriptions longer than about 160 characters on desktop and fewer on mobile.' },
      { q: 'Is my text saved anywhere?', a: 'No. Counting happens entirely in your browser and nothing is sent to a server.' },
    ],
    related: ['word-counter', 'case-converter', 'word-frequency', 'readability-scorer'],
    readMore: [{ label: 'Social media character limits guide', path: '/blog/character-counter-guide/' }],
  },

  'verb-finder': {
    title: 'How to find verbs in a sentence',
    steps: [
      'Paste a sentence, paragraph or full essay into the "Your Text" box.',
      'Every verb is highlighted in the result panel on the right.',
      'Check the counters: total verbs, unique verbs and verb density (verbs as a share of all words).',
      'Use the highlights to swap weak verbs (is, was, have, get) for stronger, more specific ones.',
    ],
    sections: [
      {
        heading: 'What is a verb?',
        paragraphs: [
          'A verb is a word that shows an action (run, write, decide), a state of being (is, seem, belong) or an occurrence (happen, become). Every complete sentence needs at least one verb. Verbs change form to show tense (walk, walked, will walk), person (I walk, she walks) and voice (the cat chased the mouse, the mouse was chased).',
        ],
      },
      {
        heading: 'Types of verbs the tool detects',
        list: [
          'Action verbs: jump, build, argue, whisper',
          'Linking verbs: is, am, are, was, seem, become, feel',
          'Helping (auxiliary) verbs: have, has, do, will, can, should, might',
          'Phrasal verbs: give up, look after, run into',
          'Verbs in every tense: writes, wrote, has written, will be writing',
        ],
      },
      {
        heading: 'Example',
        paragraphs: [
          'Input: "The students had finished their essays before the bell rang, so they left early."',
          'Verbs found: had finished, rang, left. The finder groups helping verbs with the main verb, so "had finished" is counted as one verb phrase.',
        ],
      },
      {
        heading: 'Why verb density matters',
        paragraphs: [
          'Writing with strong, specific verbs feels active and clear. A verb density between about 10% and 20% is typical for narrative and persuasive writing. If many of your verbs are forms of "to be" (is, are, was, were), try replacing some with action verbs: "The report is a summary of the findings" becomes "The report summarizes the findings."',
        ],
      },
    ],
    faqs: [
      { q: 'How do I find the verb in a sentence?', a: 'Ask what the subject is doing or being. In "The dog barked loudly", the subject is "dog" and the action is "barked", so "barked" is the verb. Paste the sentence into the verb finder to highlight it automatically.' },
      { q: 'Is "is" a verb?', a: 'Yes. "Is" is a form of the verb "to be". It works as a linking verb ("She is tired") or a helping verb ("She is running").' },
      { q: 'Does the verb finder detect helping verbs?', a: 'Yes. Helping verbs such as have, will, can and should are detected and grouped with the main verb they support, for example "will have finished".' },
      { q: 'Can I use the verb finder for ESL practice?', a: 'Yes. Paste any text to see its verbs highlighted, then practice identifying tense and verb type. It works for students, teachers and English learners.' },
      { q: 'Is the verb finder free?', a: 'Yes. It is free, has no word limit, needs no signup, and your text never leaves your browser.' },
    ],
    related: ['noun-finder', 'adjective-finder', 'parts-of-speech', 'passive-voice'],
    readMore: [
      { label: 'How to identify verbs: a simple guide', path: '/blog/how-to-identify-verbs/' },
      { label: '300+ action verbs list with examples', path: '/blog/action-verbs-list/' },
    ],
  },

  'noun-finder': {
    title: 'How to find nouns in a sentence',
    steps: [
      'Paste your sentence or paragraph into the text box.',
      'Every noun is highlighted in the result panel.',
      'Check the totals for nouns, unique nouns and noun density.',
      'Use the highlights to check subject-verb agreement or to spot repeated nouns.',
    ],
    sections: [
      {
        heading: 'What is a noun?',
        paragraphs: [
          'A noun names a person, place, thing or idea: teacher, Paris, laptop, freedom. Nouns can be the subject of a sentence ("The teacher smiled"), the object ("I met the teacher") or follow a preposition ("with the teacher").',
        ],
      },
      {
        heading: 'Types of nouns',
        list: [
          'Common nouns: city, dog, book',
          'Proper nouns: London, Maria, Google',
          'Abstract nouns: happiness, courage, idea',
          'Collective nouns: team, family, flock',
          'Compound nouns: toothbrush, high school, mother-in-law',
          'Countable and uncountable nouns: apple(s) vs. water, information',
        ],
      },
      {
        heading: 'Example',
        paragraphs: [
          'Input: "My sister bought a new laptop in Dubai last week."',
          'Nouns found: sister, laptop, Dubai, week. Words that describe the nouns (new, last) are adjectives; use the Adjective Finder or the Parts of Speech Highlighter to see them.',
        ],
      },
    ],
    faqs: [
      { q: 'How do I identify a noun?', a: 'Check whether the word names a person, place, thing or idea, and whether you can put "a", "an" or "the" in front of it. If yes, it is almost always a noun.' },
      { q: 'Are pronouns counted as nouns?', a: 'Pronouns (he, she, it, they) replace nouns but are a separate part of speech. Use the Parts of Speech Highlighter to see pronouns in their own color.' },
      { q: 'Are names and places counted as nouns?', a: 'Yes. Proper nouns such as names, cities and brands are nouns. Multi-word names that appear together, like "New York" or "Taylor Swift", are counted once.' },
      { q: 'Is the noun finder free?', a: 'Yes. It is free, needs no signup and runs entirely in your browser.' },
    ],
    related: ['verb-finder', 'adjective-finder', 'parts-of-speech', 'grammar-checker'],
    readMore: [{ label: 'How to identify verbs: a simple guide', path: '/blog/how-to-identify-verbs/' }],
  },

  'adjective-finder': {
    title: 'How to find adjectives in a sentence',
    steps: [
      'Paste your text into the box.',
      'Every adjective is highlighted in the result panel.',
      'Check how many adjectives you use and how varied they are.',
      'Cut vague adjectives (good, nice, very big) and replace them with precise ones.',
    ],
    sections: [
      {
        heading: 'What is an adjective?',
        paragraphs: [
          'An adjective describes or modifies a noun or pronoun. It tells you what kind (a red car), how many (three apples), which one (that book) or whose (her idea). Adjectives usually come before the noun ("a quiet room") or after a linking verb ("the room is quiet").',
        ],
      },
      {
        heading: 'Types of adjectives',
        list: [
          'Descriptive: bright, ancient, careful',
          'Comparative and superlative: taller, tallest, more useful, most useful',
          'Quantitative: few, several, many',
          'Demonstrative: this, that, these, those',
          'Possessive: my, your, their',
          'Proper adjectives: French, Victorian, Shakespearean',
        ],
      },
      {
        heading: 'Example',
        paragraphs: [
          'Input: "The old wooden door opened onto a quiet, sunny garden."',
          'Adjectives found: old, wooden, quiet, sunny.',
        ],
      },
      {
        heading: 'Writing tip',
        paragraphs: [
          'Two precise adjectives beat four vague ones. "A very big, nice house" says less than "a sprawling Victorian house". If the finder shows many adjectives stacked before the same noun, keep the most specific one or two.',
        ],
      },
    ],
    faqs: [
      { q: 'How do I identify an adjective?', a: 'Find the nouns first, then look for words that describe them. If a word answers "what kind?", "which one?" or "how many?" about a noun, it is an adjective.' },
      { q: 'What is the difference between an adjective and an adverb?', a: 'Adjectives describe nouns ("a quick runner"). Adverbs describe verbs, adjectives or other adverbs ("she runs quickly"). Many adverbs end in -ly.' },
      { q: 'Does the tool find comparative adjectives?', a: 'Yes. Comparative and superlative forms such as "faster", "fastest" and "more interesting" are detected.' },
      { q: 'Is the adjective finder free?', a: 'Yes. It is free, unlimited and private. Your text never leaves your browser.' },
    ],
    related: ['adverb-spotter', 'noun-finder', 'verb-finder', 'parts-of-speech'],
  },

  'parts-of-speech': {
    title: 'How to use the parts of speech highlighter',
    steps: [
      'Paste a sentence or paragraph into the text box.',
      'Each word is color-coded by part of speech in the result panel.',
      'Use the legend and counts to see how many nouns, verbs, adjectives, adverbs and other words you used.',
      'Turn categories on or off to focus on one part of speech at a time.',
    ],
    sections: [
      {
        heading: 'The eight parts of speech',
        list: [
          'Noun: names a person, place, thing or idea (teacher, city, love)',
          'Pronoun: replaces a noun (she, it, they, someone)',
          'Verb: shows action or state (run, is, become)',
          'Adjective: describes a noun (blue, tall, three)',
          'Adverb: describes a verb, adjective or adverb (quickly, very, often)',
          'Preposition: shows relationship (in, on, under, between)',
          'Conjunction: joins words or clauses (and, but, because)',
          'Interjection: expresses emotion (oh, wow, oops)',
        ],
      },
      {
        heading: 'Example',
        paragraphs: [
          'Input: "Wow, the small cat quickly jumped over the fence and she laughed."',
          'Result: Wow (interjection), cat and fence (nouns), small (adjective), quickly (adverb), jumped and laughed (verbs), over (preposition), and (conjunction), she (pronoun).',
        ],
      },
      {
        heading: 'Who it is for',
        paragraphs: [
          'Students use it to check grammar homework, English learners use it to understand sentence structure, and teachers use it to build quick classroom examples. Writers use it to see whether a draft leans too heavily on adjectives and adverbs instead of strong nouns and verbs.',
        ],
      },
    ],
    faqs: [
      { q: 'How accurate is the parts of speech tagger?', a: 'It uses a rule-based natural language engine that is accurate for most everyday English. Words that can be more than one part of speech (such as "run" or "light") are tagged by context, and unusual sentences may occasionally be tagged differently than a teacher would.' },
      { q: 'Can I use it for homework?', a: 'Yes, as a way to check your own answers. Try identifying the parts of speech yourself first, then paste the sentence to compare.' },
      { q: 'Does it work for languages other than English?', a: 'Not yet. The highlighter is designed for English text.' },
      { q: 'Is it free?', a: 'Yes. It is free with no signup, and your text stays in your browser.' },
    ],
    related: ['verb-finder', 'noun-finder', 'adjective-finder', 'grammar-checker'],
    readMore: [{ label: 'How to identify verbs: a simple guide', path: '/blog/how-to-identify-verbs/' }],
  },

  'readability-scorer': {
    title: 'How to check readability',
    steps: [
      'Paste at least a few sentences of text. Longer samples (100+ words) give more reliable scores.',
      'Read the Flesch Reading Ease score (0 to 100, higher is easier).',
      'Read the Flesch-Kincaid Grade Level (the US school grade needed to understand the text).',
      'Shorten long sentences and swap long words for simpler ones, then check the score again.',
    ],
    sections: [
      {
        heading: 'How to read the scores',
        list: [
          '90 to 100: very easy, understood by an 11-year-old',
          '60 to 70: plain English, ideal for most web content',
          '50 to 60: fairly difficult, high school level',
          '30 to 50: difficult, college level',
          '0 to 30: very difficult, best for specialist readers',
        ],
      },
      {
        heading: 'How the formula works',
        paragraphs: [
          'Flesch Reading Ease = 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words). Fewer words per sentence and fewer syllables per word both raise the score. The Flesch-Kincaid Grade Level uses the same two inputs to estimate a US school grade.',
        ],
      },
      {
        heading: 'Target scores',
        paragraphs: [
          'For websites, emails and marketing copy, aim for a reading ease of 60 or higher (grade 7 to 9). Academic writing usually scores lower, which is fine if your readers expect it. Clear writing is not about simple ideas; it is about making complex ideas easy to follow.',
        ],
      },
    ],
    faqs: [
      { q: 'What is a good readability score?', a: 'A Flesch Reading Ease score of 60 to 70 is considered plain English and works well for most online content. Higher is easier to read.' },
      { q: 'How can I improve my readability score?', a: 'Use shorter sentences (aim for 15 to 20 words on average), choose shorter words where possible, and split long paragraphs. The Sentence Length Analyzer helps you find the longest sentences.' },
      { q: 'What grade level should I write at?', a: 'Most adults read comfortably at grade 8 to 9. Public information and marketing often target grade 6 to 8.' },
      { q: 'Is my text stored?', a: 'No. Scores are calculated in your browser and nothing is uploaded.' },
    ],
    related: ['sentence-length', 'passive-voice', 'adverb-spotter', 'word-counter'],
  },

  'word-frequency': {
    title: 'How to use the word frequency counter',
    steps: [
      'Paste your text into the box.',
      'See every word ranked by how often it appears, with its count and percentage.',
      'Check lexical density to see how much of your text is content words versus filler.',
      'Replace words you repeat too often with synonyms or restructure the sentences.',
    ],
    sections: [
      {
        heading: 'What word frequency tells you',
        paragraphs: [
          'Repeating the same word makes writing feel flat, and readers notice it quickly. A frequency list shows your most overused words at a glance. Writers use it to vary vocabulary, students use it to avoid repetition in essays, and SEO writers use it to check keyword density without stuffing.',
        ],
      },
      {
        heading: 'What is lexical density?',
        paragraphs: [
          'Lexical density is the share of content words (nouns, verbs, adjectives, adverbs) in your text. Everyday speech is around 40%, while informative writing is usually 40% to 55%. Very low density can mean wordy, filler-heavy text; very high density can be hard to read.',
        ],
      },
      {
        heading: 'Keyword density for SEO',
        paragraphs: [
          'There is no magic keyword density. Use your main keyword naturally in the title, first paragraph and a heading, then write for the reader. If one keyword is above about 2% to 3% of all words, the text may read as stuffed.',
        ],
      },
    ],
    faqs: [
      { q: 'How do I find repeated words in my text?', a: 'Paste your text into the word frequency counter. Words are ranked from most to least frequent, so repeated words appear at the top.' },
      { q: 'Are common words like "the" and "and" included?', a: 'Very common function words are filtered out so the list focuses on meaningful words you might want to vary.' },
      { q: 'What is a good lexical density?', a: 'For informative writing, 40% to 55% is typical. Lower values often mean the text has a lot of filler.' },
      { q: 'Is it free?', a: 'Yes, with no limits or signup. Analysis runs in your browser.' },
    ],
    related: ['word-counter', 'adverb-spotter', 'readability-scorer', 'character-counter'],
  },

  'passive-voice': {
    title: 'How to find and fix passive voice',
    steps: [
      'Paste your text into the checker.',
      'Passive sentences are highlighted so you can find them quickly.',
      'For each one, ask who is doing the action and move them to the front of the sentence.',
      'Keep passive voice only where the doer is unknown or unimportant.',
    ],
    sections: [
      {
        heading: 'What is passive voice?',
        paragraphs: [
          'In active voice the subject does the action: "The committee approved the plan." In passive voice the subject receives the action: "The plan was approved by the committee." Passive voice uses a form of "to be" plus a past participle (was approved, is being built, has been sent).',
        ],
      },
      {
        heading: 'Examples',
        list: [
          'Passive: "Mistakes were made." Active: "We made mistakes."',
          'Passive: "The email was sent by Sarah." Active: "Sarah sent the email."',
          'Passive: "The results will be announced tomorrow." Active: "The judges will announce the results tomorrow."',
        ],
      },
      {
        heading: 'When passive voice is fine',
        paragraphs: [
          'Passive voice is not a grammar error. It is useful when the doer is unknown ("My bike was stolen"), obvious ("He was elected in 2020") or less important than the action, as in many scientific methods sections. Aim to keep passive sentences under about 10% of your text in most other writing.',
        ],
      },
    ],
    faqs: [
      { q: 'How do I know if a sentence is passive?', a: 'Look for a form of "to be" (is, was, were, been, being) followed by a past participle (often ending in -ed), and check whether the subject receives the action. Adding "by zombies" after the verb is a classic test: if it still makes sense, the sentence is passive.' },
      { q: 'Is passive voice wrong?', a: 'No. It is grammatically correct, but overusing it makes writing vague and wordy. Use it deliberately.' },
      { q: 'How much passive voice is acceptable?', a: 'Many editors suggest keeping passive sentences below 10% of the total. Academic and scientific writing often uses more.' },
      { q: 'Is the passive voice checker free?', a: 'Yes. It is free, private and works in your browser.' },
    ],
    related: ['adverb-spotter', 'verb-finder', 'readability-scorer', 'grammar-checker'],
  },

  'tone-analyzer': {
    title: 'How to check the tone of your writing',
    steps: [
      'Paste an email, post, review or essay into the analyzer.',
      'Read the overall tone: positive, neutral or negative, with a score.',
      'See which words push the tone up or down.',
      'Adjust word choice until the tone matches what you intend.',
    ],
    sections: [
      {
        heading: 'How the tone score works',
        paragraphs: [
          'Each word is compared with a sentiment word list in which words carry a positive or negative weight ("excellent" +3, "disappointing" −2). The weights are added up and averaged across the text, giving an overall score and a label. Because it is word-based, sarcasm and context can sometimes fool it, so treat the result as a second opinion.',
        ],
      },
      {
        heading: 'When to use it',
        list: [
          'Before sending a difficult email, to check it does not sound harsher than you mean',
          'For customer support replies that need to stay friendly',
          'For product descriptions and landing pages that should feel upbeat',
          'For cover letters, to balance confidence with warmth',
        ],
      },
    ],
    faqs: [
      { q: 'What does a negative tone score mean?', a: 'It means the text contains more negative than positive words overall. Look at the highlighted negative words and consider softer alternatives if that is not your intent.' },
      { q: 'Can it detect sarcasm?', a: 'Not reliably. It analyzes word choice, so sarcastic text may score as positive.' },
      { q: 'Is my text private?', a: 'Yes. The analysis runs in your browser and nothing is uploaded.' },
    ],
    related: ['readability-scorer', 'adverb-spotter', 'passive-voice', 'grammar-checker'],
  },

  'adverb-spotter': {
    title: 'How to cut adverbs and filler words',
    steps: [
      'Paste your draft into the spotter.',
      'Adverbs and filler words are highlighted.',
      'Delete fillers that add nothing (really, very, just, actually).',
      'Replace "verb + adverb" pairs with one stronger verb.',
    ],
    sections: [
      {
        heading: 'Why cut adverbs?',
        paragraphs: [
          'Adverbs often prop up a weak verb. "She ran quickly" becomes "She sprinted"; "He said loudly" becomes "He shouted". Filler words such as very, really, just, basically and actually rarely add meaning and make writing feel hesitant.',
        ],
      },
      {
        heading: 'Common fillers to cut',
        list: [
          'very, really, extremely, quite, rather',
          'just, actually, basically, literally, totally',
          'somewhat, kind of, sort of, a bit',
          'in order to (use "to"), due to the fact that (use "because")',
        ],
      },
      {
        heading: 'Example',
        list: [
          'Before: "I really think this is a very important and extremely useful update."',
          'After: "This update is essential."',
        ],
      },
    ],
    faqs: [
      { q: 'Should I remove every adverb?', a: 'No. Adverbs are useful when they add information the verb cannot carry, such as time (yesterday) or frequency (often). Cut the ones that only intensify.' },
      { q: 'How many adverbs is too many?', a: 'A common guideline is no more than one adverb per 100 words in polished prose, but use your judgment.' },
      { q: 'Is the tool free?', a: 'Yes, free with no signup. Your text stays in your browser.' },
    ],
    related: ['adjective-finder', 'passive-voice', 'readability-scorer', 'sentence-length'],
  },

  'sentence-length': {
    title: 'How to analyze sentence length',
    steps: [
      'Paste your text into the analyzer.',
      'Each sentence is measured and color-coded from short to very long.',
      'Check your average sentence length and the longest sentences.',
      'Split very long sentences and combine choppy short ones for better rhythm.',
    ],
    sections: [
      {
        heading: 'What is a good sentence length?',
        paragraphs: [
          'An average of 15 to 20 words per sentence reads comfortably for most audiences. Sentences over 25 to 30 words are harder to follow, especially on mobile. Variety matters as much as the average: mixing short, medium and long sentences gives writing rhythm.',
        ],
      },
      {
        heading: 'Example',
        list: [
          'Before (41 words): "The meeting, which had been scheduled for Monday but was moved because several people were traveling, finally took place on Thursday, and although it ran long, the team agreed on the budget, the timeline and the next steps for launch."',
          'After: "The meeting moved from Monday to Thursday because several people were traveling. It ran long. But the team agreed on the budget, the timeline and the next steps for launch."',
        ],
      },
    ],
    faqs: [
      { q: 'How long should a sentence be?', a: 'Aim for an average of 15 to 20 words, with some shorter and a few longer sentences for variety. Treat anything over 30 words as a candidate to split.' },
      { q: 'Are short sentences bad?', a: 'No. Short sentences add emphasis. Too many in a row can feel choppy, so mix them with longer ones.' },
      { q: 'Does sentence length affect readability scores?', a: 'Yes. Average sentence length is one of the two inputs in the Flesch Reading Ease and Flesch-Kincaid formulas.' },
      { q: 'Is it free?', a: 'Yes, free and private. Nothing is uploaded.' },
    ],
    related: ['readability-scorer', 'word-counter', 'passive-voice', 'adverb-spotter'],
  },

  'grammar-checker': {
    title: 'How to use the grammar checker',
    steps: [
      'Paste or type your text.',
      'Possible mistakes are highlighted in color. The list below them explains each one and suggests a fix.',
      'Fix each issue in your text and watch the count drop.',
      'Do a final read-through: no automated checker catches everything.',
    ],
    sections: [
      {
        heading: 'What it checks',
        list: [
          'Spelling, in American or British English',
          'Verbs that do not match their subject ("she don\'t", "they was")',
          'Commonly confused words: "your" and "you\'re", "their" and "they\'re", "then" and "than", "could of" and "could have"',
          '"A" and "an", and "mine" where "my" is needed',
          'Capital letters at the start of a sentence, and a missing full stop at the end',
          'Repeated words, extra spaces and very long sentences',
        ],
      },
      {
        heading: 'What it can miss',
        paragraphs: [
          'It works in English only. It finds common mistakes, but not all of them: a sentence can be wrong in a way it does not recognize, such as the wrong tense ("Yesterday I go"). It can also flag names and unusual words that are correct. Treat each highlight as a suggestion.',
        ],
      },
      {
        heading: 'Private by design',
        paragraphs: [
          'Many grammar tools upload your text to their servers. VerboMetrics checks your text in your browser, so essays, contracts and private emails never leave your device. There is no account and no word limit. The first check downloads the grammar engine (about 8 MB), so it can take a little longer on a slow connection.',
        ],
      },
    ],
    faqs: [
      { q: 'Is this grammar checker really free?', a: 'Yes. There is no signup, no premium tier and no word limit.' },
      { q: 'Does it upload my text?', a: 'No. All checks run locally in your browser.' },
      { q: 'Can it replace a human proofreader?', a: 'No. It catches many common mistakes quickly, but not all of them. Read your text aloud for a final check of meaning and flow.' },
    ],
    related: ['passive-voice', 'parts-of-speech', 'readability-scorer', 'adverb-spotter'],
  },

  'case-converter': {
    title: 'How to change text case',
    steps: [
      'Paste your text into the box.',
      'Click the case you need: UPPERCASE, lowercase, Sentence case, Title Case and more.',
      'Copy the converted text with one click.',
    ],
    sections: [
      {
        heading: 'Case styles explained',
        list: [
          'UPPERCASE: every letter capitalized. Good for short labels and acronyms.',
          'lowercase: no capitals. Useful for cleaning up text pasted in all caps.',
          'Sentence case: only the first word and proper nouns capitalized. Standard for body text and many headlines.',
          'Title Case: major words capitalized, small words (a, and, of, the) lowercase. Common for book and article titles.',
          'aLtErNaTiNg and InVeRsE: playful styles for social posts.',
        ],
      },
      {
        heading: 'Common uses',
        paragraphs: [
          'Fix text accidentally typed with Caps Lock on, format headings consistently across a document, prepare product titles for a store, or clean up data before importing it into a spreadsheet.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between title case and sentence case?', a: 'Title case capitalizes most words ("How to Write a Great Essay"). Sentence case capitalizes only the first word and proper nouns ("How to write a great essay").' },
      { q: 'How do I undo Caps Lock text?', a: 'Paste the text and click Sentence case or lowercase.' },
      { q: 'Is it free?', a: 'Yes, free and private.' },
    ],
    related: ['character-counter', 'word-counter', 'text-diff', 'lorem-ipsum'],
  },

  'text-diff': {
    title: 'How to compare two texts',
    steps: [
      'Paste the original text on the left.',
      'Paste the changed text on the right.',
      'Added words are highlighted in green and removed words in red, with a summary of how much changed.',
    ],
    sections: [
      {
        heading: 'Common uses',
        list: [
          'Compare two drafts of an essay or article to see what an editor changed',
          'Check contract or policy revisions word by word',
          'Spot differences between two versions of code, config files or lists',
          'Confirm that a copy-pasted text is identical to the original',
        ],
      },
      {
        heading: 'Private comparison',
        paragraphs: [
          'Both texts are compared in your browser, so confidential documents never reach a server.',
        ],
      },
    ],
    faqs: [
      { q: 'Can I compare two Word documents?', a: 'Yes. Copy the text from each document and paste one on each side.' },
      { q: 'Is there a size limit?', a: 'There is no fixed limit, though very large texts may take a moment in older browsers.' },
      { q: 'Is it free?', a: 'Yes, free and private.' },
    ],
    related: ['word-counter', 'case-converter', 'grammar-checker', 'character-counter'],
  },

  'lorem-ipsum': {
    title: 'How to generate lorem ipsum',
    steps: [
      'Choose paragraphs, sentences or words.',
      'Set how many you need.',
      'Copy the placeholder text into your design or document.',
    ],
    sections: [
      {
        heading: 'What is lorem ipsum?',
        paragraphs: [
          'Lorem ipsum is scrambled Latin placeholder text based on a passage by Cicero from 45 BC. Designers have used it since the 1500s to fill layouts so that readers focus on the design instead of the words.',
        ],
      },
      {
        heading: 'When to use real text instead',
        paragraphs: [
          'Placeholder text is fine for early layouts, but test with real copy before launch. Real headlines and paragraphs are often longer or shorter than lorem ipsum and can break a design.',
        ],
      },
    ],
    faqs: [
      { q: 'What does lorem ipsum mean?', a: 'It comes from "dolorem ipsum" ("pain itself") in Cicero\'s De Finibus. The standard passage is scrambled, so it has no real meaning.' },
      { q: 'Is lorem ipsum free to use?', a: 'Yes. It is public domain placeholder text.' },
    ],
    related: ['word-counter', 'character-counter', 'case-converter', 'text-diff'],
  },
};

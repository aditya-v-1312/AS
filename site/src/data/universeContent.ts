/**
 * RELATIONSHIP CONTENT — OUR LITTLE UNIVERSE
 *
 * Key dates:
 *   Relationship start: 19 August 2026
 *   3 Months:           19 November 2026
 *   4 Months:           19 December 2026
 */

export const RELATIONSHIP_DATES = {
  startDate: '19 August 2026',
  startIso: '2026-08-19T00:00:00+05:30',
  threeMonthDate: '19 November 2026',
  fourMonthDate: '19 December 2026',
};

export interface StoryMilestone {
  id: string;
  dateLabel: string;
  title: string;
  body: string;
  photoSrc?: string;
  photoCaption?: string;
}

export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'story-4',
    dateLabel: '19 November 2026',
    title: 'Three months of us',
    body: 'Our first anniversary chapter, preserved exactly as it was created inside the Anniversary Archive.',
    photoSrc: '/photos/IMG_3950.jpg',
    photoCaption: 'Chapter I · Archived in full',
  },
  {
    id: 'story-5',
    dateLabel: '19 December 2026',
    title: 'Four months of us',
    body: 'A new Polaroid scrapbook page for our fourth month together.',
    photoSrc: '/photos-new/38ad9748-55f9-4f44-963f-c0a8ab1510f3.jpg',
    photoCaption: 'Chapter II · Four Months',
  },
];

export interface LetterParagraph {
  text: string;
  style?: 'normal' | 'bold' | 'italic' | 'highlight';
}

export interface LetterItem {
  id: string;
  label: string;
  title: string;
  dateLabel: string;
  preview: string;
  salutation: string;
  paragraphs: LetterParagraph[];
  signOffLabel: string;
  signOff: string;
}

export const FOUR_MONTH_LETTER: LetterItem = {
  id: 'four-month-letter',
  label: '19 December 2026',
  title: 'To Shruti, ❤️',
  dateLabel: '19 December 2026',
  preview: 'Happy four months, my love. ❤️',
  salutation: 'Happy four months, my love. ❤️',
  paragraphs: [
    {
      text: "Yaar, honestly, it's crazy how quickly these four months have gone by. Kabhi socha nahi tha ki jo ladki itni unexpectedly meri life mein aayi, woh dheere dheere meri everyday life ka itna important part ban jayegi.",
    },
    {
      text: "From our random conversations to our stupid fights and misunderstandings, we've already made so many memories together.",
    },
    {
      text: 'And through everything, one thing I know for sure is that I genuinely love what we have.',
      style: 'bold',
    },
    {
      text: 'I love your smile, your laugh, your random stories, your excitement over the smallest things, and obviously, your stubbornness (jisme tum kabhi galat ho hi nahi sakti). I love how you make me smile, how you care for me, aur kaise tum mere normal se din ko bhi special bana deti ho.',
    },
    {
      text: "I know we're not perfect, aur honestly, mujhe perfect bhi nahi banna. Bas chahta hoon ki hum aise hi ek dusre ko samajhte rahein, saath mein grow karein, mistakes karein, unhe fix karein aur har din ek dusre ko choose karein.",
    },
    {
      text: 'I want more random conversations, more silly arguments, more unexpected plans and countless little moments with you.',
    },
    {
      text: "Tum meri life mein itni unexpectedly aayi, but now I genuinely can't imagine my days without you.",
      style: 'italic',
    },
    {
      text: 'Four months down, and I hope this is just the beginning of a lifetime of memories.',
    },
    {
      text: 'Happy four months to us, meri Shru Chai. ❤️',
      style: 'highlight',
    },
    {
      text: 'I love you theeeee mosttttt babyyyy.',
      style: 'bold',
    },
    {
      text: 'Always and forever. ❤️',
      style: 'highlight',
    },
  ],
  signOffLabel: 'Forever yours,',
  signOff: 'Addy ♡',
};

export const SURPRISE_NOTES: string[] = [
  "You're the kind of person who makes even an ordinary day feel a little less ordinary.",
  'Simply the fact that you are you.',
  'Our story is still being written — and I really like where it is going.',
  'Even a short conversation with you feels meaningful.',
  'Being weird together somehow feels like one of the best things ever.',
];

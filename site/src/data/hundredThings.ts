/**
 * Complete verbatim collection of 100 Things I Love About You.
 * Exact 7 categories: 19, 10, 16, 18, 14, 13, 10 (= 100 entries).
 */

export interface ThingCategory {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  expectedCount: number;
}

export interface ThingEntry {
  id: number;
  label: string;
  categoryId: string;
  text: string;
  rotation: string;
}

export const THING_CATEGORIES: ThingCategory[] = [
  {
    id: 'little-things',
    number: 1,
    title: 'The little things about you',
    subtitle: 'Small details that somehow mean everything.',
    expectedCount: 19,
  },
  {
    id: 'appreciate',
    number: 2,
    title: 'Things I appreciate about you',
    expectedCount: 10,
  },
  {
    id: 'about-us',
    number: 3,
    title: 'Things I love about us',
    subtitle: 'The relationship itself.',
    expectedCount: 16,
  },
  {
    id: 'how-you-make-me-feel',
    number: 4,
    title: 'The way you make me feel',
    subtitle: "The things I don't think I'll ever get tired of feeling.",
    expectedCount: 18,
  },
  {
    id: 'random-and-funny',
    number: 5,
    title: 'Our random and funny things',
    subtitle: "Because love doesn't have to be serious all the time.",
    expectedCount: 14,
  },
  {
    id: 'ways-you-show-love',
    number: 6,
    title: 'The little ways you show love',
    subtitle: 'Actions, gestures and thoughtful details.',
    expectedCount: 13,
  },
  {
    id: 'loving-you',
    number: 7,
    title: 'Things I love about loving you',
    subtitle: "Deeper thoughts, and a few things I probably don't say enough.",
    expectedCount: 10,
  },
];

const CARD_ROTATIONS = [
  '-rotate-[1.2deg]',
  'rotate-[0.9deg]',
  '-rotate-[0.6deg]',
  'rotate-[1.3deg]',
  '-rotate-[1deg]',
  'rotate-[0.5deg]',
];

const rawEntries: Array<{ id: number; categoryId: string; text: string }> = [
  // CATEGORY 1 — THE LITTLE THINGS ABOUT YOU (19)
  { id: 1, categoryId: 'little-things', text: "The way your face lights up when you're genuinely happy." },
  { id: 2, categoryId: 'little-things', text: "Your smile, especially when you don't even realise you're smiling." },
  { id: 3, categoryId: 'little-things', text: 'The little expressions you make without noticing (yes, I notice them).' },
  { id: 4, categoryId: 'little-things', text: 'The way you say my name.' },
  { id: 5, categoryId: 'little-things', text: "Your laugh, even when I'm the reason you're laughing at me (I'll pretend I meant to be funny)." },
  { id: 6, categoryId: 'little-things', text: 'The way you get excited about the smallest things.' },
  { id: 7, categoryId: 'little-things', text: "Your random stories that somehow turn into entire conversations (and I wouldn't want the shortened version)." },
  { id: 8, categoryId: 'little-things', text: 'The little things you remember about me.' },
  { id: 9, categoryId: 'little-things', text: "Your voice, especially when you're sleepy." },
  { id: 10, categoryId: 'little-things', text: 'Your silly side that not everyone gets to see (I consider myself lucky).' },
  { id: 11, categoryId: 'little-things', text: 'All those little habits that make you uniquely you.' },
  { id: 12, categoryId: 'little-things', text: 'Your unfiltered reactions (sometimes they\'re better than the actual story).' },
  { id: 13, categoryId: 'little-things', text: 'The way you get stubborn about certain things (because apparently changing your mind is not an option).' },
  { id: 14, categoryId: 'little-things', text: "The way you talk about things you're passionate about." },
  { id: 15, categoryId: 'little-things', text: 'Your sleepy personality (a whole different version of you).' },
  { id: 16, categoryId: 'little-things', text: 'The way you can turn an ordinary moment into a memorable one.' },
  { id: 17, categoryId: 'little-things', text: 'Your excitement when something finally goes your way.' },
  { id: 18, categoryId: 'little-things', text: 'The way you manage to make me smile without even trying.' },
  { id: 19, categoryId: 'little-things', text: "Simply the fact that you're you." },

  // CATEGORY 2 — THINGS I APPRECIATE ABOUT YOU (10)
  { id: 20, categoryId: 'appreciate', text: 'The effort you put into the people you care about.' },
  { id: 21, categoryId: 'appreciate', text: 'Your kindness, especially when nobody is watching.' },
  { id: 22, categoryId: 'appreciate', text: 'The way you listen when something genuinely matters to me.' },
  { id: 23, categoryId: 'appreciate', text: 'Your patience with me (I know I can test it sometimes).' },
  { id: 24, categoryId: 'appreciate', text: 'The way you keep trying, even on difficult days.' },
  { id: 25, categoryId: 'appreciate', text: 'Your ability to make a difficult day feel a little easier.' },
  { id: 26, categoryId: 'appreciate', text: "Your willingness to understand me, even when I'm not the easiest person to understand." },
  { id: 27, categoryId: 'appreciate', text: 'The way you make time for the people you love.' },
  { id: 28, categoryId: 'appreciate', text: "The sacrifices you make, even the ones you don't talk about." },
  { id: 29, categoryId: 'appreciate', text: "Everything you do that you probably don't even realise I appreciate." },

  // CATEGORY 3 — THINGS I LOVE ABOUT US (16)
  { id: 30, categoryId: 'about-us', text: "The fact that we've created our own little world." },
  { id: 31, categoryId: 'about-us', text: "How a normal conversation with you can turn into something I'll remember." },
  { id: 32, categoryId: 'about-us', text: 'How we can be serious one moment and completely ridiculous the next.' },
  { id: 33, categoryId: 'about-us', text: 'The comfort of knowing that we have each other.' },
  { id: 34, categoryId: 'about-us', text: "The way we're constantly learning new things about each other." },
  { id: 35, categoryId: 'about-us', text: 'How we can talk about absolutely nothing and still have so much to say.' },
  { id: 36, categoryId: 'about-us', text: "The little traditions we're slowly creating." },
  { id: 37, categoryId: 'about-us', text: "The memories we're building together, one moment at a time." },
  { id: 38, categoryId: 'about-us', text: "Our own little jokes that nobody else would understand (and probably wouldn't find funny)." },
  { id: 39, categoryId: 'about-us', text: 'The way we make ordinary days feel special.' },
  { id: 40, categoryId: 'about-us', text: "How we're slowly becoming part of each other's everyday routines." },
  { id: 41, categoryId: 'about-us', text: 'The fact that we can be completely ourselves around each other.' },
  { id: 42, categoryId: 'about-us', text: 'The way we make time for each other.' },
  { id: 43, categoryId: 'about-us', text: 'The comfort I find in our conversations.' },
  { id: 44, categoryId: 'about-us', text: 'How easily we can make each other laugh.' },
  { id: 45, categoryId: 'about-us', text: "The fact that our story is still being written (and I really like where it's going)." },

  // CATEGORY 4 — THE WAY YOU MAKE ME FEEL (18)
  { id: 46, categoryId: 'how-you-make-me-feel', text: 'You make me feel appreciated.' },
  { id: 47, categoryId: 'how-you-make-me-feel', text: 'You make me feel like I matter.' },
  { id: 48, categoryId: 'how-you-make-me-feel', text: 'You make even the most ordinary days feel a little less ordinary.' },
  { id: 49, categoryId: 'how-you-make-me-feel', text: 'You make me feel comfortable being completely myself.' },
  { id: 50, categoryId: 'how-you-make-me-feel', text: 'You give me something to look forward to tomorrow.' },
  { id: 51, categoryId: 'how-you-make-me-feel', text: 'You remind me that the smallest things can mean the most.' },
  { id: 52, categoryId: 'how-you-make-me-feel', text: 'You make me feel like I have someone in my corner.' },
  { id: 53, categoryId: 'how-you-make-me-feel', text: 'You give me reasons to smile randomly throughout the day.' },
  { id: 54, categoryId: 'how-you-make-me-feel', text: 'You make me feel lucky (probably more often than I tell you).' },
  { id: 55, categoryId: 'how-you-make-me-feel', text: 'You inspire me to become a better person.' },
  { id: 56, categoryId: 'how-you-make-me-feel', text: 'You make me feel less alone.' },
  { id: 57, categoryId: 'how-you-make-me-feel', text: "You bring a kind of happiness into my life that's difficult to explain." },
  { id: 58, categoryId: 'how-you-make-me-feel', text: 'You make even a short conversation feel meaningful.' },
  { id: 59, categoryId: 'how-you-make-me-feel', text: "You remind me to appreciate the moment I'm living in." },
  { id: 60, categoryId: 'how-you-make-me-feel', text: "You remind me that love doesn't always need grand gestures; sometimes it's in the smallest things." },
  { id: 61, categoryId: 'how-you-make-me-feel', text: 'You make me smile when I least expect it.' },
  { id: 62, categoryId: 'how-you-make-me-feel', text: 'You make life feel a little more colourful.' },
  { id: 63, categoryId: 'how-you-make-me-feel', text: 'You make being us feel special.' },

  // CATEGORY 5 — OUR RANDOM AND FUNNY THINGS (14)
  { id: 64, categoryId: 'random-and-funny', text: 'All the random things we somehow end up discussing.' },
  { id: 65, categoryId: 'random-and-funny', text: 'Our ability to get distracted halfway through a conversation (and sometimes forget what we were even talking about).' },
  { id: 66, categoryId: 'random-and-funny', text: 'The random names and nicknames we come up with.' },
  { id: 67, categoryId: 'random-and-funny', text: 'The way one tiny joke can somehow survive for days.' },
  { id: 68, categoryId: 'random-and-funny', text: 'Our dramatic reactions to absolutely nothing (Oscar-worthy performances, honestly).' },
  { id: 69, categoryId: 'random-and-funny', text: 'The conversations that start with one topic and end somewhere completely unrelated.' },
  { id: 70, categoryId: 'random-and-funny', text: 'The ridiculous things we sometimes say (and somehow find hilarious).' },
  { id: 71, categoryId: 'random-and-funny', text: 'Those moments when we laugh at the same thing without needing to explain it.' },
  { id: 72, categoryId: 'random-and-funny', text: 'Our silly arguments over the smallest things (neither of us is ever wrong, obviously).' },
  { id: 73, categoryId: 'random-and-funny', text: 'The random photos and messages we send each other.' },
  { id: 74, categoryId: 'random-and-funny', text: 'Our ability to make fun of each other and still make it feel like affection.' },
  { id: 75, categoryId: 'random-and-funny', text: 'The unexpected conversations at the most unexpected times.' },
  { id: 76, categoryId: 'random-and-funny', text: 'The way we sometimes act like complete children.' },
  { id: 77, categoryId: 'random-and-funny', text: 'How being weird together somehow feels like one of the best things ever.' },

  // CATEGORY 6 — THE LITTLE WAYS YOU SHOW LOVE (13)
  { id: 78, categoryId: 'ways-you-show-love', text: "When you check whether I've eaten." },
  { id: 79, categoryId: 'ways-you-show-love', text: "When you notice that something is bothering me, even when I haven't said anything." },
  { id: 80, categoryId: 'ways-you-show-love', text: "When you share something exciting with me because I'm someone you want to tell." },
  { id: 81, categoryId: 'ways-you-show-love', text: 'When you tell me about the little things happening in your day.' },
  { id: 82, categoryId: 'ways-you-show-love', text: 'When you reassure me, even when I need to hear it more than once.' },
  { id: 83, categoryId: 'ways-you-show-love', text: 'When you let me into your world.' },
  { id: 84, categoryId: 'ways-you-show-love', text: "When you tell me things you haven't shared with many other people." },
  { id: 85, categoryId: 'ways-you-show-love', text: "When you make an effort to talk to me, even when you're busy." },
  { id: 86, categoryId: 'ways-you-show-love', text: 'When you share your happiness with me (it somehow becomes my happiness too).' },
  { id: 87, categoryId: 'ways-you-show-love', text: 'When you make me feel included in your life.' },
  { id: 88, categoryId: 'ways-you-show-love', text: "When you apologise because you genuinely care (but won't accept the apology because you're never wrong)." },
  { id: 89, categoryId: 'ways-you-show-love', text: 'When you show affection in your own little way.' },
  { id: 90, categoryId: 'ways-you-show-love', text: 'When you celebrate even my smallest achievements (and make them feel like a big deal).' },

  // CATEGORY 7 — THINGS I LOVE ABOUT LOVING YOU (10)
  { id: 91, categoryId: 'loving-you', text: 'How loving you has taught me to notice the little things.' },
  { id: 92, categoryId: 'loving-you', text: 'How I find myself smiling at random memories of you (usually at the most inconvenient times).' },
  { id: 93, categoryId: 'loving-you', text: 'How much your happiness matters to me.' },
  { id: 94, categoryId: 'loving-you', text: 'How I never get tired of discovering new things about you.' },
  { id: 95, categoryId: 'loving-you', text: "How there's always something new to appreciate about you." },
  { id: 96, categoryId: 'loving-you', text: 'How you can be on my mind without even trying.' },
  { id: 97, categoryId: 'loving-you', text: 'How one simple message from you can completely change my mood.' },
  { id: 98, categoryId: 'loving-you', text: 'How I genuinely look forward to hearing about your day, even the most uneventful parts.' },
  { id: 99, categoryId: 'loving-you', text: 'How I want to be there for you, especially when things get difficult.' },
  { id: 100, categoryId: 'loving-you', text: "How I get excited about making plans with you (even when we haven't figured out a single detail yet)." },
];

export const HUNDRED_THINGS: ThingEntry[] = rawEntries.map((item, idx) => ({
  ...item,
  label: String(item.id).padStart(2, '0'),
  rotation: CARD_ROTATIONS[idx % CARD_ROTATIONS.length],
}));

export const HUNDRED_THINGS_FINAL_MESSAGE =
  "And that's 100. Not because I could only think of 100 things, but because I wanted to start somewhere. I could keep going, and I probably will.";

export const FEATURED_PREVIEW_IDS = [1, 30, 54, 78];

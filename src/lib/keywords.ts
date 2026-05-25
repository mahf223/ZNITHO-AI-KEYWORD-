// Deterministic keyword generator used by the API.
// Replace with a real provider (e.g., OpenAI / SerpAPI) by editing this file.

export const QUESTION_WORDS = ["how", "what", "why", "when", "can"] as const;
export const PREPOSITIONS = ["for", "with", "near", "without"] as const;
export const COMPARISONS = ["vs", "or"] as const;
const ALPHABET = "abcdefghijklmnopqrstuvwxyz".split("");

export type KeywordItem = {
  keyword: string;
  volume: number;
  difficulty: "low" | "medium" | "high";
};

export type KeywordResults = {
  query: string;
  questions: Record<(typeof QUESTION_WORDS)[number], KeywordItem[]>;
  prepositions: Record<(typeof PREPOSITIONS)[number], KeywordItem[]>;
  comparisons: Record<(typeof COMPARISONS)[number], KeywordItem[]>;
  alphabetical: Record<string, KeywordItem[]>;
  totalCount: number;
};

// Lightweight deterministic hash so the same keyword always produces the same
// "search volume" placeholder values across renders.
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function fakeVolume(keyword: string): number {
  const base = hash(keyword) % 50000;
  return 100 + base;
}

function difficultyFor(keyword: string): KeywordItem["difficulty"] {
  const v = hash(keyword) % 3;
  return (["low", "medium", "high"] as const)[v];
}

function item(keyword: string): KeywordItem {
  return {
    keyword,
    volume: fakeVolume(keyword),
    difficulty: difficultyFor(keyword),
  };
}

const QUESTION_TEMPLATES: Record<string, string[]> = {
  how: [
    "how to use {q}",
    "how does {q} work",
    "how to learn {q} fast",
    "how much does {q} cost",
    "how to start with {q}",
  ],
  what: [
    "what is {q}",
    "what are the benefits of {q}",
    "what is the best {q}",
    "what does {q} mean",
    "what {q} should i buy",
  ],
  why: [
    "why use {q}",
    "why is {q} important",
    "why {q} is popular",
    "why {q} matters",
    "why choose {q}",
  ],
  when: [
    "when to use {q}",
    "when is {q} on sale",
    "when does {q} update",
    "when did {q} start",
    "when {q} becomes useful",
  ],
  can: [
    "can {q} help me",
    "can you make money with {q}",
    "can {q} replace alternatives",
    "can i learn {q} in a week",
    "can {q} be free",
  ],
};

const PREP_TEMPLATES: Record<string, string[]> = {
  for: [
    "{q} for beginners",
    "{q} for business",
    "{q} for students",
    "{q} for free",
    "{q} for seo",
  ],
  with: [
    "{q} with examples",
    "{q} with ai",
    "{q} with api",
    "{q} with python",
    "{q} with no experience",
  ],
  near: [
    "{q} near me",
    "{q} near home",
    "{q} near my location",
    "{q} near city center",
    "{q} near office",
  ],
  without: [
    "{q} without coding",
    "{q} without signup",
    "{q} without ads",
    "{q} without subscription",
    "{q} without internet",
  ],
};

const COMPARE_TEMPLATES: Record<string, string[]> = {
  vs: [
    "{q} vs alternatives",
    "{q} vs competitors",
    "{q} vs free tools",
    "{q} vs manual methods",
    "{q} vs traditional way",
  ],
  or: [
    "{q} or alternatives",
    "{q} or competitor",
    "{q} or diy",
    "{q} or free version",
    "{q} or premium",
  ],
};

export function generateKeywords(query: string): KeywordResults {
  const q = query.trim().toLowerCase();
  if (!q) {
    return {
      query: "",
      questions: {} as KeywordResults["questions"],
      prepositions: {} as KeywordResults["prepositions"],
      comparisons: {} as KeywordResults["comparisons"],
      alphabetical: {},
      totalCount: 0,
    };
  }

  const apply = (templates: string[]) =>
    templates.map((t) => item(t.replace("{q}", q)));

  const questions = Object.fromEntries(
    QUESTION_WORDS.map((w) => [w, apply(QUESTION_TEMPLATES[w])])
  ) as KeywordResults["questions"];

  const prepositions = Object.fromEntries(
    PREPOSITIONS.map((w) => [w, apply(PREP_TEMPLATES[w])])
  ) as KeywordResults["prepositions"];

  const comparisons = Object.fromEntries(
    COMPARISONS.map((w) => [w, apply(COMPARE_TEMPLATES[w])])
  ) as KeywordResults["comparisons"];

  const alphabetical: Record<string, KeywordItem[]> = {};
  for (const letter of ALPHABET) {
    alphabetical[letter] = [
      item(`${q} ${letter}`),
      item(`${letter} ${q}`),
      item(`${q} ${letter} guide`),
    ];
  }

  const totalCount =
    Object.values(questions).flat().length +
    Object.values(prepositions).flat().length +
    Object.values(comparisons).flat().length +
    Object.values(alphabetical).flat().length;

  return {
    query: q,
    questions,
    prepositions,
    comparisons,
    alphabetical,
    totalCount,
  };
}

export function flattenResults(results: KeywordResults): KeywordItem[] {
  return [
    ...Object.values(results.questions).flat(),
    ...Object.values(results.prepositions).flat(),
    ...Object.values(results.comparisons).flat(),
    ...Object.values(results.alphabetical).flat(),
  ];
}

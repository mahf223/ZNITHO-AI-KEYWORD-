// Lightweight, deterministic AI generators used as a default backend.
// To use a real LLM, replace these functions with calls to your provider
// (e.g. OpenAI). The shape of each output is preserved.

export type AITool = "blog_titles" | "outline" | "meta_description" | "faq";

const cap = (s: string) =>
  s.replace(/\b\w/g, (c) => c.toUpperCase());

export function generateBlogTitles(topic: string): string[] {
  const t = topic.trim();
  if (!t) return [];
  const T = cap(t);
  return [
    `The Ultimate Guide to ${T} in ${new Date().getFullYear()}`,
    `10 Things You Didn't Know About ${T}`,
    `How to Master ${T} in 30 Days`,
    `Why ${T} Is the Next Big Thing for Creators`,
    `${T}: A Beginner-Friendly Walkthrough`,
    `Common Mistakes to Avoid With ${T}`,
    `How ${T} Can Save You Hours Every Week`,
    `The Surprising Benefits of ${T}`,
  ];
}

export function generateOutline(topic: string): {
  title: string;
  sections: { heading: string; bullets: string[] }[];
} {
  const T = cap(topic.trim() || "Your Topic");
  return {
    title: `The Complete Guide to ${T}`,
    sections: [
      {
        heading: "Introduction",
        bullets: [
          `What is ${T}?`,
          `Why ${T} matters in ${new Date().getFullYear()}`,
          "Who this guide is for",
        ],
      },
      {
        heading: `Getting started with ${T}`,
        bullets: [
          "Core concepts and terminology",
          "Tools and prerequisites",
          "First steps",
        ],
      },
      {
        heading: `Best practices for ${T}`,
        bullets: [
          "Top tips from experts",
          "Common pitfalls to avoid",
          "How to measure success",
        ],
      },
      {
        heading: "Advanced strategies",
        bullets: [
          `Scaling ${T} for teams`,
          "Automations and integrations",
          "Real-world case studies",
        ],
      },
      {
        heading: "FAQ & next steps",
        bullets: [
          "Most-asked questions",
          "Resources to continue learning",
          "Recommended tools",
        ],
      },
    ],
  };
}

export function generateMetaDescription(topic: string): string[] {
  const t = topic.trim() || "this topic";
  return [
    `Discover everything about ${t}. Learn the fundamentals, expert tips, and common mistakes to avoid in this complete, easy-to-follow guide.`,
    `Looking to master ${t}? This actionable guide covers core concepts, best practices, and advanced strategies—everything you need in one place.`,
    `Get started with ${t} today. Practical tips, real examples, and a step-by-step plan to help you make progress fast.`,
  ];
}

export function generateFAQ(topic: string): { q: string; a: string }[] {
  const t = topic.trim() || "this topic";
  const T = cap(t);
  return [
    {
      q: `What is ${T}?`,
      a: `${T} is a topic that has gained significant attention. In short, it covers the methods and tools used to ${t} effectively.`,
    },
    {
      q: `How do I get started with ${T}?`,
      a: `Begin with the core concepts, choose a beginner-friendly tool, and practice with small projects before scaling up.`,
    },
    {
      q: `Is ${T} difficult to learn?`,
      a: `Like any skill, ${t} has a learning curve, but with consistent practice and the right resources you can make rapid progress.`,
    },
    {
      q: `How long does it take to master ${T}?`,
      a: `Most people see meaningful results in 4-8 weeks of regular practice, while mastery typically takes 6-12 months.`,
    },
    {
      q: `What tools are recommended for ${T}?`,
      a: `Start with free, well-documented tools and upgrade to premium ones once you've validated your workflow.`,
    },
  ];
}

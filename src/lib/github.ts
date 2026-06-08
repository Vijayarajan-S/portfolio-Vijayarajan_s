type GitHubRepoApi = {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
  fork: boolean;
};

export type FeaturedRepo = {
  name: string;
  url: string;
  description: string | null;
  stars: number;
  language: string | null;
  updatedLabel: string;
};

const fallbackRepos: FeaturedRepo[] = [
  {
    name: "fleet-telemetry-analytics",
    url: "https://github.com/Vijayarajan-S",
    description:
      "Real-time telemetry pipeline patterns for ingestion, transformation, KPI modeling, and operations reporting.",
    stars: 0,
    language: "Python",
    updatedLabel: "recently",
  },
  {
    name: "research-paper-chatbot",
    url: "https://github.com/Vijayarajan-S",
    description:
      "RAG workflows for semantic document exploration across research corpora using vector search and LLM orchestration.",
    stars: 0,
    language: "Python",
    updatedLabel: "recently",
  },
  {
    name: "brand-event-detection",
    url: "https://github.com/Vijayarajan-S",
    description:
      "Applied computer vision prototypes for brand monitoring, OCR enrichment, and searchable event indexing.",
    stars: 0,
    language: "Python",
    updatedLabel: "recently",
  },
];

function formatUpdatedLabel(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export async function getFeaturedRepos(): Promise<FeaturedRepo[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "User-Agent": "vijayarajan-portfolio",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(
      "https://api.github.com/users/Vijayarajan-S/repos?per_page=100&sort=updated",
      {
        headers,
        next: { revalidate: 3600 },
      },
    );

    if (!response.ok) {
      throw new Error(`GitHub request failed with status ${response.status}`);
    }

    const data = (await response.json()) as GitHubRepoApi[];

    const featured = data
      .filter((repo) => !repo.fork)
      .sort((left, right) => {
        const starDelta = right.stargazers_count - left.stargazers_count;
        if (starDelta !== 0) {
          return starDelta;
        }
        return new Date(right.pushed_at).getTime() - new Date(left.pushed_at).getTime();
      })
      .slice(0, 6)
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        stars: repo.stargazers_count,
        language: repo.language,
        updatedLabel: formatUpdatedLabel(repo.pushed_at),
      }));

    return featured.length > 0 ? featured : fallbackRepos;
  } catch {
    return fallbackRepos;
  }
}
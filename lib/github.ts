import { SITE } from "@/lib/site";

export interface GitHubContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GitHubActivityData {
  username: string;
  profileUrl: string;
  totalContributions: number;
  weeks: GitHubContributionDay[][];
  repositories: GitHubRepo[];
}

function getLevel(count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

const GITHUB_QUERY = `
  query($username: String!) {
    user(login: $username) {
      url
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
      repositories(
        first: 6
        privacy: PUBLIC
        isFork: false
        orderBy: { field: PUSHED_AT, direction: DESC }
      ) {
        nodes {
          name
          description
          url
          stargazerCount
          forkCount
          pushedAt
          primaryLanguage {
            name
          }
        }
      }
    }
  }
`;

interface GraphQLResponse {
  data?: {
    user?: {
      url?: string;
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions?: number;
          weeks?: Array<{
            contributionDays?: Array<{
              date: string;
              contributionCount: number;
            }>;
          }>;
        };
      };
      repositories?: {
        nodes?: Array<{
          name: string;
          description: string | null;
          url: string;
          stargazerCount: number;
          forkCount: number;
          pushedAt: string;
          primaryLanguage?: { name?: string | null } | null;
        }>;
      };
    } | null;
  };
  errors?: Array<{ message: string }>;
}

export async function getGitHubActivity(): Promise<GitHubActivityData | null> {
  const token = process.env.GITHUB_TOKEN;
  const username = process.env.GITHUB_USERNAME || SITE.socials.githubHandle;

  if (!token || !username) {
    return null;
  }

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-site",
      },
      body: JSON.stringify({
        query: GITHUB_QUERY,
        variables: { username },
      }),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;
    const payload = (await res.json()) as GraphQLResponse;
    const user = payload.data?.user;
    if (!user || payload.errors?.length) return null;

    const calendar = user.contributionsCollection?.contributionCalendar;
    const weeks = (calendar?.weeks ?? []).map((week) =>
      (week.contributionDays ?? []).map((day) => ({
        date: day.date,
        count: day.contributionCount,
        level: getLevel(day.contributionCount),
      }))
    );

    const repositories: GitHubRepo[] = (user.repositories?.nodes ?? [])
      .filter((repo) => Boolean(repo?.name && repo?.url))
      .map((repo) => ({
        name: repo.name,
        description: repo.description,
        url: repo.url,
        language: repo.primaryLanguage?.name ?? null,
        stars: repo.stargazerCount ?? 0,
        forks: repo.forkCount ?? 0,
        updatedAt: repo.pushedAt,
      }));

    return {
      username,
      profileUrl: user.url || `https://github.com/${username}`,
      totalContributions: calendar?.totalContributions ?? 0,
      weeks,
      repositories,
    };
  } catch {
    return null;
  }
}

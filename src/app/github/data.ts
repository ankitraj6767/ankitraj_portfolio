const username = 'ankitraj6767';

export type PublicRepo = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  fork: boolean;
};

function record(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}

function repository(value: unknown): PublicRepo | null {
  if (!record(value)) return null;
  const { name, html_url, description, language, stargazers_count, forks_count, pushed_at, fork } = value;
  if (value.private !== false || typeof name !== 'string' || typeof html_url !== 'string' ||
      !html_url.startsWith('https://github.com/' + username + '/') ||
      typeof stargazers_count !== 'number' || typeof forks_count !== 'number' ||
      typeof pushed_at !== 'string' || Number.isNaN(Date.parse(pushed_at)) || typeof fork !== 'boolean') return null;
  return {
    name, url:html_url, description: typeof description === 'string' ? description : null,
    language: typeof language === 'string' ? language : null,
    stars: stargazers_count, forks: forks_count,
    updatedAt: pushed_at, fork,
  };
}

async function fromGitHub(path: string): Promise<unknown> {
  try {
    const response = await fetch('https://api.github.com/users/' + username + path, {
      headers:{ Accept:'application/vnd.github+json', 'X-GitHub-Api-Version':'2022-11-28', 'User-Agent':'Ankit-Portfolio' },
      next:{ revalidate:3600 },
      signal:AbortSignal.timeout(2600),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

export async function githubDashboard() {
  const [profile, latest] = await Promise.all([fromGitHub(''), fromGitHub('/repos?sort=pushed&direction=desc&per_page=60&type=owner')]);
  return {
    publicCount: record(profile) && typeof profile.public_repos === 'number' ? profile.public_repos : null,
    repos: Array.isArray(latest) ? latest.flatMap(item => {
      const parsed = repository(item);
      return parsed ? [parsed] : [];
    }) : null,
  };
}

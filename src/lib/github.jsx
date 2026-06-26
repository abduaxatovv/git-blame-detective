const GITHUB_API = "https://api.github.com";

class GitHubError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function ghFetch(path) {
  const res = await fetch(`${GITHUB_API}${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "git-blame-detective",
    },
    cache: "no-store",
  });

  if (res.status === 404) {
    throw new GitHubError("Repository topilmadi. Nomini tekshiring.", 404);
  }
  if (res.status === 403) {
    throw new GitHubError(
      "GitHub so'rov limiti tugadi. Bir necha daqiqadan keyin urinib ko'ring.",
      403
    );
  }
  if (!res.ok) {
    throw new GitHubError(`GitHub xatosi: ${res.status}`, res.status);
  }
  return res.json();
}

export async function fetchRepo(owner, repo) {
  return ghFetch(`/repos/${owner}/${repo}`);
}

// So'nggi N commitni sahifalab oladi (default branch bo'yicha).
export async function fetchCommits(owner, repo, perPage = 100, maxPages = 3) {
  const all = [];
  for (let page = 1; page <= maxPages; page += 1) {
    const batch = await ghFetch(
      `/repos/${owner}/${repo}/commits?per_page=${perPage}&page=${page}`
    );
    all.push(...batch);
    if (batch.length < perPage) break;
  }
  return all;
}

export async function fetchContributors(owner, repo) {
  try {
    return await ghFetch(`/repos/${owner}/${repo}/contributors?per_page=10`);
  } catch (e) {
    // Ba'zi repolar contributor statistikasini bermaydi (anon commitlar).
    return [];
  }
}

export async function fetchLanguages(owner, repo) {
  return ghFetch(`/repos/${owner}/${repo}/languages`);
}

export { GitHubError };

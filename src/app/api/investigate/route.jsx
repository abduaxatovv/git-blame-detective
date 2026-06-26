import { NextResponse } from "next/server";
import { fetchRepo, fetchCommits, fetchContributors, fetchLanguages, GitHubError } from "@/lib/github";
import { buildCase } from "@/lib/analyzer";

function parseRepoInput(input) {
  const trimmed = input.trim().replace(/\/$/, "");
  let owner;
  let repo;

  if (trimmed.includes("github.com")) {
    const match = trimmed.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) return null;
    [, owner, repo] = match;
  } else if (trimmed.includes("/")) {
    [owner, repo] = trimmed.split("/");
  } else {
    return null;
  }

  if (!owner || !repo) return null;
  return { owner, repo: repo.replace(/\.git$/, "") };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Noto'g'ri so'rov." }, { status: 400 });
  }

  const parsed = parseRepoInput(body?.repo || "");
  if (!parsed) {
    return NextResponse.json(
      { error: "Format noto'g'ri. Masalan: vercel/next.js yoki to'liq GitHub link." },
      { status: 400 }
    );
  }

  try {
    const repoData = await fetchRepo(parsed.owner, parsed.repo);
    const [commits, contributors, languages] = await Promise.all([
      fetchCommits(parsed.owner, parsed.repo),
      fetchContributors(parsed.owner, parsed.repo),
      fetchLanguages(parsed.owner, parsed.repo),
    ]);

    const dossier = buildCase(repoData, commits, contributors, languages);

    if (!dossier) {
      return NextResponse.json(
        { error: "Bu repoda tekshirish uchun commit topilmadi." },
        { status: 404 }
      );
    }

    return NextResponse.json({ dossier });
  } catch (err) {
    if (err instanceof GitHubError) {
      return NextResponse.json({ error: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { error: "Tekshirish vaqtida kutilmagan xato yuz berdi." },
      { status: 500 }
    );
  }
}

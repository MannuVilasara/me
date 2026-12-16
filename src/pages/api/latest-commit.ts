import type { APIRoute } from 'astro';
import { getServerEnv, jsonResponse } from '../../lib/env';

export const prerender = false;

interface GitHubCommit {
  sha: string;
  html_url: string;
  commit: {
    message: string;
    author: {
      name: string;
      email: string;
      date: string;
    };
  };
}

const GITHUB_API_URL = 'https://api.github.com/repos/MannuVilasara/me/commits';

export const GET: APIRoute = async () => {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github.v3+json',
      'User-Agent': 'MannuVilasara-Portfolio',
    };
    const token = getServerEnv('GITHUB_TOKEN');
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(GITHUB_API_URL, { headers });
    if (!res.ok) {
      return jsonResponse({ error: `GitHub API returned ${res.status}` }, res.status);
    }

    const commits = (await res.json()) as GitHubCommit[];
    const data =
      commits.find(
        (c) =>
          !c.commit.author.name.toLowerCase().includes('action') &&
          !c.commit.author.name.toLowerCase().includes('bot') &&
          c.commit.author.email !== 'action@github.com',
      ) || commits[0];

    return jsonResponse(
      {
        sha: data.sha,
        html_url: data.html_url,
        message: data.commit.message,
        author: data.commit.author.name,
        date: data.commit.author.date,
      },
      200,
      120,
    );
  } catch {
    return jsonResponse({ error: 'Failed to fetch latest commit' }, 500);
  }
};

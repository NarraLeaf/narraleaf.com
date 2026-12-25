import { getNewestStudioVersion } from './studio-release';

export type ProductId = 'studio' | 'team' | 'player' | 'react';

/** The current version of each product, `v` included. `null` when the lookup failed. */
export type ProductVersions = Record<ProductId, string | null>;

async function fetchField(url: string, field: string): Promise<string | null> {
  try {
    // Same hour as the Studio lookup: unauthenticated GitHub allows 60 requests an hour.
    const response = await fetch(url, { next: { revalidate: 3600 } });
    if (!response.ok) return null;

    const value = ((await response.json()) as Record<string, unknown>)[field];
    return typeof value === 'string' ? value : null;
  } catch {
    return null;
  }
}

const latestRelease = (repo: string) =>
  fetchField(`https://api.github.com/repos/NarraLeaf/${repo}/releases/latest`, 'tag_name');

export async function getProductVersions(): Promise<ProductVersions> {
  const [studio, team, player, react] = await Promise.all([
    getNewestStudioVersion(),
    latestRelease('NarraLeaf-Team'),
    latestRelease('NarraLeaf-Player'),
    fetchField('https://registry.npmjs.org/narraleaf-react/latest', 'version'),
  ]);

  return { studio, team, player, react: react && `v${react}` };
}

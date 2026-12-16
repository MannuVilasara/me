import type { APIRoute } from 'astro';
import { jsonResponse } from '../../lib/env';
import {
  extractDiscordNowPlaying,
  fetchDiscordPresence,
  fetchLastfmNowPlaying,
  fetchSpotifyNowPlaying,
} from '../../lib/telemetry';

export const prerender = false;

export const GET: APIRoute = async () => {
  const [spotify, lastfm, lanyard] = await Promise.all([
    fetchSpotifyNowPlaying(),
    fetchLastfmNowPlaying(),
    fetchDiscordPresence(),
  ]);

  if (spotify) {
    return jsonResponse(spotify, 200, 0);
  }

  if (lastfm?.isPlaying) {
    return jsonResponse(lastfm, 200, 0);
  }

  // Fallback to Discord Listening presence (Spotify or any type === 2 music RPC)
  const discordMusic = extractDiscordNowPlaying(lanyard);
  if (discordMusic) {
    return jsonResponse(discordMusic, 200, 0);
  }

  return jsonResponse({ isPlaying: false, recent: lastfm?.recent ?? null }, 200, 0);
};

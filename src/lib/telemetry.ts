import { getServerEnv } from './env';

export interface NowPlayingTrack {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string | null;
  songUrl?: string;
  source?: 'spotify' | 'lastfm' | 'discord';
  appName?: string;
  recent?: {
    title: string;
    artist: string;
    album: string;
    albumImageUrl: string | null;
    songUrl: string;
    source: 'lastfm';
  } | null;
}

export interface LanyardResponse {
  success?: boolean;
  data?: {
    discord_status?: 'online' | 'idle' | 'dnd' | 'offline';
    discord_user?: {
      id: string;
      username: string;
      global_name?: string | null;
      avatar?: string | null;
    };
    activities?: Array<{
      id?: string;
      application_id?: string;
      name: string;
      type: number;
      state?: string;
      details?: string;
      assets?: {
        large_image?: string;
        large_text?: string;
        small_image?: string;
        small_text?: string;
      };
      emoji?: { name?: string };
    }>;
    listening_to_spotify?: boolean;
    spotify?: {
      song: string;
      artist: string;
      album: string;
      album_art_url?: string;
      track_id?: string;
    } | null;
  };
}

const DEFAULT_DISCORD_USER_ID = '786926252811485186';
const SPOTIFY_TOKEN_ENDPOINT = 'https://accounts.spotify.com/api/token';
const SPOTIFY_NOW_PLAYING_ENDPOINT = 'https://api.spotify.com/v1/me/player/currently-playing';

export async function fetchSpotifyNowPlaying(): Promise<NowPlayingTrack | null> {
  const clientId = getServerEnv('SPOTIFY_CLIENT_ID');
  const clientSecret = getServerEnv('SPOTIFY_CLIENT_SECRET');
  const refreshToken = getServerEnv('SPOTIFY_REFRESH_TOKEN');
  if (!clientId || !clientSecret || !refreshToken) return null;

  try {
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const tokenRes = await fetch(SPOTIFY_TOKEN_ENDPOINT, {
      method: 'POST',
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
      headers: {
        Authorization: `Basic ${basic}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }),
    });

    if (!tokenRes.ok) return null;
    const { access_token } = (await tokenRes.json()) as { access_token?: string };
    if (!access_token) return null;

    const res = await fetch(SPOTIFY_NOW_PLAYING_ENDPOINT, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
      headers: { Authorization: `Bearer ${access_token}` },
    });

    if (res.status === 204 || res.status > 400) return null;
    const song = (await res.json()) as {
      is_playing?: boolean;
      item?: {
        name: string;
        artists: Array<{ name: string }>;
        album: { name: string; images?: Array<{ url: string }> };
        external_urls?: { spotify?: string };
      };
    };

    if (!song.is_playing || !song.item) return null;

    return {
      isPlaying: true,
      title: song.item.name,
      artist: song.item.artists.map((a) => a.name).join(', '),
      album: song.item.album.name,
      albumImageUrl: song.item.album.images?.[0]?.url || null,
      songUrl: song.item.external_urls?.spotify,
      source: 'spotify',
    };
  } catch (err) {
    console.error('Spotify now-playing error:', err instanceof Error ? err.message : String(err));
    return null;
  }
}

export async function fetchLastfmNowPlaying(): Promise<NowPlayingTrack | null> {
  const apiKey = getServerEnv('LASTFM_API_KEY');
  const username = getServerEnv('LASTFM_USERNAME');
  if (!apiKey || !username) return null;

  try {
    const endpoint = `https://ws.audioscrobbler.com/2.0/?method=user.getrecenttracks&user=${encodeURIComponent(username)}&api_key=${encodeURIComponent(apiKey)}&format=json&limit=1`;
    const res = await fetch(endpoint, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;

    type LastFmTrackItem = {
      name: string;
      url: string;
      artist?: { '#text'?: string };
      album?: { '#text'?: string };
      image?: Array<{ size: string; '#text': string }>;
      '@attr'?: { nowplaying?: string | boolean };
    };
    const data = (await res.json()) as {
      recenttracks?: {
        track?: LastFmTrackItem | LastFmTrackItem[];
      };
    };

    const rawTrack = data.recenttracks?.track;
    const track = Array.isArray(rawTrack) ? rawTrack[0] : rawTrack;
    if (!track) return null;

    const albumImageUrl =
      track.image?.find((i) => i.size === 'large')?.['#text'] ||
      track.image?.find((i) => i.size === 'medium')?.['#text'] ||
      track.image?.find((i) => i.size === 'small')?.['#text'] ||
      null;

    const payload = {
      title: track.name,
      artist: track.artist?.['#text'] || 'Unknown Artist',
      album: track.album?.['#text'] || 'Unknown Album',
      albumImageUrl: albumImageUrl || null,
      songUrl: track.url,
    };

    const np = track['@attr']?.nowplaying;
    if (np === 'true' || np === true) {
      return {
        isPlaying: true,
        ...payload,
        source: 'lastfm',
      };
    }

    return {
      isPlaying: false,
      recent: { ...payload, source: 'lastfm' },
    };
  } catch (err) {
    console.error('Last.fm now-playing error:', err instanceof Error ? err.message : String(err));
    return null;
  }
}

export async function fetchDiscordPresence(): Promise<LanyardResponse | null> {
  const userId = getServerEnv('DISCORD_USER_ID') || DEFAULT_DISCORD_USER_ID;
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(4500),
    });
    if (!res.ok) return null;
    return (await res.json()) as LanyardResponse;
  } catch {
    return null;
  }
}

function resolveDiscordAssetUrl(image?: string, appId?: string): string | null {
  if (!image) return null;
  if (image.startsWith('mp:external/')) {
    return `https://media.discordapp.net/external/${image.slice('mp:external/'.length)}`;
  }
  if (image.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${image.slice('spotify:'.length)}`;
  }
  if (image.startsWith('http://') || image.startsWith('https://')) {
    return image;
  }
  if (appId) {
    return `https://cdn.discordapp.com/app-assets/${appId}/${image}.png`;
  }
  return null;
}

/**
 * Extracts active music playback from Discord / Lanyard as a fallback:
 * checks native Spotify presence and any Activity with type === 2 ("Listening to ...").
 */
export function extractDiscordNowPlaying(lanyard: LanyardResponse | null): NowPlayingTrack | null {
  const data = lanyard?.data;
  if (!data) return null;

  if (data.listening_to_spotify && data.spotify) {
    const sp = data.spotify;
    return {
      isPlaying: true,
      title: sp.song,
      artist: sp.artist,
      album: sp.album,
      albumImageUrl: sp.album_art_url || null,
      songUrl: sp.track_id ? `https://open.spotify.com/track/${sp.track_id}` : undefined,
      source: 'spotify',
    };
  }

  const listening = data.activities?.find((a) => a.type === 2 && (a.details || a.state || a.name));
  if (!listening) return null;

  const title = (listening.details || listening.name || '').trim();
  if (!title) return null;

  const rawArtist = listening.state || listening.name || 'Listening on Discord';
  const artist = rawArtist.replace(/^by\s+/i, '').trim() || listening.name;

  return {
    isPlaying: true,
    title,
    artist,
    album: listening.assets?.large_text || listening.name,
    albumImageUrl: resolveDiscordAssetUrl(listening.assets?.large_image, listening.application_id),
    source: 'discord',
    appName: listening.name,
  };
}

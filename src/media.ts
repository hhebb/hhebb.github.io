export type Media = { caption: string } & (
  | { kind: 'image'; src: string; alt: string; crop?: [left: number, top: number, width: number, height: number, sourceWidth: number] }
  | { kind: 'youtube'; src: string; poster?: string }
  | { kind: 'video'; src: string; poster?: string; subtitles?: string; aspectRatio?: string }
);

export function youtubeEmbed(src: string, preview = false) {
  const url = new URL(src);
  const host = url.hostname.replace(/^(www|m)\./, '');
  const id = host === 'youtu.be' ? url.pathname.slice(1)
    : host === 'youtube.com' && url.pathname === '/watch' ? url.searchParams.get('v')
    : host === 'youtube.com' ? url.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/)?.[1] : null;
  if (!id || !/^[\w-]{11}$/.test(id)) throw new Error('Invalid YouTube URL: ' + src);
  const embed = 'https://www.youtube-nocookie.com/embed/' + id;
  return preview ? embed + '?autoplay=1&mute=1&playsinline=1&loop=1&playlist=' + id : embed;
}

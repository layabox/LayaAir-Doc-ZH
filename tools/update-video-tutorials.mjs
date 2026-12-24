import fs from 'node:fs';
import { videoTutorialUrl, legacyVideoTutorialUrl, v1VideoTutorialUrl } from '../src/constants/document-links.mjs';

const archiveUrls = { '1.x': v1VideoTutorialUrl, '2.x': legacyVideoTutorialUrl };
const [version, ...extra] = process.argv.slice(2);
if ((version && !Object.hasOwn(archiveUrls, version)) || extra.length) {
  throw new Error('Use npm run video:update [-- 1.x|2.x]');
}
const collectionUrl = version ? archiveUrls[version] : videoTutorialUrl;

const source = new URL(collectionUrl);
const [, mid, , seasonId] = source.pathname.split('/');
const isSeries = source.searchParams.get('type') === 'series';
const endpoint = isSeries ? 'https://api.bilibili.com/x/series/archives' : 'https://api.bilibili.com/x/polymer/web-space/seasons_archives_list';
const pageSize = 30;
const videos = [];
let title;
let total;

async function fetchJson(url) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0', Referer: `https://space.bilibili.com/${mid}/` },
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`Bilibili HTTP ${response.status}`);
  return response.json();
}

if (isSeries) {
  const url = new URL('https://api.bilibili.com/x/series/series');
  url.searchParams.set('series_id', seasonId);
  const { code, message, data } = await fetchJson(url);
  const meta = data?.meta;
  if (code !== 0 || String(meta?.series_id) !== seasonId || String(meta?.mid) !== mid ||
      typeof meta?.name !== 'string' || !Number.isInteger(meta?.total)) {
    throw new Error(`Unable to read Bilibili series: ${message || code}`);
  }
  title = meta.name;
  total = meta.total;
}

for (let page = 1; ; page++) {
  const url = new URL(endpoint);
  url.search = new URLSearchParams(isSeries
    ? { mid, series_id: seasonId, pn: String(page), ps: String(pageSize) }
    : { mid, season_id: seasonId, page_num: String(page), page_size: String(pageSize) });
  const { code, message, data } = await fetchJson(url);
  if (code !== 0 || !Array.isArray(data?.archives) || !Number.isInteger(data.page?.total) ||
      (!isSeries && (String(data.meta?.season_id) !== seasonId || typeof data.meta?.title !== 'string'))) {
    throw new Error(`Unable to read Bilibili collection: ${message || code}`);
  }
  title ??= data.meta?.title;
  total ??= data.page.total;
  for (const item of data.archives) {
    if (!item.bvid || !item.title || !item.pic || !Number.isFinite(item.duration)) {
      throw new Error('Incomplete video metadata from Bilibili');
    }
    videos.push({ bvid: item.bvid, title: item.title, cover: item.pic.replace(/^http:/, 'https:'), duration: item.duration });
  }
  if (videos.length >= total) break;
  if (!data.archives.length) throw new Error('Bilibili collection ended before all videos were returned');
}

if (!Number.isInteger(total) || videos.length !== total || new Set(videos.map(video => video.bvid)).size !== total) {
  throw new Error('Bilibili collection changed while being fetched. Retry the update.');
}

const filename = version ? `video-tutorials-${version}.json` : 'video-tutorials.json';
const output = new URL(`../src/constants/${filename}`, import.meta.url);
const temporary = new URL(output.href + `.${process.pid}.tmp`);
fs.writeFileSync(temporary, JSON.stringify({ source: collectionUrl, title, videos }, null, 2) + '\n');
fs.renameSync(temporary, output);
console.log(`Updated ${title}: ${videos.length} videos`);

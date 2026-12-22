// Run after a deploy: `npm run indexnow` (all sitemap URLs) or
// `npm run indexnow -- https://paynudgeio.vercel.app/guides/x ...` (specific URLs).
// IndexNow tells Bing, Yandex and others about new or changed pages. Google does not use it.
// The key is public by design: it is also hosted at https://paynudgeio.vercel.app/<key>.txt
import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HOST = 'paynudgeio.vercel.app'
const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pub = path.join(__dirname, '..', 'public')
const keyFile = readdirSync(pub).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))
if (!keyFile) throw new Error('IndexNow key file not found in public/')
const key = keyFile.replace('.txt', '')

let urls = process.argv.slice(2)
if (urls.length === 0) {
  const xml = readFileSync(path.join(__dirname, '..', 'dist', 'sitemap.xml'), 'utf8')
  urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
}
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList: urls }),
})
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urls.length} URLs`)
if (!res.ok && res.status !== 202) process.exit(1)

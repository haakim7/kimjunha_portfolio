import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

// Reassemble the original video byte-for-byte before static export.
const source = new URL('./media/axcellent/', import.meta.url)
const parts = readdirSync(source).filter(name => /^part-\d{2}$/.test(name)).sort()
const video = Buffer.concat(parts.map(name => readFileSync(new URL(name, source))))
const expected = 'fb9b8fe1895c092bfffb82f97e8d506b8172e12882947e299e439382bf21e27c'
if (parts.length !== 13 || video.length !== 28365043 || createHash('sha256').update(video).digest('hex') !== expected) {
  throw new Error('AXcellent video is incomplete or differs from the original')
}
writeFileSync(fileURLToPath(new URL('./public/axcellent-demo.mp4', import.meta.url)), video)

// Reassemble the browser-compatible RunBuddy recordings before export.
for (const demo of [
  { name: 'chatbot', parts: 3, size: 5206206, sha256: 'e807b3962c7d1241511c5d84348c64f2ff029e8b5b3f0ff337ef2da5ea667938' },
  { name: 'tracking', parts: 3, size: 4700187, sha256: '4995084567ad0337cdee359cbc7894f37947ba4b0916478c35b579252ec5c75e' },
]) {
  const dir = new URL('./media/runbuddy/' + demo.name + '/', import.meta.url)
  const names = readdirSync(dir).filter(name => /^part-\d{2}$/.test(name)).sort()
  const data = Buffer.concat(names.map(name => readFileSync(new URL(name, dir))))
  if (names.length !== demo.parts || data.length !== demo.size || createHash('sha256').update(data).digest('hex') !== demo.sha256) {
    throw new Error('RunBuddy video is incomplete: ' + demo.name)
  }
  writeFileSync(fileURLToPath(new URL('./public/runbuddy/' + demo.name + '-demo.mp4', import.meta.url)), data)
}

export default {output:'export', trailingSlash:true, devIndicators:false}

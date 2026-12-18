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

export default {output:'export', trailingSlash:true, devIndicators:false}

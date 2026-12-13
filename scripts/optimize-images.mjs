import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const root = path.resolve('public')
const sources = []

async function walk(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, item.name)
    if (item.isDirectory()) await walk(filename)
    else if (/\.(png|jpe?g)$/i.test(item.name) && item.name !== 'og-preview.jpg') sources.push(filename)
  }
}

await walk(root)
let originalBytes = 0
let optimizedBytes = 0

for (const source of sources) {
  const relative = path.relative(root, source).replaceAll('\\', '/')
  const target = source.replace(/\.(png|jpe?g)$/i, '.webp')
  const width = relative.startsWith('tech-png/') ? 160
    : relative.startsWith('about-logos/') ? 600
      : relative.startsWith('volunteering/') ? 1600
        : relative.startsWith('projects/') ? 1600 : 1200

  let pipeline
  if (relative === 'about-logos/cloud-logo.png') {
    // The supplied KodeKloud image has opaque black behind the colored mark.
    // Turn only near-black pixels transparent, retaining the colored logo.
    const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    for (let pixel = 0; pixel < data.length; pixel += 4) {
      const darkness = Math.max(data[pixel], data[pixel + 1], data[pixel + 2])
      if (darkness < 18) data[pixel + 3] = 0
    }
    pipeline = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
  } else {
    pipeline = sharp(source).rotate()
  }

  await pipeline.resize({ width, withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90, effort: 5 }).toFile(target)
  originalBytes += (await stat(source)).size
  optimizedBytes += (await stat(target)).size
}

console.log(`Optimized ${sources.length} images: ${(originalBytes / 1048576).toFixed(2)} MB → ${(optimizedBytes / 1048576).toFixed(2)} MB`)

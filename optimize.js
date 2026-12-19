import { existsSync } from 'node:fs'
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { brotliCompressSync } from 'node:zlib'
import sharp from 'sharp'

if (process.argv.includes('--compress')) {
  for (const file of await readdir('dist/assets')) {
    if (!/\.(js|css)$/.test(file)) continue
    const path = 'dist/assets/' + file
    await writeFile(path + '.br', brotliCompressSync(await readFile(path)))
  }
} else {
  await mkdir('public', { recursive: true })
  const portrait = 'art/radha-portrait.webp'
  if (existsSync(portrait)) {
    await copyFile(portrait, 'public/radha-portrait.webp')
  } else {
    await sharp('art/radha.png')
      .webp({ quality: 92, effort: 5 })
      .toFile('public/radha-portrait.webp')
  }
  for (const name of ['meadow', 'garden']) {
    await sharp('art/' + name + '.png')
      .webp({ quality: 86, effort: 5 })
      .toFile('public/' + name + '.webp')
  }
}

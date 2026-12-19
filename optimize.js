import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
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
  for (const name of ['radha', 'meadow', 'garden']) {
    await sharp('art/' + name + '.png')
      .webp({ quality: name === 'radha' ? 92 : 86, effort: 5 })
      .toFile('public/' + name + '.webp')
  }
}

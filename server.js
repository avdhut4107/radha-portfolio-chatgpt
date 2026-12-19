import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

const base = resolve('dist')
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
}
export const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options', 'DENY')
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405)
    res.end()
    return
  }
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    if (path === '/health') {
      res.end('ok')
      return
    }
    const file = resolve(base, '.' + (path === '/' ? '/index.html' : path))
    if (!file.startsWith(base + sep) || !Object.hasOwn(types, extname(file))) throw Error()
    const compressed =
      path.startsWith('/assets/') &&
      /\.(js|css)$/.test(file) &&
      /(?:^|,)\s*br\s*(?:,|$)/i.test(req.headers['accept-encoding'] || '')
    const source = compressed ? file + '.br' : file
    const info = await stat(source)
    res.setHeader('Vary', 'Accept-Encoding')
    if (compressed) res.setHeader('Content-Encoding', 'br')
    if (!info.isFile()) throw Error()
    res.writeHead(200, {
      'Content-Type': types[extname(file)],
      'Content-Length': info.size,
      'Cache-Control': path.startsWith('/assets/')
        ? 'public, max-age=31536000, immutable'
        : path === '/'
          ? 'no-cache'
          : 'public, max-age=1800',
    })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    createReadStream(source)
      .on('error', () => res.destroy())
      .pipe(res)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(Number(process.env.PORT) || 3000, process.env.HOST || '0.0.0.0', () =>
  console.log('Serving portfolio on port ' + (process.env.PORT || 3000)),
)

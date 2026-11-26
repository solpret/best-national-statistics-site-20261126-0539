import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('./app/', import.meta.url));

export const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

export function createHandler(appRoot = root) {
  return (req: import('node:http').IncomingMessage, res: import('node:http').ServerResponse): void => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { allow: 'GET, HEAD' });
    res.end('Method Not Allowed');
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  const segments = pathname.split('/').filter(Boolean);
  if (segments.includes('..')) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let filePath = resolve(appRoot, normalize(segments.join('/')));
  if (filePath !== resolve(appRoot) && !filePath.startsWith(resolve(appRoot) + sep)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (pathname.endsWith('/') || (existsSync(filePath) && statSync(filePath).isDirectory())) {
    filePath = join(filePath, 'index.html');
  }

  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const type = MIME[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
  const size = statSync(filePath).size;
  res.writeHead(200, { 'content-type': type, 'content-length': size, 'cache-control': 'no-store' });
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(filePath).pipe(res);
  };
}

export function startServer(port = 8080) {
  const server = createServer(createHandler());
  server.listen(port, '127.0.0.1', () => {
    console.log(`NusaStat: http://localhost:${port}`);
  });
  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.on(signal, () => server.close(() => process.exit(0)));
  }
  return server;
}

const invokedDirectly = process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  const args = process.argv.slice(2);
  let port = 8080;
  const portFlag = args.indexOf('--port');
  if (portFlag !== -1) {
    const parsed = Number(args[portFlag + 1]);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
      console.error('Invalid --port value');
      process.exit(1);
    }
    port = parsed;
  }
  startServer(port);
}

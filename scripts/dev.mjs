// ShopNest development launcher for Vite and the Java checkout API.
import { spawn, execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const javaSource = join(root, 'java', 'src', 'main', 'java');
const classes = mkdtempSync(join(tmpdir(), 'shopnest-java-'));
const sources = readdirSync(javaSource, { recursive: true })
  .filter((entry) => typeof entry === 'string' && entry.endsWith('.java'))
  .map((entry) => join(javaSource, entry));

let javaServer;
let viteServer;
let stopping = false;

function stop(code) {
  if (stopping) return;
  stopping = true;
  if (javaServer && javaServer.exitCode === null) javaServer.kill();
  if (viteServer && viteServer.exitCode === null) viteServer.kill();
  rmSync(classes, { recursive: true, force: true });
  if (code !== undefined) process.exitCode = code;
}

if (sources.length === 0) {
  console.error('No Java checkout source files were found.');
  stop(1);
} else {
  try {
    execFileSync('javac', ['-encoding', 'UTF-8', '-d', classes, ...sources], {
      cwd: root,
      stdio: 'inherit',
    });
  } catch (error) {
    console.error('Unable to compile the ShopNest Java checkout. Install a JDK and try again.');
    stop(typeof error.status === 'number' ? error.status : 1);
  }
}

if (!stopping) {
  javaServer = spawn('java', [
    '-cp', classes,
    'com.shopnest.CheckoutServer',
    join(root, 'src', 'products.json'),
  ], {
    cwd: root,
    stdio: 'inherit',
  });
  viteServer = spawn(process.execPath, [join(root, 'node_modules', 'vite', 'bin', 'vite.js'), ...process.argv.slice(2)], {
    cwd: root,
    stdio: 'inherit',
  });
  javaServer.once('error', (error) => {
    console.error('Unable to start the ShopNest Java checkout:', error.message);
    stop(1);
  });
  viteServer.once('error', (error) => {
    console.error('Unable to start the ShopNest Vite server:', error.message);
    stop(1);
  });
  javaServer.once('exit', (code) => {
    if (!stopping) {
      console.error('The ShopNest Java checkout stopped.');
      stop(code === 0 ? 1 : code || 1);
    }
  });
  viteServer.once('exit', (code) => {
    if (!stopping) stop(code || 0);
  });
  process.once('SIGINT', () => stop(0));
  process.once('SIGTERM', () => stop(0));
}

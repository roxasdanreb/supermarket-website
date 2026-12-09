// ShopNest Java checkout test runner.
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const mainSource = join(root, 'java', 'src', 'main', 'java');
const testSource = join(root, 'java', 'src', 'test', 'java');
const classes = mkdtempSync(join(tmpdir(), 'shopnest-java-test-'));
const sources = [mainSource, testSource].flatMap((directory) =>
  readdirSync(directory, { recursive: true })
    .filter((entry) => typeof entry === 'string' && entry.endsWith('.java'))
    .map((entry) => join(directory, entry)));

try {
  execFileSync('javac', ['-encoding', 'UTF-8', '-d', classes, ...sources], {
    cwd: root,
    stdio: 'inherit',
  });
  for (const testClass of ['CheckoutServiceTest']) {
    const result = spawnSync('java', ['-cp', classes, `com.shopnest.${testClass}`], {
      cwd: root,
      stdio: 'inherit',
    });
    if (result.error) throw result.error;
    if (result.status !== 0) {
      process.exitCode = result.status || 1;
      break;
    }
  }
} catch (error) {
  console.error('Java checkout tests could not run:', error.message);
  process.exitCode = typeof error.status === 'number' ? error.status : 1;
} finally {
  rmSync(classes, { recursive: true, force: true });
}

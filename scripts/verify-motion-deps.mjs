import { execFileSync } from 'node:child_process';

console.log('[dependency-check] Diagnostic only. dev/build no longer depend on this check.');
try {
  execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['ls','framer-motion','motion-dom','motion-utils','react','react-dom','--all'], { stdio:'inherit' });
} catch {
  console.warn('[dependency-check] npm reported a dependency-tree warning. This diagnostic does not block development or production builds.');
}
process.exit(0);

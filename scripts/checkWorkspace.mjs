/**
 * Zero-dependency workspace integrity checker ("npm run doctor").
 * Run directly with: node scripts/checkWorkspace.mjs
 * Works even if package.json is corrupted or node_modules is missing.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const issues = [];
const warnings = [];

function checkExists(relPath, impact, howToFix) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) {
    issues.push({
      file: relPath,
      problem: `Required file is missing (it may have been moved or renamed).`,
      impact,
      howToFix,
    });
    return false;
  }
  return true;
}

// 1. Validate package.json
if (
  checkExists(
    'package.json',
    'Node.js and npm cannot install dependencies, start the server, or build the app.',
    'Restore package.json to the project root with valid JSON.'
  )
) {
  try {
    const raw = fs.readFileSync(path.join(root, 'package.json'), 'utf8');
    const pkg = JSON.parse(raw);

    if (pkg.type !== 'module') {
      issues.push({
        file: 'package.json',
        problem: `Expected "type": "module", found ${JSON.stringify(pkg.type)}.`,
        impact: 'ESM imports in server.ts and vite.config.ts will fail to load.',
        howToFix: 'Set "type": "module" in package.json.',
      });
    }

    for (const scriptName of ['dev', 'start', 'build']) {
      if (!pkg.scripts || !pkg.scripts[scriptName]) {
        issues.push({
          file: 'package.json',
          problem: `Missing required npm script "${scriptName}".`,
          impact: `Running "npm run ${scriptName}" or starting the AI Studio preview will fail.`,
          howToFix: `Add "${scriptName}" back under "scripts" in package.json.`,
        });
      }
    }
  } catch (err) {
    issues.push({
      file: 'package.json',
      problem: `Invalid JSON syntax (${err.message}).`,
      impact: 'Nothing can run — npm, Vite, and the dev server all fail immediately when package.json cannot be parsed.',
      howToFix: 'Replace package.json with valid JSON (check git diff or ask the assistant to restore it).',
    });
  }
}

// 2. Check critical entry & config files that break if moved
checkExists(
  'index.html',
  'Vite cannot serve the frontend entry page.',
  'Move index.html back to the project root (/).'
);
checkExists(
  'server.ts',
  'The Express backend, /api/* routes, and dev server cannot start.',
  'Move server.ts back to the project root (/).'
);
checkExists(
  'vite.config.ts',
  'Vite bundler and React/Tailwind plugins will not load properly.',
  'Move vite.config.ts back to the project root (/).'
);
checkExists(
  'tsconfig.json',
  'TypeScript type checking ("npm run lint") will fail.',
  'Move tsconfig.json back to the project root (/).'
);
checkExists(
  'src/main.tsx',
  'index.html references /src/main.tsx; the React app will render a blank screen.',
  'Move main.tsx back into src/ or update the <script> src path in index.html.'
);
checkExists(
  'src/App.tsx',
  'src/main.tsx imports App from ./App; compilation will fail.',
  'Move App.tsx back into src/.'
);
checkExists(
  'src/config/firebaseConfig.ts',
  'Firebase Auth, Firestore, and Storage cannot initialize.',
  'Move firebaseConfig.ts back into src/config/.'
);
checkExists(
  'src/services/firebase.ts',
  'Repositories for skills and agent memories cannot connect to Firebase.',
  'Move firebase.ts back into src/services/.'
);

// 3. Check node_modules
if (!fs.existsSync(path.join(root, 'node_modules'))) {
  warnings.push({
    file: 'node_modules/',
    problem: 'Dependencies are not installed locally.',
    howToFix: 'Run "npm install" (or "pnpm install").',
  });
}

// 4. Print clear, human-readable report
if (issues.length === 0 && warnings.length === 0) {
  console.log('\n[OK] Workspace health check passed — all required files and package.json look good.\n');
  process.exit(0);
}

if (issues.length > 0) {
  console.error(`\n[ERROR] Found ${issues.length} blocking issue(s) in your workspace:\n`);
  issues.forEach((item, idx) => {
    console.error(`  ${idx + 1}. ${item.file}`);
    console.error(`     Problem : ${item.problem}`);
    console.error(`     Impact  : ${item.impact}`);
    console.error(`     Fix     : ${item.howToFix}\n`);
  });
}

if (warnings.length > 0) {
  console.warn(`\n[WARN] Found ${warnings.length} warning(s):\n`);
  warnings.forEach((item, idx) => {
    console.warn(`  ${idx + 1}. ${item.file} — ${item.problem}`);
    console.warn(`     Fix: ${item.howToFix}\n`);
  });
}

process.exit(issues.length > 0 ? 1 : 0);

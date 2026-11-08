// Flag argument untuk autofix: bun run scripts/lint-directive.ts --fix
const isFixMode = Bun.argv.includes('--fix');
const TARGET_DIR = './src/components';

// Regex untuk mendeteksi "use client" di baris/bagian paling atas file
const DIRECTIVE_REGEX = /^(['"])use client\1;?\s*/;

async function scanDirectory(
  dirPath: string,
): Promise<{ checked: number; issues: number; fixed: number }> {
  let checked = 0;
  let issues = 0;
  let fixed = 0;

  // Native Bun.Glob
  const glob = new Bun.Glob('**/*.{tsx,jsx,ts,js}');

  for await (const fileRelativePath of glob.scan({ cwd: dirPath })) {
    const filePath = `${dirPath}/${fileRelativePath}`;
    checked++;

    // Native Bun.file()
    const file = Bun.file(filePath);
    const content = await file.text();

    if (DIRECTIVE_REGEX.test(content)) {
      issues++;
      if (isFixMode) {
        const updatedContent = content.replace(DIRECTIVE_REGEX, '');
        // Native Bun.write()
        await Bun.write(filePath, updatedContent);
        fixed++;
        console.log(`\x1b[32m[FIXED]\x1b[0m Removed "use client" from: ${filePath}`);
      } else {
        console.error(
          `\x1b[31m[ERROR]\x1b[0m Forbidden "use client" directive in: ${filePath}`,
        );
      }
    }
  }

  return { checked, issues, fixed };
}

console.log(`\x1b[36m[LINT]\x1b[0m Scanning components in ${TARGET_DIR}...`);
const stats = await scanDirectory(TARGET_DIR);

console.log('\n--- Summary ---');
console.log(`Files checked : ${stats.checked}`);
console.log(`Issues found  : ${stats.issues}`);

if (isFixMode) {
  console.log(`Files fixed   : ${stats.fixed}`);
  process.exit(0);
} else if (stats.issues > 0) {
  console.log(
    `\x1b[33mHint:\x1b[0m Run with '--fix' to automatically remove the directives.`,
  );
  process.exit(1);
} else {
  console.log(`\x1b[32mAll clean!\x1b[0m No forbidden directives found.`);
  process.exit(0);
}

// Menandai file sebagai ES Module agar Top-Level await diizinkan oleh TypeScript
export {};

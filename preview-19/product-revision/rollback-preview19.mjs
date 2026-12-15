import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, '../..');
const command = process.argv[2] ?? 'list';
const target = process.argv[3];

function git(args, options = {}) {
  return execFileSync('git', args, {
    cwd: repositoryRoot,
    encoding: 'utf8',
    stdio: options.quiet ? 'pipe' : 'inherit',
    ...options,
  });
}

function currentBranch() {
  return git(['rev-parse', '--abbrev-ref', 'HEAD'], { stdio: 'pipe' }).trim();
}

function requireCleanTree() {
  const dirty = git(['status', '--porcelain'], { stdio: 'pipe' })
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('??'));
  if (dirty.length > 0) {
    console.error('بازگشت متوقف شد: تغییرات commit‌نشده در tracked files وجود دارد.');
    dirty.forEach((line) => console.error(`  ${line}`));
    console.error('ابتدا تغییرات را commit یا stash کنید، سپس دوباره اجرا کنید.');
    process.exit(1);
  }
}

function printList() {
  console.log('تگ‌های نقطهٔ بازگشت:');
  const tags = git(['tag', '-l', 'preview19-*'], { stdio: 'pipe' }).trim();
  console.log(tags ? tags.split('\n').map((t) => `  ${t}`).join('\n') : '  (هیچ تگی ثبت نشده)');
  console.log('\nآخرین commit‌ها:');
  git(['log', '--oneline', '-8']);
  console.log('\nاستفاده:');
  console.log('  node preview-19/product-revision/rollback-preview19.mjs list');
  console.log('  node preview-19/product-revision/rollback-preview19.mjs last');
  console.log('  node preview-19/product-revision/rollback-preview19.mjs to <tag-or-commit>');
}

function pullLatest() {
  git(['fetch', 'origin', '--tags']);
  const branch = currentBranch();
  const behind = git(['rev-list', '--count', `HEAD..origin/${branch}`], { stdio: 'pipe' }).trim();
  if (behind !== '0') {
    console.error(`شاخهٔ ${branch} از origin عقب است (${behind} commit). ابتدا git pull کنید.`);
    process.exit(1);
  }
}

function publish(message) {
  git(['add', 'preview-19']);
  if (git(['diff', '--cached', '--name-only'], { stdio: 'pipe' }).trim() === '') {
    console.log('تغییری برای commit وجود ندارد؛ گام‌های بعدی انجام نشد.');
    return;
  }
  git(['-c', 'core.safecrlf=false', 'commit', '-m', message]);
  git(['push', 'origin', currentBranch()]);
  const short = git(['rev-parse', '--short', 'HEAD'], { stdio: 'pipe' }).trim();
  console.log(`\nمنتشر شد: commit ${short}`);
  console.log('GitHub Pages معمولاً ظرف یک تا دو دقیقه فایل‌های جدید را سرو می‌کند.');
  console.log('برای اطمینان، کش مرورگر را یک‌بار تازه کنید (Ctrl+F5).');
}

switch (command) {
  case 'list':
    printList();
    break;
  case 'last':
    requireCleanTree();
    pullLatest();
    console.log('در حال بازگشت آخرین commit...');
    git(['revert', '--no-edit', 'HEAD']);
    git(['push', 'origin', currentBranch()]);
    console.log('آخرین commit با یک revert منتشر شد؛ نسخهٔ قبلی ظرف یک تا دو دقیقه فعال می‌شود.');
    break;
  case 'to': {
    if (!target) {
      console.error('نام تگ یا commit مقصد را بدهید. مثال: to preview19-stable-2026-12-15');
      process.exit(1);
    }
    requireCleanTree();
    pullLatest();
    const resolved = git(['rev-parse', '--verify', `${target}^{commit}`], { stdio: 'pipe' }).trim();
    console.log(`در حال بازگرداندن پوشهٔ preview-19 به ${target} (${resolved.slice(0, 7)})...`);
    git(['checkout', resolved, '--', 'preview-19']);
    publish(`Roll Preview 19 back to ${target}`);
    break;
  }
  default:
    console.error(`دستور ناشناخته: ${command}`);
    printList();
    process.exit(1);
}

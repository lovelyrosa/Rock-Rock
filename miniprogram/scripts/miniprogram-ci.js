#!/usr/bin/env node

const childProcess = require('child_process');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const PACKAGE_JSON_PATH = path.join(ROOT_DIR, 'package.json');
const PROJECT_CONFIG_PATH = path.join(ROOT_DIR, 'project.config.json');
const DEFAULT_ENV_FILES = [
  path.join(ROOT_DIR, '.env.miniprogram-ci.local'),
  path.join(ROOT_DIR, '.env.local'),
  path.join(ROOT_DIR, '.env')
];
const DEFAULT_QRCODE_OUTPUT = path.join(ROOT_DIR, '.ci-artifacts', 'preview-qrcode.png');
const VALID_COMMANDS = new Set(['doctor', 'preview', 'upload']);

loadEnvFiles(DEFAULT_ENV_FILES);

main().catch((error) => {
  console.error(`[miniprogram-ci] ${error.message}`);
  process.exitCode = 1;
});

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const command = args._[0] || 'doctor';

  if (!VALID_COMMANDS.has(command)) {
    throw new Error(`不支持的命令: ${command}。可用命令: doctor, preview, upload`);
  }

  if (command === 'doctor') {
    runDoctor(args);
    return;
  }

  const ci = loadCiModule();
  const config = resolveConfig(args);
  const project = createProject(ci, config);

  if (command === 'preview') {
    await runPreview(ci, project, config);
    return;
  }

  await runUpload(ci, project, config);
}

function runDoctor(args) {
  const config = resolveConfig(args, { allowMissingSecrets: true });
  let ciInstalled = true;

  try {
    loadCiModule();
  } catch (error) {
    ciInstalled = false;
  }

  const checks = [
    {
      label: 'miniprogram-ci 依赖',
      ok: ciInstalled,
      detail: ciInstalled ? '已安装' : '未安装，先运行 npm install'
    },
    {
      label: 'project.config.json',
      ok: fs.existsSync(PROJECT_CONFIG_PATH),
      detail: PROJECT_CONFIG_PATH
    },
    {
      label: 'MP_CI_APPID',
      ok: Boolean(config.appid),
      detail: config.appid ? maskValue(config.appid) : '缺失'
    },
    {
      label: 'MP_CI_PRIVATE_KEY_PATH',
      ok: Boolean(config.privateKeyPath) && fs.existsSync(config.privateKeyPath),
      detail: config.privateKeyPath || '缺失'
    }
  ];

  checks.forEach((item) => {
    console.log(`${item.ok ? 'OK ' : 'ERR'} ${item.label}: ${item.detail}`);
  });

  if (config.gitMeta.available) {
    const gitSummary = [
      config.gitMeta.shortSha ? `commit ${config.gitMeta.shortSha}` : '',
      config.gitMeta.subject || '',
      config.gitMeta.dirty ? '[dirty]' : ''
    ].filter(Boolean).join(' ');

    console.log(`OK  git 元数据: ${gitSummary}`);
    console.log(`OK  自动 version: ${config.version}`);
    console.log(`OK  自动 desc: ${config.desc}`);
  } else {
    console.log('ERR git 元数据: 当前目录没有可用的 git 提交信息，将回退到日期戳');
    console.log(`OK  默认 version: ${config.version}`);
    console.log(`OK  默认 desc: ${config.desc}`);
  }

  console.log('');
  console.log('可用命令:');
  console.log('  npm run ci:preview');
  console.log('  npm run ci:preview:index');
  console.log('  npm run ci:upload');
  console.log('');
  console.log('可选参数示例:');
  console.log('  npm run ci:preview -- --page pages/index/index --desc "company preview"');
  console.log('  npm run ci:upload -- --version 0.1.1 --desc "home polish"');

  const hasError = checks.some((item) => !item.ok);
  if (hasError) {
    process.exitCode = 1;
  }
}

async function runPreview(ci, project, config) {
  const qrcodeFormat = config.qrcodeFormat;
  const options = {
    project,
    desc: config.desc,
    robot: config.robot,
    onProgressUpdate: handleProgress
  };

  if (config.pagePath) {
    options.pagePath = config.pagePath;
  }

  if (config.searchQuery) {
    options.searchQuery = config.searchQuery;
  }

  if (config.scene !== undefined) {
    options.scene = config.scene;
  }

  if (qrcodeFormat === 'image') {
    ensureDirectory(path.dirname(config.qrcodeOutput));
    options.qrcodeFormat = 'image';
    options.qrcodeOutputDest = config.qrcodeOutput;
  } else if (qrcodeFormat === 'terminal') {
    options.qrcodeFormat = 'terminal';
  } else {
    throw new Error(`不支持的二维码格式: ${qrcodeFormat}。请使用 image 或 terminal`);
  }

  await ci.preview(options);

  console.log(`[miniprogram-ci] 预览成功，robot=${config.robot}`);
  if (qrcodeFormat === 'image') {
    console.log(`[miniprogram-ci] 二维码已输出到: ${config.qrcodeOutput}`);
  }
}

async function runUpload(ci, project, config) {
  await ci.upload({
    project,
    version: config.version,
    desc: config.desc,
    robot: config.robot,
    onProgressUpdate: handleProgress
  });

  console.log(`[miniprogram-ci] 上传成功，version=${config.version}，robot=${config.robot}`);
}

function resolveConfig(args, options = {}) {
  const allowMissingSecrets = Boolean(options.allowMissingSecrets);
  const useGitMeta = shouldUseGitMeta(args);
  const gitMeta = useGitMeta ? readGitMeta() : createEmptyGitMeta();
  const appid = firstDefined(
    args.appid,
    process.env.MP_CI_APPID
  );
  const privateKeyRaw = firstDefined(
    args['private-key'],
    args.privateKey,
    process.env.MP_CI_PRIVATE_KEY_PATH
  );
  const privateKeyPath = privateKeyRaw ? resolvePath(privateKeyRaw) : '';
  const version = firstDefined(
    args.version,
    process.env.MP_CI_VERSION,
    buildDefaultVersion(readPackageVersion(), gitMeta)
  );
  const desc = firstDefined(
    args.desc,
    process.env.MP_CI_DESC,
    buildDefaultDesc(gitMeta)
  );
  const robot = toInteger(
    firstDefined(args.robot, process.env.MP_CI_ROBOT, '1'),
    'robot'
  );
  const pagePath = firstDefined(
    args.page,
    args.pagePath,
    process.env.MP_CI_PAGE_PATH
  );
  const searchQuery = firstDefined(
    args.search,
    args.searchQuery,
    process.env.MP_CI_SEARCH_QUERY
  );
  const sceneValue = firstDefined(
    args.scene,
    process.env.MP_CI_SCENE
  );
  const qrcodeFormat = firstDefined(
    args['qrcode-format'],
    args.qrcodeFormat,
    process.env.MP_CI_QRCODE_FORMAT,
    'image'
  );
  const qrcodeOutput = resolvePath(
    firstDefined(
      args.out,
      args.output,
      args.qrcodeOutput,
      process.env.MP_CI_QRCODE_OUTPUT,
      DEFAULT_QRCODE_OUTPUT
    )
  );

  if (!fs.existsSync(PROJECT_CONFIG_PATH)) {
    throw new Error(`缺少项目配置文件: ${PROJECT_CONFIG_PATH}`);
  }

  if (!allowMissingSecrets) {
    if (!appid) {
      throw new Error('缺少 MP_CI_APPID，请在 .env.miniprogram-ci.local 或命令行参数中提供');
    }

    if (!privateKeyPath) {
      throw new Error('缺少 MP_CI_PRIVATE_KEY_PATH，请在 .env.miniprogram-ci.local 或命令行参数中提供');
    }

    if (!fs.existsSync(privateKeyPath)) {
      throw new Error(`找不到代码上传密钥文件: ${privateKeyPath}`);
    }
  }

  if (robot < 1 || robot > 30) {
    throw new Error('robot 取值范围是 1-30');
  }

  return {
    appid,
    privateKeyPath,
    version,
    desc,
    robot,
    pagePath,
    searchQuery,
    scene: sceneValue === undefined ? undefined : String(sceneValue),
    qrcodeFormat,
    qrcodeOutput,
    gitMeta
  };
}

function createProject(ci, config) {
  return new ci.Project({
    appid: config.appid,
    type: 'miniProgram',
    projectPath: ROOT_DIR,
    privateKeyPath: config.privateKeyPath,
    ignores: [
      'node_modules/**/*',
      '.ci-artifacts/**/*',
      'scripts/**/*',
      'keys/**/*',
      '.env*',
      'package*.json',
      'README.md'
    ]
  });
}

function loadCiModule() {
  try {
    return require('miniprogram-ci');
  } catch (error) {
    throw new Error('未安装 miniprogram-ci，请先在 miniprogram/ 目录运行 npm install');
  }
}

function parseArgs(argv) {
  const result = { _: [] };

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index];

    if (!token.startsWith('--')) {
      result._.push(token);
      continue;
    }

    const normalized = token.slice(2);
    const hasInlineValue = normalized.includes('=');
    const key = hasInlineValue ? normalized.split('=')[0] : normalized;
    const inlineValue = hasInlineValue ? normalized.slice(key.length + 1) : undefined;
    const nextToken = argv[index + 1];

    if (inlineValue !== undefined) {
      result[key] = inlineValue;
      continue;
    }

    if (nextToken && !nextToken.startsWith('--')) {
      result[key] = nextToken;
      index += 1;
      continue;
    }

    result[key] = true;
  }

  return result;
}

function loadEnvFiles(filePaths) {
  filePaths.forEach((filePath) => {
    if (!fs.existsSync(filePath)) {
      return;
    }

    const parsed = parseEnvFile(fs.readFileSync(filePath, 'utf8'));
    Object.entries(parsed).forEach(([key, value]) => {
      if (process.env[key] === undefined) {
        process.env[key] = value;
      }
    });
  });
}

function parseEnvFile(content) {
  const result = {};
  const lines = content.split(/\r?\n/);

  lines.forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      return;
    }

    const normalized = trimmed.startsWith('export ') ? trimmed.slice(7) : trimmed;
    const separatorIndex = normalized.indexOf('=');

    if (separatorIndex === -1) {
      return;
    }

    const key = normalized.slice(0, separatorIndex).trim();
    let value = normalized.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith('\'') && value.endsWith('\''))
    ) {
      value = value.slice(1, -1);
    }

    result[key] = value;
  });

  return result;
}

function resolvePath(inputPath) {
  if (!inputPath) {
    return '';
  }

  if (path.isAbsolute(inputPath)) {
    return inputPath;
  }

  return path.resolve(ROOT_DIR, inputPath);
}

function ensureDirectory(directoryPath) {
  fs.mkdirSync(directoryPath, { recursive: true });
}

function readPackageVersion() {
  if (!fs.existsSync(PACKAGE_JSON_PATH)) {
    return '0.1.0';
  }

  try {
    const parsed = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf8'));
    return parsed.version || '0.1.0';
  } catch (error) {
    return '0.1.0';
  }
}

function buildDefaultVersion(packageVersion, gitMeta) {
  const normalizedBase = sanitizeVersion(packageVersion);
  const commitCount = gitMeta.projectCommitCount || gitMeta.headCommitCount;

  if (commitCount && commitCount > 0) {
    return `${normalizedBase}.${commitCount}`;
  }

  return `${normalizedBase}.${formatCompactDate(new Date())}`;
}

function buildDefaultDesc(gitMeta) {
  if (gitMeta.available) {
    const parts = [];

    if (gitMeta.shortSha) {
      parts.push(`commit ${gitMeta.shortSha}`);
    }

    if (gitMeta.subject) {
      parts.push(gitMeta.subject);
    }

    if (gitMeta.dirty) {
      parts.push('[dirty]');
    }

    return clampText(parts.join(' '), 96);
  }

  const now = new Date();
  const timestamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0')
  ].join('-');

  return `ci build ${timestamp}`;
}

function readGitMeta() {
  const repoRoot = runGit(['rev-parse', '--show-toplevel']);

  if (!repoRoot) {
    return createEmptyGitMeta();
  }

  const projectPath = path.relative(repoRoot, ROOT_DIR) || '.';
  const projectScope = projectPath === '.' ? [] : ['--', projectPath];
  const projectSubject = sanitizeCommitSubject(
    runGit(['log', '-1', '--format=%s', ...projectScope], { cwd: repoRoot })
  );
  const shortSha = firstDefined(
    trimToUndefined(runGit(['log', '-1', '--format=%h', ...projectScope], { cwd: repoRoot })),
    trimToUndefined(runGit(['rev-parse', '--short', 'HEAD'], { cwd: repoRoot }))
  );
  const headSubject = sanitizeCommitSubject(
    runGit(['log', '-1', '--format=%s'], { cwd: repoRoot })
  );
  const projectCommitCount = toOptionalInteger(
    runGit(['rev-list', '--count', 'HEAD', ...projectScope], { cwd: repoRoot })
  );
  const headCommitCount = toOptionalInteger(
    runGit(['rev-list', '--count', 'HEAD'], { cwd: repoRoot })
  );
  const dirtyOutput = runGit(['status', '--porcelain', ...projectScope], { cwd: repoRoot });

  return {
    available: Boolean(shortSha || projectSubject || headSubject),
    repoRoot,
    projectPath,
    shortSha,
    subject: firstDefined(projectSubject, headSubject, ''),
    projectCommitCount,
    headCommitCount,
    dirty: Boolean(trimToUndefined(dirtyOutput))
  };
}

function createEmptyGitMeta() {
  return {
    available: false,
    repoRoot: '',
    projectPath: '',
    shortSha: '',
    subject: '',
    projectCommitCount: 0,
    headCommitCount: 0,
    dirty: false
  };
}

function shouldUseGitMeta(args) {
  const envValue = process.env.MP_CI_USE_GIT_META;

  if (args['no-git-meta']) {
    return false;
  }

  if (args['use-git-meta']) {
    return true;
  }

  if (envValue === undefined || envValue === '') {
    return true;
  }

  return !['0', 'false', 'off', 'no'].includes(String(envValue).toLowerCase());
}

function handleProgress(update) {
  if (!update) {
    return;
  }

  if (typeof update === 'string') {
    console.log(`[miniprogram-ci] ${update}`);
    return;
  }

  const message = firstDefined(
    update.message,
    update._status,
    update.status
  );

  if (message) {
    console.log(`[miniprogram-ci] ${message}`);
    return;
  }

  console.log(`[miniprogram-ci] ${JSON.stringify(update)}`);
}

function toInteger(value, fieldName) {
  const parsed = Number.parseInt(String(value), 10);
  if (Number.isNaN(parsed)) {
    throw new Error(`${fieldName} 需要是整数`);
  }
  return parsed;
}

function firstDefined(...values) {
  for (const value of values) {
    if (value !== undefined && value !== null && value !== '') {
      return value;
    }
  }
  return undefined;
}

function maskValue(value) {
  if (!value || value.length <= 8) {
    return value;
  }

  return `${value.slice(0, 4)}...${value.slice(-4)}`;
}

function runGit(args, options = {}) {
  const result = childProcess.spawnSync('git', args, {
    cwd: options.cwd || ROOT_DIR,
    encoding: 'utf8'
  });

  if (result.status !== 0) {
    return '';
  }

  return (result.stdout || '').trim();
}

function sanitizeVersion(version) {
  const normalized = String(version || '')
    .split('.')
    .map((part) => part.replace(/[^0-9]/g, ''))
    .filter(Boolean)
    .slice(0, 3);

  while (normalized.length < 3) {
    normalized.push('0');
  }

  return normalized.join('.');
}

function sanitizeCommitSubject(subject) {
  return clampText(String(subject || '').replace(/\s+/g, ' ').trim(), 72);
}

function clampText(text, maxLength) {
  if (!text || text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1)}…`;
}

function trimToUndefined(value) {
  if (value === undefined || value === null) {
    return undefined;
  }

  const trimmed = String(value).trim();
  return trimmed ? trimmed : undefined;
}

function toOptionalInteger(value) {
  const normalized = trimToUndefined(value);

  if (!normalized) {
    return 0;
  }

  const parsed = Number.parseInt(normalized, 10);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatCompactDate(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('');
}

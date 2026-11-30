const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const BOT_ID = process.env.BOT_ID || 'unknown';
const BOT_NAME = process.env.BOT_NAME || 'Botnoob Bot';
const BOT_PLATFORM = (process.env.BOT_PLATFORM || '').toLowerCase();
const BOT_TOKEN = process.env.BOT_TOKEN || '';
const BOT_RUNTIME = process.env.BOT_RUNTIME === 'python' ? 'python' : 'nodejs';
const BOT_ENTRY_FILE = process.env.BOT_ENTRY_FILE || (BOT_RUNTIME === 'python' ? 'bot.py' : 'bot.js');
const WORKSPACE_DIR = process.env.BOT_WORKSPACE_DIR || process.cwd();
const MAX_RETRIES = 5;
const RETRY_BASE_DELAY_MS = 1000;

const log = (message) => {
  console.log(`[${new Date().toISOString()}] ${message}`);
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let appProcess = null;
let shuttingDown = false;

const parseDashboardEnv = () => {
  try {
    const parsed = JSON.parse(process.env.BOT_ENV_VARS || '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed;
  } catch (err) {
    log(`Could not parse dashboard environment variables: ${err.message}`);
    return {};
  }
};

const DASHBOARD_ENV = parseDashboardEnv();

const buildEnv = () => {
  const env = { ...process.env, ...DASHBOARD_ENV };
  env.BOT_TOKEN = BOT_TOKEN;
  delete env.BOT_ENV_VARS;
  delete env.BOT_ENV_FILE_CONTENTS;
  
  if (BOT_PLATFORM === 'telegram') {
    env.TELEGRAM_BOT_TOKEN = BOT_TOKEN;
  } else if (BOT_PLATFORM === 'discord') {
    env.DISCORD_TOKEN = BOT_TOKEN;
  }
  
  // Ensure we don't pass massive buffers in env if not needed
  return env;
};

const run = (command, args, cwd) =>
  new Promise((resolve, reject) => {
    log(`$ ${command} ${args.join(' ')}`);
    const child = spawn(command, args, {
      cwd,
      env: buildEnv(),
      stdio: ['ignore', 'inherit', 'inherit']
    });

    child.on('error', reject);
    child.on('exit', (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`${command} exited with code ${code ?? 'null'}${signal ? ` (${signal})` : ''}`));
    });
  });

const nodeDependenciesAvailable = (pkg) => {
  const deps = Object.keys({
    ...(pkg.dependencies || {}),
    ...(pkg.optionalDependencies || {})
  });
  if (deps.length === 0) return true;
  const modulesDir = path.join(WORKSPACE_DIR, 'node_modules');
  return deps.every((dep) => fs.existsSync(path.join(modulesDir, ...dep.split('/'))));
};

const installDependencies = async () => {
  const packagePath = path.join(WORKSPACE_DIR, 'package.json');
  const requirementsPath = path.join(WORKSPACE_DIR, 'requirements.txt');

  if (fs.existsSync(packagePath)) {
    let pkg = {};
    try {
      pkg = JSON.parse(fs.readFileSync(packagePath, 'utf8')) || {};
    } catch (err) {
      log(`Could not parse package.json: ${err.message}`);
    }

    if (nodeDependenciesAvailable(pkg)) {
      log('Node.js dependencies already available; skipping npm install.');
    } else {
      try {
        log('Installing missing Node.js dependencies.');
        await run('npm', ['install', '--omit=dev', '--no-audit', '--no-fund'], WORKSPACE_DIR);
      } catch (err) {
        log(`npm install failed: ${err.message}. Continuing...`);
      }
    }
  }

  if (fs.existsSync(requirementsPath)) {
    try {
      log('requirements.txt found; installing Python dependencies.');
      await run(
        'pip3',
        ['install', '--break-system-packages', '--no-cache-dir', '-r', 'requirements.txt'],
        WORKSPACE_DIR
      );
    } catch (err) {
      log(`pip install failed: ${err.message}. Continuing...`);
    }
  }
};

const startProcess = () =>
  new Promise((resolve) => {
    const command = BOT_RUNTIME === 'python' ? 'python3' : process.execPath;
    const args = [BOT_ENTRY_FILE];

    log(`Starting ${BOT_RUNTIME} bot: ${BOT_ENTRY_FILE}`);
    appProcess = spawn(command, args, {
      cwd: WORKSPACE_DIR,
      env: buildEnv(),
      stdio: ['ignore', 'inherit', 'inherit']
    });

    let settled = false;
    const settle = (result) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    appProcess.on('error', (err) => {
      log(`Bot process failed to start: ${err.message}`);
      settle({ code: 1, signal: null });
    });

    appProcess.on('exit', (code, signal) => {
      log(`Bot process exited (code ${code ?? 'null'}, signal ${signal || 'none'})`);
      settle({ code: code ?? 0, signal });
    });
  });

const shutdown = (signal) => {
  if (shuttingDown) return;
  shuttingDown = true;
  log(`Received ${signal}; stopping bot runner.`);

  if (appProcess && appProcess.exitCode === null) {
    try {
      appProcess.kill(signal);
    } catch (err) {
      // Ignore
    }
    const timer = setTimeout(() => {
      if (appProcess.exitCode === null) {
        try {
          appProcess.kill('SIGKILL');
        } catch (err) {
          // Ignore
        }
      }
      process.exit(0);
    }, 2000);
    if (typeof timer.unref === 'function') timer.unref();
    return;
  }

  process.exit(0);
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('unhandledRejection', (err) => log(`Unhandled rejection: ${err?.message || err}`));

const main = async () => {
  if (!BOT_TOKEN) throw new Error('Missing BOT_TOKEN.');
  
  const entryPath = path.join(WORKSPACE_DIR, BOT_ENTRY_FILE);
  if (!fs.existsSync(entryPath)) {
    // Create a dummy entry file if it doesn't exist to avoid immediate crash
    log(`Warning: Entry file ${BOT_ENTRY_FILE} is missing. Creating empty entry.`);
    fs.writeFileSync(entryPath, '');
  }

  log(`Workspace runner active for "${BOT_NAME}" (${BOT_ID}) [${BOT_RUNTIME}]`);
  await installDependencies();

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    if (shuttingDown) return;

    const result = await startProcess();
    if (shuttingDown) return;

    if (result.code === 0) {
      log('Bot exited cleanly.');
      return;
    }

    if (attempt === MAX_RETRIES) {
      log(`Bot crashed after ${MAX_RETRIES} retries. Giving up.`);
      process.exit(result.code || 1);
    }

    const delay = Math.min(30000, RETRY_BASE_DELAY_MS * 2 ** attempt);
    log(`Bot crashed; restarting in ${delay}ms (retry ${attempt + 1}/${MAX_RETRIES}).`);
    await sleep(delay);
  }
};

main().catch((err) => {
  log(`Runner error: ${err.message}`);
  process.exit(1);
});


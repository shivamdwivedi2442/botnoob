const fs = require('fs');
const path = require('path');

const RETENTION_DAYS = Number.parseInt(process.env.AUDIT_LOG_RETENTION_DAYS, 10) || 365;
const RETENTION_MS = RETENTION_DAYS * 24 * 60 * 60 * 1000;
const LOG_DIR = process.env.AUDIT_LOG_DIR || path.join(process.cwd(), 'logs');

let retentionTimer = null;

const ensureLogDir = () => {
  fs.mkdirSync(LOG_DIR, { recursive: true });
};

const currentLogFile = () => {
  const day = new Date().toISOString().slice(0, 10);
  return path.join(LOG_DIR, `security-${day}.log`);
};

const audit = (event, details = {}) => {
  try {
    ensureLogDir();
    const record = {
      timestamp: new Date().toISOString(),
      event,
      ...details
    };
    fs.appendFileSync(currentLogFile(), `${JSON.stringify(record)}\n`, 'utf8');
  } catch (err) {
    console.error('Failed to write audit log:', err.message);
  }
};

const pruneOldAuditLogs = () => {
  try {
    if (!fs.existsSync(LOG_DIR)) return;
    const cutoff = Date.now() - RETENTION_MS;
    for (const entry of fs.readdirSync(LOG_DIR)) {
      if (!entry.endsWith('.log')) continue;
      const fullPath = path.join(LOG_DIR, entry);
      try {
        const stat = fs.statSync(fullPath);
        if (stat.isFile() && stat.mtimeMs < cutoff) {
          fs.unlinkSync(fullPath);
        }
      } catch (err) {
        console.error(`Failed to prune audit log ${entry}:`, err.message);
      }
    }
  } catch (err) {
    console.error('Failed to prune audit logs:', err.message);
  }
};

const startAuditRetention = () => {
  ensureLogDir();
  pruneOldAuditLogs();
  if (retentionTimer) return;
  retentionTimer = setInterval(pruneOldAuditLogs, 24 * 60 * 60 * 1000);
  if (typeof retentionTimer.unref === 'function') retentionTimer.unref();
};

module.exports = {
  audit,
  pruneOldAuditLogs,
  startAuditRetention,
  AUDIT_LOG_RETENTION_DAYS: RETENTION_DAYS
};

/**
 * Encryption Key Migration Script
 * Use this to re-encrypt data if you are rotating your ENCRYPTION_KEY
 * or if data was previously encrypted with an insecure/missing key.
 * 
 * Usage: 
 * 1. Set OLD_ENCRYPTION_KEY and NEW_ENCRYPTION_KEY in your env.
 * 2. Run: node migration_encryption.js
 */

const { Pool } = require('pg');
const crypto = require('crypto');

const OLD_KEY_RAW = process.env.OLD_ENCRYPTION_KEY;
const NEW_KEY_RAW = process.env.NEW_ENCRYPTION_KEY || process.env.ENCRYPTION_KEY;

if (!OLD_KEY_RAW || !NEW_KEY_RAW) {
  console.error('Error: OLD_ENCRYPTION_KEY and NEW_ENCRYPTION_KEY must be set.');
  process.exit(1);
}

const OLD_KEY = Buffer.from(OLD_KEY_RAW, 'utf8');
const NEW_KEY = Buffer.from(NEW_KEY_RAW, 'utf8');
const IV_LENGTH = 12;

function decrypt(text, key) {
  try {
    const [ivHex, authTagHex, encryptedHex] = text.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  } catch (err) {
    return null;
  }
}

function encrypt(text, key) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    
    // 1. Migrate Bots
    const bots = await client.query('SELECT id, encrypted_bot_token, encrypted_env_vars FROM bots');
    console.log(`Checking ${bots.rowCount} bots...`);
    for (const bot of bots.rows) {
      const token = decrypt(bot.encrypted_bot_token, OLD_KEY);
      const envVars = bot.encrypted_env_vars ? decrypt(bot.encrypted_env_vars, OLD_KEY) : null;
      
      if (token) {
        const newToken = encrypt(token, NEW_KEY);
        const newEnvVars = envVars ? encrypt(envVars, NEW_KEY) : null;
        await client.query(
          'UPDATE bots SET encrypted_bot_token = $1, encrypted_env_vars = $2 WHERE id = $3',
          [newToken, newEnvVars, bot.id]
        );
      }
    }

    // 2. Migrate AI Keys
    const aiKeys = await client.query('SELECT id, encrypted_key FROM user_ai_keys');
    console.log(`Checking ${aiKeys.rowCount} AI keys...`);
    for (const key of aiKeys.rows) {
      const val = decrypt(key.encrypted_key, OLD_KEY);
      if (val) {
        const newVal = encrypt(val, NEW_KEY);
        await client.query('UPDATE user_ai_keys SET encrypted_key = $1 WHERE id = $2', [newVal, key.id]);
      }
    }

    await client.query('COMMIT');
    console.log('Migration complete.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();

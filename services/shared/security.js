const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const argon2 = require('argon2');
const { z } = require('zod');

// AES-256-GCM Encryption Helpers.
// The key must be supplied by the environment. There is NO fallback.
// Starting a service with a missing/weak key is a critical security failure.
const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;

if (!ENCRYPTION_KEY) {
  throw new Error(
    'FATAL: ENCRYPTION_KEY is required. Set a 32-character secret in the environment before starting any Botnoob service.'
  );
}

if (Buffer.byteLength(ENCRYPTION_KEY, 'utf8') !== 32) {
  throw new Error(
    `FATAL: ENCRYPTION_KEY must be exactly 32 bytes for AES-256-GCM (received ${Buffer.byteLength(ENCRYPTION_KEY, 'utf8')}).`
  );
}

const encryptionKey = Buffer.from(ENCRYPTION_KEY, 'utf8');
const IV_LENGTH = 12;

/**
 * Encrypts text using AES-256-GCM.
 * Format: iv:authTag:encryptedText
 */
function encrypt(text) {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv('aes-256-gcm', encryptionKey, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

/**
 * Decrypts text using AES-256-GCM.
 */
function decrypt(text) {
  const [ivHex, authTagHex, encryptedHex] = text.split(':');
  if (!ivHex || !authTagHex || !encryptedHex) {
    throw new Error('Invalid encrypted text format');
  }
  const iv = Buffer.from(ivHex, 'hex');
  const authTag = Buffer.from(authTagHex, 'hex');
  const decipher = crypto.createDecipheriv('aes-256-gcm', encryptionKey, iv);
  decipher.setAuthTag(authTag);
  let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

// Security Middleware Configuration
const securityMiddleware = (app) => {
  app.set('trust proxy', 1);
  app.use(helmet());
  app.use(cookieParser());
  
  const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost,http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.use(cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl) 
      // or if origin is in the allowlist
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token']
  }));

  // Generic Rate Limiter
  const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 300, // 300 requests per minute
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => {
      const path = req.originalUrl || req.url || '';
      return path === '/health' || path.startsWith('/health?') || path.includes('/logs');
    },
    message: 'Too many requests from this IP, please try again shortly.'
  });
  app.use(limiter);
};

// Auth Rate Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many login attempts, please try again after 15 minutes'
});

// JWT Helpers
const generateTokens = (user) => {
  const accessToken = jwt.sign(
    { id: user.id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET || 'access-secret',
    { expiresIn: '15m' }
  );
  const refreshToken = jwt.sign(
    { id: user.id },
    process.env.REFRESH_TOKEN_SECRET || 'refresh-secret',
    { expiresIn: '7d' }
  );
  return { accessToken, refreshToken };
};

const verifyToken = (token, secret) => {
  return jwt.verify(token, secret);
};

/**
 * Validates a Cloudflare Turnstile token.
 * Fails closed if the secret key is missing.
 */
async function verifyTurnstile(token, remoteIp) {
  const secret = (process.env.TURNSTILE_SECRET_KEY || '').trim();

  if (!secret) {
    if (process.env.TURNSTILE_BYPASS === 'true') {
      console.warn('TURNSTILE_BYPASS=true: skipping Turnstile verification. Never use this in production.');
      return true;
    }
    console.error('TURNSTILE_SECRET_KEY is not configured; rejecting Turnstile verification.');
    return false;
  }

  if (!token || typeof token !== 'string') return false;

  const body = new URLSearchParams({
    secret,
    response: token
  });
  if (remoteIp) body.set('remoteip', remoteIp);

  try {
    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: AbortSignal.timeout(5000)
      }
    );

    if (!response.ok) {
      console.error(`Turnstile verification returned HTTP ${response.status}`);
      return false;
    }

    const result = await response.json();
    if (result.success !== true) {
      console.warn('Turnstile rejected token:', (result['error-codes'] || []).join(', ') || 'unknown reason');
      return false;
    }

    return true;
  } catch (err) {
    console.error('Turnstile verification failed:', err.message);
    return false;
  }
}

module.exports = {
  encrypt,
  decrypt,
  securityMiddleware,
  authLimiter,
  generateTokens,
  verifyToken,
  verifyTurnstile,
  argon2,
  z
};

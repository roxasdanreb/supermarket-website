import products from './products.json';

const CREDENTIALS_KEY = 'shopnest_admin_demo_credentials';
const SESSION_KEY = 'shopnest_admin_demo_session';
const INVENTORY_KEY = 'shopnest_admin_demo_inventory';
const RESET_CODES_KEY = 'shopnest_admin_demo_reset_codes';
const ORDER_PREFIX = 'shopnest_orders_';
const PASSWORD_ITERATIONS = 120_000;
const RESET_CODE_LIFETIME = 15 * 60_000;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class AdminApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
  }
}

function assertAdminEnvironment() {
  if (typeof window === 'undefined' || !window.localStorage || !window.sessionStorage) {
    throw new Error('Admin demo storage is unavailable in this browser.');
  }
  if (!window.crypto?.subtle) {
    throw new Error('Secure admin login requires HTTPS or localhost.');
  }
}

function readStoredJson(key, fallback, label, storage = localStorage) {
  let value;
  try {
    value = storage.getItem(key);
  } catch (error) {
    console.error(`Unable to read ${label}.`, error);
    throw new Error(`${label} could not be read in this browser.`);
  }
  if (value === null) return fallback;
  try {
    return JSON.parse(value);
  } catch (error) {
    console.error(`Saved ${label} is invalid.`, error);
    throw new Error(`Saved ${label} is invalid.`);
  }
}

function writeStoredJson(key, value, label) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Unable to save ${label}.`, error);
    throw new Error(`${label} could not be saved in this browser.`);
  }
}

function readCredentials() {
  const saved = readStoredJson(CREDENTIALS_KEY, null, 'admin credentials');
  if (saved === null) return null;
  if (!saved || typeof saved.email !== 'string'
    || typeof saved.salt !== 'string' || typeof saved.hash !== 'string'
    || saved.iterations !== PASSWORD_ITERATIONS) {
    throw new Error('Saved admin credentials are invalid. Clear this browser’s demo admin setup and try again.');
  }
  return saved;
}

function encodeBytes(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function decodeBytes(value) {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

async function derivePasswordHash(password, salt) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits'],
  );
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt,
    iterations: PASSWORD_ITERATIONS,
    hash: 'SHA-256',
  }, key, 256);
  return new Uint8Array(bits);
}

function matchesBytes(first, second) {
  if (first.length !== second.length) return false;
  let difference = 0;
  for (let index = 0; index < first.length; index++) difference |= first[index] ^ second[index];
  return difference === 0;
}

function establishSession(email) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ email }));
  } catch (error) {
    console.error('Unable to save the demo admin session.', error);
    throw new Error('The admin session could not be saved in this browser.');
  }
}

function requireAdminSession() {
  assertAdminEnvironment();
  const credentials = readCredentials();
  const session = readStoredJson(SESSION_KEY, null, 'admin session', sessionStorage);
  if (!credentials || !session || session.email !== credentials.email) {
    throw new AdminApiError('Sign in with the browser demo admin account to continue.', 401);
  }
  return credentials;
}

export async function getAdminSession() {
  assertAdminEnvironment();
  const credentials = readCredentials();
  const session = readStoredJson(SESSION_KEY, null, 'admin session', sessionStorage);
  const authenticated = Boolean(credentials && session && session.email === credentials.email);
  return {
    configured: Boolean(credentials),
    authenticated,
    ...(authenticated ? { email: credentials.email } : {}),
  };
}

export async function setupAdmin(email, password) {
  assertAdminEnvironment();
  if (readCredentials()) throw new AdminApiError('A demo admin account is already set up in this browser.', 409);
  const normalizedEmail = email.trim().toLowerCase();
  if (!emailPattern.test(normalizedEmail)) throw new Error('Enter a valid admin email address.');
  if (password.length < 6 || password.length > 256) {
    throw new Error('Choose an admin password between 6 and 256 characters for this browser demo.');
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await derivePasswordHash(password, salt);
  writeStoredJson(CREDENTIALS_KEY, {
    email: normalizedEmail,
    salt: encodeBytes(salt),
    hash: encodeBytes(hash),
    iterations: PASSWORD_ITERATIONS,
  }, 'demo admin credentials');
  establishSession(normalizedEmail);
  return { email: normalizedEmail };
}

export async function signInAdmin(email, password) {
  assertAdminEnvironment();
  const credentials = readCredentials();
  const normalizedEmail = email.trim().toLowerCase();
  if (!credentials || credentials.email !== normalizedEmail || password.length > 256) {
    throw new AdminApiError('Admin email or password is incorrect.', 401);
  }
  const suppliedHash = await derivePasswordHash(password, decodeBytes(credentials.salt));
  if (!matchesBytes(suppliedHash, decodeBytes(credentials.hash))) {
    throw new AdminApiError('Admin email or password is incorrect.', 401);
  }
  establishSession(credentials.email);
  return { email: credentials.email };
}

function readInventory() {
  const inventory = readStoredJson(INVENTORY_KEY, {}, 'demo inventory');
  if (!inventory || typeof inventory !== 'object' || Array.isArray(inventory)) {
    throw new Error('Saved demo inventory is invalid.');
  }
  return inventory;
}

function getLocalOrders() {
  const orders = [];
  for (let index = 0; index < localStorage.length; index++) {
    const key = localStorage.key(index);
    if (!key || !key.startsWith(ORDER_PREFIX)) continue;
    const savedOrders = readStoredJson(key, [], 'order history');
    if (!Array.isArray(savedOrders)) throw new Error('Saved order history is invalid.');
    for (const order of savedOrders) {
      if (!order || typeof order.id !== 'string'
        || typeof order.createdAt !== 'string' || !Number.isFinite(Date.parse(order.createdAt))
        || !Number.isFinite(order.total) || order.total < 0
        || !Array.isArray(order.items)
        || !order.items.every((item) => item && Number.isInteger(item.qty) && item.qty > 0
          && Number.isFinite(item.price) && item.price >= 0)) {
        throw new Error('Saved order history contains an invalid order.');
      }
      orders.push(order);
    }
  }
  return orders.sort((first, second) => Date.parse(second.createdAt) - Date.parse(first.createdAt));
}

export async function getAdminOverview() {
  requireAdminSession();
  const inventory = readInventory();
  const allOrders = getLocalOrders();
  const todayKey = dateKey(new Date());
  const todaysOrders = allOrders.filter((order) => (
    dateKey(new Date(order.createdAt)) === todayKey
  ));
  return {
    orders: {
      count: allOrders.length,
      todayCount: todaysOrders.length,
      todaySales: todaysOrders.reduce((total, order) => total + order.total, 0),
      recent: allOrders.slice(0, 10).map((order) => ({
        id: order.id,
        createdAt: order.createdAt,
        total: order.total,
        itemCount: order.items.reduce((count, item) => count + (Number(item.qty) || 0), 0),
      })),
    },
    lowStockThreshold: 5,
    expiryWindowDays: 7,
    products: products.map((product) => ({
      ...product,
      stock: inventory[product.id]?.stock ?? null,
      expiresAt: inventory[product.id]?.expiresAt || null,
    })),
  };
}

export async function saveAdminInventory(fields) {
  requireAdminSession();
  const productId = Number(fields.productId);
  const stock = Number(fields.stock);
  if (!Number.isInteger(productId) || !products.some((product) => product.id === productId)) {
    throw new Error('Choose a valid product from the catalog.');
  }
  if (!Number.isInteger(stock) || stock < 0 || stock > 1_000_000) {
    throw new Error('Enter a whole-number stock count between 0 and 1,000,000.');
  }
  const expiresAt = fields.expiresAt || '';
  const parsedExpiry = expiresAt ? new Date(`${expiresAt}T00:00:00Z`) : null;
  if (expiresAt && (!/^\d{4}-\d{2}-\d{2}$/.test(expiresAt)
    || !Number.isFinite(parsedExpiry.getTime())
    || parsedExpiry.toISOString().slice(0, 10) !== expiresAt)) {
    throw new Error('Enter a valid expiry date.');
  }
  const inventory = readInventory();
  inventory[productId] = { stock, expiresAt };
  writeStoredJson(INVENTORY_KEY, inventory, 'demo inventory');
  return { productId, stock, expiresAt: expiresAt || null };
}

function readResetCodes() {
  const codes = readStoredJson(RESET_CODES_KEY, {}, 'demo recovery codes');
  if (!codes || typeof codes !== 'object' || Array.isArray(codes)) {
    throw new Error('Saved demo recovery data is invalid.');
  }
  return codes;
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

async function hashResetCode(code) {
  return new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code)));
}

export async function issuePasswordResetCode(email) {
  requireAdminSession();
  const normalizedEmail = email.trim().toLowerCase();
  if (!emailPattern.test(normalizedEmail)) throw new Error('Enter a valid account email address.');
  const randomBytes = crypto.getRandomValues(new Uint8Array(32));
  const code = encodeBytes(randomBytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  const codes = readResetCodes();
  codes[normalizedEmail] = {
    hash: encodeBytes(await hashResetCode(code)),
    expiresAt: Date.now() + RESET_CODE_LIFETIME,
  };
  writeStoredJson(RESET_CODES_KEY, codes, 'demo recovery code');
  return { code, expiresInMinutes: RESET_CODE_LIFETIME / 60_000 };
}

export async function verifyPasswordResetCode(email, code) {
  assertAdminEnvironment();
  const normalizedEmail = email.trim().toLowerCase();
  const codes = readResetCodes();
  const entry = codes[normalizedEmail];
  if (!entry || !Number.isFinite(entry.expiresAt) || entry.expiresAt <= Date.now()) {
    delete codes[normalizedEmail];
    writeStoredJson(RESET_CODES_KEY, codes, 'demo recovery code');
    throw new Error('That recovery code is invalid or expired. Ask staff for a new code.');
  }
  const suppliedHash = await hashResetCode(code);
  if (!matchesBytes(suppliedHash, decodeBytes(entry.hash))) {
    throw new Error('That recovery code is invalid or expired. Ask staff for a new code.');
  }
  delete codes[normalizedEmail];
  writeStoredJson(RESET_CODES_KEY, codes, 'demo recovery code');
  return { verified: true };
}

export async function signOutAdmin() {
  assertAdminEnvironment();
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error('Unable to clear the demo admin session.', error);
    throw new Error('The admin session could not be cleared in this browser.');
  }
}

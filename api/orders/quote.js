import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';

function jsonError(response, status, message) {
  response.setHeader('Cache-Control', 'no-store');
  response.status(status).json({ error: message });
}

function parseForm(body) {
  const values = new Map();
  for (const pair of body.split('&')) {
    if (!pair) continue;
    const separator = pair.indexOf('=');
    const key = decodeURIComponent(separator >= 0 ? pair.slice(0, separator).replace(/\+/g, ' ') : pair);
    const value = decodeURIComponent(separator >= 0 ? pair.slice(separator + 1).replace(/\+/g, ' ') : '');
    if (values.has(key)) throw new Error('Request contains duplicate fields.');
    values.set(key, value);
  }
  return values;
}

export default function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    jsonError(response, 405, 'Use POST for this endpoint.');
    return;
  }

  const contentType = request.headers['content-type'] || '';
  if (!contentType.toLowerCase().startsWith('application/x-www-form-urlencoded')) {
    jsonError(response, 415, 'Checkout data must be form encoded.');
    return;
  }

  try {
    const body = typeof request.body === 'string'
      ? request.body
      : Buffer.isBuffer(request.body)
        ? request.body.toString('utf8')
        : new URLSearchParams(request.body || {}).toString();
    if (Buffer.byteLength(body, 'utf8') > 16384) {
      jsonError(response, 400, 'Checkout request is too large.');
      return;
    }

    const form = parseForm(body);
    const name = (form.get('name') || '').trim();
    const phone = (form.get('phone') || '').trim();
    const address = (form.get('address') || '').trim();
    if (!name || !address) {
      jsonError(response, 400, 'Enter your name and delivery address.');
      return;
    }

    const entries = (form.get('items') || '').split(',');
    if (!entries[0]) {
      jsonError(response, 400, 'Add at least one item to the cart.');
      return;
    }
    if (entries.length > 100) {
      jsonError(response, 400, 'The order contains too many different products.');
      return;
    }

    const catalog = JSON.parse(readFileSync(resolve(process.cwd(), 'src/products.json'), 'utf8'));
    const productsById = new Map(catalog.map((product) => [product.id, product]));
    const seen = new Set();
    const items = [];
    let total = 0;

    for (const entry of entries) {
      const parts = entry.split(':');
      if (parts.length !== 2 || !/^\d+$/.test(parts[0]) || !/^\d+$/.test(parts[1])) {
        jsonError(response, 400, 'Cart items have an invalid format.');
        return;
      }
      const id = Number(parts[0]);
      const qty = Number(parts[1]);
      const product = productsById.get(id);
      if (!product) {
        jsonError(response, 400, 'A cart item is no longer available.');
        return;
      }
      if (seen.has(id)) {
        jsonError(response, 400, 'An order cannot contain duplicate product lines.');
        return;
      }
      if (!Number.isInteger(qty) || qty < 1 || qty > 99) {
        jsonError(response, 400, 'Cart item quantities must be from 1 to 99.');
        return;
      }
      seen.add(id);
      items.push({ ...product, qty });
      total += product.price * qty;
    }

    response.setHeader('Cache-Control', 'no-store');
    response.status(200).json({
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      status: 'received',
      total: Math.round(total * 100) / 100,
      customer: { name, phone, address },
      paymentMethod: 'cash_on_delivery',
      items,
    });
  } catch (error) {
    if (error instanceof URIError) {
      jsonError(response, 400, 'Request contains invalid form encoding.');
      return;
    }
    console.error('ShopNest checkout failed:', error);
    jsonError(response, 500, 'Checkout could not be processed.');
  }
}

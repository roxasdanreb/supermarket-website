import assert from 'node:assert/strict';
import test from 'node:test';
import { getOrderTracking, synchronizeOrderProgress } from './orderProgress.js';

const order = {
  id: 'SN-TEST',
  createdAt: new Date(0).toISOString(),
  status: 'received',
};

test('automatically advances order status and route position over the demo timeline', () => {
  assert.equal(getOrderTracking(order, 0).status, 'received');
  assert.equal(getOrderTracking(order, 15_000).status, 'preparing');

  const delivery = getOrderTracking(order, 45_000);
  assert.equal(delivery.status, 'out_for_delivery');
  assert.equal(delivery.routeProgress, 0);

  assert.equal(getOrderTracking(order, 90_000).routeProgress, 0.5);
  assert.equal(getOrderTracking(order, 135_000).status, 'delivered');
  assert.equal(getOrderTracking(order, 135_000).routeProgress, 1);
});

test('synchronizes saved statuses without moving an order backward', () => {
  const orders = [
    order,
    { ...order, id: 'SN-MANUAL', status: 'out_for_delivery' },
  ];
  const result = synchronizeOrderProgress(orders, 15_000);

  assert.equal(result.changed, true);
  assert.deepEqual(result.orders.map((entry) => entry.status), ['preparing', 'out_for_delivery']);
});

test('keeps saved status when the order timestamp is unavailable', () => {
  const result = getOrderTracking({ status: 'preparing', createdAt: 'invalid' }, 100_000);

  assert.equal(result.status, 'preparing');
  assert.equal(result.stageIndex, 1);
  assert.equal(result.remainingMs, null);
});

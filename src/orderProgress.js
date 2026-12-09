export const ORDER_STAGES = [
  ['received', 'Order received', 'Your order has been saved.'],
  ['preparing', 'Preparing your order', 'Your groceries are being prepared in this demo.'],
  ['out_for_delivery', 'Out for delivery', 'The demo courier is moving toward your delivery address.'],
  ['delivered', 'Delivered', 'The demo delivery has been completed.'],
];

const ORDER_STAGE_DURATIONS = [15_000, 30_000, 90_000];
const DELIVERY_START_TIME = ORDER_STAGE_DURATIONS[0] + ORDER_STAGE_DURATIONS[1];
const DELIVERY_END_TIME = DELIVERY_START_TIME + ORDER_STAGE_DURATIONS[2];

export function getOrderStageIndex(status) {
  return ORDER_STAGES.findIndex(([key]) => key === status);
}

export function getOrderStatusLabel(status) {
  return ORDER_STAGES.find(([key]) => key === status)?.[1] || 'Status unavailable';
}

export function getOrderTracking(order, now = Date.now()) {
  const savedStage = getOrderStageIndex(order?.status);
  const createdAt = Date.parse(order?.createdAt || '');

  if (!Number.isFinite(createdAt)) {
    return {
      status: savedStage >= 0 ? ORDER_STAGES[savedStage][0] : '',
      stageIndex: savedStage,
      routeProgress: savedStage === ORDER_STAGES.length - 1 ? 1 : 0,
      remainingMs: null,
    };
  }

  const elapsed = Math.max(0, now - createdAt);
  const elapsedStage = elapsed < ORDER_STAGE_DURATIONS[0]
    ? 0
    : elapsed < DELIVERY_START_TIME
      ? 1
      : elapsed < DELIVERY_END_TIME
        ? 2
        : ORDER_STAGES.length - 1;
  const stageIndex = Math.max(elapsedStage, savedStage);
  const status = ORDER_STAGES[stageIndex][0];
  const routeProgress = stageIndex === ORDER_STAGES.length - 1
    ? 1
    : stageIndex === 2
      ? Math.min(1, Math.max(0, (elapsed - DELIVERY_START_TIME) / ORDER_STAGE_DURATIONS[2]))
      : 0;

  return {
    status,
    stageIndex,
    routeProgress,
    remainingMs: Math.max(0, DELIVERY_END_TIME - elapsed),
  };
}

export function synchronizeOrderProgress(orders, now = Date.now()) {
  let changed = false;
  const updatedOrders = orders.map((order) => {
    const status = getOrderTracking(order, now).status;
    if (!status || order.status === status) return order;
    changed = true;
    return { ...order, status };
  });

  return { orders: updatedOrders, changed };
}

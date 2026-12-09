import React from 'react';

const routePoints = [
  [126, 296],
  [448, 180],
  [660, 228],
  [690, 172],
];

function getCourierPosition(progress) {
  const segmentLengths = routePoints.slice(1).map((point, index) => {
    const previous = routePoints[index];
    return Math.hypot(point[0] - previous[0], point[1] - previous[1]);
  });
  const totalLength = segmentLengths.reduce((total, length) => total + length, 0);
  let distance = totalLength * Math.min(1, Math.max(0, progress));

  for (let index = 0; index < segmentLengths.length; index += 1) {
    const length = segmentLengths[index];
    if (distance <= length || index === segmentLengths.length - 1) {
      const start = routePoints[index];
      const end = routePoints[index + 1];
      const fraction = length ? distance / length : 0;
      const angle = Math.atan2(end[1] - start[1], end[0] - start[0]) * (180 / Math.PI);
      return {
        x: start[0] + (end[0] - start[0]) * fraction,
        y: start[1] + (end[1] - start[1]) * fraction,
        angle,
      };
    }
    distance -= length;
  }

  return { x: routePoints[0][0], y: routePoints[0][1], angle: 0 };
}

export default function DeliveryMap({ address, progress, status, remainingMs }) {
  const courier = getCourierPosition(progress);
  const arrivalLabel = status === 'delivered'
    ? 'Delivery completed'
    : remainingMs == null
      ? 'Arrival time unavailable'
      : `About ${Math.max(1, Math.ceil(remainingMs / 60_000))} min`;

  return (
    <section className="tracking-map-card" aria-labelledby="tracking-map-title">
      <header className="tracking-map-heading">
        <div>
          <h4 id="tracking-map-title">Delivery map</h4>
          <p>Courier location updates automatically in this demo.</p>
        </div>
        <span className="tracking-map-live"><span aria-hidden="true" />Demo route</span>
      </header>
      <div className="tracking-map-frame">
        <svg className="tracking-map-svg" viewBox="0 0 860 360" role="img" aria-labelledby="delivery-map-title delivery-map-description">
          <title id="delivery-map-title">Illustrative ShopNest delivery route</title>
          <desc id="delivery-map-description">A simulated courier moves along a drawn street route toward the delivery address.</desc>
          <rect x="5" y="5" width="850" height="350" rx="48" fill="#EBDDBA" />
          <path d="M35 116 194 62 224 151 184 167 199 241 80 284Z" fill="#526149" />
          <path d="m231 61 121-37 40 136-122 43Z" fill="#526149" />
          <path d="m205 292 88-35 22 58-82 31Z" fill="#526149" />
          <path d="m326 236 86-31 25 61-30 10-7-19-60 22Z" fill="#526149" />
          <path d="m520 121 132 19-9 49-131-20Z" fill="#526149" />
          <path d="m657 76 74 11-16 112-66-8Z" fill="#526149" />
          <path d="m541 235 95 14-9 61-43-7-5 34-57-10Z" fill="#526149" />
          <path d="M33 332 449 180l398 92M394 21l55 159 43 159M738 58l-28 278M507 173l208 38" fill="none" stroke="#526149" strokeWidth="8" />
          <path d="M126 296 448 180l212 48 30-56" fill="none" stroke="#F0E1BF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="9 10" />
          <g transform="translate(690 114)" aria-hidden="true">
            <path d="M0 26S-16 8-16-3a16 16 0 1 1 32 0c0 11-16 29-16 29Z" fill="#526149" stroke="#F8F5EA" strokeWidth="3" />
            <circle cy="-3" r="5" fill="#F8F5EA" />
          </g>
          <g className="tracking-courier-marker" transform={`translate(${courier.x} ${courier.y}) rotate(${courier.angle})`} role="img" aria-label="Simulated courier location">
            <circle r="23" fill="#526149" stroke="#F8F5EA" strokeWidth="3" />
            <path d="M-12 5h17l5-7h5l4 7h3M-7 5a4 4 0 1 0 8 0m8 0a4 4 0 1 0 8 0M-5-3h10l4 8" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
        <div className="tracking-map-legend" aria-hidden="true">
          <span><i className="tracking-map-store-dot" />ShopNest store</span>
          <span><i className="tracking-map-destination-dot" />Delivery address</span>
        </div>
      </div>
      <div className="tracking-map-destination">
        <span>Delivering to</span>
        <strong>{address || 'Address saved with your order'}</strong>
        <p><span>Estimated arrival</span><strong>{arrivalLabel}</strong></p>
      </div>
      <p className="tracking-map-disclaimer">Illustrative map only. Live courier GPS and real street routing are not connected.</p>
    </section>
  );
}

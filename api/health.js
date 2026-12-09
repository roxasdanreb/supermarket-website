export default function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.status(405).json({ error: 'Use GET for this endpoint.' });
    return;
  }

  response.setHeader('Cache-Control', 'no-store');
  response.status(200).json({ status: 'ok' });
}

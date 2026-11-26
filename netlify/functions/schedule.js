// Netlify function: fetches the schedule Apps Script on the server.
// The visitor's browser never talks to Google, so their Google login cannot affect it.
const SCHEDULE_URL = 'https://script.google.com/macros/s/AKfycbyQ7Ihm9pbF-c6_sfh5m1CZdcLU6sShLT4HLxazuEMJFE3f2sOll5kfxJ4uPkpX1k6lWA/exec';

exports.handler = async (event) => {
  try {
    const query = new URLSearchParams(event.queryStringParameters || {}).toString();
    const upstream = await fetch(`${SCHEDULE_URL}?${query}`);
    const text = await upstream.text();
    return {
      statusCode: upstream.status,
      headers: { 'Content-Type': 'application/javascript' },
      body: text,
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { 'Content-Type': 'application/javascript' },
      body: '/* schedule fetch failed */',
    };
  }
};

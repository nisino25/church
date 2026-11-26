// Schedule Apps Script web app (same URL as src/views/Home.vue baseUrl)
const SCHEDULE_URL = 'https://script.google.com/macros/s/AKfycbyQ7Ihm9pbF-c6_sfh5m1CZdcLU6sShLT4HLxazuEMJFE3f2sOll5kfxJ4uPkpX1k6lWA/exec';

module.exports = {
  devServer: {
    before(app) {
      // Local-only proxy: the request is made by the dev server, not the browser,
      // so the visitor's Google login cannot redirect it.
      app.get('/api/schedule', async (req, res) => {
        try {
          const query = new URLSearchParams(req.query).toString();
          const upstream = await fetch(`${SCHEDULE_URL}?${query}`);
          const text = await upstream.text();
          res.status(upstream.status).type('application/javascript').send(text);
        } catch (err) {
          res.status(502).type('application/javascript').send('/* schedule fetch failed */');
        }
      });
    },
  },
};

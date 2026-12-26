// Visitor's country for the "your local time" pill.
// Uses the country Vercel already attaches to every request
// (x-vercel-ip-country). Nothing is stored or logged.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  const h = name => {
    const v = req.headers[name];
    if (!v) return null;
    try { return decodeURIComponent(String(v)); } catch (e) { return String(v); }
  };
  res.status(200).json({
    country: h('x-vercel-ip-country'),
  });
};

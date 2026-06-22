const jwt = require('jsonwebtoken');

function preveriZeton(req, res, next) {
  const authHeader = req.headers['authorization'];

  if (!authHeader) {
    return res.status(401).json({ napaka: 'Manjka žeton' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const podatki = jwt.verify(token, process.env.JWT_SECRET);
    req.uporabnik = podatki;
    next();
  } catch (err) {
    return res.status(403).json({ napaka: 'Žeton ni veljaven' });
  }
}

module.exports = preveriZeton;
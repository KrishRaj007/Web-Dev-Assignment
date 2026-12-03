const mongoose = require('mongoose');

function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ message: 'Invalid product ID format' });
  }
  next();
}

function validateStockChange(req, res, next) {
  const { change } = req.body || {};
  if (typeof change !== 'number' || !Number.isFinite(change) || change === 0) {
    return res.status(400).json({ message: 'A non-zero numeric "change" value is required' });
  }
  next();
}

module.exports = { validateObjectId, validateStockChange };

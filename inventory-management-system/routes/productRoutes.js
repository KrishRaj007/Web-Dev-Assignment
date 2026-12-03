const express = require('express');
const Product = require('../models/Product');
const { validateObjectId, validateStockChange } = require('../middleware/validate');

const router = express.Router();

// POST /api/products - Create product
router.post('/', async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
});

// GET /api/products - Filtering, sorting & pagination
router.get('/', async (req, res, next) => {
  try {
    const { category, supplier, minPrice, maxPrice, search, sort, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (category) filter.category = new RegExp(`^${category}$`, 'i');
    if (supplier) filter.supplier = new RegExp(supplier, 'i');
    if (minPrice !== undefined || maxPrice !== undefined) {
      filter.price = {};
      if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
      if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
    }
    if (search) {
      const regex = new RegExp(search, 'i');
      filter.$or = [{ name: regex }, { sku: regex }];
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, parseInt(limit, 10) || 10);
    const skip = (pageNum - 1) * limitNum;

    const sortBy = sort ? sort.split(',').join(' ') : '-createdAt';

    const [total, products] = await Promise.all([
      Product.countDocuments(filter),
      Product.find(filter).sort(sortBy).skip(skip).limit(limitNum)
    ]);

    res.status(200).json({
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum) || 1,
      count: products.length,
      products
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/low-stock - Low-stock alert report
router.get('/low-stock', async (req, res, next) => {
  try {
    const lowStockItems = await Product.aggregate([
      { $match: { $expr: { $lte: ['$quantity', '$reorderLevel'] } } },
      {
        $addFields: {
          stockValue: { $multiply: ['$price', '$quantity'] },
          id: { $toString: '$_id' }
        }
      },
      { $sort: { quantity: 1 } }
    ]);

    res.status(200).json({
      count: lowStockItems.length,
      lowStockItems
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/summary - Category-wise inventory summary
router.get('/summary', async (req, res, next) => {
  try {
    const summary = await Product.aggregate([
      {
        $group: {
          _id: '$category',
          totalItems: { $sum: 1 },
          totalQuantity: { $sum: '$quantity' },
          totalStockValue: { $sum: { $multiply: ['$price', '$quantity'] } },
          avgPrice: { $avg: '$price' }
        }
      },
      { $sort: { totalStockValue: -1 } }
    ]);

    res.status(200).json({
      categories: summary.length,
      summary
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/products/:id - Get single product by ID
router.get('/:id', validateObjectId, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

// PUT /api/products/:id - Update product details
router.put('/:id', validateObjectId, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json(product);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/products/:id/stock - Safe stock increment/decrement
router.patch('/:id/stock', validateObjectId, validateStockChange, async (req, res, next) => {
  try {
    const { change } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.quantity + change < 0) {
      return res.status(400).json({
        message: `Insufficient stock: current quantity is ${product.quantity}, cannot apply change of ${change}`
      });
    }

    product.quantity += change;
    await product.save();

    res.status(200).json({
      message: 'Stock updated',
      product
    });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/products/:id - Delete product
router.delete('/:id', validateObjectId, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({ message: 'Product deleted', id: product.id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

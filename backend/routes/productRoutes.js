const express = require('express');
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.post('/', auth, async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

module.exports = router;
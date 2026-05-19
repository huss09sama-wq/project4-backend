const express = require('express')
const router = express.Router()
const Category = require('../models/Category')
const verifyToken = require('../middleware/verify-token')

router.get('/', verifyToken, async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user._id })
    res.status(200).json(categories)
  } catch (err) {
    res.status(500).json(err)
  }
})

router.post('/', verifyToken, async (req, res) => {
  try {
    req.body.user = req.user._id
    const newCategory = await Category.create(req.body)
    res.status(201).json(newCategory)
  } catch (err) {
    res.status(500).json(err)
  }
})

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    let userId;
    if (req.user && req.user.payload && req.user.payload._id) {
      userId = req.user.payload._id;
    } else if (req.user && req.user._id) {
      userId = req.user._id;
    }

    await Category.findOneAndDelete({ _id: req.params.id, user: userId });
    res.status(200).json({ message: 'Category Deleted' });
  } catch (err) {
    console.error("Error deleting category:", err);
    res.status(500).json({ error: err.message });
  }
});
module.exports = router
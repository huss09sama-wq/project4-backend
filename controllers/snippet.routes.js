const express = require('express');
const router = express.Router();
const Snippet = require('../models/Snippet');
const verifyToken = require('../middleware/verify-token');
const Category = require('../models/Category')

router.get('/', verifyToken, async (req, res) => {
  try {
    let userId;
    if (req.user && req.user.payload && req.user.payload._id) {
      userId = req.user.payload._id;
    } else if (req.user && req.user._id) {
      userId = req.user._id;
    }

    const snippets = await Snippet.find({ user: userId }).populate('category');
    res.status(200).json(snippets);
  } catch (err) {
    console.error("Error fetching snippets:", err);
    res.status(500).json({ error: err.message });
  } 
});


router.get('/:id', verifyToken, async (req, res) => {
  try {
    let userId;
    if (req.user && req.user.payload && req.user.payload._id) {
      userId = req.user.payload._id;
    } else if (req.user && req.user._id) {
      userId = req.user._id;
    }

    const snippet = await Snippet.findOne({ _id: req.params.id, user: userId }).populate('category');
    
    if (!snippet) {
      return res.status(404).json({ error: "Snippet not found or unauthorized" });
    }

    res.status(200).json(snippet);
  } catch (err) {
    console.error("Error fetching single snippet:", err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/', verifyToken, async (req, res) => {
  try {
    console.log("Current req.user object in POST:", req.user);

    let userId;
    if (req.user && req.user.payload && req.user.payload._id) {
      userId = req.user.payload._id;
    } else if (req.user && req.user._id) {
      userId = req.user._id;
    }

    if (!userId) {
      return res.status(401).json({ error: "User ID not found in token structure" });
    }

    req.body.user = userId;
    const newSnippet = await Snippet.create(req.body);
    res.status(201).json(newSnippet);
  } catch (err) {
    console.error("Error creating snippet:", err);
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', verifyToken, async (req, res) => {
  try {
    let userId;
    if (req.user && req.user.payload && req.user.payload._id) {
      userId = req.user.payload._id;
    } else if (req.user && req.user._id) {
      userId = req.user._id;
    }

    const updatedSnippet = await Snippet.findOneAndUpdate(
      { _id: req.params.id, user: userId },
      req.body,
      { new: true }
    );
    res.status(200).json(updatedSnippet);
  } catch (err) {
    console.error("Error updating snippet:", err);
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    let userId;
    if (req.user && req.user.payload && req.user.payload._id) {
      userId = req.user.payload._id;
    } else if (req.user && req.user._id) {
      userId = req.user._id;
    }

    await Snippet.findOneAndDelete({ _id: req.params.id, user: userId });
    res.status(200).json({ message: 'Snippet Deleted' });
  } catch (err) {
    console.error("Error deleting snippet:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
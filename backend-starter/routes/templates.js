// routes/templates.js
const express = require('express');
const router = express.Router();
const ResponseTemplate = require('../models/responseTemplate');

// Helper to extract variables
const extractVariables = (content) => {
  const matches = content.match(/\{\{([^}]+)\}\}/g) || [];
  const uniqueVars = [...new Set(matches.map(m => m.slice(2, -2).trim()))];
  return uniqueVars.map(name => ({ name, description: `Variable ${name}` }));
};

// Get all templates
router.get('/', async (req, res, next) => {
  try {
    const templates = await ResponseTemplate.find().sort({ createdAt: -1 });
    res.json(templates);
  } catch (error) {
    next(error);
  }
});

// Get a specific template by ID
router.get('/:id', async (req, res, next) => {
  try {
    const template = await ResponseTemplate.findOne({ id: req.params.id });
    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }
    res.json(template);
  } catch (error) {
    next(error);
  }
});

// Create a new template
router.post('/', async (req, res, next) => {
  try {
    const { name, category, content, isShared } = req.body;
    
    if (!name || !content) {
      return res.status(400).json({ message: 'Name and content are required' });
    }
    
    const id = `tmpl-${Date.now()}`;
    const variables = extractVariables(content);
    
    const newTemplate = new ResponseTemplate({
      id,
      name,
      category: category || 'General',
      content,
      variables,
      isShared: isShared || false
    });
    
    await newTemplate.save();
    res.status(201).json(newTemplate);
  } catch (error) {
    next(error);
  }
});

// Update a template
router.patch('/:id', async (req, res, next) => {
  try {
    const updates = req.body;
    const template = await ResponseTemplate.findOne({ id: req.params.id });
    
    if (!template) {
      return res.status(404).json({ message: 'Template not found' });
    }
    
    if (updates.name) template.name = updates.name;
    if (updates.category) template.category = updates.category;
    if (updates.content) {
      template.content = updates.content;
      template.variables = extractVariables(updates.content);
    }
    if (updates.isShared !== undefined) template.isShared = updates.isShared;
    
    await template.save();
    res.json(template);
  } catch (error) {
    next(error);
  }
});

// Delete a template
router.delete('/:id', async (req, res, next) => {
  try {
    const result = await ResponseTemplate.findOneAndDelete({ id: req.params.id });
    if (!result) {
      return res.status(404).json({ message: 'Template not found' });
    }
    res.json({ message: 'Template deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

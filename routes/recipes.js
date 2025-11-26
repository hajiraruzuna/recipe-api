const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Correct import (MATCHES your folder)
const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe
} = require('../Controllers/recipeController');

// Create recipe - protected
router.post('/', auth, createRecipe);

// Get all recipes - public
router.get('/', getAllRecipes);

// Get one recipe
router.get('/:id', getRecipeById);

// Update recipe - protected
router.put('/:id', auth, updateRecipe);

// Delete recipe - protected
router.delete('/:id', auth, deleteRecipe);

module.exports = router;

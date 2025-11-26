const Recipe = require("../models/recipe");
const mongoose = require("mongoose");

// Create new recipe
exports.createRecipe = async (req, res, next) => {
  try {
    const { title, ingredients, instructions, cookTimeMinutes, tags, difficulty } = req.body;

    if (!title || !ingredients || !instructions)
      return res.status(400).json({
        success: false,
        message: "title, ingredients & instructions are required",
      });

    const recipe = await Recipe.create({
      title,
      ingredients,
      instructions,
      cookTimeMinutes,
      tags,
      difficulty,
      createdBy: req.userId,
    });

    res.status(201).json({ success: true, data: recipe });
  } catch (err) {
    next(err);
  }
};

// Get all recipes
exports.getAllRecipes = async (req, res, next) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 });
    res.json({ success: true, data: recipes });
  } catch (err) {
    next(err);
  }
};

// Get single recipe by ID
exports.getRecipeById = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, message: "Invalid recipe ID" });

    const recipe = await Recipe.findById(id);

    if (!recipe)
      return res.status(404).json({ success: false, message: "Recipe not found" });

    res.json({ success: true, data: recipe });
  } catch (err) {
    next(err);
  }
};

// Update recipe
exports.updateRecipe = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, message: "Invalid recipe ID" });
    }

    const recipe = await Recipe.findById(id);
    if (!recipe)
      return res.status(404).json({ success: false, message: "Recipe not found" });

    if (recipe.createdBy.toString() !== req.userId)
      return res.status(403).json({ success: false, message: "Not authorized" });

    const updated = await Recipe.findByIdAndUpdate(id, req.body, { new: true });

    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// Delete recipe
exports.deleteRecipe = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ success: false, message: "Invalid recipe ID" });

    const recipe = await Recipe.findById(id);
    if (!recipe)
      return res.status(404).json({ success: false, message: "Recipe not found" });

    if (recipe.createdBy.toString() !== req.userId)
      return res.status(403).json({ success: false, message: "Not authorized" });

    await recipe.deleteOne();

    res.json({ success: true, message: "Recipe deleted successfully" });
  } catch (err) {
    next(err);
  }
};

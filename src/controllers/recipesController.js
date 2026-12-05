const storeModel = require("../models/storeModel");
const productModel = require("../models/productModel");
const recipeModel = require("../models/recipeModel");
const recipeMatcher = require("../services/recipeMatcher");
const grokService = require("../services/grokService");

function validateStore(storeId) {
  if (!storeId || !storeModel.isStoreId(storeId)) {
    const error = new Error("Выберите магазин из списка.");
    error.statusCode = 400;
    throw error;
  }
}

function getStores() {
  return storeModel.getStores();
}

function getProducts(storeId) {
  if (storeId) validateStore(storeId);
  return productModel.getProducts(storeId);
}

function getRecipes(storeId) {
  validateStore(storeId);
  return recipeMatcher.getMatches(recipeModel.getRecipes(storeId), productModel.getProducts(storeId).map((product) => product.id));
}

function generateRecipes(body) {
  return grokService.generateRecipes(body);
}

module.exports = { getStores, getProducts, getRecipes, generateRecipes };

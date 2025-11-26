const express = require('express');
const router = express.Router();
const { getAllMeals, 
    searchMealsByName, 
    getMealsByCategory, 
    getAllCategories,
    getRandomMeal,
    getMealById } = require('../controller/meal-controller');
//Routes to get all meals
router.get('/allmeals',getAllMeals);
router.get('/searchname', searchMealsByName);
router.get('/mealsbycategory', getMealsByCategory);
router.get('/categories', getAllCategories);
router.get('/randommeal', getRandomMeal);
router.get('/mealbyid', getMealById);

module.exports = router;
const NodeCache = require('node-cache');
const axios = require('axios');

//cache setup
const cache = new NodeCache({ stdTTL: 3600, checkperiod: 600, maxKeys: 100 });

//.env variable can also be used here for BASE_API_URL
const BASE_API_URL = 'https://www.themealdb.com/api/json/v1/1';

// Helper function to fetch from API with caching
const fetchWithCache = async (key, url) => {
  const cachedData = cache.get(key);
  if (cachedData) {
    console.log(`Cache hit for key: ${key}`);
    //console.log(cachedData);
    return cachedData;
  }

  console.log(`Cache miss for key: ${key}. Fetching from API...`);
  const response = await axios.get(url);
  cache.set(key, response.data);
  return response.data;
};

//all data (used for testing purposes)
const getAllMeals = async (req, res) => {
    // Logic to fetch all meals through API
    const response = await fetch(`${BASE_API_URL}/search.php?s=`);
    const data = await response.json();
    res.json(data);
}

//search by name
const searchMealsByName = async (req, res) => {
    const { name } = req.query;
    //console.log(name);
    if (!name)
        return res.status(400).json({ error: 'Name is Required' });

    const data = await fetchWithCache(`search_${name}`, `${BASE_API_URL}/search.php?s=${name}`);
    //const jsonData = await data.json();
    if (!data.meals)
        return res.status(404).json({ error: 'No Meals Found' });
    res.json(data);
}

//meals by category
const getMealsByCategory = async (req, res) => {
    const { category } = req.query;
    if (!category)
        return res.status(400).json({ error: 'Category is Required' });

    const data = await fetchWithCache(`category_${category}`,`${BASE_API_URL}/filter.php?c=${category}`);
    
    if (!data.meals)
        return res.status(404).json({ error: 'No Meals Found' });
    res.json(data);
}

//get all categories
const getAllCategories = async (req, res) => {
    const data = await fetchWithCache('all_categories', `${BASE_API_URL}/categories.php`);
    //const jsonData = await data.json();
    if (!data.categories)
        return res.status(500).json({ error: 'Internal Server Error' }); 
    res.json(data);
}

//get random meal
const getRandomMeal = async (req, res) => {
    const data = await fetch(`${BASE_API_URL}/random.php`);
    const jsonData = await data.json();
    if (!jsonData.meals)
        return res.status(500).json({ error: 'Internal Server Error' });
    res.json(jsonData);
}

//get meal by id (not used in frontend but implemented for completeness)
const getMealById = async (req, res) => {
    const { id } = req.query;
    if (!id)
        return res.status(400).json({ error: 'ID is Required' });
    const data = await fetch(`${BASE_API_URL}/lookup.php?i=${id}`);
    const jsonData = await data.json();
    if (!jsonData.meals)
        return res.status(404).json({ error: 'No Meal Found' });
    res.json(jsonData);
}

//exporting all controller functions
module.exports = { getAllMeals, searchMealsByName, getMealsByCategory, getAllCategories, getRandomMeal, getMealById };
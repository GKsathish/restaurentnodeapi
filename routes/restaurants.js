const express = require('express');
const router = express.Router();
const { getAllRestaurants, getRestaurantById, getByBorough, getByCuisine } = require('../controllers/restaurantController');

// Get all restaurants
router.get('/', getAllRestaurants);

// Get restaurant by ID
router.get('/:id', getRestaurantById);

// Get restaurants by borough
router.get('/borough/:borough', getByBorough);

// Get restaurants by cuisine
router.get('/cuisine/:cuisine', getByCuisine);

module.exports = router;

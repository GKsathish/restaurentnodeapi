const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  name: String,
  restaurant_id: String,
  borough: String,
  cuisine: String,
  address: {
    building: String,
    coord: [Number],
    street: String,
    zipcode: String
  },
  grades: [{
    date: Date,
    grade: String,
    score: Number
  }]
}, { collection: 'first', strict: false });

module.exports = mongoose.model('Restaurant', restaurantSchema);

const Listing = require('../models/listingModel');

// Create listing
const createListing = async (req, res) => {
  try {
    const { title, description, price, location, amenities } = req.body;
    const images = req.files ? req.files.map(file => file.path) : [];

    const listing = await Listing.create({
      title,
      description,
      price,
      location,
      amenities: amenities ? amenities.split(',') : [],
      images,
      host: req.user.id,
    });

    res.status(201).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all listings (with optional search/filter)
const getListings = async (req, res) => {
  try {
    const { location, minPrice, maxPrice } = req.query;
    let filter = {};

    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const listings = await Listing.find(filter).populate('host', 'name email');
    res.status(200).json(listings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single listing
const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id).populate('host', 'name email');
    if (!listing) return res.status(404).json({ message: 'Listing not found' });
    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createListing, getListings, getListingById };
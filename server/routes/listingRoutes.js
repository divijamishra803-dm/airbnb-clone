const express = require('express');
const router = express.Router();
const { createListing, getListings, getListingById } = require('../controllers/listingController');
const protect = require('../middleware/authMiddleware');
const upload = require('../config/multer');

router.post('/', protect, upload.array('images', 5), createListing);
router.get('/', getListings);
router.get('/:id', getListingById);

module.exports = router;

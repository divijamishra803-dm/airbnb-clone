const Booking = require('../models/bookingModel');
const Listing = require('../models/listingModel');

// Create booking
const createBooking = async (req, res) => {
  try {
    const { listingId, checkIn, checkOut } = req.body;

    const listing = await Listing.findById(listingId);
    if (!listing) return res.status(404).json({ message: 'Listing not found' });

    const newCheckIn = new Date(checkIn);
    const newCheckOut = new Date(checkOut);

    if (newCheckIn >= newCheckOut) {
      return res.status(400).json({ message: 'Check-out must be after check-in' });
    }

    // Check for overlapping bookings on this listing
    const overlapping = await Booking.findOne({
      listing: listingId,
      $or: [
        { checkIn: { $lt: newCheckOut }, checkOut: { $gt: newCheckIn } },
      ],
    });

    if (overlapping) {
      return res.status(400).json({ message: 'These dates are already booked' });
    }

    const nights = (newCheckOut - newCheckIn) / (1000 * 60 * 60 * 24);
    const totalPrice = nights * listing.price;

    const booking = await Booking.create({
      listing: listingId,
      guest: req.user.id,
      checkIn: newCheckIn,
      checkOut: newCheckOut,
      totalPrice,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get bookings made by the logged-in user (as a guest)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ guest: req.user.id }).populate('listing');
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get bookings on listings owned by the logged-in user (as a host)
const getHostBookings = async (req, res) => {
  try {
    const myListings = await Listing.find({ host: req.user.id }).select('_id');
    const listingIds = myListings.map(l => l._id);

    const bookings = await Booking.find({ listing: { $in: listingIds } })
      .populate('listing')
      .populate('guest', 'name email');

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getHostBookings };
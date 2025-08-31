import { createBooking, getBookingsByUser } from '../models/bookingModel.js';

export const bookHotel = async (req, res) => {
  try {
    const { hotel_id, check_in, check_out } = req.body;
    const booking = await createBooking(req.user.id, hotel_id, check_in, check_out);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const myBookings = async (req, res) => {
  try {
    const bookings = await getBookingsByUser(req.user.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

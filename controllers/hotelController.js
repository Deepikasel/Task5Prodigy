import { createHotel, getHotels, getHotelById, updateHotel, deleteHotel } from '../models/hotelModel.js';

export const addHotel = async (req, res) => {
  try {
    const { name, location, price } = req.body;
    const hotel = await createHotel(req.user.id, name, location, price);
    res.status(201).json(hotel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listHotels = async (req, res) => {
  try {
    const hotels = await getHotels();
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const editHotel = async (req, res) => {
  try {
    const { name, location, price } = req.body;
    const hotel = await updateHotel(req.params.id, name, location, price);
    res.json(hotel);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const removeHotel = async (req, res) => {
  try {
    await deleteHotel(req.params.id);
    res.json({ message: 'Hotel deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

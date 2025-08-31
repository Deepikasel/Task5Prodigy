import express from 'express';
import { addHotel, listHotels, editHotel, removeHotel } from '../controllers/hotelController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', listHotels);
router.post('/', authenticate, addHotel);
router.put('/:id', authenticate, editHotel);
router.delete('/:id', authenticate, removeHotel);

export default router;

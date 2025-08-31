import express from 'express';
import { bookHotel, myBookings } from '../controllers/bookingController.js';
import { authenticate } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, bookHotel);
router.get('/', authenticate, myBookings);

export default router;

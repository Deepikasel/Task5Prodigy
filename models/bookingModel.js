import { pool } from './db.js';

export const createBooking = async (user_id, hotel_id, check_in, check_out) => {
  const result = await pool.query(
    'INSERT INTO bookings (user_id, hotel_id, check_in, check_out) VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, hotel_id, check_in, check_out]
  );
  return result.rows[0];
};

export const getBookingsByUser = async (user_id) => {
  const result = await pool.query(
    'SELECT * FROM bookings WHERE user_id=$1',
    [user_id]
  );
  return result.rows;
};

import { pool } from './db.js';

export const createHotel = async (user_id, name, location, price) => {
  const result = await pool.query(
    'INSERT INTO hotels (user_id, name, location, price) VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, name, location, price]
  );
  return result.rows[0];
};

export const getHotels = async () => {
  const result = await pool.query('SELECT * FROM hotels');
  return result.rows;
};

export const getHotelById = async (id) => {
  const result = await pool.query('SELECT * FROM hotels WHERE id=$1', [id]);
  return result.rows[0];
};

export const updateHotel = async (id, name, location, price) => {
  const result = await pool.query(
    'UPDATE hotels SET name=$1, location=$2, price=$3 WHERE id=$4 RETURNING *',
    [name, location, price, id]
  );
  return result.rows[0];
};

export const deleteHotel = async (id) => {
  await pool.query('DELETE FROM hotels WHERE id=$1', [id]);
};

const pool = require('../config/db');

exports.createUser = async (user) => {
  const { email, password, full_name, gender, mobile_no, signup_type } = user;
  const result = await pool.query(
    `INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    [email, password, full_name, gender, mobile_no, signup_type]
  );
  return result.rows[0];
};

exports.findByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE email = $1`, [email]
  );
  return result.rows[0];
};

exports.verifyEmail = async (userId) => {
  await pool.query(
    `UPDATE users SET is_email_verified = true WHERE id = $1`, [userId]
  );
};

exports.verifyMobile = async (userId) => {
  await pool.query(
    `UPDATE users SET is_mobile_verified = true WHERE id = $1`, [userId]
  );
};
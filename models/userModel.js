import db from '../config/db.js';
import bcrypt from 'bcrypt';

export const User = {
  // CREATE - Registration with Hashing
  async create(userData) {
    const { username, email, password, birthday, role, is_owner, store_id } = userData;
    
    // Hash the password before it ever touches the database
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const [result] = await db.query(
      'INSERT INTO users (username, email, password, birthday, role, is_owner, store_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [username, email, hashedPassword, birthday, role || 'user', is_owner || false, store_id]
    );
    return result.insertId;
  },

  async findAll() {
    const [rows] = await db.query('SELECT id, username, email, birthday, role, is_owner, store_id, created_at FROM users');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.query('SELECT id, username, email, birthday, role, is_owner, store_id, created_at FROM users WHERE id = ?', [id]);
    return rows[0];
  },

  async findByEmail(email) {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0];
  },

  // Dynamic Update - Handles any field sent in JSON
  async update(id, userData) {
    // If password is being updated, we need to hash it first
    if (userData.password) {
      userData.password = await bcrypt.hash(userData.password, 10);
    }

    const fields = [];
    const values = [];
    Object.keys(userData).forEach(key => {
      fields.push(`${key} = ?`);
      values.push(userData[key]);
    });
    values.push(id);

    const [result] = await db.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
    return result.affectedRows > 0;
  },

  async delete(id) {
    const [result] = await db.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async makeOwner(userId, storeId) {
    const [result] = await db.query(
      'UPDATE users SET is_owner = TRUE, store_id = ? WHERE id = ?',
      [storeId, userId]
    );
    return result.affectedRows > 0;
  },

  async makeAdmin(userId) {
    const [result] = await db.query(
      "UPDATE users SET role = 'admin' WHERE id = ?",
      [userId]
    );
    return result.affectedRows > 0;
  }
};
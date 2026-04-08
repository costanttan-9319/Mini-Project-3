import db from '../config/db.js';
import axios from 'axios';

export const Store = {
  // 1. Updated Seed - Adding "Singapore" to country automatically
  seedFromExternalAPI: async () => {
    try {
      const url = 'https://overpass-api.de/api/interpreter';
      const osmQuery = `
        [out:json][timeout:60];
        node["amenity"~"restaurant|cafe|food_court"](1.2, 103.6, 1.5, 104.0);
        out 20;
      `;

      const response = await axios.post(url, `data=${encodeURIComponent(osmQuery)}`, {
        headers: { 
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'EatWhereProject/1.0' 
        },
        timeout: 60000 
      });

      const elements = response.data.elements;
      if (!elements || elements.length === 0) return { message: "No results found." };

      await db.execute('DELETE FROM stores');

      for (let item of elements) {
        const name = item.tags.name || "Singapore Eatery";
        const category = item.tags.cuisine || item.tags.amenity || "Food & Beverage";
        
        // Added 'country' to the seed
        const sql = `INSERT INTO stores (name, country, area, category, lat, lng) VALUES (?, ?, ?, ?, ?, ?)`;
        const values = [name, 'Singapore', 'Singapore', category, item.lat, item.lon];
        
        await db.execute(sql, values);
      }
      return { message: `Success! Seeded ${elements.length} stores.` };
    } catch (error) { throw error; }
  },

  // 2. Updated CREATE - Handles all fields
  async create(data) {
    const { name, country, area, category, lat, lng, rating, description, opening_hours } = data;
    const sql = `
      INSERT INTO stores (name, country, area, category, lat, lng, rating, description, opening_hours) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [name, country, area, category, lat, lng, rating, description, opening_hours];
    const [result] = await db.execute(sql, values);
    return result.insertId;
  },

  async findAll() {
    const [rows] = await db.execute('SELECT * FROM stores');
    return rows;
  },

  async findById(id) {
    const [rows] = await db.execute('SELECT * FROM stores WHERE id = ?', [id]);
    return rows[0];
  },

  // 3. Updated UPDATE - This is the "Boss" version for your manual edits
  async update(id, data) {
    const { name, country, area, category, lat, lng, rating, description, opening_hours } = data;
    const sql = `
      UPDATE stores 
      SET name = ?, country = ?, area = ?, category = ?, 
          lat = ?, lng = ?, rating = ?, description = ?, 
          opening_hours = ? 
      WHERE id = ?
    `;
    const values = [name, country, area, category, lat, lng, rating, description, opening_hours, id];
    const [result] = await db.execute(sql, values);
    return result.affectedRows > 0;
  },

  async delete(id) {
    const [result] = await db.execute('DELETE FROM stores WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};
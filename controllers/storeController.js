import { Store } from '../models/storeModel.js';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

export const StoreController = {
  // NEW: The Seed function for your initial population
  async seed(req, res) {
    try {
      const result = await Store.seedFromExternalAPI();
      res.status(201).json(result);
    } catch (err) {
      res.status(500).json({ error: 'Seeding failed', details: err.message });
    }
  },

  // CREATE - with optional OpenStreetMap lookup
  async createStore(req, res) {
    try {
      let { name, country, area, lat, lng, category } = req.body;

      if ((!lat || !lng) && name && country) {
        try {
          const response = await axios.get('https://nominatim.openstreetmap.org/search', {
            params: { q: `${name}, ${country}`, format: 'json', limit: 1 },
            headers: { 'User-Agent': 'EatWhereApp/1.0' }
          });
          
          if (response.data[0]) {
            lat = parseFloat(response.data[0].lat);
            lng = parseFloat(response.data[0].lon);
          }
        } catch (err) {
          console.warn('⚠️ OSM lookup failed:', err.message);
        }
      }

      const storeId = await Store.create({ name, area, category, lat, lng });
      res.status(201).json({ message: 'Store created', storeId });
    } catch (err) {
      res.status(500).json({ error: 'Failed to create store', details: err.message });
    }
  },

  // READ ALL
  async getAllStores(req, res) {
    try {
      const stores = await Store.findAll();
      res.json(stores);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // READ ONE
  async getStore(req, res) {
    try {
      const store = await Store.findById(req.params.id);
      if (!store) return res.status(404).json({ error: 'Store not found' });
      res.json(store);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // UPDATE
  async updateStore(req, res) {
    try {
      const updated = await Store.update(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'Store not found' });
      res.json({ message: 'Store updated' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // DELETE
  async deleteStore(req, res) {
    try {
      const deleted = await Store.delete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Store not found' });
      res.json({ message: 'Store deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
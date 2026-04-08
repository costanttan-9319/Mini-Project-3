import { User } from '../models/userModel.js';

export const UserController = {
  // 1. CREATE
  async createUser(req, res) {
    try {
      const userId = await User.create(req.body);
      res.status(201).json({ message: 'User created', userId });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // 2. READ ALL
  async getAllUsers(req, res) {
    try {
      const users = await User.findAll();
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // 3. READ ONE
  async getUser(req, res) {
    try {
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ error: 'User not found' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // 4. UPDATE
  async updateUser(req, res) {
    try {
      const updated = await User.update(req.params.id, req.body);
      if (!updated) return res.status(404).json({ error: 'User not found' });
      res.json({ message: 'User updated' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // 5. DELETE
  async deleteUser(req, res) {
    try {
      const deleted = await User.delete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'User not found' });
      res.json({ message: 'User deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // 6. SPECIAL: MAKE OWNER (Matches router.patch('/:id/make-owner'))
  async makeUserOwner(req, res) {
    try {
      const { store_id } = req.body; // Expecting { "store_id": 11 }
      if (!store_id) return res.status(400).json({ error: 'store_id is required' });

      const success = await User.makeOwner(req.params.id, store_id);
      if (!success) return res.status(404).json({ error: 'User not found' });
      
      res.json({ message: `User ${req.params.id} is now owner of store ${store_id}` });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // 7. SPECIAL: MAKE ADMIN (Matches router.patch('/:id/make-admin'))
  async makeUserAdmin(req, res) {
    try {
      const success = await User.makeAdmin(req.params.id);
      if (!success) return res.status(404).json({ error: 'User not found' });
      
      res.json({ message: `User ${req.params.id} promoted to Admin` });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
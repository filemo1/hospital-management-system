import express from 'express';
import { getAll, getById, create, update, remove } from '../store.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const items = await getAll('appointments');
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const item = await getById('appointments', req.params.id);
    if (!item) return res.status(404).json({ error: 'Appointment not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newItem = await create('appointments', req.body);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const updated = await update('appointments', req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Appointment not found' });
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await remove('appointments', req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Appointment not found' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

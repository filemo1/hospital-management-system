import express from 'express';
import { getAll, getById, create, update, remove } from '../store.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json(getAll('appointments'));
});

router.get('/:id', (req, res) => {
  const item = getById('appointments', req.params.id);
  if (!item) return res.status(404).json({ error: 'Appointment not found' });
  res.json(item);
});

router.post('/', (req, res) => {
  const newItem = create('appointments', req.body);
  res.status(201).json(newItem);
});

router.put('/:id', (req, res) => {
  const updated = update('appointments', req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Appointment not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const deleted = remove('appointments', req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Appointment not found' });
  res.status(204).send();
});

export default router;

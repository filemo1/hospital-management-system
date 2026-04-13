import express from 'express';
import { getAll, getById, create, update, remove } from '../store.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.json(getAll('doctors'));
});

router.get('/:id', (req, res) => {
  const item = getById('doctors', req.params.id);
  if (!item) return res.status(404).json({ error: 'Doctor not found' });
  res.json(item);
});

router.post('/', (req, res) => {
  const newItem = create('doctors', req.body);
  res.status(201).json(newItem);
});

router.put('/:id', (req, res) => {
  const updated = update('doctors', req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Doctor not found' });
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const deleted = remove('doctors', req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Doctor not found' });
  res.status(204).send();
});

export default router;

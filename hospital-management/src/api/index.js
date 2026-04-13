const API_BASE = 'http://localhost:3001/api';

export const fetchAll = async (endpoint) => {
  const res = await fetch(`${API_BASE}/${endpoint}`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
};

export const fetchById = async (endpoint, id) => {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
};

export const create = async (endpoint, data) => {
  const res = await fetch(`${API_BASE}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create');
  return res.json();
};

export const update = async (endpoint, id, data) => {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update');
  return res.json();
};

export const remove = async (endpoint, id) => {
  const res = await fetch(`${API_BASE}/${endpoint}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete');
};

export const fetchStats = async () => {
  const res = await fetch(`${API_BASE}/../stats`);
  if (!res.ok) throw new Error('Failed to fetch stats');
  return res.json();
};

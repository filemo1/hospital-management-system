import { fetchAll, fetchById, create, update, remove } from './index';

export const getDoctors = () => fetchAll('doctors');
export const getDoctor = (id) => fetchById('doctors', id);
export const createDoctor = (data) => create('doctors', data);
export const updateDoctor = (id, data) => update('doctors', id, data);
export const deleteDoctor = (id) => remove('doctors', id);

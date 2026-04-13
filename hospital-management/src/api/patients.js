import { fetchAll, fetchById, create, update, remove } from './index';

export const getPatients = () => fetchAll('patients');
export const getPatient = (id) => fetchById('patients', id);
export const createPatient = (data) => create('patients', data);
export const updatePatient = (id, data) => update('patients', id, data);
export const deletePatient = (id) => remove('patients', id);

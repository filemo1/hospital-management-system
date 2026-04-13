import { fetchAll, fetchById, create, update, remove } from './index';

export const getAppointments = () => fetchAll('appointments');
export const getAppointment = (id) => fetchById('appointments', id);
export const createAppointment = (data) => create('appointments', data);
export const updateAppointment = (id, data) => update('appointments', id, data);
export const deleteAppointment = (id) => remove('appointments', id);

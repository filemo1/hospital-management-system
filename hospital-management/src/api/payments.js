import { fetchAll, fetchById, create, update, remove } from './index';

export const getPayments = () => fetchAll('payments');
export const getPayment = (id) => fetchById('payments', id);
export const createPayment = (data) => create('payments', data);
export const updatePayment = (id, data) => update('payments', id, data);
export const deletePayment = (id) => remove('payments', id);

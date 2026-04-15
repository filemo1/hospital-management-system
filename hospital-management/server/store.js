import mongoose from 'mongoose';
import Patient from './models/Patient.js';
import Doctor from './models/Doctor.js';
import Appointment from './models/Appointment.js';
import Payment from './models/Payment.js';

const isConnected = () => mongoose.connection.readyState === 1;

export const getAll = async (entity) => {
  if (!isConnected()) return [];
  switch (entity) {
    case 'patients': return Patient.find();
    case 'doctors': return Doctor.find();
    case 'appointments': return Appointment.find().populate('patientId').populate('doctorId');
    case 'payments': return Payment.find().populate('patientId').populate('appointmentId');
    default: return [];
  }
};

export const getById = async (entity, id) => {
  switch (entity) {
    case 'patients': return Patient.findById(id);
    case 'doctors': return Doctor.findById(id);
    case 'appointments': return Appointment.findById(id).populate('patientId').populate('doctorId');
    case 'payments': return Payment.findById(id).populate('patientId').populate('appointmentId');
    default: return null;
  }
};

export const create = async (entity, data) => {
  if (!isConnected()) throw new Error('MongoDB not connected');
  try {
    switch (entity) {
      case 'patients': return Patient.create(data);
      case 'doctors': return Doctor.create(data);
      case 'appointments': return Appointment.create(data);
      case 'payments': return Payment.create(data);
      default: return null;
    }
  } catch (error) {
    console.error('Create error:', error.message);
    throw error;
  }
};

export const update = async (entity, id, data) => {
  switch (entity) {
    case 'patients': return Patient.findByIdAndUpdate(id, data, { new: true });
    case 'doctors': return Doctor.findByIdAndUpdate(id, data, { new: true });
    case 'appointments': return Appointment.findByIdAndUpdate(id, data, { new: true });
    case 'payments': return Payment.findByIdAndUpdate(id, data, { new: true });
    default: return null;
  }
};

export const remove = async (entity, id) => {
  switch (entity) {
    case 'patients': return Patient.findByIdAndDelete(id);
    case 'doctors': return Doctor.findByIdAndDelete(id);
    case 'appointments': return Appointment.findByIdAndDelete(id);
    case 'payments': return Payment.findByIdAndDelete(id);
    default: return null;
  }
};

export const getStats = async () => {
  const patients = await Patient.countDocuments();
  const doctors = await Doctor.countDocuments();
  const appointments = await Appointment.countDocuments();
  const payments = await Payment.find();
  const totalRevenue = payments.reduce((sum, p) => sum + (p.status === 'Paid' ? p.amount : 0), 0);
  const pendingPayments = payments.filter(p => p.status === 'Pending').length;
  return { patients, doctors, appointments, payments: payments.length, totalRevenue, pendingPayments };
};

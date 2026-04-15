import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment', required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  amount: { type: Number, required: true },
  method: { type: String, required: true },
  status: { type: String, default: 'Pending' },
  date: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Payment', paymentSchema);

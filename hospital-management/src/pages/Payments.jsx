import { useState, useEffect } from 'react';
import { getPayments, createPayment, updatePayment, deletePayment } from '../api/payments';
import { getPatients } from '../api/patients';
import { getAppointments } from '../api/appointments';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { PatientIcon, PaymentIcon, CalendarIcon } from '../components/Icons';

const METHODS = ['Credit Card', 'Cash', 'Insurance', 'Debit Card'];
const STATUSES = ['Paid', 'Pending', 'Failed'];
const initialForm = { appointmentId: '', patientId: '', amount: '', method: 'Credit Card', status: 'Pending', date: '' };

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [deleteId, setDeleteId] = useState(null);

  const loadData = async () => {
    try {
      const [pay, pat, appt] = await Promise.all([getPayments(), getPatients(), getAppointments()]);
      setPayments(pay);
      setPatients(pat);
      setAppointments(appt);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadData(); }, []);

  const getName = (id, list) => list.find(x => x.id === id)?.name || 'Unknown';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...form, amount: Number(form.amount), appointmentId: Number(form.appointmentId), patientId: Number(form.patientId) };
      if (editId) await updatePayment(editId, data);
      else await createPayment(data);
      setModalOpen(false);
      setEditId(null);
      setForm(initialForm);
      loadData();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (pay) => {
    setEditId(pay.id);
    setForm({ ...pay });
    setModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await deletePayment(deleteId);
      setDeleteId(null);
      loadData();
    } catch (err) { console.error(err); }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800';
      case 'Failed': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Payments</h1>
        <Button onClick={() => { setModalOpen(true); setEditId(null); setForm(initialForm); }}>+ Add Payment</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Patient</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Method</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Date</th>
              <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {payments.map((pay) => (
              <tr key={pay.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{getName(pay.patientId, patients)}</td>
                <td className="px-4 py-3 font-semibold">${pay.amount}</td>
                <td className="px-4 py-3">{pay.method}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs ${statusColor(pay.status)}`}>{pay.status}</span></td>
                <td className="px-4 py-3">{pay.date}</td>
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2">
                    <Button size="sm" variant="secondary" onClick={() => handleEdit(pay)}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => setDeleteId(pay.id)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="md:hidden divide-y">
          {payments.map((pay) => (
            <div key={pay.id} className="p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium flex items-center gap-2"><PatientIcon className="w-4 h-4" /> {getName(pay.patientId, patients)}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-2"><PaymentIcon className="w-4 h-4" /> {pay.method}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">${pay.amount}</p>
                  <span className={`px-2 py-1 rounded text-xs ${statusColor(pay.status)}`}>{pay.status}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-3 flex items-center gap-2"><CalendarIcon className="w-4 h-4" /> {pay.date}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => handleEdit(pay)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => setDeleteId(pay.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
        {payments.length === 0 && <p className="text-center py-8 text-gray-500">No payments found</p>}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Payment' : 'Add Payment'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Patient</label>
            <select value={form.patientId} onChange={(e) => setForm({ ...form, patientId: Number(e.target.value) })} className="w-full border rounded px-3 py-2" required>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Appointment</label>
            <select value={form.appointmentId} onChange={(e) => setForm({ ...form, appointmentId: Number(e.target.value) })} className="w-full border rounded px-3 py-2" required>
              <option value="">Select Appointment</option>
              {appointments.map(a => <option key={a.id} value={a.id}>{a.date} - {getName(a.patientId, patients)}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Amount</label>
              <input type="number" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="w-full border rounded px-3 py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full border rounded px-3 py-2" required />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Method</label>
              <select value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className="w-full border rounded px-3 py-2">
                {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border rounded px-3 py-2">
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editId ? 'Update' : 'Create'}</Button>
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Payment">
        <p className="mb-4">Are you sure you want to delete this payment?</p>
        <div className="flex gap-2">
          <Button variant="danger" className="flex-1" onClick={handleDelete}>Delete</Button>
          <Button variant="secondary" className="flex-1" onClick={() => setDeleteId(null)}>Cancel</Button>
        </div>
      </Modal>
    </Layout>
  );
};

export default Payments;

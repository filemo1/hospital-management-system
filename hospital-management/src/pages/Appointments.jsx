import { useState, useEffect } from 'react';
import { getAppointments, createAppointment, updateAppointment, deleteAppointment } from '../api/appointments';
import { getPatients } from '../api/patients';
import { getDoctors } from '../api/doctors';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { PatientIcon, DoctorIcon, CalendarIcon, NoteIcon } from '../components/Icons';

const STATUSES = ['Scheduled', 'Completed', 'Cancelled'];
const initialForm = { patientId: '', doctorId: '', date: '', time: '', status: 'Scheduled', notes: '' };

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [deleteId, setDeleteId] = useState(null);

  const loadData = async () => {
    try {
      const [appt, pat, doc] = await Promise.all([
        getAppointments(),
        getPatients(),
        getDoctors()
      ]);
      setAppointments(appt);
      setPatients(pat);
      setDoctors(doc);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { loadData(); }, []);

  const getName = (id, list) => list.find(x => x.id === id)?.name || 'Unknown';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await updateAppointment(editId, form);
      else await createAppointment(form);
      setModalOpen(false);
      setEditId(null);
      setForm(initialForm);
      loadData();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (appt) => {
    setEditId(appt.id);
    setForm(appt);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await deleteAppointment(deleteId);
      setDeleteId(null);
      loadData();
    } catch (err) { console.error(err); }
  };

  const statusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Appointments</h1>
        <Button onClick={() => { setModalOpen(true); setEditId(null); setForm(initialForm); }}>+ Add Appointment</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Patient</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Doctor</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Date</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Time</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Notes</th>
              <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {appointments.map((appt) => (
              <tr key={appt.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{getName(appt.patientId, patients)}</td>
                <td className="px-4 py-3">{getName(appt.doctorId, doctors)}</td>
                <td className="px-4 py-3">{appt.date}</td>
                <td className="px-4 py-3">{appt.time}</td>
                <td className="px-4 py-3"><span className={`px-2 py-1 rounded text-xs ${statusColor(appt.status)}`}>{appt.status}</span></td>
                <td className="px-4 py-3 text-sm text-gray-600">{appt.notes}</td>
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2">
                    <Button size="sm" variant="secondary" onClick={() => handleEdit(appt)}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => setDeleteId(appt.id)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="md:hidden divide-y">
          {appointments.map((appt) => (
            <div key={appt.id} className="p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium flex items-center gap-2"><PatientIcon className="w-4 h-4" /> {getName(appt.patientId, patients)}</p>
                  <p className="text-sm text-gray-500 flex items-center gap-2"><DoctorIcon className="w-4 h-4" /> {getName(appt.doctorId, doctors)}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${statusColor(appt.status)}`}>{appt.status}</span>
              </div>
              <div className="text-sm text-gray-500 mb-2 flex items-center gap-4">
                <span className="flex items-center gap-1"><CalendarIcon className="w-4 h-4" /> {appt.date} at {appt.time}</span>
                {appt.notes && <span className="flex items-center gap-1"><NoteIcon className="w-4 h-4" /> {appt.notes}</span>}
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => handleEdit(appt)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => setDeleteId(appt.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
        {appointments.length === 0 && <p className="text-center py-8 text-gray-500">No appointments found</p>}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Appointment' : 'Add Appointment'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Patient</label>
            <select value={form.patientId} onChange={(e) => setForm({ ...form, patientId: Number(e.target.value) })} className="w-full border rounded px-3 py-2" required>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Doctor</label>
            <select value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: Number(e.target.value) })} className="w-full border rounded px-3 py-2" required>
              <option value="">Select Doctor</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full border rounded px-3 py-2" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Time</label>
              <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="w-full border rounded px-3 py-2" required />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full border rounded px-3 py-2">
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Notes</label>
            <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full border rounded px-3 py-2" rows="2" />
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editId ? 'Update' : 'Create'}</Button>
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Appointment">
        <p className="mb-4">Are you sure you want to delete this appointment?</p>
        <div className="flex gap-2">
          <Button variant="danger" className="flex-1" onClick={handleDelete}>Delete</Button>
          <Button variant="secondary" className="flex-1" onClick={() => setDeleteId(null)}>Cancel</Button>
        </div>
      </Modal>
    </Layout>
  );
};

export default Appointments;

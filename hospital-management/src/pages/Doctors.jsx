import { useState, useEffect } from 'react';
import { getDoctors, createDoctor, updateDoctor, deleteDoctor } from '../api/doctors';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { PhoneIcon, MailIcon } from '../components/Icons';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const initialForm = { name: '', specialization: '', email: '', phone: '', availableDays: [] };

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [deleteId, setDeleteId] = useState(null);

  const loadDoctors = () => getDoctors().then(setDoctors).catch(console.error);

  useEffect(() => { loadDoctors(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) await updateDoctor(editId, form);
      else await createDoctor(form);
      setModalOpen(false);
      setEditId(null);
      setForm(initialForm);
      loadDoctors();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (doctor) => {
    setEditId(doctor.id);
    setForm(doctor);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await deleteDoctor(deleteId);
      setDeleteId(null);
      loadDoctors();
    } catch (err) { console.error(err); }
  };

  const toggleDay = (day) => {
    setForm(prev => ({
      ...prev,
      availableDays: prev.availableDays.includes(day)
        ? prev.availableDays.filter(d => d !== day)
        : [...prev.availableDays, day]
    }));
  };

  return (
    <Layout>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Doctors</h1>
        
        <Button onClick={() => { setModalOpen(true); setEditId(null); setForm(initialForm); }}>+ Add Doctor</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map((doc) => (
          <div key={doc.id} className="bg-white rounded-lg shadow p-4">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg">{doc.name}</h3>
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{doc.specialization}</span>
            </div>
            <p className="text-sm text-gray-600 mb-1 flex items-center gap-2"><MailIcon className="w-4 h-4" /> {doc.email}</p>
            <p className="text-sm text-gray-600 mb-1 flex items-center gap-2"><PhoneIcon className="w-4 h-4" /> {doc.phone}</p>
            <p className="text-xs text-gray-500 mb-3">Available: {doc.availableDays.join(', ')}</p>
            <div className="flex gap-2">
              <Button size="sm" variant="secondary" className="flex-1" onClick={() => handleEdit(doc)}>Edit</Button>
              <Button size="sm" variant="danger" className="flex-1" onClick={() => setDeleteId(doc.id)}>Delete</Button>
            </div>
          </div>
        ))}  
      </div>
      {doctors.length === 0 && <p className="text-center py-8 text-gray-500">No doctors found</p>}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Doctor' : 'Add Doctor'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Specialization</label>
            <input type="text" value={form.specialization} onChange={(e) => setForm({ ...form, specialization: e.target.value })} className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Phone</label>
            <input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Available Days</label>
            <div className="flex flex-wrap gap-2">
              {DAYS.map(day => (
                <button key={day} type="button" onClick={() => toggleDay(day)}
                  className={`px-3 py-1 rounded text-sm ${form.availableDays.includes(day) ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  {day}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editId ? 'Update' : 'Create'}</Button>
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Doctor">
        <p className="mb-4">Are you sure you want to delete this doctor?</p>
        <div className="flex gap-2">
          <Button variant="danger" className="flex-1" onClick={handleDelete}>Delete</Button>
          <Button variant="secondary" className="flex-1" onClick={() => setDeleteId(null)}>Cancel</Button>
        </div>
      </Modal>
    </Layout>
  );
};

export default Doctors;

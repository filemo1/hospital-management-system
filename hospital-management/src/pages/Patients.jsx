import { useState, useEffect } from 'react';
import { getPatients, createPatient, updatePatient, deletePatient } from '../api/patients';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import Button from '../components/Button';

const initialForm = { name: '', email: '', phone: '', dateOfBirth: '', gender: '', address: '' };

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [deleteId, setDeleteId] = useState(null);

  const loadPatients = () => getPatients().then(setPatients).catch(console.error);

  useEffect(() => { loadPatients(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updatePatient(editId, form);
      } else {
        await createPatient(form);
      }
      setModalOpen(false);
      setEditId(null);
      setForm(initialForm);
      loadPatients();
    } catch (err) { console.error(err); }
  };

  const handleEdit = (patient) => {
    setEditId(patient.id);
    setForm(patient);
    setModalOpen(true);
  };

  const handleDelete = async () => {
    try {
      await deletePatient(deleteId);
      setDeleteId(null);
      loadPatients();
    } catch (err) { console.error(err); }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Patients</h1>
        <Button onClick={() => { setModalOpen(true); setEditId(null); setForm(initialForm); }}>+ Add Patient</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Phone</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">DOB</th>
              <th className="px-4 py-3 text-left text-sm font-semibold">Gender</th>
              <th className="px-4 py-3 text-right text-sm font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {patients.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">{p.name}</td>
                <td className="px-4 py-3">{p.email}</td>
                <td className="px-4 py-3">{p.phone}</td>
                <td className="px-4 py-3">{p.dateOfBirth}</td>
                <td className="px-4 py-3">{p.gender}</td>
                <td className="px-4 py-3 text-right">
                  <Button size="sm" variant="secondary" className="mr-2" onClick={() => handleEdit(p)}>Edit</Button>
                  <Button size="sm" variant="danger" onClick={() => setDeleteId(p.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {patients.length === 0 && <p className="text-center py-8 text-gray-500">No patients found</p>}
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editId ? 'Edit Patient' : 'Add Patient'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          {['name', 'email', 'phone', 'dateOfBirth', 'address'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium mb-1 capitalize">{field.replace(/([A-Z])/g, ' $1')}</label>
              <input
                type={field === 'dateOfBirth' ? 'date' : field === 'email' ? 'email' : 'text'}
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          ))}
          <div>
            <label className="block text-sm font-medium mb-1">Gender</label>
            <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full border rounded px-3 py-2" required>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>
          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">{editId ? 'Update' : 'Create'}</Button>
            <Button type="button" variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={!!deleteId} onClose={() => setDeleteId(null)} title="Delete Patient">
        <p className="mb-4">Are you sure you want to delete this patient?</p>
        <div className="flex gap-2">
          <Button variant="danger" className="flex-1" onClick={handleDelete}>Delete</Button>
          <Button variant="secondary" className="flex-1" onClick={() => setDeleteId(null)}>Cancel</Button>
        </div>
      </Modal>
    </Layout>
  );
};

export default Patients;

import { useState, useEffect } from 'react';
import { getPatients, createPatient, updatePatient, deletePatient } from '../api/patients';
import Layout from '../components/Layout';
import Modal from '../components/Modal';
import Button from '../components/Button';
import { PhoneIcon, CakeIcon, PatientIcon } from '../components/Icons';
import { useLoaderData, useLocation } from 'react-router-dom';

const initialForm = { name: '', email: '', phone: '', dateOfBirth: '', gender: '', address: '' };

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [deleteId, setDeleteId] = useState(null);
  const navigate=useLocation()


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

      navigate(0)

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
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold">Patients</h1>
        <Button onClick={() => { setModalOpen(true); setEditId(null); setForm(initialForm); }}>+ Add Patient</Button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Name</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Email</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Phone</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">DOB</th>
              <th className="px-4 py-3 text-left text-sm font-semibold whitespace-nowrap">Gender</th>
              <th className="px-4 py-3 text-center text-sm font-semibold whitespace-nowrap">Actions</th>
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
                <td className="px-4 py-3 text-center">
                  <div className="flex justify-center gap-2">
                    <Button size="sm" variant="secondary" onClick={() => handleEdit(p)}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => setDeleteId(p.id)}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="md:hidden divide-y">
          {patients.map((p) => (
            <div key={p.id} className="p-4 hover:bg-gray-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.email}</p>
                </div>
                <span className="inline-block px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">{p.gender}</span>
              </div>
              <div className="text-sm text-gray-500 mb-3 flex items-center gap-4">
                <span className="flex items-center gap-1"><PhoneIcon className="w-4 h-4" /> {p.phone}</span>
                <span className="flex items-center gap-1"><CakeIcon className="w-4 h-4" /> {p.dateOfBirth}</span>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" onClick={() => handleEdit(p)}>Edit</Button>
                <Button size="sm" variant="danger" onClick={() => setDeleteId(p.id)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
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

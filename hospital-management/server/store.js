let patients = [
  { id: 1, name: 'John Smith', email: 'john.smith@email.com', phone: '555-0101', dateOfBirth: '1985-03-15', gender: 'Male', address: '123 Main St, City, State 12345' },
  { id: 2, name: 'Sarah Johnson', email: 'sarah.j@email.com', phone: '555-0102', dateOfBirth: '1990-07-22', gender: 'Female', address: '456 Oak Ave, Town, State 23456' },
  { id: 3, name: 'Michael Brown', email: 'm.brown@email.com', phone: '555-0103', dateOfBirth: '1978-11-30', gender: 'Male', address: '789 Pine Rd, Village, State 34567' },
  { id: 4, name: 'Emily Davis', email: 'emily.d@email.com', phone: '555-0104', dateOfBirth: '1995-01-10', gender: 'Female', address: '321 Elm St, City, State 12345' },
  { id: 5, name: 'Robert Wilson', email: 'r.wilson@email.com', phone: '555-0105', dateOfBirth: '1982-06-25', gender: 'Male', address: '654 Maple Dr, Town, State 23456' }
];

let doctors = [
  { id: 1, name: 'Dr. James Anderson', specialization: 'Cardiology', email: 'j.anderson@hospital.com', phone: '555-1001', availableDays: ['Monday', 'Wednesday', 'Friday'] },
  { id: 2, name: 'Dr. Lisa Martinez', specialization: 'Neurology', email: 'l.martinez@hospital.com', phone: '555-1002', availableDays: ['Tuesday', 'Thursday', 'Saturday'] },
  { id: 3, name: 'Dr. David Chen', specialization: 'Pediatrics', email: 'd.chen@hospital.com', phone: '555-1003', availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
  { id: 4, name: 'Dr. Amanda Taylor', specialization: 'Orthopedics', email: 'a.taylor@hospital.com', phone: '555-1004', availableDays: ['Monday', 'Wednesday', 'Friday'] },
  { id: 5, name: 'Dr. Christopher Lee', specialization: 'Dermatology', email: 'c.lee@hospital.com', phone: '555-1005', availableDays: ['Tuesday', 'Thursday'] }
];

let appointments = [
  { id: 1, patientId: 1, doctorId: 1, date: '2026-04-15', time: '09:00', status: 'Scheduled', notes: 'Regular checkup' },
  { id: 2, patientId: 2, doctorId: 2, date: '2026-04-15', time: '10:30', status: 'Scheduled', notes: 'Follow-up consultation' },
  { id: 3, patientId: 3, doctorId: 3, date: '2026-04-16', time: '14:00', status: 'Completed', notes: 'Annual physical examination' },
  { id: 4, patientId: 4, doctorId: 4, date: '2026-04-17', time: '11:00', status: 'Scheduled', notes: 'Knee pain evaluation' },
  { id: 5, patientId: 5, doctorId: 5, date: '2026-04-18', time: '15:30', status: 'Cancelled', notes: 'Skin condition check' }
];

let payments = [
  { id: 1, appointmentId: 3, patientId: 3, amount: 150.00, method: 'Credit Card', status: 'Paid', date: '2026-04-16' },
  { id: 2, appointmentId: 1, patientId: 1, amount: 200.00, method: 'Insurance', status: 'Pending', date: '2026-04-15' },
  { id: 3, appointmentId: 2, patientId: 2, amount: 175.00, method: 'Cash', status: 'Paid', date: '2026-04-15' },
  { id: 4, appointmentId: 4, patientId: 4, amount: 125.00, method: 'Credit Card', status: 'Pending', date: '2026-04-17' }
];

let nextIds = {
  patients: 6,
  doctors: 6,
  appointments: 6,
  payments: 5
};

export const getAll = (entity) => {
  switch (entity) {
    case 'patients': return [...patients];
    case 'doctors': return [...doctors];
    case 'appointments': return [...appointments];
    case 'payments': return [...payments];
    default: return [];
  }
};

export const getById = (entity, id) => {
  const collection = getAll(entity);
  return collection.find(item => item.id === parseInt(id));
};

export const create = (entity, data) => {
  const id = nextIds[entity]++;
  const newItem = { ...data, id };
  
  switch (entity) {
    case 'patients': patients.push(newItem); break;
    case 'doctors': doctors.push(newItem); break;
    case 'appointments': appointments.push(newItem); break;
    case 'payments': payments.push(newItem); break;
  }
  
  return newItem;
};

export const update = (entity, id, data) => {
  const collection = getAll(entity);
  const index = collection.findIndex(item => item.id === parseInt(id));
  
  if (index === -1) return null;
  
  const updated = { ...collection[index], ...data, id: parseInt(id) };
  
  switch (entity) {
    case 'patients': patients[index] = updated; break;
    case 'doctors': doctors[index] = updated; break;
    case 'appointments': appointments[index] = updated; break;
    case 'payments': payments[index] = updated; break;
  }
  
  return updated;
};

export const remove = (entity, id) => {
  let collection;
  
  switch (entity) {
    case 'patients': collection = patients; break;
    case 'doctors': collection = doctors; break;
    case 'appointments': collection = appointments; break;
    case 'payments': collection = payments; break;
    default: return false;
  }
  
  const index = collection.findIndex(item => item.id === parseInt(id));
  
  if (index === -1) return false;
  
  collection.splice(index, 1);
  return true;
};

export const getStats = () => ({
  patients: patients.length,
  doctors: doctors.length,
  appointments: appointments.length,
  payments: payments.length,
  totalRevenue: payments.reduce((sum, p) => sum + (p.status === 'Paid' ? p.amount : 0), 0),
  pendingPayments: payments.filter(p => p.status === 'Pending').length
});

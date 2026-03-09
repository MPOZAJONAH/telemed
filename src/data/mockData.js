// Mock data for the entire telemedicine platform
// Simulates what would come from PostgreSQL + Prisma + tRPC

export const USERS = {
  patient: { id: 'p1', name: 'Sarah Johnson', email: 'sarah@email.com', role: 'patient', avatar: '👩' },
  doctor: { id: 'd1', name: 'Dr. Michael Chen', email: 'dr.chen@telemed.com', role: 'doctor', avatar: '👨‍⚕️', specialty: 'General Medicine' },
  pharmacist: { id: 'ph1', name: 'Emily Roberts', email: 'emily@pharma.com', role: 'pharmacist', avatar: '💊' },
  lab_tech: { id: 'lt1', name: 'James Wilson', email: 'james@lab.com', role: 'lab_tech', avatar: '🔬' },
  admin: { id: 'a1', name: 'Admin User', email: 'admin@telemed.com', role: 'admin', avatar: '⚙️' },
};

export const APPOINTMENTS = [
  { id: 'apt1', patientName: 'Sarah Johnson', patientId: 'p1', doctorName: 'Dr. Michael Chen', doctorId: 'd1', date: '2026-03-07', time: '09:00 AM', type: 'Video Consultation', status: 'upcoming', reason: 'Follow-up checkup', duration: '30 min' },
  { id: 'apt2', patientName: 'Robert Garcia', patientId: 'p2', doctorName: 'Dr. Michael Chen', doctorId: 'd1', date: '2026-03-07', time: '10:30 AM', type: 'Video Consultation', status: 'upcoming', reason: 'Chest pain evaluation', duration: '30 min' },
  { id: 'apt3', patientName: 'Lisa Wang', patientId: 'p3', doctorName: 'Dr. Michael Chen', doctorId: 'd1', date: '2026-03-07', time: '02:00 PM', type: 'In-Person', status: 'upcoming', reason: 'Annual physical', duration: '45 min' },
  { id: 'apt4', patientName: 'Sarah Johnson', patientId: 'p1', doctorName: 'Dr. Michael Chen', doctorId: 'd1', date: '2026-03-05', time: '11:00 AM', type: 'Video Consultation', status: 'completed', reason: 'Initial consultation', duration: '30 min' },
  { id: 'apt5', patientName: 'James Lee', patientId: 'p4', doctorName: 'Dr. Michael Chen', doctorId: 'd1', date: '2026-03-08', time: '09:30 AM', type: 'Video Consultation', status: 'upcoming', reason: 'Prescription renewal', duration: '15 min' },
  { id: 'apt6', patientName: 'Maria Santos', patientId: 'p5', doctorName: 'Dr. Priya Patel', doctorId: 'd2', date: '2026-03-06', time: '03:00 PM', type: 'Video Consultation', status: 'in-progress', reason: 'Skin rash evaluation', duration: '30 min' },
];

export const MEDICAL_RECORDS = [
  { id: 'mr1', date: '2026-03-05', doctor: 'Dr. Michael Chen', diagnosis: 'Upper Respiratory Infection', notes: 'Mild symptoms, prescribed amoxicillin. Follow-up in 1 week.', vitals: { bp: '120/80', hr: 72, temp: '99.1°F', weight: '68 kg' } },
  { id: 'mr2', date: '2026-02-18', doctor: 'Dr. Priya Patel', diagnosis: 'Annual Physical', notes: 'All vitals normal. Cholesterol slightly elevated. Recommended dietary changes.', vitals: { bp: '118/76', hr: 68, temp: '98.6°F', weight: '67.5 kg' } },
  { id: 'mr3', date: '2026-01-10', doctor: 'Dr. Michael Chen', diagnosis: 'Migraine', notes: 'Recurring migraines 2-3 times per month. Prescribed sumatriptan for acute episodes.', vitals: { bp: '125/82', hr: 78, temp: '98.4°F', weight: '68 kg' } },
];

export const DRUG_CATALOG = [
  { id: 'drug1', name: 'Amoxicillin 500mg', category: 'Antibiotic', price: 12.99, stock: 245, rxRequired: true, manufacturer: 'PharmaCo', description: 'Broad-spectrum antibiotic for bacterial infections', image: '💊' },
  { id: 'drug2', name: 'Ibuprofen 200mg', category: 'Pain Relief', price: 8.49, stock: 520, rxRequired: false, manufacturer: 'MedLife', description: 'Non-steroidal anti-inflammatory drug', image: '💊' },
  { id: 'drug3', name: 'Metformin 500mg', category: 'Diabetes', price: 15.99, stock: 180, rxRequired: true, manufacturer: 'GlucoHealth', description: 'First-line medication for type 2 diabetes', image: '💊' },
  { id: 'drug4', name: 'Lisinopril 10mg', category: 'Blood Pressure', price: 11.49, stock: 310, rxRequired: true, manufacturer: 'CardioMed', description: 'ACE inhibitor for hypertension', image: '💊' },
  { id: 'drug5', name: 'Omeprazole 20mg', category: 'Digestive', price: 9.99, stock: 425, rxRequired: false, manufacturer: 'GastroWell', description: 'Proton pump inhibitor for acid reflux', image: '💊' },
  { id: 'drug6', name: 'Sumatriptan 50mg', category: 'Migraine', price: 22.99, stock: 95, rxRequired: true, manufacturer: 'NeuroPharm', description: 'Serotonin receptor agonist for acute migraines', image: '💊' },
  { id: 'drug7', name: 'Cetirizine 10mg', category: 'Allergy', price: 6.99, stock: 650, rxRequired: false, manufacturer: 'AllerFree', description: 'Antihistamine for allergy relief', image: '💊' },
  { id: 'drug8', name: 'Atorvastatin 20mg', category: 'Cholesterol', price: 18.49, stock: 200, rxRequired: true, manufacturer: 'LipidCare', description: 'Statin for lowering cholesterol', image: '💊' },
  { id: 'drug9', name: 'Salbutamol Inhaler', category: 'Respiratory', price: 24.99, stock: 75, rxRequired: true, manufacturer: 'BreathEasy', description: 'Bronchodilator for asthma relief', image: '💊' },
  { id: 'drug10', name: 'Paracetamol 500mg', category: 'Pain Relief', price: 5.99, stock: 800, rxRequired: false, manufacturer: 'QuickRelief', description: 'Analgesic and antipyretic', image: '💊' },
];

export const PHARMACY_ORDERS = [
  { id: 'ord1', patientName: 'Sarah Johnson', items: ['Amoxicillin 500mg x30', 'Ibuprofen 200mg x20'], total: 25.47, status: 'processing', date: '2026-03-06', prescriptionId: 'rx1', paymentStatus: 'paid' },
  { id: 'ord2', patientName: 'Robert Garcia', items: ['Metformin 500mg x60'], total: 31.98, status: 'dispatched', date: '2026-03-05', prescriptionId: 'rx2', paymentStatus: 'paid', trackingId: 'TRK-8823' },
  { id: 'ord3', patientName: 'Lisa Wang', items: ['Cetirizine 10mg x30', 'Paracetamol 500mg x20'], total: 18.97, status: 'delivered', date: '2026-03-04', prescriptionId: null, paymentStatus: 'paid' },
  { id: 'ord4', patientName: 'James Lee', items: ['Atorvastatin 20mg x30', 'Lisinopril 10mg x30'], total: 29.98, status: 'pending', date: '2026-03-06', prescriptionId: 'rx3', paymentStatus: 'pending' },
  { id: 'ord5', patientName: 'Maria Santos', items: ['Sumatriptan 50mg x10'], total: 22.99, status: 'packed', date: '2026-03-06', prescriptionId: 'rx4', paymentStatus: 'paid' },
];

export const PRESCRIPTIONS = [
  { id: 'rx1', patientName: 'Sarah Johnson', doctorName: 'Dr. Michael Chen', date: '2026-03-05', drugs: [{ name: 'Amoxicillin 500mg', dosage: '1 tablet 3x daily', duration: '10 days' }], status: 'active', notes: 'Take with food' },
  { id: 'rx2', patientName: 'Robert Garcia', doctorName: 'Dr. Priya Patel', date: '2026-03-03', drugs: [{ name: 'Metformin 500mg', dosage: '1 tablet 2x daily', duration: '30 days' }], status: 'active', notes: 'Monitor blood sugar levels' },
  { id: 'rx3', patientName: 'James Lee', doctorName: 'Dr. Michael Chen', date: '2026-03-06', drugs: [{ name: 'Atorvastatin 20mg', dosage: '1 tablet at bedtime', duration: '30 days' }, { name: 'Lisinopril 10mg', dosage: '1 tablet daily', duration: '30 days' }], status: 'pending', notes: 'Recheck lipid panel in 3 months' },
  { id: 'rx4', patientName: 'Maria Santos', doctorName: 'Dr. Michael Chen', date: '2026-03-04', drugs: [{ name: 'Sumatriptan 50mg', dosage: '1 tablet at onset of migraine', duration: 'As needed' }], status: 'active', notes: 'Max 2 tablets in 24 hours' },
];

export const LAB_TESTS_CATALOG = [
  { id: 'lt1', name: 'Complete Blood Count (CBC)', category: 'Hematology', price: 35.00, turnaround: '24 hours', description: 'Measures different components of blood' },
  { id: 'lt2', name: 'Lipid Panel', category: 'Chemistry', price: 45.00, turnaround: '24 hours', description: 'Cholesterol, HDL, LDL, triglycerides' },
  { id: 'lt3', name: 'HbA1c', category: 'Diabetes', price: 40.00, turnaround: '48 hours', description: 'Average blood sugar over 2-3 months' },
  { id: 'lt4', name: 'Thyroid Panel (TSH, T3, T4)', category: 'Endocrine', price: 55.00, turnaround: '48 hours', description: 'Thyroid function screening' },
  { id: 'lt5', name: 'Urinalysis', category: 'General', price: 20.00, turnaround: '12 hours', description: 'Urine composition analysis' },
  { id: 'lt6', name: 'Liver Function Panel', category: 'Chemistry', price: 50.00, turnaround: '24 hours', description: 'ALT, AST, bilirubin, albumin' },
  { id: 'lt7', name: 'COVID-19 RT-PCR', category: 'Infectious', price: 65.00, turnaround: '6 hours', description: 'SARS-CoV-2 detection' },
  { id: 'lt8', name: 'Vitamin D (25-OH)', category: 'Nutrition', price: 38.00, turnaround: '48 hours', description: 'Vitamin D level assessment' },
];

export const LAB_ORDERS = [
  { id: 'lo1', patientName: 'Sarah Johnson', patientId: 'p1', test: 'Complete Blood Count (CBC)', date: '2026-03-06', status: 'pickup_scheduled', pickupSlot: '2026-03-07 08:00 AM', address: '123 Elm Street, Apt 4B', techAssigned: 'James Wilson' },
  { id: 'lo2', patientName: 'Robert Garcia', patientId: 'p2', test: 'Lipid Panel', date: '2026-03-05', status: 'sample_collected', pickupSlot: '2026-03-06 09:00 AM', address: '456 Oak Avenue', techAssigned: 'James Wilson' },
  { id: 'lo3', patientName: 'Lisa Wang', patientId: 'p3', test: 'HbA1c', date: '2026-03-04', status: 'processing', pickupSlot: '2026-03-05 10:00 AM', address: '789 Pine Road', techAssigned: 'James Wilson' },
  { id: 'lo4', patientName: 'James Lee', patientId: 'p4', test: 'Thyroid Panel (TSH, T3, T4)', date: '2026-03-03', status: 'results_ready', pickupSlot: '2026-03-04 08:30 AM', address: '321 Maple Drive', techAssigned: 'James Wilson', results: { tsh: '2.5 mIU/L', t3: '120 ng/dL', t4: '8.2 µg/dL', interpretation: 'Normal thyroid function' } },
  { id: 'lo5', patientName: 'Maria Santos', patientId: 'p5', test: 'Vitamin D (25-OH)', date: '2026-03-02', status: 'completed', pickupSlot: '2026-03-03 11:00 AM', address: '654 Cedar Lane', techAssigned: 'James Wilson', results: { level: '22 ng/mL', interpretation: 'Insufficient — supplementation recommended' } },
];

export const MESSAGES = [
  { id: 'm1', from: 'Dr. Michael Chen', to: 'Sarah Johnson', text: 'Hi Sarah, I reviewed your CBC results. Everything looks normal. Keep up with the medication.', time: '2:30 PM', date: '2026-03-06', read: true },
  { id: 'm2', from: 'Sarah Johnson', to: 'Dr. Michael Chen', text: 'Thank you, Doctor! Should I continue with the same dosage?', time: '2:45 PM', date: '2026-03-06', read: true },
  { id: 'm3', from: 'Dr. Michael Chen', to: 'Sarah Johnson', text: 'Yes, continue for 5 more days. If symptoms persist, book a follow-up.', time: '2:48 PM', date: '2026-03-06', read: false },
  { id: 'm4', from: 'Lab Department', to: 'Sarah Johnson', text: 'Your CBC test results are ready. You can view them in your lab results section.', time: '11:00 AM', date: '2026-03-06', read: false },
];

export const NOTIFICATIONS = [
  { id: 'n1', type: 'appointment', message: 'Appointment with Dr. Chen tomorrow at 9:00 AM', time: '1 hour ago', read: false },
  { id: 'n2', type: 'lab', message: 'Lab sample pickup scheduled for Mar 7, 8:00 AM', time: '2 hours ago', read: false },
  { id: 'n3', type: 'pharmacy', message: 'Your order #ORD-001 is being processed', time: '3 hours ago', read: true },
  { id: 'n4', type: 'message', message: 'New message from Dr. Michael Chen', time: '4 hours ago', read: false },
  { id: 'n5', type: 'prescription', message: 'New prescription issued by Dr. Chen', time: '1 day ago', read: true },
];

export const INVENTORY_ALERTS = [
  { drug: 'Salbutamol Inhaler', stock: 75, reorderLevel: 100, status: 'low' },
  { drug: 'Sumatriptan 50mg', stock: 95, reorderLevel: 100, status: 'low' },
  { drug: 'Metformin 500mg', stock: 180, reorderLevel: 200, status: 'warning' },
];

export const ADMIN_STATS = {
  totalPatients: 2847,
  totalDoctors: 24,
  totalAppointments: 1243,
  totalRevenue: 284750,
  monthlyGrowth: 12.5,
  activeSubscriptions: 1890,
  pharmacyOrders: 856,
  labOrders: 432,
  avgWaitTime: '4.2 min',
  satisfactionScore: 4.7,
  totalUsers: 3150,
  monthlyRevenue: 94500,
  activeSessions: 487,
  pendingIssues: 5,
};

export const REVENUE_DATA = [
  { month: 'Oct', revenue: 58500, consultations: 32000, pharmacy: 18000, lab: 8500 },
  { month: 'Nov', revenue: 65200, consultations: 35000, pharmacy: 21000, lab: 9200 },
  { month: 'Dec', revenue: 72500, consultations: 38000, pharmacy: 24000, lab: 10500 },
  { month: 'Jan', revenue: 78800, consultations: 41000, pharmacy: 26000, lab: 11800 },
  { month: 'Feb', revenue: 86000, consultations: 44000, pharmacy: 29000, lab: 13000 },
  { month: 'Mar', revenue: 94500, consultations: 48000, pharmacy: 32000, lab: 14500 },
];

export const AUDIT_LOGS = [
  { id: 'al1', user: 'Dr. Michael Chen', action: 'Accessed patient record', target: 'Sarah Johnson (EHR)', timestamp: '2026-03-06 14:32:00', ip: '192.168.1.45', severity: 'info' },
  { id: 'al2', user: 'Emily Roberts', action: 'Updated inventory', target: 'Amoxicillin 500mg (-30 units)', timestamp: '2026-03-06 13:15:00', ip: '192.168.1.62', severity: 'info' },
  { id: 'al3', user: 'James Wilson', action: 'Uploaded lab results', target: 'Order #LO-004 (Thyroid Panel)', timestamp: '2026-03-06 11:45:00', ip: '192.168.1.78', severity: 'info' },
  { id: 'al4', user: 'Sarah Johnson', action: 'Placed pharmacy order', target: 'Order #ORD-001', timestamp: '2026-03-06 10:20:00', ip: '203.45.67.89', severity: 'info' },
  { id: 'al5', user: 'Admin User', action: 'Modified role permissions', target: 'Lab Technician role', timestamp: '2026-03-06 09:00:00', ip: '192.168.1.10', severity: 'warning' },
  { id: 'al6', user: 'Dr. Priya Patel', action: 'Issued prescription', target: 'RX-002 for Robert Garcia', timestamp: '2026-03-05 16:30:00', ip: '192.168.1.51', severity: 'info' },
  { id: 'al7', user: 'System', action: 'Failed login attempt (5x)', target: 'IP 45.33.21.8', timestamp: '2026-03-06 08:12:00', ip: '45.33.21.8', severity: 'critical' },
  { id: 'al8', user: 'System', action: 'Database backup completed', target: 'pg_dump → S3', timestamp: '2026-03-06 03:00:00', ip: '10.0.0.1', severity: 'info' },
  { id: 'al9', user: 'Admin User', action: 'Bulk user export downloaded', target: '3,150 records', timestamp: '2026-03-05 11:00:00', ip: '192.168.1.10', severity: 'warning' },
  { id: 'al10', user: 'System', action: 'SSL certificate expiry warning', target: 'api.mediconnect.health (14 days)', timestamp: '2026-03-05 06:00:00', ip: '10.0.0.1', severity: 'critical' },
];

export const ORDER_STATUS_FLOW = ['confirmed', 'processing', 'packed', 'dispatched', 'in_transit', 'delivered'];

export const LAB_STATUS_FLOW = ['pickup_scheduled', 'sample_collected', 'in_transit', 'at_lab', 'processing', 'results_ready', 'completed'];

/* ─── Commission / Doctor Performance Data ─── */

export const DOCTORS_LIST = [
  { id: 'd1', name: 'Dr. Michael Chen', email: 'dr.chen@telemed.com', specialty: 'General Medicine', avatar: '👨‍⚕️', joinDate: '2024-06-15', status: 'active' },
  { id: 'd2', name: 'Dr. Priya Patel', email: 'dr.patel@telemed.com', specialty: 'Dermatology', avatar: '👩‍⚕️', joinDate: '2024-08-20', status: 'active' },
  { id: 'd3', name: 'Dr. James Okafor', email: 'dr.okafor@telemed.com', specialty: 'Cardiology', avatar: '👨‍⚕️', joinDate: '2024-10-01', status: 'active' },
  { id: 'd4', name: 'Dr. Anna Kowalski', email: 'dr.kowalski@telemed.com', specialty: 'Pediatrics', avatar: '👩‍⚕️', joinDate: '2025-01-10', status: 'active' },
  { id: 'd5', name: 'Dr. Samuel Mensah', email: 'dr.mensah@telemed.com', specialty: 'Orthopedics', avatar: '👨‍⚕️', joinDate: '2025-03-22', status: 'inactive' },
];

// Commission rate: 30% of consultation revenue, 5% of pharmacy referrals, 3% of lab referrals
export const COMMISSION_CONFIG = {
  consultationRate: 0.30,   // 30%
  pharmacyReferralRate: 0.05, // 5%
  labReferralRate: 0.03,      // 3%
};

export const DOCTOR_PERFORMANCE = [
  {
    doctorId: 'd1', doctorName: 'Dr. Michael Chen', specialty: 'General Medicine',
    period: 'Mar 2026',
    consultations: 86, consultationRevenue: 17200,
    prescriptionsWritten: 142, pharmacyReferralRevenue: 8520,
    labOrdersReferred: 38, labReferralRevenue: 4180,
    avgRating: 4.8, patientsSeen: 74, repeatRate: 62,
    commissionBreakdown: {
      consultation: 5160,    // 17200 × 0.30
      pharmacy: 426,         // 8520 × 0.05
      lab: 125.40,           // 4180 × 0.03
    },
    totalCommission: 5711.40,
    pendingAmount: 5711.40,
    paidAmount: 0,
  },
  {
    doctorId: 'd2', doctorName: 'Dr. Priya Patel', specialty: 'Dermatology',
    period: 'Mar 2026',
    consultations: 72, consultationRevenue: 14400,
    prescriptionsWritten: 95, pharmacyReferralRevenue: 5700,
    labOrdersReferred: 22, labReferralRevenue: 2420,
    avgRating: 4.9, patientsSeen: 65, repeatRate: 58,
    commissionBreakdown: {
      consultation: 4320,
      pharmacy: 285,
      lab: 72.60,
    },
    totalCommission: 4677.60,
    pendingAmount: 2177.60,
    paidAmount: 2500,
  },
  {
    doctorId: 'd3', doctorName: 'Dr. James Okafor', specialty: 'Cardiology',
    period: 'Mar 2026',
    consultations: 64, consultationRevenue: 19200,
    prescriptionsWritten: 110, pharmacyReferralRevenue: 9900,
    labOrdersReferred: 45, labReferralRevenue: 6750,
    avgRating: 4.7, patientsSeen: 58, repeatRate: 71,
    commissionBreakdown: {
      consultation: 5760,
      pharmacy: 495,
      lab: 202.50,
    },
    totalCommission: 6457.50,
    pendingAmount: 6457.50,
    paidAmount: 0,
  },
  {
    doctorId: 'd4', doctorName: 'Dr. Anna Kowalski', specialty: 'Pediatrics',
    period: 'Mar 2026',
    consultations: 94, consultationRevenue: 14100,
    prescriptionsWritten: 128, pharmacyReferralRevenue: 6400,
    labOrdersReferred: 30, labReferralRevenue: 3300,
    avgRating: 4.9, patientsSeen: 82, repeatRate: 55,
    commissionBreakdown: {
      consultation: 4230,
      pharmacy: 320,
      lab: 99,
    },
    totalCommission: 4649,
    pendingAmount: 4649,
    paidAmount: 0,
  },
  {
    doctorId: 'd5', doctorName: 'Dr. Samuel Mensah', specialty: 'Orthopedics',
    period: 'Mar 2026',
    consultations: 0, consultationRevenue: 0,
    prescriptionsWritten: 0, pharmacyReferralRevenue: 0,
    labOrdersReferred: 0, labReferralRevenue: 0,
    avgRating: 4.5, patientsSeen: 0, repeatRate: 0,
    commissionBreakdown: { consultation: 0, pharmacy: 0, lab: 0 },
    totalCommission: 0,
    pendingAmount: 0,
    paidAmount: 0,
  },
];

export const COMMISSION_PAYMENTS = [
  { id: 'cp1', doctorId: 'd2', doctorName: 'Dr. Priya Patel', amount: 2500, date: '2026-02-28', period: 'Feb 2026', method: 'Bank Transfer', reference: 'TXN-20260228-PP', status: 'completed', approvedBy: 'Admin User' },
  { id: 'cp2', doctorId: 'd1', doctorName: 'Dr. Michael Chen', amount: 4800, date: '2026-02-28', period: 'Feb 2026', method: 'Bank Transfer', reference: 'TXN-20260228-MC', status: 'completed', approvedBy: 'Admin User' },
  { id: 'cp3', doctorId: 'd3', doctorName: 'Dr. James Okafor', amount: 5200, date: '2026-02-28', period: 'Feb 2026', method: 'Bank Transfer', reference: 'TXN-20260228-JO', status: 'completed', approvedBy: 'Admin User' },
  { id: 'cp4', doctorId: 'd4', doctorName: 'Dr. Anna Kowalski', amount: 3900, date: '2026-02-28', period: 'Feb 2026', method: 'Bank Transfer', reference: 'TXN-20260228-AK', status: 'completed', approvedBy: 'Admin User' },
  { id: 'cp5', doctorId: 'd1', doctorName: 'Dr. Michael Chen', amount: 5100, date: '2026-01-31', period: 'Jan 2026', method: 'Bank Transfer', reference: 'TXN-20260131-MC', status: 'completed', approvedBy: 'Admin User' },
  { id: 'cp6', doctorId: 'd2', doctorName: 'Dr. Priya Patel', amount: 4200, date: '2026-01-31', period: 'Jan 2026', method: 'Bank Transfer', reference: 'TXN-20260131-PP', status: 'completed', approvedBy: 'Admin User' },
];

export const COMMISSION_MONTHLY_TREND = [
  { month: 'Oct 25', earned: 3200, paid: 3200 },
  { month: 'Nov 25', earned: 3800, paid: 3800 },
  { month: 'Dec 25', earned: 4100, paid: 4100 },
  { month: 'Jan 26', earned: 5100, paid: 5100 },
  { month: 'Feb 26', earned: 4800, paid: 4800 },
  { month: 'Mar 26', earned: 5711.40, paid: 0 },
];

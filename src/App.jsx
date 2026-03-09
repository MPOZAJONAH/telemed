import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';

// Patient pages
import PatientDashboard from './pages/patient/Dashboard';
import Appointments from './pages/patient/Appointments';
import MedicalRecords from './pages/patient/MedicalRecords';
import PharmacyCatalog from './pages/patient/PharmacyCatalog';
import Orders from './pages/patient/Orders';
import LiveTracking from './pages/patient/LiveTracking';
import LabTests from './pages/patient/LabTests';
import LabResults from './pages/patient/LabResults';
import SymptomChecker from './pages/patient/SymptomChecker';

// Doctor pages
import DoctorDashboard from './pages/doctor/Dashboard';
import VideoConsult from './pages/doctor/VideoConsult';
import EHR from './pages/doctor/EHR';
import Prescriptions from './pages/doctor/Prescriptions';
import DrugInventory from './pages/doctor/DrugInventory';
import Earnings from './pages/doctor/Earnings';

// Pharmacist pages
import PharmacistDashboard from './pages/pharmacist/Dashboard';
import OrdersQueue from './pages/pharmacist/OrdersQueue';
import Inventory from './pages/pharmacist/Inventory';
import Dispatch from './pages/pharmacist/Dispatch';

// Lab Tech pages
import LabTechDashboard from './pages/labtech/Dashboard';
import PickupQueue from './pages/labtech/PickupQueue';
import Samples from './pages/labtech/Samples';
import UploadResults from './pages/labtech/UploadResults';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import Analytics from './pages/admin/Analytics';
import UserManagement from './pages/admin/UserManagement';
import AuditLogs from './pages/admin/AuditLogs';
import Settings from './pages/admin/Settings';
import DoctorPayments from './pages/admin/DoctorPayments';

// Shared pages
import Messages from './pages/shared/Messages';
import NotificationsPage from './pages/shared/Notifications';
import Profile from './pages/shared/Profile';

/* ─── Role-based route map ─── */
const SHARED_ROUTES = [
  { path: '/notifications', element: <NotificationsPage /> },
  { path: '/profile', element: <Profile /> },
];

const ROLE_ROUTES = {
  patient: [
    { path: '/dashboard', element: <PatientDashboard /> },
    { path: '/appointments', element: <Appointments /> },
    { path: '/records', element: <MedicalRecords /> },
    { path: '/messages', element: <Messages /> },
    { path: '/pharmacy', element: <PharmacyCatalog /> },
    { path: '/orders', element: <Orders /> },
    { path: '/tracking', element: <LiveTracking /> },
    { path: '/lab-tests', element: <LabTests /> },
    { path: '/lab-results', element: <LabResults /> },
    { path: '/symptom-checker', element: <SymptomChecker /> },
    ...SHARED_ROUTES,
  ],
  doctor: [
    { path: '/dashboard', element: <DoctorDashboard /> },
    { path: '/appointments', element: <Appointments /> },
    { path: '/consultations', element: <VideoConsult /> },
    { path: '/messages', element: <Messages /> },
    { path: '/ehr', element: <EHR /> },
    { path: '/prescriptions', element: <Prescriptions /> },
    { path: '/drug-inventory', element: <DrugInventory /> },
    { path: '/earnings', element: <Earnings /> },
    ...SHARED_ROUTES,
  ],
  pharmacist: [
    { path: '/dashboard', element: <PharmacistDashboard /> },
    { path: '/orders', element: <OrdersQueue /> },
    { path: '/inventory', element: <Inventory /> },
    { path: '/prescriptions', element: <Prescriptions /> },
    { path: '/dispatch', element: <Dispatch /> },
    ...SHARED_ROUTES,
  ],
  lab_tech: [
    { path: '/dashboard', element: <LabTechDashboard /> },
    { path: '/pickups', element: <PickupQueue /> },
    { path: '/samples', element: <Samples /> },
    { path: '/upload-results', element: <UploadResults /> },
    ...SHARED_ROUTES,
  ],
  admin: [
    { path: '/dashboard', element: <AdminDashboard /> },
    { path: '/analytics', element: <Analytics /> },
    { path: '/users', element: <UserManagement /> },
    { path: '/audit-logs', element: <AuditLogs /> },
    { path: '/settings', element: <Settings /> },
    { path: '/doctor-payments', element: <DoctorPayments /> },
    ...SHARED_ROUTES,
  ],
};

function AppShell() {
  const { user } = useAuth();

  if (!user) {
    return <LoginPage />;
  }

  const routes = ROLE_ROUTES[user.role] || [];

  return (
    <Layout>
      <Routes>
        {routes.map(r => (
          <Route key={r.path} path={r.path} element={r.element} />
        ))}
        {/* Default redirect to dashboard */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell />
      </AuthProvider>
    </BrowserRouter>
  );
}

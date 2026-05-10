import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import AppLayout from '../components/layout/AppLayout'

import LoginPage from '../pages/auth/LoginPage'
import RegisterPage from '../pages/auth/RegisterPage'
import ValidateCodePage from '../pages/auth/ValidateCodePage'
import CreatePasswordPage from '../pages/auth/CreatePasswordPage'
import SuccessRegistrationPage from '../pages/auth/SuccessRegistrationPage'
import UserProfilePage from '../pages/UserProfilePage'

import PatientDashboard from '../pages/patient/PatientDashboard'
import PatientAppointments from '../pages/patient/PatientAppointments'
import ScheduleAppointment from '../pages/patient/ScheduleAppointment'
import PatientAuthorizations from '../pages/patient/PatientAuthorizations'
import PatientResults from '../pages/patient/PatientResults'
import PatientHistory from '../pages/patient/PatientHistory'
import PatientMedicines from '../pages/patient/PatientMedicines'

import MedicalDashboard from '../pages/medical/MedicalDashboard'
import DayAppointments from '../pages/medical/DayAppointments'
import AttendingAppointment from '../pages/medical/AttendingAppointment'
import AllAppointments from '../pages/medical/AllAppointments'
import MedicalPatients from '../pages/medical/MedicalPatients'
import MedicalPatientInfo from '../pages/medical/MedicalPatientInfo'

import SupportDashboard from '../pages/support/SupportDashboard'
import SupportPatients from '../pages/support/SupportPatients'
import SupportPatientInfo from '../pages/support/SupportPatientInfo'
import SupportAuthorizations from '../pages/support/SupportAuthorizations'

import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminSupportStaff from '../pages/admin/AdminSupportStaff'
import AdminMedicalStaff from '../pages/admin/AdminMedicalStaff'
import AdminRegisterStaff from '../pages/admin/AdminRegisterStaff'

function ProtectedRoute({ allowedRoles }) {
  const { token, role } = useAuthStore()
  if (!token) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(role)) return <Navigate to="/login" replace />
  return <Outlet />
}

function GuestRoute() {
  const { token } = useAuthStore()
  if (token) return <Navigate to="/" replace />
  return <Outlet />
}

function RoleRedirect() {
  const { role } = useAuthStore()
  const map = {
    ROLE_PATIENT: '/patient/dashboard',
    ROLE_MEDICAL_STAFF: '/medical/dashboard',
    ROLE_SUPPORT_STAFF: '/support/dashboard',
    ROLE_ADMIN: '/admin/dashboard',
  }
  return <Navigate to={map[role] || '/login'} replace />
}

export const router = createBrowserRouter([
  { path: '/', element: <RoleRedirect /> },

  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/validate-code', element: <ValidateCodePage /> },
      { path: '/create-password', element: <CreatePasswordPage /> },
      { path: '/register-success', element: <SuccessRegistrationPage /> },
    ],
  },

  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: '/profile', element: <UserProfilePage /> },

          {
            element: <ProtectedRoute allowedRoles={['ROLE_PATIENT']} />,
            children: [
              { path: '/patient/dashboard', element: <PatientDashboard /> },
              { path: '/patient/appointments', element: <PatientAppointments /> },
              { path: '/patient/appointments/schedule', element: <ScheduleAppointment /> },
              { path: '/patient/authorizations', element: <PatientAuthorizations /> },
              { path: '/patient/results', element: <PatientResults /> },
              { path: '/patient/history', element: <PatientHistory /> },
              { path: '/patient/medicines', element: <PatientMedicines /> },
            ],
          },

          {
            element: <ProtectedRoute allowedRoles={['ROLE_MEDICAL_STAFF']} />,
            children: [
              { path: '/medical/dashboard', element: <MedicalDashboard /> },
              { path: '/medical/day-appointments', element: <DayAppointments /> },
              { path: '/medical/attending/:id', element: <AttendingAppointment /> },
              { path: '/medical/all-appointments', element: <AllAppointments /> },
              { path: '/medical/patients', element: <MedicalPatients /> },
              { path: '/medical/patient/:id', element: <MedicalPatientInfo /> },
            ],
          },

          {
            element: <ProtectedRoute allowedRoles={['ROLE_SUPPORT_STAFF']} />,
            children: [
              { path: '/support/dashboard', element: <SupportDashboard /> },
              { path: '/support/patients', element: <SupportPatients /> },
              { path: '/support/patient/:id', element: <SupportPatientInfo /> },
              { path: '/support/authorizations', element: <SupportAuthorizations /> },
            ],
          },

          {
            element: <ProtectedRoute allowedRoles={['ROLE_ADMIN']} />,
            children: [
              { path: '/admin/dashboard', element: <AdminDashboard /> },
              { path: '/admin/support-staff', element: <AdminSupportStaff /> },
              { path: '/admin/medical-staff', element: <AdminMedicalStaff /> },
              { path: '/admin/register-staff', element: <AdminRegisterStaff /> },
            ],
          },
        ],
      },
    ],
  },
])

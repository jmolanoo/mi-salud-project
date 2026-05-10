import api from './client'

export const authService = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  validateCode: (data) => api.post('/auth/validate-code', data),
  createPassword: (data) => api.post('/auth/create-password', data),
}

export const commonService = {
  getUserProfile: () => api.get('/common/user-profile'),

  uploadProfilePicture: (file) => {
    const fd = new FormData()
    fd.append('profilePicture', file)
    return api.post('/common/upload-profile-picture', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  uploadDocument: (file, documentType, patientId) => {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('documentType', documentType)
    fd.append('patientId', patientId)
    return api.post('/common/upload-document', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  uploadDocumentAppointment: (file, documentType, appointmentId) => {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('documentType', documentType)
    fd.append('appointmentId', appointmentId)
    return api.post('/common/upload-document-appointment', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },

  getDownloadUrl: (id) => `/api/common/download/${id}`,
}

export const patientService = {
  getAppointments: () => api.get('/patient/appointments'),
  scheduleAppointment: (data) => api.post('/patient/appointments/schedule', data),
  confirmOrder: (data) => api.post('/patient/appointments/confirm-order', data),
  confirmSchedule: (data) => api.post('/patient/appointments/confirm-schedule', data),
  cancelAppointment: (data) => api.post('/patient/appointments/cancel', data),
  getAuthorizations: () => api.get('/patient/authorizations'),
  requestAuthorization: (data) => api.post('/patient/authorizations/request-authorization', data),
  getResults: (params) => api.get('/patient/results', { params }),
  getHistory: (params) => api.get('/patient/history', { params }),
  getMedicines: () => api.get('/patient/medicines'),
  requestMedicine: (data) => api.post('/patient/medicines/request', data),
}

export const medicalService = {
  getDayAppointments: () => api.get('/medical-staff/day-appointments'),
  getAppointment: (id) => api.get(`/medical-staff/appointment/${id}`),
  createOrder: (data) => api.post('/medical-staff/create-order', data),
  finishAppointment: (data) => api.post('/medical-staff/finish-appointment', data),
  getAllAppointments: () => api.get('/medical-staff/all-appointments'),
  getPatients: (documentNumber) =>
    api.get('/medical-staff/patients', { params: documentNumber ? { documentNumber } : {} }),
  getPatientInfo: (patientId) => api.get(`/medical-staff/patient/${patientId}`),
}

export const supportService = {
  getPatients: (documentNumber) =>
    api.get('/support-staff/patients', { params: documentNumber ? { documentNumber } : {} }),
  getPatientInfo: (patientId) => api.get(`/support-staff/patient/${patientId}`),
  updatePatient: (patientId, data) => api.put(`/support-staff/patient/${patientId}`, data),
  getAuthorizations: () => api.get('/support-staff/authorizations'),
  authorizeOrder: (data) => api.post('/support-staff/authorize-order', data),
}

export const adminService = {
  getSupportStaff: () => api.get('/admin/support-staff'),
  getMedicalStaff: () => api.get('/admin/medical-staff'),
  registerStaff: (data) => api.post('/admin/register-staff', data),
  searchUser: (documentNumber) => api.get('/admin/assign-role', { params: { documentNumber } }),
  assignRole: (data) => api.post('/admin/assign-role', data),
}

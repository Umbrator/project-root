// src/services/patientService.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8081',
  timeout: 10000,
});

export default {
  getPatients() {
    return API.get('/formateur/affichetFormateur');
  },
  getPatientById(id) {
    return API.get(`/formateur/affichetFormateurId/${id}`);
  },
  createPatient(payload) {
    return API.post('/formateur/saveFormateur', payload);
  },

  updatePatient(id, payload) {
    return API.put(`/formateur/update/${id}`, payload);
  },
  deletePatient(id) {
    return API.delete(`/formateur/deletFormateur/${id}`);
  }
};

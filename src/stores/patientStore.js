import { defineStore } from 'pinia';
import patientService from '../services/patientService';

export const usePatientStore = defineStore('patient', {
  state: () => ({
    patients: [],
    loading: false,
    error: null,
  }),

  getters: {
    getById: (state) => (id) => state.patients.find(p => p.id === +id)
  },

  actions: {
    async fetchPatients() {
      this.loading = true;
      this.error = null;
      try {
        const res = await patientService.getPatients();
        this.patients = res.data || [];
        return this.patients;
      } catch (err) {
        this.error = err;
        console.error('fetchPatients error:', err);
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async addPatient(patient) {
      this.loading = true;
      this.error = null;
      try {
        const res = await patientService.createPatient(patient);
        const created = res.data || patient;
        this.patients.unshift(created);
        return created;
      } catch (err) {
        this.error = err;
        console.error('addPatient error:', err);
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async updatePatient(id, updatedPayload) {
      this.loading = true;
      this.error = null;
      try {
        const res = await patientService.updatePatient(id, updatedPayload);
        const updated = res.data || { id, ...updatedPayload };
        const idx = this.patients.findIndex(p => p.id === updated.id);
        if (idx !== -1) {
          this.patients.splice(idx, 1, updated);
        } else {
          this.patients.push(updated);
        }
        return updated;
      } catch (err) {
        this.error = err;
        console.error('updatePatient error:', err);
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async removePatient(id) {
      this.error = null;
      const prev = [...this.patients];
      this.patients = this.patients.filter(p => p.id !== +id);
      try {
        await patientService.deletePatient(id);
      } catch (err) {
        this.patients = prev;
        this.error = err;
        console.error('removePatient error:', err);
        throw err;
      }
    }
  }
});

<template>
  <div>
    <h2>Ajouter un rendez-vous</h2>

    <form @submit.prevent="addAppointment" style="max-width:420px; display:flex; flex-direction:column;">
      <label>Patient (ID ou nom)</label>
      <input v-model="patient" placeholder="id ou nom" required />

      <label>Date</label>
      <input type="date" v-model="date" required />

      <label>Heure</label>
      <input type="time" v-model="time" required />

      <label style="margin-top:8px">Description (optionnel)</label>
      <textarea v-model="description" rows="3"></textarea>

      <div style="margin-top:10px">
        <button type="submit">Ajouter</button>
        <router-link to="/" style="margin-left:8px">Annuler</router-link>
      </div>
    </form>

    <p v-if="error" style="color:red; margin-top:8px">Erreur: {{ error.message || String(error) }}</p>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import appointmentService from '../../services/appointmentService';

export default {
  setup() {
    const patient = ref('');
    const date = ref('');
    const time = ref('');
    const description = ref('');
    const error = ref(null);
    const router = useRouter();

    const addAppointment = async () => {
      error.value = null;
      // Construire payload selon API (adapte si ton backend attend patientId plutôt que patientName)
      const payload = {
        patient: patient.value,
        date: date.value,
        time: time.value,
        description: description.value
      };

      try {
        await appointmentService.create(payload);
        router.push({ name: 'AppointmentList' });
      } catch (e) {
        error.value = e;
        console.error(e);
      }
    };

    return { patient, date, time, description, addAppointment, error };
  }
};
</script>

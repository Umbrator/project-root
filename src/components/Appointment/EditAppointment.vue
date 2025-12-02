<template>
  <div>
    <h2>Modifier rendez-vous</h2>

    <form v-if="loaded" @submit.prevent="updateAppointment" style="max-width:420px; display:flex; flex-direction:column;">
      <label>Patient (ID ou nom)</label>
      <input v-model="patient" required />

      <label>Date</label>
      <input type="date" v-model="date" required />

      <label>Heure</label>
      <input type="time" v-model="time" required />

      <label style="margin-top:8px">Description</label>
      <textarea v-model="description" rows="3"></textarea>

      <div style="margin-top:10px">
        <button type="submit">Enregistrer</button>
        <router-link :to="{ name: 'AppointmentList' }" style="margin-left:8px">Annuler</router-link>
      </div>
    </form>

    <p v-if="!loaded && !error">Chargement…</p>
    <p v-if="error" style="color:red">Erreur: {{ error.message || String(error) }}</p>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import appointmentService from '../../services/appointmentService';

export default {
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.id;

    const patient = ref('');
    const date = ref('');
    const time = ref('');
    const description = ref('');
    const error = ref(null);
    const loaded = ref(false);

    const fetchAppointment = async () => {
      try {
        const res = await appointmentService.getById(id);
        const a = res.data;
        // adapter selon shape retournée par API
        patient.value = a.patientName ?? a.patient?.nom ?? a.patient ?? '';
        date.value = a.date ? a.date.split('T')[0] : (a.date || '');
        time.value = a.time ?? a.heure ?? '';
        description.value = a.description ?? '';
        loaded.value = true;
      } catch (e) {
        error.value = e;
        console.error(e);
      }
    };

    const updateAppointment = async () => {
      error.value = null;
      const payload = {
        patient: patient.value,
        date: date.value,
        time: time.value,
        description: description.value
      };

      try {
        await appointmentService.update(id, payload);
        router.push({ name: 'AppointmentList' });
      } catch (e) {
        error.value = e;
        console.error(e);
      }
    };

    onMounted(fetchAppointment);

    return { patient, date, time, description, fetchAppointment, updateAppointment, error, loaded };
  }
};
</script>

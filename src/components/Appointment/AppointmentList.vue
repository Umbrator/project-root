<template>
  <div>
    <h2>Liste des rendez-vous</h2>

    <div style="margin-bottom:10px">
      <button @click="fetchAppointments">Actualiser</button>
      <router-link to="/add-appointment" style="margin-left:10px">Ajouter rendez-vous</router-link>
    </div>

    <table v-if="!loading" style="width:100%; border-collapse:collapse">
      <thead>
        <tr>
          <th style="border:1px solid #ccc; padding:6px">ID</th>
          <th style="border:1px solid #ccc; padding:6px">Patient</th>
          <th style="border:1px solid #ccc; padding:6px">Date</th>
          <th style="border:1px solid #ccc; padding:6px">Heure</th>
          <th style="border:1px solid #ccc; padding:6px">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="a in appointments" :key="a.id">
          <td style="border:1px solid #ccc; padding:6px">{{ a.id }}</td>
          <td style="border:1px solid #ccc; padding:6px">{{ a.patientName || a.patient?.nom || '—' }}</td>
          <td style="border:1px solid #ccc; padding:6px">{{ formatDate(a.date) }}</td>
          <td style="border:1px solid #ccc; padding:6px">{{ a.time || a.heure || '—' }}</td>
          <td style="border:1px solid #ccc; padding:6px">
            <button @click="goEdit(a.id)">Modifier</button>
            <button @click="onDelete(a.id)" style="margin-left:6px">Supprimer</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-if="loading">Chargement…</p>
    <p v-if="error">Erreur: {{ error.message || String(error) }}</p>
  </div>
</template>

<script>
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import appointmentService from '../../services/appointmentService';

export default {
  setup() {
    const appointments = ref([]);
    const loading = ref(false);
    const error = ref(null);
    const router = useRouter();

    const fetchAppointments = async () => {
      loading.value = true;
      error.value = null;
      try {
        const res = await appointmentService.getAll();
        appointments.value = res.data;
      } catch (e) {
        error.value = e;
        console.error(e);
      } finally {
        loading.value = false;
      }
    };

    const onDelete = async (id) => {
      if (!confirm('Confirmer la suppression du rendez-vous ?')) return;
      try {
        await appointmentService.delete(id);
        // rafraîchir
        await fetchAppointments();
      } catch (e) {
        console.error(e);
        error.value = e;
      }
    };

    const goEdit = (id) => {
      router.push({ name: 'EditAppointment', params: { id } });
    };

    const formatDate = (d) => {
      if (!d) return '—';
      const dt = new Date(d);
      if (isNaN(dt)) return d;
      return dt.toLocaleDateString();
    };

    onMounted(fetchAppointments);

    return { appointments, loading, error, fetchAppointments, onDelete, goEdit, formatDate };
  }
};
</script>

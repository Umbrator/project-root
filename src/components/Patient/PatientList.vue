<template>
  <div>
    <h2>Patients</h2>
    <button @click="fetchPatients" :disabled="store.loading">Actualiser</button>
    <router-link to="/add-patient">Ajouter</router-link>

    <DataTableComponent :columns="columns" :data="patients" :itemsPerPage="5" showActions>
      <template #actions="{ item }">
        <button @click="goEdit(item.id)">Modifier</button>
        <button @click="onDelete(item.id)">Supprimer</button>
      </template>
    </DataTableComponent>

    <p v-if="store.error" style="color: red; margin-top: 8px;">
      Erreur : {{ store.error.message || store.error }}
    </p>
  </div>
</template>

<script>
import { onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { usePatientStore } from '../../stores/patientStore';
import DataTableComponent from '../DataTableComponent.vue';

export default {
  components: { DataTableComponent },
  setup() {
    const router = useRouter();
    const store = usePatientStore();

    const fetchPatients = async () => {
      try {
        await store.fetchPatients();
      } catch (err) {
        console.error('fetchPatients error: ', err);
      }
    };

    onMounted(fetchPatients);

    const goEdit = (id) => router.push({ name: 'EditPatient', params: { id } });

    const onDelete = async (id) => {
      if (!confirm('Confirmer la suppression ?')) return;
      try {
        await store.removePatient(id);
      } catch (err) {
        alert('Erreur lors de la suppression.');
      }
    };

    return {
      store,
      patients: computed(() => store.patients),
      fetchPatients,
      onDelete,
      goEdit,
      columns: [
        { label: 'ID', field: 'id' },
        { label: 'Nom', field: 'nom' },
        { label: 'Prénom', field: 'prenom' },
        { label: 'Email', field: 'email' }
      ]
    };
  }
};
</script>

<template>
  <div>
    <h2>Modifier le Patient</h2>

    <form @submit.prevent="update" v-if="loaded">
      <label>Nom:</label>
      <input v-model="nom" required />

      <label>Prénom:</label>
      <input v-model="prenom" required />

      <label>Email:</label>
      <input v-model="email" type="email" />

      <button type="submit" :disabled="saving">Modifier</button>
      <button type="button" @click="cancel" style="margin-left:8px;">Annuler</button>
    </form>

    <p v-else>Chargement...</p>

    <p v-if="error" style="color:red;">Erreur : {{ error.message || error }}</p>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { usePatientStore } from '../../stores/patientStore';
import patientService from '../../services/patientService';

export default {
  setup() {
    const router = useRouter();
    const route = useRoute();
    const id = route.params.id;

    const store = usePatientStore();

    const nom = ref('');
    const prenom = ref('');
    const email = ref('');
    const loaded = ref(false);
    const saving = ref(false);
    const error = ref(null);

    const load = async () => {
      loaded.value = false;
      try {
        if (!store.patients || store.patients.length === 0) {
          await store.fetchPatients();
        }
        let found = store.patients.find(p => +p.id === +id);
        if (!found) {
          const res = await patientService.getPatientById(id);
          found = res.data;
        }
        nom.value = found?.nom ?? found?.name ?? '';
        prenom.value = found?.prenom ?? '';
        email.value = found?.email ?? '';
      } catch (err) {
        console.error('load patient error', err);
        error.value = err;
      } finally {
        loaded.value = true;
      }
    };

    const update = async () => {
      saving.value = true;
      error.value = null;
      try {
        const payload = { nom: nom.value, prenom: prenom.value, email: email.value };
        await store.updatePatient(id, payload);
        router.push({ name: 'PatientList' });
      } catch (err) {
        console.error('update error', err);
        error.value = err;
      } finally {
        saving.value = false;
      }
    };

    const cancel = () => router.back();

    onMounted(load);

    return { nom, prenom, email, loaded, saving, update, cancel, error };
  }
};
</script>

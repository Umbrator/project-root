<template>
  <div>
    <h2>Ajouter un Patient</h2>
    <form @submit.prevent="addPatient">
      <label>Nom:</label>
      <input v-model="nom" required />

      <label>Prénom:</label>
      <input v-model="prenom" required />

      <label>Email:</label>
      <input v-model="email" type="email" />

      <button type="submit" :disabled="creating">Ajouter</button>
    </form>

    <p v-if="error" style="color:red;">Erreur : {{ error.message || error }}</p>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRouter } from 'vue-router';
import { usePatientStore } from '../../stores/patientStore';

export default {
  setup() {
    const router = useRouter();
    const store = usePatientStore();

    const nom = ref('');
    const prenom = ref('');
    const email = ref('');
    const creating = ref(false);
    const error = ref(null);

    const addPatient = async () => {
      creating.value = true;
      error.value = null;
      try {
        const payload = { nom: nom.value, prenom: prenom.value, email: email.value || '' };
        await store.addPatient(payload);
        router.push({ name: 'PatientList' });
      } catch (err) {
        console.error('addPatient error', err);
        error.value = err;
      } finally {
        creating.value = false;
      }
    };

    return { nom, prenom, email, addPatient, creating, error };
  }
};
</script>

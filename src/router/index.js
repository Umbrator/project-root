import { createRouter, createWebHistory } from 'vue-router';
import PatientList from '../components/Patient/PatientList.vue';
import AddPatient from '../components/Patient/AddPatient.vue';
import EditPatient from '../components/Patient/EditPatient.vue';
import AppointmentList from '../components/Appointment/AppointmentList.vue';
import AddAppointment from '../components/Appointment/AddAppointment.vue';
import EditAppointment from '../components/Appointment/EditAppointment.vue';

const routes = [
  { path: '/', name: 'PatientList', component: PatientList },
  { path: '/add-patient', name: 'AddPatient', component: AddPatient },
  { path: '/edit-patient/:id', name: 'EditPatient', component: EditPatient, props: true },

  { path: '/appointments', name: 'AppointmentList', component: AppointmentList },
  { path: '/add-appointment', name: 'AddAppointment', component: AddAppointment },
  { path: '/edit-appointment/:id', name: 'EditAppointment', component: EditAppointment, props: true },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;  

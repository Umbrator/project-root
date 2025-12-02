<template>
  <div id="app">
    <header>
      <h1>Gestion Patients</h1>
      <nav>
        <router-link to="/">Patients</router-link>
        <router-link to="/add-patient">Ajouter Patient</router-link>
      </nav>
    </header>

    <main>
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: "App"
};
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  padding: 20px;
}
nav a {
  margin-right: 10px;
}
</style>

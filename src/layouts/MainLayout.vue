<script setup lang="ts">
import { Dark } from 'quasar'

const toggleDarkMode = () => {
  Dark.toggle()
}
</script>
<template>
  <q-layout view="lHh lpr lFf" container class="shadow-2 rounded-borders">
    <q-header elevated>
      <q-toolbar class="custom-container">
        <q-toolbar-title>Task Manager</q-toolbar-title>

        <q-btn
          dense
          flat
          round
          icon="dark_mode"
          @click="toggleDarkMode"
          :color="Dark.isActive ? 'yellow' : 'grey-4'"
        />
        <q-btn
          rounded
          color="secondary"
          style="margin-left: 10px"
          label="Log out"
          @click="$router.push('/login')"
        />
      </q-toolbar>
    </q-header>
    
    <q-page-container class="custom-container content-body-wrapper">
      <router-view />
    </q-page-container>

  </q-layout>
</template>
<style scoped>
.custom-container {
  max-width: 1280px;
  width: 100%;
  margin-inline: auto;
  padding-inline: 10px;
}
.content-body-wrapper {
  height: 100vh;
  padding-top: 60px !important;
}
</style>
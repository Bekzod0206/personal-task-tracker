<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore';
import { useTaskStore } from '@/stores/taskStore';
import { useQuasar } from 'quasar';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const $q = useQuasar()
const router = useRouter()
const authStore = useAuthStore()

const name = ref<null | string>(null)
const email = ref<null | string>(null)

const onSubmit = (): void => {
  if (name.value && email.value) {
    authStore.login(name.value, email.value)
    
    $q.notify({
      type: 'positive',
      position: 'top',
      message: 'Login successful!',
    })
    
    useTaskStore().loadTasks()
    router.push('/tasks')
  } else {
    $q.notify({
      type: 'negative',
      position: 'top',
      message: 'Please enter valid credentials',
    })
  }
}

const onReset = (): void => {
  name.value = null
  name.value = null
}

</script>
<template>
  <q-card bordered color="white" class="bg-grey-2 my-card">
    <q-card-section>
      <h4>Login please</h4>
    </q-card-section>

    <q-separator dark inset />

    <q-card-section>
      <q-form
        @submit="onSubmit"
        @reset="onReset"
        class="q-gutter-md"
      >
        <q-input
          filled
          v-model="name"
          label="Your name *"
          hint="Name and surname"
          lazy-rules
          :rules="[ val => val && val.length > 0 || 'Please type something']"
        />
    
        <q-input
          filled
          type="email"
          v-model="email"
          label="Your email *"
          lazy-rules
          :rules="[
            val => val !== null && val !== '' && val.includes('@') || 'Please type your email',
          ]"
        />
    
        <div>
          <q-btn label="Submit" type="submit" color="primary"/>
          <q-btn label="Reset" type="reset" color="primary" flat class="q-ml-sm" />
        </div>
      </q-form>
    </q-card-section>
  </q-card>
  <div class="q-pa-md" style="max-width: 400px">


  </div>
</template>
<style scoped>
.my-card {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  position: relative;
  top: 50%;
  transform: translateY(-50%);
}
</style>
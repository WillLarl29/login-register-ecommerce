<template>
  <q-card class="q-pa-md" style="max-width:480px;margin:auto">
    <q-card-section>
      <div class="text-h6">Crear cuenta</div>
    </q-card-section>

    <q-card-section>
      <q-form @submit.prevent="onSubmit">
        <q-input v-model="name" label="Nombre" required />
        <q-input v-model="email" label="Correo" type="email" required class="q-mt-sm" />
        <q-input v-model="password" label="Contraseña" type="password" required class="q-mt-sm" />

        <div class="q-mt-md row items-center">
          <q-btn :loading="loading" type="submit" label="Registrar" color="primary" />
          <q-btn flat class="q-ml-sm" label="Volver a login" @click="goLogin" />
        </div>

        <div v-if="error" class="text-negative q-mt-sm">{{ error }}</div>
        <div v-if="success" class="text-positive q-mt-sm">{{ success }}</div>
      </q-form>
    </q-card-section>
  </q-card>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from 'boot/axios'

const router = useRouter()
const name = ref('')
const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

function goLogin() {
  if (router) router.push({ name: 'login' }).catch(()=>{})
  else window.location.href = '/login'
}

async function onSubmit() {
  error.value = ''
  success.value = ''
  if (!name.value || !email.value || !password.value) {
    error.value = 'Completa todos los campos.'
    return
  }

  loading.value = true
  try {
    const res = await api.post('/api/auth/register', { name: name.value, email: email.value, password: password.value })
    success.value = 'Registro correcto. Ya puedes iniciar sesión.'
    console.log('register:', res.data)
    router && router.push({ name: 'login' }).catch(()=>{})
  } catch (err) {
    console.error(err)
    error.value = err?.response?.data?.message || 'Error al conectar con el servidor.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.q-card { width: 100%; }
</style>

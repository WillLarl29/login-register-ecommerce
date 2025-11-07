<template>
  <q-card class="q-pa-md" style="max-width:480px;margin:auto">
    <q-card-section>
      <div class="text-h6">Iniciar sesión</div>
    </q-card-section>

    <q-card-section>
      <q-form @submit.prevent="onSubmit">
        <q-input v-model="email" label="Correo" type="email" required />
        <q-input v-model="password" label="Contraseña" type="password" required class="q-mt-sm" />

        <div class="q-mt-md row items-center">
          <q-btn :loading="loading" type="submit" label="Entrar" color="primary" />
          <q-btn flat class="q-ml-sm" label="Crear cuenta" @click="goRegister" />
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
import { useQuasar } from 'quasar'
import { api } from 'boot/axios'

const $q = useQuasar()
const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')
const success = ref('')

function goRegister() {
  // Si no tienes router, puedes ajustarlo para usar window.location
  if (router) router.push({ name: 'register' }).catch(()=>{})
  else window.location.href = '/register'
}

async function onSubmit() {
  error.value = ''
  success.value = ''

  if (!email.value || !password.value) {
    error.value = 'Completa todos los campos.'
    return
  }

  loading.value = true
  try {
    const res = await api.post('/api/auth/login', { email: email.value, password: password.value })
    success.value = 'Login correcto'
    console.log('login:', res.data)
    // ejemplo: guardar token y redirigir
    const token = res.data?.token
    if (token) {
      localStorage.setItem('auth_token', token)
    }
    // redirigir a home
    router && router.push({ name: 'home' }).catch(()=>{})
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

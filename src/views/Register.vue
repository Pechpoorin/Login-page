<template>
  <div class="form-container">
    <h1>Register</h1>
    <RegisterForm @register="handleRegister" />
    <p>
      Already have an account? <router-link to="/login">Login</router-link>
    </p>
  </div>
</template>

<script>
import RegisterForm from '../components/RegisterForm.vue';
import auth from '../services/auth';
import { useRouter } from 'vue-router';

export default {
  components: {
    RegisterForm,
  },
  setup() {
    const router = useRouter();

    const handleRegister = async (credentials) => {
      try {
        await auth.register(credentials.username, credentials.password);
        alert('Registration successful!');
        router.push('/login');
      } catch (error) {
        alert(error.message);
      }
    };

    return {
      handleRegister,
    };
  },
};
</script>

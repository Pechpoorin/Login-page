<template>
  <div class="form-container">
    <h1>Login</h1>
    <LoginForm @login="handleLogin" />
    <p>
      Don't have an account? <router-link to="/register">Register</router-link>
    </p>
  </div>
</template>

<script>
import LoginForm from '../components/LoginForm.vue';
import auth from '../services/auth';
import { useRouter } from 'vue-router';

export default {
  components: {
    LoginForm,
  },
  setup() {
    const router = useRouter();

    const handleLogin = async (credentials) => {
      try {
        await auth.login(credentials.username, credentials.password);
        alert('Login successful!');
        router.push('/home');
      } catch (error) {
        alert('Invalid credentials');
      }
    };

    return {
      handleLogin,
    };
  },
};
</script>

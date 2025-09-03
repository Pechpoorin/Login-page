<template>
  <form @submit.prevent="handleSubmit">
    <input type="text" id="username" v-model="username" placeholder="Username" />
    <input type="password" id="password" v-model="password" placeholder="Password" />
    <input type="password" id="confirmPassword" v-model="confirmPassword" placeholder="Confirm Password" />
    <button type="submit">Register</button>
  </form>
</template>

<script>
import { ref } from 'vue';

export default {
  emits: ['register'],
  setup(_, { emit }) {
    const username = ref('');
    const password = ref('');
    const confirmPassword = ref('');

    const handleSubmit = () => {
      if (password.value !== confirmPassword.value) {
        alert("Passwords do not match!");
        return;
      }
      emit('register', {
        username: username.value,
        password: password.value,
      });
    };

    return {
      username,
      password,
      confirmPassword,
      handleSubmit,
    };
  },
};
</script>

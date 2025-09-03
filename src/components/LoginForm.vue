<template>
  <form @submit.prevent="handleSubmit">
    <input type="text" id="username" v-model="username" placeholder="Username" />
    <input type="password" id="password" v-model="password" placeholder="Password" />
    <button type="submit">Login</button>
  </form>
</template>

<script>
import { ref } from 'vue';

export default {
  emits: ['login'],
  setup(_, { emit }) {
    const username = ref('');
    const password = ref('');

    const handleSubmit = () => {
      emit('login', {
        username: username.value,
        password: password.value,
      });
    };

    return {
      username,
      password,
      handleSubmit,
    };
  },
};
</script>

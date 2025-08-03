<template>
  <div class="ui container">
    <h2 class="ui dividing header">Register</h2>

    <form class="ui form" @submit.prevent="register">
      <div class="field">
        <label>Username</label>
        <input v-model="registerData.username" type="text" placeholder="Choose username" />
      </div>
      <div class="field">
        <label>Password</label>
        <input v-model="registerData.password" type="password" placeholder="Choose password" />
      </div>
      <button class="ui green button">Register</button>
    </form>

    <div class="ui divider"></div>

    <p>
      Already have an account?
      <a href="#" @click.prevent="openLoginModal">Login here</a>
    </p>

    
    <div ref="loginModal" class="ui small modal">
      <i class="close icon"></i>
      <div class="header">Login</div>
      <div class="content">
        <form class="ui form" @submit.prevent="login">
          <div class="field">
            <label>Username</label>
            <input v-model="loginData.username" type="text" placeholder="Enter username" />
          </div>
          <div class="field">
            <label>Password</label>
            <input v-model="loginData.password" type="password" placeholder="Enter password" />
          </div>
          <button class="ui primary button">Login</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      registerData: {
        username: '',
        password: ''
      },
      loginData: {
        username: '',
        password: ''
      }
    };
  },
  methods: {
    async register() {
      try {
        await axios.post('http://localhost:3000/auth/signup', this.registerData);
        alert('Registered successfully!');
        this.registerData.username = '';
        this.registerData.password = '';
      } catch (err) {
        alert('Registration failed');
        console.error(err);
      }
    },
    async login() {
      try {
        const res = await axios.post('http://localhost:3000/auth/login', this.loginData);
        localStorage.setItem('token', res.data.token);
        this.$root.loggedIn = true;
        this.$refs.loginModal.classList.remove('active', 'visible');
        $('.ui.modal').modal('hide');
        this.$router.push('/');
      } catch (err) {
        alert('Login failed');
        console.error(err);
      }
    },
   openLoginModal() {
  this.$nextTick(() => {
    window.$(this.$refs.loginModal).modal('show');
  });
}
  }
};
</script>

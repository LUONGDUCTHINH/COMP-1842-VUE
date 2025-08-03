<template>
  <div id="app">
    <div class="ui inverted segment navbar">
      <div class="ui center aligned container">
        <div class="ui large secondary inverted pointing menu compact">
          <router-link to="/words" exact class="item">
            <i class="comment outline icon"></i> Words
          </router-link>
          <router-link to="/words/new" class="item">
            <i class="plus circle icon"></i> New
          </router-link>
          <router-link to="/test" class="item">
            <i class="graduation cap icon"></i> Test
          </router-link>

          <div class="right menu">
            <!-- Dark Mode Toggle -->
            <div class="item dark-toggle" @click="toggleDarkMode" title="Toggle Dark Mode">
              <i :class="darkIconClass + ' icon'" style="cursor: pointer;"></i>
            </div>

            <!-- Login / Logout -->
            <template v-if="!loggedIn">
              <router-link to="/register" class="item">
                <i class="user plus icon"></i> Register
              </router-link>
            </template>
            <template v-else>
              <a @click.prevent="logout" class="item">
                <i class="sign-out icon"></i> Logout
              </a>
            </template>
          </div>
        </div>
      </div>
    </div>

    <div class="ui text container">
      <flash-message class="myFlash"></flash-message>

      <div class="ui one column grid">
        <div class="column">
          <router-view :key="$route.fullPath" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'app',
  data() {
    return {
      loggedIn: false,
      isDark: false
    };
  },
  mounted() {
    this.loggedIn = !!localStorage.getItem('token');

    // Load dark mode state
    const saved = localStorage.getItem('dark-mode');
    if (saved === 'true') {
      this.isDark = true;
      document.body.classList.add('dark-mode');
    }
  },
  computed: {
    darkIconClass() {
      return this.isDark ? 'sun' : 'moon';
    }
  },
  methods: {
    logout() {
      const confirmed = window.confirm('Are you sure you want to logout?');
      if (!confirmed) return;

      localStorage.removeItem('token');
      this.loggedIn = false;

      this.$flashMessage.show({
        message: 'Goodbye! See you again 👋',
        time: 3000,
        type: 'info'
      });

      this.$router.push('/words');
    },
    toggleDarkMode() {
      this.isDark = !this.isDark;
      if (this.isDark) {
        document.body.classList.add('dark-mode');
      } else {
        document.body.classList.remove('dark-mode');
      }
      localStorage.setItem('dark-mode', this.isDark);
    }
  }
};
</script>

<style>
/* ========== Base ========== */
#app > div.navbar {
  margin-bottom: 1.5em;
}

.myFlash {
  width: 300px;
  margin: 10px;
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
}

input {
  width: 300px;
}

div.label {
  width: 120px;
}

div.input {
  margin-bottom: 10px;
}

button.ui.button {
  margin-top: 15px;
  display: block;
}

/* ========== Dark Mode Theme ========== */

body.dark-mode {
  background-color: #1c1f26 !important;
  color: #e0e0e0 !important;
  transition: background-color 0.4s ease;
}

/* Navbar */
body.dark-mode .ui.inverted.segment.navbar {
  background-color: #14161b !important;
  border-bottom: 1px solid #333;
}

/* Buttons */
body.dark-mode .ui.button,
body.dark-mode .ui.primary.button,
body.dark-mode .ui.positive.button,
body.dark-mode .ui.green.button {
  background-image: linear-gradient(135deg, #00ffd5, #0ab3ff);
  color: #000 !important;
  font-weight: bold;
  box-shadow: 0 0 10px #00fff7;
  border: none;
}

body.dark-mode .ui.button:hover {
  background-image: linear-gradient(135deg, #0ab3ff, #00ffd5);
  box-shadow: 0 0 20px #00fff7;
}

/* Inputs */
body.dark-mode .ui.input input,
body.dark-mode input {
  background-color: #2b2f3a !important;
  border: 1px solid #00ffc8 !important;
  color: #ffffff !important;
}

/* Labels */
body.dark-mode .ui.label {
  background-color: #00cfcf !important;
  color: #111 !important;
  font-weight: bold;
}

/* Forms */
body.dark-mode .ui.form {
  background-color: #23262e !important;
  padding: 1.5em;
  border-radius: 8px;
}

/* Segment background */
body.dark-mode .ui.segment {
  background-color: #1f222a !important;
  border: 1px solid #333;
}

/* Flash message in dark */
body.dark-mode .myFlash .flash-message.info {
  background-color: #00aaff !important;
  color: #fff;
  border-left: 5px solid #0ff;
}

/* Dark mode icon */
.dark-toggle .icon {
  font-size: 1.2rem;
  color: #fff;
}

body.dark-mode .dark-toggle .icon {
  color: #f1c40f;
}
</style>

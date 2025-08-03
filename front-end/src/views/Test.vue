<template>
  <div class="ui container">
    <h2>Test: Translate a word</h2>

    <!-- Language selection -->
    <div class="ui form">
      <div class="field">
        <label>Select language you want to input</label>
        <select v-model="selectedLang" class="ui dropdown">
          <option disabled value="">-- Choose a language --</option>
          <option value="english">English</option>
          <option value="german">German</option>
          <option value="spanish">Spanish</option>
        </select>
      </div>

      <div class="field" v-if="selectedLang">
        <label>Enter a word ({{ capitalize(selectedLang) }})</label>
        <input
          type="text"
          v-model="inputWord"
          placeholder="Enter word..."
          autocomplete="off"
        />
      </div>

      <button
        class="ui green button"
        :disabled="!selectedLang || !inputWord"
        @click="translate"
      >
        Translate
      </button>
    </div>

    <!-- Results -->
    <div class="ui segment" v-if="foundWord">
      <h4>Translations:</h4>
      <p v-for="lang in otherLangs" :key="lang">
        <strong>{{ capitalize(lang) }}:</strong> {{ foundWord[lang] }}
      </p>
    </div>

    <div class="ui red message" v-else-if="searchTried && !foundWord">
      Word not found!
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers';

export default {
  name: 'Test',
  data() {
    return {
      selectedLang: '',
      inputWord: '',
      words: [],
      foundWord: null,
      searchTried: false
    };
  },
  computed: {
    otherLangs() {
      return ['english', 'german', 'spanish'].filter(
        (l) => l !== this.selectedLang
      );
    }
  },
  async mounted() {
    this.words = await api.getWords();
  },
  methods: {
    translate() {
      const word = this.words.find(
        (w) =>
          w[this.selectedLang]?.toLowerCase() ===
          this.inputWord.trim().toLowerCase()
      );
      this.foundWord = word || null;
      this.searchTried = true;
    },
    capitalize(word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    }
  }
};
</script>

<style scoped>
/* 🎨 DARK MODE SUPPORT */

body.dark-mode .ui.container {
  color: #ffffff !important;
}

body.dark-mode .ui.form {
  background-color: #23262e !important;
  padding: 1.5em;
  border-radius: 8px;
  border: 1px solid #333;
}

body.dark-mode .ui.form label {
  color: #00ffc8 !important;
}

body.dark-mode .ui.dropdown,
body.dark-mode select {
  background-color: #2b2f3a !important;
  color: #ffffff !important;
  border: 1px solid #00cfcf !important;
}

body.dark-mode .ui.input input,
body.dark-mode input[type="text"] {
  background-color: #2b2f3a !important;
  border: 1px solid #00ffc8 !important;
  color: #ffffff !important;
}

body.dark-mode .ui.segment {
  background-color: #1f222a !important;
  color: #ffffff !important;
  border: 1px solid #444;
}

body.dark-mode .ui.green.button {
  background-image: linear-gradient(135deg, #00ffd5, #0ab3ff);
  color: #000 !important;
  font-weight: bold;
  border: none;
  box-shadow: 0 0 10px #00fff7;
}

body.dark-mode .ui.green.button:hover {
  background-image: linear-gradient(135deg, #0ab3ff, #00ffd5);
  box-shadow: 0 0 20px #00fff7;
}

/* Error message */
body.dark-mode .ui.red.message {
  background-color: #3b1f1f !important;
  border: 1px solid #e74c3c !important;
  color: #ff6b6b !important;
}
</style>

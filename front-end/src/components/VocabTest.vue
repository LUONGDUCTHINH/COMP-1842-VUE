<template>
  <div>
    <h2>Find Translation</h2>

    <form class="ui form" @submit.prevent="findWord">
      <div class="field">
        <label>English</label>
        <input
          type="text"
          v-model="english"
          placeholder="Enter English word..."
          autocomplete="off"
        />
      </div>

      <button class="ui green button">Translate</button>
    </form>

    <div v-if="foundWord" class="ui segment">
      <h4>Result:</h4>
      <p><strong>German:</strong> {{ foundWord.german }}</p>
      <p><strong>Spanish:</strong> {{ foundWord.spanish }}</p>
    </div>

    <div v-else-if="searchTried" class="ui red message">
      Word not found!
    </div>
  </div>
</template>

<script>
export default {
  name: 'vocab-lookup',
  props: {
    words: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      english: '',
      foundWord: null,
      searchTried: false
    };
  },
  methods: {
    findWord() {
      const input = this.english.trim().toLowerCase();
      this.foundWord = this.words.find(
        (w) => w.english.toLowerCase() === input
      );
      this.searchTried = true;
    }
  }
};
</script>

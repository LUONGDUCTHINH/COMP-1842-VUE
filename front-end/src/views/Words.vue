<template>
  <div>
    <h1>Words</h1>

    
    <div class="ui icon input fluid" style="margin-bottom: 1em;">
      <input type="text" placeholder="Search words..." 
             v-model="searchKeyword" 
      />
      <i class="search icon"></i>
    </div>

    
    <table id="words" class="ui celled compact table">
      <thead>
        <tr>
          <th>English</th>
          <th>German</th>
          <th>Spanish</th>
          <th colspan="3"></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(word, i) in filteredWords" :key="i">
          <td>{{ word.english }}</td>
          <td>{{ word.german }}</td>
          <td>{{ word.spanish }}</td>
          <td width="75" class="center aligned">
            <router-link :to="{ name: 'show', params: { id: word._id } }">Show</router-link>
          </td>
          <td width="75" class="center aligned">
            <router-link :to="{ name: 'edit', params: { id: word._id } }">Edit</router-link>
          </td>
          <td width="75" class="center aligned">
            <a href="#" @click.prevent="onDestroy(word._id)">Destroy</a>
          </td>
        </tr>
           <tr v-if="filteredWords.length === 0">
          <td colspan="6" class="center aligned">No matching words found.</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { api } from '../helpers/helpers.js';

export default {
  name: 'words',
  data() {
    return {
      words: [],
      searchKeyword: ''
    };
  },
  computed: {
    filteredWords() {
      const keyword = this.searchKeyword.trim().toLowerCase();
      if (!keyword) return this.words;

      return this.words.filter((word) =>
        word.english?.toLowerCase().includes(keyword) ||
        word.german?.toLowerCase().includes(keyword) ||
        word.spanish?.toLowerCase().includes(keyword)
      );
    }
  },
  methods: {
    async onDestroy(id) {
      const sure = window.confirm('Are you sure?');
      if (!sure) return;
      await api.deleteWord(id);
      this.flash('Word deleted successfully!', 'success');
      this.words = this.words.filter(word => word._id !== id);
    }
  },
  async mounted() {
    this.words = await api.getWords();
    
  }
};
</script>

<style scoped>
body.dark-mode .ui.table {
  background-color: #1e2127 !important;
  color: #ffffff !important;
  border-color: #333 !important;
}

body.dark-mode .ui.table thead {
  background-color: #292d36 !important;
  color: #00ffc8 !important;
}

body.dark-mode .ui.table tr td,
body.dark-mode .ui.table tr th {
  border-color: #444 !important;
}

body.dark-mode .ui.table tr:hover {
  background-color: #2b2f35 !important;
}

body.dark-mode .ui.icon.input input {
  background-color: #2b2f3a !important;
  color: #ffffff !important;
  border: 1px solid #00ffc8 !important;
}

body.dark-mode a {
  color: #00eaff !important;
}
</style>

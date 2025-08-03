<template>
  <div>
    <h1>Edit Word</h1>
    <word-form
      v-if="loaded"
      @createOrUpdate="createOrUpdate"
      :word="word"
    />
    <p v-else>Loading word...</p>
  </div>
</template>

<script>
import WordForm from '../components/WordForm.vue';
import { api } from '../helpers/helpers';

export default {
  name: 'edit',
  components: {
    WordForm
  },
  data() {
    return {
      word: {},
      loaded: false
    };
  },
  async mounted() {
    try {
      const res = await api.getWord(this.$route.params.id);
      this.word = res;
      this.loaded = true;
    } catch (err) {
      this.flash?.('Failed to load word', 'error');
      console.error(err);
    }
  },
  methods: {
    async createOrUpdate(updatedWord) {
      try {
        const result = await api.updateWord(updatedWord);
        this.word = result; 
        this.flash?.('Word updated successfully!', 'success');
        this.$router.push(`/words/${result._id}`); 
      } catch (err) {
        this.flash?.('Failed to update word', 'error');
        console.error(err);
      }
    }
  }
};
</script>

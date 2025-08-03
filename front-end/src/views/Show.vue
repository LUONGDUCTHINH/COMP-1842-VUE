<template>
  <div>
    <h1>Show Word</h1>

    <div class="ui labeled input fluid" style="margin-bottom: 1em;">
      <div class="ui label"><i class="germany flag"></i> German</div>
      <input type="text" readonly :value="word.german" />
    </div>

    <div class="ui labeled input fluid" style="margin-bottom: 1em;">
      <div class="ui label"><i class="united kingdom flag"></i> English</div>
      <input type="text" readonly :value="word.english" />
    </div>

    <div class="ui labeled input fluid" style="margin-bottom: 1em;">
      <div class="ui label"><i class="spain flag"></i> Spanish</div>
      <input type="text" readonly :value="word.spanish" />
    </div>

    <div class="actions">
      <router-link :to="{ name: 'edit', params: { id: word._id } }">
        Edit word
      </router-link>
    </div>
  </div>
</template>

<script>
import { api } from '../helpers/helpers'

export default {
  name: 'show',
  data() {
    return {
      word: {}
    }
  },
  async mounted() {
    const id = this.$route.params.id;
    const result = await api.getWord(id);
    if (result) {
      this.word = result;
    }
  }
}
</script>

<style scoped>
.actions a {
  display: block;
  text-decoration: underline;
  margin: 20px 10px;
}
</style>

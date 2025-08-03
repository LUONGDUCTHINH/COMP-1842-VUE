<template>
  <form action="#" @submit.prevent="onSubmit">
    <p v-if="errorsPresent" class="error">Please fill out all fields!</p>

    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="germany flag"></i> German
      </div>
      <input type="text" placeholder="Enter word..." v-model="localWord.german" />
    </div>

    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="united kingdom flag"></i> English
      </div>
      <input type="text" placeholder="Enter word..." v-model="localWord.english" />
    </div>

    <div class="ui labeled input fluid">
      <div class="ui label">
        <i class="united states flag"></i> Spanish
      </div>
      <input type="text" placeholder="Enter word..." v-model="localWord.spanish" />
    </div>

    <button class="positive ui button">Submit</button>
  </form>
</template>

<script>
export default {
  name: 'word-form',
  props: {
    word: {
      type: Object,
      required: false,
      default: () => ({
        english: '',
        german: '',
        spanish: ''
      })
    }
  },
  data() {
    return {
      localWord: {
        english: '',
        german: '',
        spanish: ''
      },
      errorsPresent: false
    };
  },
  watch: {
    word: {
      immediate: true,
      deep: true,
      handler(newVal) {
        this.localWord = { ...newVal };
      }
    }
  },
  methods: {
    onSubmit() {
      const { german, english, spanish } = this.localWord;
      if (!german || !english || !spanish) {
        this.errorsPresent = true;
      } else {
        this.errorsPresent = false;
        this.$emit('createOrUpdate', this.localWord);
      }
    }
  }
};
</script>

<style scoped>
.error {
  color: red;
  margin-bottom: 10px;
}
</style>

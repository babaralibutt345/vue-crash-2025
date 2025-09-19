<script>
export default {
  data() {
    return {
      name:"babar ali",
      status:'pending',
      tasks: ['Task 1' ,'Task 2','Task 3'],
      link:'https://www.google.com/'

    };
  },
  methods: {

    // I can access any of the data in data() functions
    toggleStatus() {
      if(this.status === 'active') {
        this.status = 'pending';
      } else if (this.status === 'pending') {
        this.status = 'inactive';
      } else {
        this.status = 'active';
      }
    }
  }
};
</script>

<template>
  <h1>Hello {{name}}</h1>
  <p v-if = "status === 'active'">The user is active</p>
  <p v-else-if = "status==='pending'">The user is Pending</p>
  <p v-else>The user is Inactive</p>

  <h2>Tasks</h2>
  <ul>
    <li v-for = "task in tasks" :key="task">{{task}}</li>
  </ul>

  <!-- You can bind any data to any attribute -->
  <a :href = "link">Go to google</a>

  <br />

  <!-- <button v-on:click="toggleStatus">Change Status</button> -->
  <button @click="toggleStatus">Change Status</button>

</template>

<style scoped></style>

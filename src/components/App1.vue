<script setup>
import { ref, onMounted } from 'vue';
    const name = ref('babar ali');
    const status = ref('active');
    const tasks = ref(['Task ONE' ,  'Task TWO' , 'Task THREE']);
    const newTask = ref('')

    const toggleStatus = () => {

      if(status.value === 'active') {
        status.value = 'pending'
      } else if (status.value === 'pending') {
        status.value = 'inactive'
      } else {
        status.value = 'active'
      }
  };

  const addTask = () => {
    if(newTask.value.trim() != '') {
     tasks.value.push(newTask.value);
     newTask.value = '';
    }

  };

  const deleteTask = (index) => {
    tasks.value.splice(index , 1)
  };

  onMounted(async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');
      const data = await response.json();
      tasks.value = data.map((task) => task.title);
    }
    catch (errors) {
      console.log('Error Fetching tasks', errors);
    }
  });

</script>

<template>
  <h1>Hello {{name}}</h1>
  <p v-if = "status === 'active'">The user is active</p>
  <p v-else-if = "status==='pending'">The user is Pending</p>
  <p v-else>The user is Inactive</p>


  <form @submit.prevent="addTask">
    <label for="newTask">Add Task</label>
    <input type="text" id="newTask" name="newTask" v-model="newTask">
    <button type="submit">Submit</button>
  </form>


  <h2>Tasks</h2>
  <ul>
    <li v-for = "(task , index) in tasks" :key="task">
    <span>
      {{task}}
    </span>
     <!-- //we need to pass in something so to know which task we are dealing with! edit the v-for directives to pass index -->
    <button @click = "deleteTask(index)">X</button>
    </li>
  </ul>


  <br />

  <!-- <button v-on:click="toggleStatus">Change Status</button> -->
  <button @click="toggleStatus">Change Status</button>
</template>

<style scoped></style>

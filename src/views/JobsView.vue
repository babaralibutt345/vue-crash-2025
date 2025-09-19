<script setup>
import JobListings from '@/components/JobListings.vue'
import PulseLoader from 'vue-spinner/src/PulseLoader.vue'
import { reactive, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import axios from 'axios'

const route = useRoute()

const jobId = route.params.id

const state = reactive({
  job: {},
  isLoading: true,
})

onMounted(async () => {
  try {
    const response = await axios.get(`http://localhost:5000/jobs/${jobId}`)
    // jobs.value = response.data;
    state.job = response.data
  } catch (error) {
    console.error('Error Fetching Job', error)
  } finally {
    state.isLoading = false
  }
})
</script>

<template>
  <JobListings />
</template>

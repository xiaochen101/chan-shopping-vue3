import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useHistoryStore = defineStore(
  'history',
  () => {
    const history = ref([])
    const hasHistory = () => {
      return history.value.length > 0
    }
    return {
      history,
      hasHistory
    }
  },
  {
    persist: {
      key: 'search_history',
      pick: ['history']
    }
  }
)

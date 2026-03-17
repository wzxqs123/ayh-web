import { ref } from 'vue'

const currentApp = ref(localStorage.getItem('appName'))
const requestName = ref(localStorage.getItem('requestName') || 'expedia')
const sessionId = ref(localStorage.getItem('session'))
const appId = ref(localStorage.getItem('appId'))

const useApp = () => {
  return {
    currentApp,
    requestName,
    sessionId,
    appId,
  }
}

export default useApp

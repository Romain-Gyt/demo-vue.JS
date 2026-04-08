
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {

    const user = ref(null)


    const isAdmin = computed(() => user.value?.role === 'ADMIN')

    function fetchUser() {
        user.value = {
            id: 1,
            role: 'ADMIN',
            username: 'AlEX_grimpeur',
            lastLogin: new Date(),
        }
    }

    function updateUsername(newName) {
        user.value.username = newName
    }

    function logout() {
        user.value = null
    }

    return { user, isAdmin, fetchUser,updateUsername, logout }
})
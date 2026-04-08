<script setup>
import { routes} from "@/router/index.js";
import { useUserStore} from "@/store/user.js";
import {onMounted} from "vue";
const userStore = useUserStore();

onMounted(() => {
  userStore.fetchUser()
})
</script>

<template>
  <div class="app-container">
    <nav class="main-nav">
      <div class="user-info">
        👤 {{ userStore.user?.username }}
        <span v-if="userStore.isAdmin">(Admin)</span>
      </div>
      <router-link
          v-for="route in routes"
          :key="route.path"
          :to="{name: route.name}"
      >
        {{ route.meta.title }}
      </router-link>
    </nav>

    <main class="content-area">
      <router-view></router-view>
    </main>
  </div>
</template>

<style scoped>
/* À mettre dans un style NON-scoped pour impacter toute la page */
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #f4f7f6;
}

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  padding: 20px;
  flex: 1; /* Pousse le footer vers le bas si tu en as un */
}
.main-nav {
  height: 64px; /* On fixe une hauteur précise */
  display: flex;
  align-items: center; /* Centre verticalement les liens */
  padding: 0 20px;
  background-color: #2c3e50;
  /* Optionnel : pour que la nav reste en haut au scroll */
  position: sticky;
  top: 0;
  z-index: 1000;
}

.main-nav a {
  /* On donne la même structure aux deux états */
  display: inline-block;
  padding: 10px 20px;
  border-radius: 4px;
  text-decoration: none;
  color: #bdc3c7;
  transition: all 0.3s;

  /* On force une bordure invisible pour éviter le saut si tu ajoutes des bordures plus tard */
  border: 1px solid transparent;
}

.main-nav a:hover {
  color: white;
  background: rgba(255,255,255,0.1);
}

.router-link-active {
  background-color: #42b983 !important;
  color: white !important;
}
</style>


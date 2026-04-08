<script setup>
import EquipmentForm from "@/components/EquipmentForm.vue";
import { useRoute, useRouter } from 'vue-router'
import { onMounted } from 'vue'
import { useEquipment } from "@/composable/useEquipment.js";
import { useUserStore} from "@/store/user.js";
const userStore = useUserStore();

const route = useRoute()
const router = useRouter()
const {
  equipmentToEdit,
  loading,
  fetchEquipmentById,
  addEquipment,
  updateEquipment
} = useEquipment();

onMounted(async () => {
  const id = route.params.id;
  if (id) {
    await fetchEquipmentById(id)
  }
})

const handleSave = async (data) => {
  if (data.id) {
    await updateEquipment(data.id, data);
  } else {
    await addEquipment(data);
  }
  await router.push({name: 'home'});
};

const handleCancel = () => {
  router.push({ name: 'home' });
}
</script>

<template>
  <div class="admin-view-container">
    <header class="view-header">
      <span v-if="userStore.isAdmin">BIEN JOUE REUF T ES ADMIN</span>
      <h2>{{ equipmentToEdit ? 'Modifier l\'équipement' : 'Nouvel équipement' }}</h2>
      <p>Remplissez les informations relatives au matériel de sécurité.</p>
    </header>

    <div v-if="loading" class="loader">
      Récupération des données...
    </div>

    <EquipmentForm
        v-else
        :equipment-to-edit="equipmentToEdit"
        @submit-equipment="handleSave"
        @cancel="handleCancel"
    />
  </div>
</template>

<style scoped>
/* Conteneur principal de la vue */
.admin-view-container {
  max-width: 600px; /* On limite la largeur pour que le form ne soit pas immense */
  margin: 40px auto; /* Centre horizontalement et ajoute de l'espace en haut */
  padding: 0 20px;
  /* On fixe une min-height pour éviter que la page ne "saute" lors du chargement */
  min-height: 600px;
}

/* En-tête de la page (Titre + Fil d'Ariane éventuel) */
.view-header {
  margin-bottom: 30px;
  border-left: 5px solid #42b983; /* Rappel de la couleur Vue sur le côté */
  padding-left: 15px;
}

.view-header h2 {
  margin: 0;
  color: #2c3e50;
  font-size: 1.8rem;
  letter-spacing: -0.5px;
}

.view-header p {
  margin: 5px 0 0 0;
  color: #7f8c8d;
  font-size: 0.95rem;
}

/* Style pour l'état de chargement */
.loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 100px 0;
  color: #95a5a6;
}

/* Animation simple pour le loader */
.loader::after {
  content: "";
  width: 30px;
  height: 30px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #42b983;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-top: 15px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
</style>
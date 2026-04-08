<script setup>
import EquipmentTable from "@/components/EquipmentTable.vue";
import { useRouter } from "vue-router";
import {onMounted, ref} from "vue";
import { useEquipment } from '@/composable/useEquipment'
import { useUserStore} from "@/store/user.js";

const router = useRouter()
const userStore = useUserStore();


const { equipments, fetchEquipments,deleteEquipment, loading} = useEquipment();

const handleEdit = (id) =>{
  router.push({ name: 'admin',params: { id: id } });
}
const handleDelete = async (id) => {
  await deleteEquipment(id);
}

onMounted(() => {
  fetchEquipments()
})

</script>

<template>
  <div class="view-container">
    <header class="view-header">
      <h2>Liste du matériel de grimpe</h2>
      <span class="count">{{ equipments.length }} articles au total</span>
    </header>

    <div v-if="loading" class="loader">Chargement des données...</div>

    <EquipmentTable
        v-else
        :items="equipments"
        :is-admin="userStore.isAdmin"
        @edit-equipment="handleEdit"
        @delete-equipment="handleDelete"
    />
  </div>
</template>

<style scoped>
.view-container {
  max-width: 1000px;
  margin: 0 auto;
}

.view-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

h2 {
  color: #2c3e50;
  margin: 0;
}

.count {
  background-color: #e2e8f0;
  color: #4a5568;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}

.loader {
  text-align: center;
  padding: 40px;
  color: #666;
  font-style: italic;
}
</style>
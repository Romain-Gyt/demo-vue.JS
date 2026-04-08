<script setup>

import {computed} from "vue";

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  isAdmin: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['edit-equipment','delete-equipment']);
const dangerousIds = computed(() => {
  return props.items
      .filter(item => !item.isCompliant)
      .map(item => item.id)
})

const isDanger = (id) => dangerousIds.value.includes(id)

const formatDate = (dateString) => {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('fr-FR')
}
const onRowClick =  (id) => {
  emit("edit-equipment",id)
}
const onDelete = (id) => {
  if (window.confirm("Êtes-vous sûr de vouloir supprimer cet équipement ?")) {
    emit('delete-equipment',id);
  }
}
</script>

<template>
  <table class="equipment-table">
    <thead>
    <tr>
      <th>Nom</th>
      <th>Type</th>
      <th>Date d'achat</th>
      <th>Statut</th>
    </tr>
    </thead>
    <tbody>
    <tr
        v-for="equipment in props.items"
        :key="equipment.id"
        :class="{ 'row-danger': isDanger(equipment.id) }"
        @click="onRowClick(equipment.id)"
    >
      <td>{{ equipment.name }}</td>
      <td>{{ equipment.type }}</td>
      <td>{{ formatDate(equipment.purchaseDate) }}</td>
      <td>
        {{  isDanger(equipment.id) ? '✅ OK' : '⚠️ À changer' }}
      </td>
      <td>
        <button v-if="props.isAdmin" @click.stop="onDelete(equipment.id)">🗑️</button>
      </td>
    </tr>
    </tbody>
  </table>
</template>

<style scoped>
.equipment-table {
  width: 100%;
  border-collapse: separate; /* Permet d'avoir des arrondis sur le tableau */
  border-spacing: 0;
  background-color: white;
  border-radius: 8px;
  overflow: hidden; /* Pour que les arrondis s'appliquent aux cellules */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  margin-top: 10px;
}

th {
  background-color: #f8f9fa;
  color: #5d6d7e;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.8rem;
  letter-spacing: 1px;
  padding: 15px;
  border-bottom: 2px solid #edf2f7;
}

td {
  padding: 15px;
  border-bottom: 1px solid #f1f5f9;
  color: #2c3e50;
  font-size: 0.95rem;
}

/* Effet au survol d'une ligne */
tbody tr {
  transition: background-color 0.2s;
  cursor: pointer;
}

tbody tr:hover {
  background-color: #fcfdfd;
}

/* Style de la ligne en danger (non conforme) */
.row-danger {
  background-color: #fff5f5 !important;
}
.row-danger td {
  color: #c53030;
}
.row-danger:hover {
  background-color: #fed7d7 !important;
}

/* Style du bouton supprimer */
button {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 8px;
  border-radius: 50%;
  transition: background-color 0.2s, transform 0.1s;
  display: flex;
  align-items: center;
  justify-content: center;
}

button:hover {
  background-color: #fff5f5;
  transform: scale(1.1);
}

/* Statut Badge (Optionnel : pour faire encore plus propre) */
.status-ok { color: #2f855a; font-weight: bold; }
.status-warn { color: #c05621; font-weight: bold; }
</style>
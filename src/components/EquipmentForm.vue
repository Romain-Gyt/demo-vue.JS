<script setup>
import {computed, ref, watch} from "vue";
import { equipmentSchema } from '@/utils/validationSchema';
import { useFormValidation} from "@/composable/useFormValidation.js";
import BaseInput from "@/components/common/BaseInput.vue";
import BaseSelect from "@/components/common/BaseSelect.vue";

const props = defineProps({
  equipmentToEdit:{
    type: [Object,null],
    default: null
  }
});
const emit = defineEmits(['submit-equipment', 'cancel']);

const formData = ref(props.equipmentToEdit
    ? {...props.equipmentToEdit}
    : { name:'', type:'', purchaseDate:''}
);

const { errors, validate, clearErrors } = useFormValidation(equipmentSchema);

const isEditing = computed(() => !!formData.value.id);
const buttonLabel = computed(() => isEditing.value ? 'Modifier' : 'Ajouter');
watch(() => props.equipmentToEdit, (newData) => {
  if (newData) {
    formData.value = { ...newData };
  }
}, { immediate: true });
const submitForm = () => {
  const { isValid, data } = validate(formData.value);
  if(isValid) {
    clearErrors()
    emit('submit-equipment',data);
  }
};

const onCancel = () =>{
  clearErrors()
  resetForm()
  emit('cancel')
}
const resetForm = () => {
  formData.value = { name: '', type: '', purchaseDate: '' };
};


</script>

<template>
  <div class="form-container">
    <h3>Ajouter un équipement</h3>
    <form @submit.prevent="submitForm" class="equipment-form">
      <BaseInput
          label="Nom de l'équipement"
          v-model="formData.name"
          :error="errors.name"
          placeholder="Entre le nom..."
          type="name"
      />

      <BaseSelect
        label="Type de l'équipement"
        :error="errors.type"
        v-model="formData.type"
        :options="[
          { value: 'corde', label: 'Corde' },
          { value: 'baudrier', label: 'Baudrier' },
          { value: 'autre', label: 'Autre' }
        ]"
        />

      <BaseInput
          label="Date d'achat"
          v-model="formData.purchaseDate"
          :error="errors.purchaseDate"
          placeholder = "Entre la date..."
          type= "date"
      />

      <button type="submit" class="submit-btn">{{ buttonLabel }}</button>
      <button v-if="isEditing" type="button" @click="onCancel">Annuler</button>
    </form>
  </div>
</template>

<style scoped>
.form-container {
  background: #ffffff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
  max-width: 500px;
}

h3 {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 2px solid #42b983;
  padding-bottom: 10px;
  margin-bottom: 20px;
}

.equipment-form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.submit-btn {
  background-color: #42b983;
  color: white;
  padding: 12px;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s, transform 0.1s;
  margin-top: 10px;
}

.submit-btn:hover {
  background-color: #3aa876;
}

.submit-btn:active {
  transform: scale(0.98);
}
</style>
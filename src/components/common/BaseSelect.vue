<script setup>
 const model = defineModel()
 defineProps({
   label: String,
   error: String,
   options:{
     type: Array,
     required:true
   }
 })

 defineOptions({ inheritAttrs: false })

</script>

<template>
  <div class="base-input-container">
    <label v-if="label" class="base-input-label">{{ label }}</label>

    <select
        v-model="model"
        class="base-input-field"
        :class="{ 'is-invalid': error }"
        v-bind="$attrs"
    >
      <option value="" disabled>Choisir une option...</option>
      <option
          v-for="opt in options"
          :key="opt.value"
          :value="opt.value"
      >
        {{ opt.label }}
      </option>
    </select>

    <span v-if="error" class="base-input-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.base-input-container {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.2rem;
  width: 100%;
}

.base-input-label {
  margin-bottom: 0.4rem;
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
  text-align: left;
}

.base-input-field {
  padding: 0.6rem 0.8rem;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 1rem;
  background-color: white;
  color: #2c3e50;
  transition: border-color 0.2s, box-shadow 0.2s;
  cursor: pointer;
  /* Pour éviter l'apparence "bouton" grise sur certains navigateurs */
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  /* On peut ajouter une petite flèche en background-image si on veut être puriste */
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.8rem center;
  background-size: 1em;
  padding-right: 2.5rem;
}

.base-input-field:focus {
  outline: none;
  border-color: #42b983; /* Vert Vue */
  box-shadow: 0 0 0 2px rgba(66, 185, 131, 0.1);
}

.base-input-field.is-invalid {
  border-color: #e74c3c;
}

.base-input-field:disabled {
  background-color: #f5f7fa;
  cursor: not-allowed;
  color: #c0c4cc;
}

.base-input-error {
  color: #e74c3c;
  font-size: 0.8rem;
  margin-top: 0.3rem;
  text-align: left;
}

/* Animation pour le message d'erreur */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
</style>
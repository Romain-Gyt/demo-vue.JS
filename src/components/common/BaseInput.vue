<script setup>
 const model = defineModel()
 defineProps({
   label:{
     type: String,
     default: '',
   },
   error:{
     type: String,
     default: '',
   }
 })
 defineOptions({
   inheritAttrs: false
 })
</script>

<template>
  <div class="base-input-container">
    <label v-if="label" class="base-input-label">
      {{ label }}
    </label>

    <input
        v-model="model"
        class="base-input-field"
        :class="{ 'is-invalid': error }"
        v-bind="$attrs"
    />

    <Transition name="fade">
      <span v-if="error" class="base-input-error">
        {{ error }}
      </span>
    </Transition>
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
}

.base-input-field {
  padding: 0.6rem 0.8rem;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.base-input-field:focus {
  outline: none;
  border-color: #42b983; /* Vert Vue */
}

.base-input-field.is-invalid {
  border-color: #e74c3c; /* Rouge erreur */
}

.base-input-error {
  color: #e74c3c;
  font-size: 0.8rem;
  margin-top: 0.3rem;
}

/* Animation simple pour l'erreur */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
import { ref } from 'vue'

export function useFormValidation(schema) {
    const errors = ref({})

    const validate = (data) => {
        const result = schema.safeParse(data)
        if(!result.success) {
            const formatted = result.error.format()
            const simpleErrors = {}
            for(const key in formatted) {
                if(key !== '_errors') simpleErrors[key] = formatted[key]._errors[0]
            }
            errors.value = simpleErrors
            return { isValid: false, data: null}
        }
        errors.value = {}
        return { isValid: true, data: result.data }
    }

    const clearErrors = () => {
        errors.value = {}
    }

    return {
        errors,
        validate,
        clearErrors,
    }
}